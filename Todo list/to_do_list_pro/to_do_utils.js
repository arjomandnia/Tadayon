// ========================================
// TO-DO LIST UTILITIES MODULE
// All business logic, utility functions, and data storage
// ========================================

const fs = require('fs');
const path = require('path');

// ========================================
// DATA LAYER - JSON FILE STORAGE
// ========================================

// Path to the JSON data file
const DATA_FILE = path.join(__dirname, 'tasks_data.json');

/**
 * Initialize the data structure
 */
const initialData = {
    tasks: [],
    nextId: 1
};

/**
 * Load data from JSON file
 * @returns {Object} Data object with tasks array and nextId
 */
const loadData = () => {
    try {
        // Check if file exists
        if (!fs.existsSync(DATA_FILE)) {
            // Create initial file if it doesn't exist
            saveData(initialData);
            return { ...initialData };
        }

        // Read and parse JSON file
        const jsonData = fs.readFileSync(DATA_FILE, 'utf8');
        const data = JSON.parse(jsonData);

        // Convert date strings back to Date objects
        data.tasks = data.tasks.map(task => ({
            ...task,
            createdAt: task.createdAt ? new Date(task.createdAt) : null,
            updatedAt: task.updatedAt ? new Date(task.updatedAt) : null,
            completedAt: task.completedAt ? new Date(task.completedAt) : null
        }));

        return data;
    } catch (error) {
        console.error('❌ Error loading data:', error.message);
        // Return initial data if there's an error
        return { ...initialData };
    }
};

/**
 * Save data to JSON file
 * @param {Object} data - Data object to save
 */
const saveData = (data) => {
    try {
        // Convert Date objects to ISO strings for JSON serialization
        const dataToSave = {
            ...data,
            tasks: data.tasks.map(task => ({
                ...task,
                createdAt: task.createdAt ? task.createdAt.toISOString() : null,
                updatedAt: task.updatedAt ? task.updatedAt.toISOString() : null,
                completedAt: task.completedAt ? task.completedAt.toISOString() : null
            }))
        };

        // Write to file with pretty formatting
        fs.writeFileSync(DATA_FILE, JSON.stringify(dataToSave, null, 2), 'utf8');
    } catch (error) {
        console.error('❌ Error saving data:', error.message);
        throw new Error('Failed to save data to file');
    }
};

// ========================================
// 1. CRUD OPERATIONS (Task Management)
// ========================================

/**
 * 1-1: CREATE - Add new task
 * @param {string} title - Task title
 * @param {string} description - Task description
 * @param {string} dueDate - Due date
 * @param {string} priority - Priority (low, medium, high)
 * @param {string} category - Category (work, study, project, personal, health)
 * @param {string} status - Status (todo, in-progress, done)
 * @returns {Object} Created task
 */
const createTask = (
    title, 
    description = '', 
    dueDate = null, 
    priority = 'medium', 
    category = 'general', 
    status = 'todo'
) => {
    // Validation
    if (!title || title.trim() === '') {
        throw new Error('❌ Error: Task title is required');
    }

    const validPriorities = ['low', 'medium', 'high'];
    if (!validPriorities.includes(priority)) {
        throw new Error('❌ Error: Invalid priority. Use: low, medium, or high');
    }

    const validStatuses = ['todo', 'in-progress', 'done'];
    if (!validStatuses.includes(status)) {
        throw new Error('❌ Error: Invalid status. Use: todo, in-progress, or done');
    }

    const data = loadData();
    
    const task = {
        id: data.nextId++,
        title: title.trim(),
        description: description.trim(),
        dueDate: dueDate,
        priority: priority,
        category: category.trim(),
        status: status,
        createdAt: new Date(),
        updatedAt: new Date(),
        completedAt: null
    };

    data.tasks.push(task);
    saveData(data);
    return task;
};

/**
 * 1-2: READ - Get all tasks
 * @returns {Array} All tasks
 */
const getAllTasks = () => {
    const data = loadData();
    return [...data.tasks];
};

/**
 * 1-2: READ - Get task by ID
 * @param {number} id - Task ID
 * @returns {Object|undefined} Task object
 */
const getTaskById = (id) => {
    const data = loadData();
    return data.tasks.find(task => task.id === id);
};

/**
 * 1-3: UPDATE - Update task
 * @param {number} id - Task ID
 * @param {Object} updates - Updates to apply
 * @returns {Object} Updated task
 */
const updateTask = (id, updates) => {
    const data = loadData();
    const task = data.tasks.find(t => t.id === id);
    
    if (!task) {
        throw new Error(`❌ Error: Task with ID ${id} not found`);
    }

    // Validate updates
    if (updates.priority && !['low', 'medium', 'high'].includes(updates.priority)) {
        throw new Error('❌ Error: Invalid priority');
    }
    if (updates.status && !['todo', 'in-progress', 'done'].includes(updates.status)) {
        throw new Error('❌ Error: Invalid status');
    }

    // Apply updates
    Object.keys(updates).forEach(key => {
        if (key !== 'id' && key !== 'createdAt') {
            task[key] = updates[key];
        }
    });

    task.updatedAt = new Date();

    // Track completion time
    if (updates.status === 'done' && !task.completedAt) {
        task.completedAt = new Date();
    } else if (updates.status !== 'done') {
        task.completedAt = null;
    }

    saveData(data);
    return task;
};

