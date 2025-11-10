// To-Do List Application with Complete CRUD Operations

// Automatically set UTF-8 encoding for Persian text support
if (process.platform === 'win32') {
    // Set Node.js to use UTF-8 encoding
    process.stdout.setDefaultEncoding('utf8');
    process.stderr.setDefaultEncoding('utf8');
    
    // Set console to UTF-8 code page
    try {
        const { execSync } = require('child_process');
        execSync('chcp 65001 > nul 2>&1', { encoding: 'utf8' });
    } catch (e) {
        // Ignore if fails
    }
}

// Using only RLM (Right-to-Left Mark) - invisible character that forces RTL direction
const RLM = '\u200F'; // Right-to-Left Mark - invisible but enforces RTL

// Helper function for RTL text
// Adds RLM at the start to trigger RTL rendering
function rtl(text) {
    // RLM at start forces the line to be RTL without visible markers
    return `${RLM}${text}`;
}

class TodoList {
    constructor() {
        this.tasks = [];
        this.nextId = 1;
    }

    // 1-1: Create - Add new task
    addTask(title, description = '', dueDate = null, priority = 'medium', category = 'general') {
        if (!title || title.trim() === '') {
            throw new Error('عنوان وظیفه الزامی است');
        }

        const task = {
            id: this.nextId++,
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate,
            priority: priority, // 'low', 'medium', 'high'
            category: category,
            status: 'todo', // 'todo', 'in-progress', 'done'
            createdAt: new Date(),
            completedAt: null
        };

        this.tasks.push(task);
        return task;
    }

    // 1-2: Read - Get all tasks
    getAllTasks() {
        return [...this.tasks];
    }

    // Get task by ID
    getTaskById(id) {
        return this.tasks.find(task => task.id === id);
    }

    // Filter by status
    getTasksByStatus(status) {
        return this.tasks.filter(task => task.status === status);
    }

    // Filter by priority
    getTasksByPriority(priority) {
        return this.tasks.filter(task => task.priority === priority);
    }

    // Filter by category
    getTasksByCategory(category) {
        return this.tasks.filter(task => task.category === category);
    }

    // 1-3: Update - Edit task
    updateTask(id, updates) {
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        
        if (taskIndex === -1) {
            throw new Error('وظیفه یافت نشد');
        }

        const allowedFields = ['title', 'description', 'dueDate', 'priority', 'category', 'status'];
        const validUpdates = {};

        for (const key of Object.keys(updates)) {
            if (allowedFields.includes(key)) {
                validUpdates[key] = updates[key];
            }
        }

        this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...validUpdates };
        
        // Update completion date if status changed to done
        if (validUpdates.status === 'done' && this.tasks[taskIndex].completedAt === null) {
            this.tasks[taskIndex].completedAt = new Date();
        } else if (validUpdates.status !== 'done') {
            this.tasks[taskIndex].completedAt = null;
        }

