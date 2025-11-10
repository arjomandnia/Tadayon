// ========================================
// TO-DO LIST APPLICATION - MAIN PROGRAM
// Modular version with separate data and utility layers
// ========================================

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    deleteMultipleTasks,
    deleteCompletedTasks,
    markAsDone,
    markAsNotDone,
    markAsInProgress,
    getStatistics,
    markCategoryAsDone,
    searchTasks,
    filterByStatus,
    filterByPriority,
    filterByCategory,
    filterByDate,
    sortTasks,
    displayTask,
    displayAllTasks,
    displayStatistics
} = require('./to_do_utils.js');

// ========================================
// DEMO / TEST FUNCTION
// ========================================

const runDemo = () => {
    console.log('🎯 TO-DO LIST APPLICATION - MODULAR VERSION');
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
        '2025-11-01',
        'low',
        'health',
        'todo'
    );

    createTask(
        'Team Meeting',
        'Project coordination meeting',
        '2025-11-02',
        'high',
        'work',
        'todo'
    );

    createTask(
        'Grocery Shopping',
        'Shopping for next week',
        '2025-11-03',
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

// Export for use as a module
module.exports = {
    runDemo
};