/**
 * 1-4: DELETE - Delete task by ID
 * @param {number} id - Task ID
 * @returns {Object} Deleted task
 */
const deleteTask = (id) => {
    const data = loadData();
    const index = data.tasks.findIndex(task => task.id === id);
    
    if (index === -1) {
        throw new Error(`❌ Error: Task with ID ${id} not found`);
    }
    
    const deletedTask = data.tasks.splice(index, 1)[0];
    saveData(data);
    return deletedTask;
};

/**
 * 1-4: DELETE - Delete multiple tasks
 * @param {Array} ids - Array of task IDs
 * @returns {Array} Deleted tasks
 */
const deleteMultipleTasks = (ids) => {
    const deleted = [];
    ids.forEach(id => {
        try {
            deleted.push(deleteTask(id));
        } catch (e) {
            // Skip if task not found
        }
    });
    return deleted;
};

/**
 * 1-4: DELETE - Delete all completed tasks
 * @returns {Array} Deleted tasks
 */
const deleteCompletedTasks = () => {
    const data = loadData();
    const completedIds = data.tasks
        .filter(task => task.status === 'done')
        .map(task => task.id);
    return deleteMultipleTasks(completedIds);
};

// ========================================
// 2. STATUS MANAGEMENT
// ========================================

/**
 * Mark task as done
 * @param {number} id - Task ID
 * @returns {Object} Updated task
 */
const markAsDone = (id) => updateTask(id, { status: 'done' });

/**
 * Mark task as not done
 * @param {number} id - Task ID
 * @returns {Object} Updated task
 */
const markAsNotDone = (id) => updateTask(id, { status: 'todo' });

/**
 * Mark task as in progress
 * @param {number} id - Task ID
 * @returns {Object} Updated task
 */
const markAsInProgress = (id) => updateTask(id, { status: 'in-progress' });

/**
 * Get statistics - Number of completed and remaining tasks
 * @returns {Object} Statistics object
 */
const getStatistics = () => {
    const data = loadData();
    const total = data.tasks.length;
    const done = data.tasks.filter(t => t.status === 'done').length;
    const inProgress = data.tasks.filter(t => t.status === 'in-progress').length;
    const todo = data.tasks.filter(t => t.status === 'todo').length;
    const completionRate = total > 0 ? ((done / total) * 100).toFixed(2) : 0;

    return {
        total,
        done,
        inProgress,
        todo,
        completionRate: parseFloat(completionRate)
    };
};

/**
 * Group status change - Mark all tasks in a category as done
 * @param {string} category - Category name
 * @returns {number} Number of tasks marked as done
 */
const markCategoryAsDone = (category) => {
    const data = loadData();
    const tasksInCategory = data.tasks.filter(
        task => task.category.toLowerCase() === category.toLowerCase() && task.status !== 'done'
    );
    
    tasksInCategory.forEach(task => {
        markAsDone(task.id);
    });

    return tasksInCategory.length;
};

// ========================================
// 3. FILTER AND SEARCH
// ========================================

/**
 * Search tasks - Search by title, description, or category
 * @param {string} query - Search query
 * @returns {Array} Matching tasks
 */
const searchTasks = (query) => {
    const data = loadData();
    const lowerQuery = query.toLowerCase();
    return data.tasks.filter(task =>
        task.title.toLowerCase().includes(lowerQuery) ||
        task.description.toLowerCase().includes(lowerQuery) ||
        task.category.toLowerCase().includes(lowerQuery)
    );
};

/**
 * Filter by status
 * @param {string} status - Status to filter by
 * @returns {Array} Filtered tasks
 */
const filterByStatus = (status) => {
    if (!['todo', 'in-progress', 'done'].includes(status)) {
        throw new Error('❌ Error: Invalid status');
    }
    const data = loadData();
    return data.tasks.filter(task => task.status === status);
};

/**
 * Filter by priority - Show only high priority tasks
 * @param {string} priority - Priority to filter by
 * @returns {Array} Filtered tasks
 */
const filterByPriority = (priority) => {
    if (!['low', 'medium', 'high'].includes(priority)) {
        throw new Error('❌ Error: Invalid priority');
    }
    const data = loadData();
    return data.tasks.filter(task => task.priority === priority);
};

/**
 * Filter by category - Show only tasks related to specific category
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered tasks
 */
const filterByCategory = (category) => {
    const data = loadData();
    return data.tasks.filter(task =>
        task.category.toLowerCase() === category.toLowerCase()
    );
};