        return this.tasks[taskIndex];
    }

    // 1-4: Delete - Remove task
    deleteTask(id) {
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        
        if (taskIndex === -1) {
            throw new Error('وظیفه یافت نشد');
        }

        const deletedTask = this.tasks.splice(taskIndex, 1)[0];
        return deletedTask;
    }

    // Delete all completed tasks
    deleteCompletedTasks() {
        const completedTasks = this.tasks.filter(task => task.status === 'done');
        this.tasks = this.tasks.filter(task => task.status !== 'done');
        return completedTasks;
    }

    // 2: Status Management
    toggleTaskStatus(id) {
        const task = this.getTaskById(id);
        
        if (!task) {
            throw new Error('وظیفه یافت نشد');
        }

        const newStatus = task.status === 'done' ? 'todo' : 'done';
        return this.updateTask(id, { status: newStatus });
    }

    // Mark all tasks in category as done
    markCategoryAsDone(category) {
        const categoryTasks = this.getTasksByCategory(category);
        categoryTasks.forEach(task => {
            this.updateTask(task.id, { status: 'done' });
        });
        return categoryTasks;
    }

    // Get task statistics
    getStatistics() {
        return {
            total: this.tasks.length,
            done: this.tasks.filter(t => t.status === 'done').length,
            inProgress: this.tasks.filter(t => t.status === 'in-progress').length,
            todo: this.tasks.filter(t => t.status === 'todo').length
        };
    }

    // 3: Search and Filter
    searchTasks(query) {
        const lowerQuery = query.toLowerCase();
        return this.tasks.filter(task => 
            task.title.toLowerCase().includes(lowerQuery) ||
            task.description.toLowerCase().includes(lowerQuery) ||
            task.category.toLowerCase().includes(lowerQuery)
        );
    }

    // Advanced filter
    filterTasks(criteria) {
        return this.tasks.filter(task => {
            if (criteria.priority && task.priority !== criteria.priority) return false;
            if (criteria.category && task.category !== criteria.category) return false;
            if (criteria.status && task.status !== criteria.status) return false;
            if (criteria.dateRange) {
                if (!task.dueDate) return false;
                const taskDate = new Date(task.dueDate);
                if (criteria.dateRange.start && taskDate < criteria.dateRange.start) return false;
                if (criteria.dateRange.end && taskDate > criteria.dateRange.end) return false;
            }
            return true;
        });
    }

    // Get today's tasks
    getTodayTasks() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        return this.tasks.filter(task => {
            if (!task.dueDate) return false;
            const dueDate = new Date(task.dueDate);
            return dueDate >= today && dueDate < tomorrow;
        });
    }

    // Get this week's tasks
    getWeekTasks() {
        const today = new Date();
        const weekEnd = new Date(today);
        weekEnd.setDate(weekEnd.getDate() + 7);

        return this.tasks.filter(task => {
            if (!task.dueDate) return false;
            const dueDate = new Date(task.dueDate);
            return dueDate >= today && dueDate <= weekEnd;
        });
    }

    // 4: Sorting
    sortTasks(sortBy = 'dueDate', order = 'asc') {
        const sorted = [...this.tasks];
        
        sorted.sort((a, b) => {
            let comparison = 0;

            switch (sortBy) {
                case 'dueDate':
                    const dateA = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
                    const dateB = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');
                    comparison = dateA - dateB;
                    break;
                
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
                    break;
                
                case 'title':
                    comparison = a.title.localeCompare(b.title, 'fa');
                    break;
                
                case 'createdAt':
                    comparison = new Date(a.createdAt) - new Date(b.createdAt);
                    break;
                
                default:
                    comparison = 0;
            }

            return order === 'asc' ? comparison : -comparison;
        });

        return sorted;
    }

    // Display task details
    displayTask(task) {
        const title = rtl(`[${task.id}] ${task.title}`);
        const status = rtl(`وضعیت: ${task.status} | اولویت: ${task.priority} | دسته: ${task.category}`);
        const description = rtl(`توضیحات: ${task.description || 'ندارد'}`);
        const dueDate = rtl(`سررسید: ${task.dueDate || 'تعیین نشده'}`);
        
        return `${title}\n${status}\n${description}\n${dueDate}`;
    }

    // Display all tasks
    displayAllTasks() {
        if (this.tasks.length === 0) {
            return rtl('هیچ وظیفه‌ای وجود ندارد');
        }

        return this.tasks.map(task => this.displayTask(task)).join('\n\n---\n\n');
    }
}

// Example Usage
const todoList = new TodoList();

// Add tasks
todoList.addTask('تکمیل پروژه', 'پروژه جاوااسکریپت را تمام کن', '2024-01-30', 'high', 'پروژه');
todoList.addTask('مطالعه کتاب', 'خواندن فصل 5', '2024-01-25', 'medium', 'مطالعه');
todoList.addTask('ورزش', 'یک ساعت دویدن', '2024-01-20', 'low', 'سلامت');

// Display all tasks
console.log(rtl('=== همه وظایف ==='));
console.log(todoList.displayAllTasks());

// Update task
todoList.updateTask(1, { status: 'done' });

// Get statistics
console.log(rtl('\n=== آمار وظایف ==='));
console.log(todoList.getStatistics());

// Search tasks
console.log(rtl('\n=== جستجو: پروژه ==='));
const searchResults = todoList.searchTasks('پروژه');
console.log(searchResults);

// Filter by priority
console.log(rtl('\n=== وظایف با اولویت بالا ==='));
const highPriority = todoList.getTasksByPriority('high');
console.log(highPriority);

// Sort tasks
console.log(rtl('\n=== مرتب‌سازی بر اساس اولویت ==='));
const sortedTasks = todoList.sortTasks('priority');
console.log(sortedTasks.map(t => rtl(`${t.title} (${t.priority})`)));

export default TodoList;