// ========================================
// TO-DO LIST APPLICATION - ARROW FUNCTION VERSION
// All functions converted to arrow functions
// ========================================

// Global state - Store all tasks and next ID
let tasks = [];
let nextId = 1;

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

    const task = {
        id: nextId++,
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

    tasks.push(task);
    return task;
};

/**
 * 1-2: READ - Get all tasks
 */
const getAllTasks = () => [...tasks];

/**
 * 1-2: READ - Get task by ID
 */
const getTaskById = (id) => tasks.find(task => task.id === id);

/**
 * 1-3: UPDATE - Update task
 */
const updateTask = (id, updates) => {
    const task = getTaskById(id);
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

    return task;
};

/**
 * 1-4: DELETE - Delete task by ID
 */
const deleteTask = (id) => {
    const index = tasks.findIndex(task => task.id === id);
    if (index === -1) {
        throw new Error(`❌ Error: Task with ID ${id} not found`);
    }
    return tasks.splice(index, 1)[0];
};

/**
 * 1-4: DELETE - Delete multiple tasks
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
 */
const deleteCompletedTasks = () => {
    const completedIds = tasks
        .filter(task => task.status === 'done')
        .map(task => task.id);
    return deleteMultipleTasks(completedIds);
};

// ========================================
// 2. STATUS MANAGEMENT
// ========================================

/**
 * Mark task as done
 */
const markAsDone = (id) => updateTask(id, { status: 'done' });

/**
 * Mark task as not done
 */
const markAsNotDone = (id) => updateTask(id, { status: 'todo' });

/**
 * Mark task as in progress
 */
const markAsInProgress = (id) => updateTask(id, { status: 'in-progress' });

/**
 * Get statistics - Number of completed and remaining tasks
 */