/**
 * Filter by date - Tasks for today or this week
 * @param {string} period - Period to filter by (today, week, overdue)
 * @returns {Array} Filtered tasks
 */
const filterByDate = (period) => {
    const data = loadData();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return data.tasks.filter(task => {
        if (!task.dueDate) return false;
        const dueDate = new Date(task.dueDate);
        
        if (period === 'today') {
            return dueDate.toDateString() === today.toDateString();
        } else if (period === 'week') {
            const weekLater = new Date(today);
            weekLater.setDate(today.getDate() + 7);
            return dueDate >= today && dueDate <= weekLater;
        } else if (period === 'overdue') {
            return dueDate < today && task.status !== 'done';
        }
        return false;
    });
};

// ========================================
// 4. SORTING
// ========================================

/**
 * Sort tasks - By date, priority, or alphabetically
 * @param {string} criteria - Sort criteria
 * @param {string} order - Sort order (asc, desc)
 * @returns {Array} Sorted tasks
 */
const sortTasks = (criteria = 'priority', order = 'desc') => {
    const data = loadData();
    const sorted = [...data.tasks];

    sorted.sort((a, b) => {
        let compareValue = 0;

        switch (criteria) {
            case 'priority':
                const priorityMap = { low: 1, medium: 2, high: 3 };
                compareValue = priorityMap[a.priority] - priorityMap[b.priority];
                break;

            case 'dueDate':
                const dateA = a.dueDate ? new Date(a.dueDate) : new Date('9999-12-31');
                const dateB = b.dueDate ? new Date(b.dueDate) : new Date('9999-12-31');
                compareValue = dateA - dateB;
                break;

            case 'title':
                compareValue = a.title.localeCompare(b.title);
                break;

            case 'category':
                compareValue = a.category.localeCompare(b.category);
                break;

            case 'status':
                const statusMap = { todo: 1, 'in-progress': 2, done: 3 };
                compareValue = statusMap[a.status] - statusMap[b.status];
                break;

            case 'created':
                compareValue = a.createdAt - b.createdAt;
                break;

            default:
                compareValue = 0;
        }

        return order === 'asc' ? compareValue : -compareValue;
    });

    return sorted;
};

// ========================================
// DISPLAY FUNCTIONS
// ========================================

/**
 * Display a single task
 * @param {Object} task - Task to display
 * @returns {string} Formatted task string
 */
const displayTask = (task) => {
    const statusIcon = {
        'todo': '⭕',
        'in-progress': '🔄',
        'done': '✅'
    };

    const priorityIcon = {
        'low': '🟢',
        'medium': '🟡',
        'high': '🔴'
    };

    let output = `${statusIcon[task.status]} [${task.id}] ${task.title}\n`;
    output += `   Category: ${task.category} | Priority: ${priorityIcon[task.priority]} ${task.priority}\n`;
    output += `   Status: ${task.status}`;
    
    if (task.dueDate) {
        output += ` | Due: ${task.dueDate}`;
    }
    
    output += '\n';

    if (task.description) {
        output += `   Description: ${task.description}\n`;
    }

    if (task.completedAt) {
        output += `   ✅ Completed at: ${task.completedAt.toLocaleString('en-US')}\n`;
    }

    return output;
};

/**
 * Display all tasks
 * @returns {string} Formatted tasks list
 */
const displayAllTasks = () => {
    const data = loadData();
    
    if (data.tasks.length === 0) {
        return '📭 No tasks available';
    }

    let output = '\n============================================================\n';
    output += `📋 All Tasks (${data.tasks.length} tasks)\n`;
    output += '============================================================\n';

    data.tasks.forEach(task => {
        output += '\n' + displayTask(task);
    });

    return output;
};

/**
 * Display statistics
 * @returns {string} Formatted statistics
 */
const displayStatistics = () => {
    const stats = getStatistics();
    let output = '📊 Task Statistics:\n';
    output += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n';
    output += `   Total tasks: ${stats.total}\n`;
    output += `   ✅ Completed: ${stats.done}\n`;
    output += `   🔄 In Progress: ${stats.inProgress}\n`;
    output += `   ⭕ To-Do: ${stats.todo}\n`;
    output += `   📈 Completion Rate: ${stats.completionRate}%\n`;
    output += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
    return output;
};

// ========================================
// EXPORTS
// ========================================

module.exports = {
    // CRUD Operations
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    deleteMultipleTasks,
    deleteCompletedTasks,
    
    // Status Management
    markAsDone,
    markAsNotDone,
    markAsInProgress,
    getStatistics,
    markCategoryAsDone,
    
    // Filter and Search
    searchTasks,
    filterByStatus,
    filterByPriority,
    filterByCategory,
    filterByDate,
    
    // Sorting
    sortTasks,
    
    // Display
    displayTask,
    displayAllTasks,
    displayStatistics
};
