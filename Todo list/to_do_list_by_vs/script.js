// Task data storage
let tasks = [];
let taskIdCounter = 1;

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const filterStatus = document.getElementById('filterStatus');
const filterPriority = document.getElementById('filterPriority');
const filterCategory = document.getElementById('filterCategory');
const sortBy = document.getElementById('sortBy');
const markAllCompleted = document.getElementById('markAllCompleted');
const deleteCompleted = document.getElementById('deleteCompleted');
const completedCount = document.getElementById('completedCount');
const remainingCount = document.getElementById('remainingCount');

// Edit Modal Elements
const editModal = document.getElementById('editModal');
const editTaskForm = document.getElementById('editTaskForm');
const closeModal = document.querySelector('.close-modal');
const cancelEdit = document.getElementById('cancelEdit');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
    updateOverview();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Add task
    taskForm.addEventListener('submit', handleAddTask);

    // Search and filters
    searchInput.addEventListener('input', renderTasks);
    filterStatus.addEventListener('change', renderTasks);
    filterPriority.addEventListener('change', renderTasks);
    filterCategory.addEventListener('change', renderTasks);
    sortBy.addEventListener('change', renderTasks);

    // Bulk actions
    markAllCompleted.addEventListener('click', handleMarkAllCompleted);
    deleteCompleted.addEventListener('click', handleDeleteCompleted);

    // Edit modal
    closeModal.addEventListener('click', closeEditModal);
    cancelEdit.addEventListener('click', closeEditModal);
    editTaskForm.addEventListener('submit', handleEditTask);

    // Close modal on outside click
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeEditModal();
        }
    });
}

// Add new task
function handleAddTask(e) {
    e.preventDefault();

    const task = {
        id: taskIdCounter++,
        title: document.getElementById('taskTitle').value.trim(),
        description: document.getElementById('taskDescription').value.trim(),
        dueDate: document.getElementById('taskDueDate').value,
        priority: document.getElementById('taskPriority').value,
        category: document.getElementById('taskCategory').value,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasksToStorage();
    renderTasks();
    updateOverview();
    taskForm.reset();

    // Show success feedback
    showNotification('Task added successfully!');
}

// Render tasks
function renderTasks() {
    const filteredTasks = getFilteredAndSortedTasks();

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-state"><p>📋 No tasks found. Try adjusting your filters!</p></div>';
        return;
    }

    taskList.innerHTML = filteredTasks.map(task => createTaskHTML(task)).join('');

    // Add event listeners to task items
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleToggleTask);
    });

    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', handleEditButtonClick);
    });

    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', handleDeleteTask);
    });
}

// Create task HTML
function createTaskHTML(task) {
    const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

    return `
        <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            
            <div class="task-content">
                <div class="task-header">
                    <span class="task-title">${escapeHtml(task.title)}</span>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                    <span class="task-category">${task.category}</span>
                </div>
                
                ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
                
                <div class="task-meta">
                    <span>${isOverdue ? '⚠️ Overdue: ' : '📅 '}${dueDate}</span>
                </div>
            </div>

            <div class="task-actions">
                <button class="btn-edit" data-id="${task.id}">✏️ Edit</button>
                <button class="btn-delete" data-id="${task.id}">🗑️ Delete</button>
            </div>
        </div>
    `;
}

// Filter and sort tasks
function getFilteredAndSortedTasks() {
    let filtered = [...tasks];

    // Search filter
    const searchTerm = searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(task =>
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm)
        );
    }

    // Status filter
    const status = filterStatus.value;
    if (status === 'completed') {
        filtered = filtered.filter(task => task.completed);
    } else if (status === 'pending') {
        filtered = filtered.filter(task => !task.completed);
    }

    // Priority filter
    const priority = filterPriority.value;
    if (priority !== 'all') {
        filtered = filtered.filter(task => task.priority === priority);
    }

    // Category filter
    const category = filterCategory.value;
    if (category !== 'all') {
        filtered = filtered.filter(task => task.category === category);
    }

    // Sorting
    const sort = sortBy.value;
    filtered.sort((a, b) => {
        switch (sort) {
            case 'date-asc':
                return (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31');
            case 'date-desc':
                return (b.dueDate || '0000-01-01').localeCompare(a.dueDate || '0000-01-01');
            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            case 'alphabetical':
                return a.title.localeCompare(b.title);
            default:
                return 0;
        }
    });

    return filtered;
}

// Toggle task completion
function handleToggleTask(e) {
    const taskId = parseInt(e.target.closest('.task-item').dataset.id);
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
        task.completed = e.target.checked;
        saveTasksToStorage();
        renderTasks();
        updateOverview();
    }
}

// Edit task - open modal
function handleEditButtonClick(e) {
    const taskId = parseInt(e.target.dataset.id);
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
        document.getElementById('editTaskId').value = task.id;
        document.getElementById('editTaskTitle').value = task.title;
        document.getElementById('editTaskDescription').value = task.description;
        document.getElementById('editTaskDueDate').value = task.dueDate;
        document.getElementById('editTaskPriority').value = task.priority;
        document.getElementById('editTaskCategory').value = task.category;
        
        editModal.classList.add('active');
    }
}

// Edit task - save changes
function handleEditTask(e) {
    e.preventDefault();

    const taskId = parseInt(document.getElementById('editTaskId').value);
    const task = tasks.find(t => t.id === taskId);

    if (task) {
        task.title = document.getElementById('editTaskTitle').value.trim();
        task.description = document.getElementById('editTaskDescription').value.trim();
        task.dueDate = document.getElementById('editTaskDueDate').value;
        task.priority = document.getElementById('editTaskPriority').value;
        task.category = document.getElementById('editTaskCategory').value;

        saveTasksToStorage();
        renderTasks();
        closeEditModal();
        showNotification('Task updated successfully!');
    }
}

// Close edit modal
function closeEditModal() {
    editModal.classList.remove('active');
    editTaskForm.reset();
}

// Delete task
function handleDeleteTask(e) {
    const taskId = parseInt(e.target.dataset.id);
    
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasksToStorage();
        renderTasks();
        updateOverview();
        showNotification('Task deleted successfully!');
    }
}

// Mark all tasks as completed
function handleMarkAllCompleted() {
    if (tasks.length === 0) return;

    if (confirm('Mark all tasks as completed?')) {
        tasks.forEach(task => task.completed = true);
        saveTasksToStorage();
        renderTasks();
        updateOverview();
        showNotification('All tasks marked as completed!');
    }
}

// Delete all completed tasks
function handleDeleteCompleted() {
    const completedTasks = tasks.filter(t => t.completed);
    
    if (completedTasks.length === 0) {
        alert('No completed tasks to delete.');
        return;
    }

    if (confirm(`Delete ${completedTasks.length} completed task(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasksToStorage();
        renderTasks();
        updateOverview();
        showNotification('Completed tasks deleted!');
    }
}

// Update overview counts
function updateOverview() {
    const completed = tasks.filter(t => t.completed).length;
    const remaining = tasks.filter(t => !t.completed).length;
    
    completedCount.textContent = completed;
    remainingCount.textContent = remaining;
}

// Local Storage
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('taskIdCounter', taskIdCounter);
}

function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('tasks');
    const storedCounter = localStorage.getItem('taskIdCounter');
    
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    
    if (storedCounter) {
        taskIdCounter = parseInt(storedCounter);
    }
}

// Utility functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message) {
    // Simple notification (you can enhance this with a toast library)
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