const getStatistics = () => {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const todo = tasks.filter(t => t.status === 'todo').length;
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
 */
const markCategoryAsDone = (category) => {
    const tasksInCategory = tasks.filter(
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
 */
const searchTasks = (query) => {
    const lowerQuery = query.toLowerCase();
    return tasks.filter(task =>
        task.title.toLowerCase().includes(lowerQuery) ||
        task.description.toLowerCase().includes(lowerQuery) ||
        task.category.toLowerCase().includes(lowerQuery)
    );
};

/**
 * Filter by status
 */
const filterByStatus = (status) => {
    if (!['todo', 'in-progress', 'done'].includes(status)) {
        throw new Error('❌ Error: Invalid status');
    }
    return tasks.filter(task => task.status === status);
};

/**
 * Filter by priority - Show only high priority tasks
 */
const filterByPriority = (priority) => {
    if (!['low', 'medium', 'high'].includes(priority)) {
        throw new Error('❌ Error: Invalid priority');
    }
    return tasks.filter(task => task.priority === priority);
};

/**
 * Filter by category - Show only tasks related to specific category
 */
const filterByCategory = (category) => 
    tasks.filter(task =>
        task.category.toLowerCase() === category.toLowerCase()
    );

/**
 * Filter by date - Tasks for today or this week
 */
const filterByDate = (period) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return tasks.filter(task => {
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
 */
const sortTasks = (criteria = 'priority', order = 'desc') => {
    const sorted = [...tasks];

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
 */
const displayAllTasks = () => {
    if (tasks.length === 0) {
        return '📭 No tasks available';
    }

    let output = '\n============================================================\n';
    output += `📋 All Tasks (${tasks.length} tasks)\n`;
    output += '============================================================\n';

    tasks.forEach(task => {
        output += '\n' + displayTask(task);
    });

    return output;
};

/**
 * Display statistics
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
// DEMO / TEST FUNCTION
// ========================================

const runDemo = () => {
    console.log('🎯 TO-DO LIST APPLICATION - ARROW FUNCTION VERSION');
    console.log('════════════════════════════════════════════════════════════\n');

    // Section 1: Create tasks
    console.log('📝 Section 1: Creating new tasks');
    console.log('────────────────────────────────────────────────────────────');
    
    createTask(
        'Complete JavaScript Project',
        'Implement To-Do List with all features',
        '2025-11-15',
        'high',
        'project',
        'todo'
    );

    createTask(
        'Read Book',
        'Read chapters 5 and 6',
        '2025-11-10',
        'medium',
        'study',
        'todo'
    );

    createTask(
        'Morning Exercise',
        'Run for 30 minutes in the park',
        '2025-10-31',
        'low',
        'health',
        'todo'
    );

    createTask(
        'Team Meeting',
        'Project coordination meeting',
        '2025-11-01',
        'high',
        'work',
        'todo'
    );

    createTask(
        'Grocery Shopping',
        'Shopping for next week',
        '2025-11-02',
        'medium',
        'personal',
        'todo'
    );

    console.log('✅ 5 tasks created successfully\n');

    // Display all tasks
    console.log(displayAllTasks());

    // Section 2: Statistics
    console.log('\n📊 Section 2: Task Statistics');
    console.log('────────────────────────────────────────────────────────────');
    console.log(displayStatistics());

    // Section 3: Update tasks
    console.log('\n\n✏️ Section 3: Updating tasks');
    console.log('────────────────────────────────────────────────────────────');
    
    markAsInProgress(1);
    console.log('✅ Task "Complete JavaScript Project" marked as in-progress');
    
    markAsDone(3);
    console.log('✅ Task "Morning Exercise" marked as done');
    
    updateTask(2, { priority: 'high', description: 'Read important chapters' });
    console.log('✅ Task "Read Book" updated');

    // Section 4: Search
    console.log('\n\n🔍 Section 4: Search tasks');
    console.log('────────────────────────────────────────────────────────────');
    const searchResults = searchTasks('project');
    console.log(`🔍 ${searchResults.length} task(s) found`);
    searchResults.forEach(task => console.log(displayTask(task)));

    // Section 5: Filter by priority
    console.log('\n🔴 Section 5: Filter high priority tasks');
    console.log('────────────────────────────────────────────────────────────');
    const highPriority = filterByPriority('high');
    console.log(`Found: ${highPriority.length} task(s)`);
    highPriority.forEach(task => console.log(displayTask(task)));

    // Section 6: Filter by status
    console.log('\n✅ Section 6: Filter completed tasks');
    console.log('────────────────────────────────────────────────────────────');
    const completed = filterByStatus('done');
    console.log(`Found: ${completed.length} task(s)`);
    completed.forEach(task => console.log(displayTask(task)));

    // Section 7: Filter by category
    console.log('\n📂 Section 7: Filter by "project" category');
    console.log('────────────────────────────────────────────────────────────');
    const projectTasks = filterByCategory('project');
    console.log(`Found: ${projectTasks.length} task(s)`);
    projectTasks.forEach(task => console.log(displayTask(task)));

    // Section 8: Sort by priority
    console.log('\n📋 Section 8: Sort by priority (descending)');
    console.log('────────────────────────────────────────────────────────────');
    const sortedByPriority = sortTasks('priority', 'desc').slice(0, 3);
    sortedByPriority.forEach(task => console.log(displayTask(task)));

    // Section 9: Sort by due date
    console.log('\n📅 Section 9: Sort by due date');
    console.log('────────────────────────────────────────────────────────────');
    const sortedByDate = sortTasks('dueDate', 'asc');
    sortedByDate.forEach(task => console.log(displayTask(task)));

    // Section 10: Group operation
    console.log('\n✅ Section 10: Mark all "health" category tasks as done');
    console.log('────────────────────────────────────────────────────────────');
    const markedCount = markCategoryAsDone('health');
    console.log(`⚠️ ${markedCount} task(s) marked as done`);

    // Section 11: Final statistics
    console.log('\n\n📊 Section 11: Final Statistics');
    console.log('────────────────────────────────────────────────────────────');
    console.log(displayStatistics());

    // Section 12: Delete completed tasks
    console.log('\n\n🗑️ Section 12: Delete completed tasks');
    console.log('────────────────────────────────────────────────────────────');
    const deleted = deleteCompletedTasks();
    console.log(`🗑️ ${deleted.length} task(s) deleted`);

    console.log(displayAllTasks());

    console.log('\n\n✨ End of demo');
    console.log('════════════════════════════════════════════════════════════');
};

// ========================================
// RUN THE DEMO
// ========================================

// Run demo automatically
runDemo();
