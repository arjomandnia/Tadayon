// Task Management State
let tasks = [];
let taskIdCounter = 1;
let editingTaskId = null;

// DOM Elements
const elements = {
    // Sidebar
    filterStatus: document.getElementById('filterStatus'),
    filterPriority: document.getElementById('filterPriority'),
    filterCategory: document.getElementById('filterCategory'),
    sortBy: document.getElementById('sortBy'),
    markAllCompleted: document.getElementById('markAllCompleted'),
    deleteCompleted: document.getElementById('deleteCompleted'),
    
    // Main Content
    searchInput: document.getElementById('searchInput'),
    taskList: document.getElementById('taskList'),
    totalCount: document.getElementById('totalCount'),
    completedCount: document.getElementById('completedCount'),
    remainingCount: document.getElementById('remainingCount'),
    
    // Modal
    taskModal: document.getElementById('taskModal'),
    modalTitle: document.getElementById('modalTitle'),
    taskForm: document.getElementById('taskForm'),
    taskId: document.getElementById('taskId'),
    taskTitle: document.getElementById('taskTitle'),
    taskDescription: document.getElementById('taskDescription'),
    taskDueDate: document.getElementById('taskDueDate'),
    taskPriority: document.getElementById('taskPriority'),
    taskCategory: document.getElementById('taskCategory'),
    submitText: document.getElementById('submitText'),
    
    // Buttons
    openAddTaskModal: document.getElementById('openAddTaskModal'),
    addFirstTask: document.getElementById('addFirstTask'),
    closeModal: document.getElementById('closeModal'),
    cancelModal: document.getElementById('cancelModal')
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
    updateStats();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Modal controls
    elements.openAddTaskModal.addEventListener('click', () => openModal());
    elements.addFirstTask.addEventListener('click', () => openModal());
    elements.closeModal.addEventListener('click', closeModal);
    elements.cancelModal.addEventListener('click', closeModal);
    
    // Task form
    elements.taskForm.addEventListener('submit', handleSubmitTask);
    
    // Filters and search
    elements.searchInput.addEventListener('input', renderTasks);
    elements.filterStatus.addEventListener('change', renderTasks);
    elements.filterPriority.addEventListener('change', renderTasks);
    elements.filterCategory.addEventListener('change', renderTasks);
    elements.sortBy.addEventListener('change', renderTasks);
    
    // Bulk actions
    elements.markAllCompleted.addEventListener('click', handleMarkAllCompleted);
    elements.deleteCompleted.addEventListener('click', handleDeleteCompleted);
    
    // Close modal on overlay click
    elements.taskModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.taskModal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Modal Functions
function openModal(taskId = null) {
    editingTaskId = taskId;
    
    if (taskId) {
        // Edit mode
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            elements.modalTitle.textContent = 'Edit Task';
            elements.submitText.textContent = 'Save Changes';
            elements.taskId.value = task.id;
            elements.taskTitle.value = task.title;
            elements.taskDescription.value = task.description;
            elements.taskDueDate.value = task.dueDate;
            elements.taskPriority.value = task.priority;
            elements.taskCategory.value = task.category;
        }
    } else {
        // Add mode
        elements.modalTitle.textContent = 'Add New Task';
        elements.submitText.textContent = 'Add Task';
        elements.taskForm.reset();
        elements.taskId.value = '';
    }
    
    elements.taskModal.classList.add('active');
    elements.taskTitle.focus();
}

function closeModal() {
    elements.taskModal.classList.remove('active');
    elements.taskForm.reset();
    editingTaskId = null;
}

// Task CRUD Operations
function handleSubmitTask(e) {
    e.preventDefault();
    
    const taskData = {
        title: elements.taskTitle.value.trim(),
        description: elements.taskDescription.value.trim(),
        dueDate: elements.taskDueDate.value,
        priority: elements.taskPriority.value,
        category: elements.taskCategory.value
    };
    
    if (editingTaskId) {
        // Update existing task
        const task = tasks.find(t => t.id === editingTaskId);
        if (task) {
            Object.assign(task, taskData);
            showNotification('Task updated successfully!', 'success');
        }
    } else {
        // Create new task
        const newTask = {
            id: taskIdCounter++,
            ...taskData,
            completed: false,
            createdAt: new Date().toISOString()
        };
        tasks.push(newTask);
        showNotification('Task added successfully!', 'success');
    }
    
    saveTasksToStorage();
    renderTasks();
    updateStats();
    closeModal();
}

function handleToggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function handleDeleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasksToStorage();
        renderTasks();
        updateStats();
        showNotification('Task deleted successfully!', 'success');
    }
}

function handleMarkAllCompleted() {
    if (tasks.length === 0) return;
    
    if (confirm('Mark all tasks as completed?')) {
        tasks.forEach(task => task.completed = true);
        saveTasksToStorage();
        renderTasks();
        updateStats();
        showNotification('All tasks marked as completed!', 'success');
    }
}

function handleDeleteCompleted() {
    const completedTasks = tasks.filter(t => t.completed);
    
    if (completedTasks.length === 0) {
        showNotification('No completed tasks to delete.', 'info');
        return;
    }
    
    if (confirm(`Delete ${completedTasks.length} completed task(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasksToStorage();
        renderTasks();
        updateStats();
        showNotification('Completed tasks deleted!', 'success');
    }
}

// Render Functions
function renderTasks() {
    const filteredTasks = getFilteredAndSortedTasks();
    
    if (filteredTasks.length === 0) {
        elements.taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h2 class="empty-title">No tasks found</h2>
                <p class="empty-text">Get started by creating your first task or adjust your filters.</p>
                <button class="btn-primary" id="addFirstTask">Add Your First Task</button>
            </div>
        `;
        
        // Re-attach event listener for the dynamically created button
        const addFirstTaskBtn = document.getElementById('addFirstTask');
        if (addFirstTaskBtn) {
            addFirstTaskBtn.addEventListener('click', () => openModal());
        }
        return;
    }
    
    elements.taskList.innerHTML = filteredTasks.map(task => createTaskHTML(task)).join('');
    
    // Attach event listeners to task items
    attachTaskEventListeners();
}

function createTaskHTML(task) {
    const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }) : 'No due date';
    
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
    
    return `
        <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <div class="task-checkbox-wrapper">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    data-id="${task.id}"
                >
            </div>
            
            <div class="task-content">
                <div class="task-header">
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <div class="task-badges">
                        <span class="task-badge badge-priority ${task.priority}">${task.priority}</span>
                        <span class="task-badge badge-category">${task.category}</span>
                    </div>
                </div>
                
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                
                <div class="task-footer">
                    <div class="task-meta">
                        <span class="task-meta-item ${isOverdue ? 'overdue' : ''}">
                            ${isOverdue ? '⚠️ Overdue: ' : '📅 '}${dueDate}
                        </span>
                    </div>
                    
                    <div class="task-actions">
                        <button class="task-action-btn edit" data-id="${task.id}">
                            ✏️ Edit
                        </button>
                        <button class="task-action-btn delete" data-id="${task.id}">
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function attachTaskEventListeners() {
    // Checkboxes
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            const taskId = parseInt(e.target.dataset.id);
            handleToggleTask(taskId);
        });
    });
    
    // Edit buttons
    document.querySelectorAll('.task-action-btn.edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const taskId = parseInt(e.target.dataset.id);
            openModal(taskId);
        });
    });
    
    // Delete buttons
    document.querySelectorAll('.task-action-btn.delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const taskId = parseInt(e.target.dataset.id);
            handleDeleteTask(taskId);
        });
    });
}

// Filter and Sort
function getFilteredAndSortedTasks() {
    let filtered = [...tasks];
    
    // Search filter
    const searchTerm = elements.searchInput.value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(task =>
            task.title.toLowerCase().includes(searchTerm) ||
            task.description.toLowerCase().includes(searchTerm) ||
            task.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Status filter
    const status = elements.filterStatus.value;
    if (status === 'completed') {
        filtered = filtered.filter(task => task.completed);
    } else if (status === 'pending') {
        filtered = filtered.filter(task => !task.completed);
    }
    
    // Priority filter
    const priority = elements.filterPriority.value;
    if (priority !== 'all') {
        filtered = filtered.filter(task => task.priority === priority);
    }
    
    // Category filter
    const category = elements.filterCategory.value;
    if (category !== 'all') {
        filtered = filtered.filter(task => task.category === category);
    }
    
    // Sorting
    const sort = elements.sortBy.value;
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

// Update Statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const remaining = tasks.filter(t => !t.completed).length;
    
    elements.totalCount.textContent = total;
    elements.completedCount.textContent = completed;
    elements.remainingCount.textContent = remaining;
}

// Local Storage
function saveTasksToStorage() {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
    localStorage.setItem('taskflow_counter', taskIdCounter);
}

function loadTasksFromStorage() {
    const storedTasks = localStorage.getItem('taskflow_tasks');
    const storedCounter = localStorage.getItem('taskflow_counter');
    
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    
    if (storedCounter) {
        taskIdCounter = parseInt(storedCounter);
    }
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, type = 'success') {
    const colors = {
        success: '#22c55e',
        error: '#ef4444',
        info: '#3b82f6'
    };
    
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        background: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        z-index: 10000;
        font-size: 14px;
        font-weight: 500;
        animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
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
