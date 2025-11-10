# To-Do List Application - Simple Version

A complete JavaScript To-Do List application implementing all required features from the project requirements.

## 📋 Features

### 1. Task Management (CRUD Operations)

#### 1-1: Create Task
Add new tasks with details including:
- Title
- Description
- Due date
- Priority (low, medium, high)
- Category (work, study, project, personal, health)
- Status (todo, in-progress, done)

#### 1-2: Read/Display Tasks
Display task list:
- All tasks
- Filter by status (done/not done)
- Filter by priority or category
- Sort by due date or priority

#### 1-3: Update Task
Change task details (title, description, priority, or status).

#### 1-4: Delete Task
Delete one task or a group of tasks (e.g., all completed tasks).

---

### 2. Status Management

- Mark task as done or not done
- Display count of completed and remaining tasks
- Group status change (e.g., mark all tasks in a category as done)

---

### 3. Filter and Search

**Search Tasks:** Search by title, description, or category

**Filter:** Display tasks based on criteria:
- Priority (e.g., only high priority tasks)
- Category (e.g., only project-related tasks)
- Date (e.g., tasks for today or this week)

---

### 4. Sorting

Sort tasks by date, priority, or alphabetically.

---

## 🚀 How to Run

### Prerequisites
- Node.js installed

### Run the Application

```bash
# Navigate to project directory
cd "c:\Users\arjma\Desktop\Intelligent programing\Tadayon\Todo list\To_do simple version"

# Run the application
node To_do_list_simple_version.js
```

---

## 💻 Usage Examples

### Create a New Task

```javascript
const todoList = new TodoList();

todoList.createTask(
    'Task Title',              // Title (required)
    'Full description',        // Description (optional)
    '2025-11-15',             // Due date (optional)
    'high',                   // Priority: low, medium, high
    'project',                // Category (optional)
    'todo'                    // Status: todo, in-progress, done
);
```

### Display All Tasks

```javascript
console.log(todoList.displayAllTasks());
```

### Search Tasks

```javascript
const results = todoList.searchTasks('project');
console.log(results);
```

### Filter by Priority

```javascript
const highPriority = todoList.filterByPriority('high');
console.log(highPriority);
```

### Filter by Status

```javascript
const doneTasks = todoList.filterByStatus('done');
console.log(doneTasks);
```

### Sort Tasks

```javascript
// Sort by priority (descending)
const sorted = todoList.sortTasks('priority', 'desc');

// Sort by date (ascending)
const sorted = todoList.sortTasks('dueDate', 'asc');
```

### Update Task

```javascript
todoList.updateTask(1, {
    priority: 'high',
    description: 'New description',
    status: 'in-progress'
});
```

### Mark Status

```javascript
// Mark as done
todoList.markAsDone(1);

// Mark as in progress
todoList.markAsInProgress(1);

// Mark as not done
todoList.markAsNotDone(1);
```

### Delete Tasks

```javascript
// Delete one task
todoList.deleteTask(1);

// Delete all completed tasks
todoList.deleteCompletedTasks();

// Delete multiple tasks
todoList.deleteMultipleTasks([1, 2, 3]);
```

### Display Statistics

```javascript
console.log(todoList.displayStatistics());
```

---

## 📊 Sample Output

```
🎯 TO-DO LIST APPLICATION - SIMPLE VERSION
════════════════════════════════════════════════════════════

📝 Section 1: Creating new tasks
────────────────────────────────────────────────────────────
✅ 5 tasks created successfully

============================================================
📋 All Tasks (5 tasks)
============================================================

⭕ [1] Complete JavaScript Project
   Category: project | Priority: 🔴 high
   Status: todo | Due: 2025-11-15
   Description: Implement To-Do List with all features

📊 Task Statistics:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Total tasks: 5
   ✅ Completed: 1
   🔄 In Progress: 1
   ⭕ To-Do: 3
   📈 Completion Rate: 20.00%
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🔧 Complete API

### Creation and Management
- `createTask()` - Create new task
- `getAllTasks()` - Get all tasks
- `getTaskById()` - Get specific task
- `updateTask()` - Update task
- `deleteTask()` - Delete one task
- `deleteMultipleTasks()` - Delete multiple tasks
- `deleteCompletedTasks()` - Delete completed tasks

### Status Management
- `markAsDone()` - Mark as done
- `markAsNotDone()` - Mark as not done
- `markAsInProgress()` - Mark as in progress
- `getStatistics()` - Get statistics
- `markCategoryAsDone()` - Group marking

### Search and Filter
- `searchTasks()` - Search tasks
- `filterByStatus()` - Filter by status
- `filterByPriority()` - Filter by priority
- `filterByCategory()` - Filter by category
- `filterByDate()` - Filter by date

### Sorting
- `sortTasks()` - Sort tasks

### Display
- `displayTask()` - Display one task
- `displayAllTasks()` - Display all tasks
- `displayStatistics()` - Display statistics

---

## 📋 Requirements Checklist

✅ All project requirements implemented:

### 1. Task Management (CRUD)
- ✅ Create task with all details
- ✅ Display task list
- ✅ Edit task
- ✅ Delete task

### 2. Status Management
- ✅ Mark done/not done
- ✅ Display statistics
- ✅ Group status change

### 3. Filter and Search
- ✅ Search in title, description, and category
- ✅ Filter by priority
- ✅ Filter by category
- ✅ Filter by date

### 4. Sorting
- ✅ Sort by date
- ✅ Sort by priority
- ✅ Sort alphabetically

---

## 🎓 Technologies Used

- **JavaScript ES6+**
  - Classes and OOP
  - Arrow Functions
  - Template Literals
  - Destructuring
  - Spread Operator
  - Array Methods (map, filter, find, sort)

---

## 🌟 Key Features

### 🎯 Smart Management
- Unique ID for each task
- Creation and update timestamps
- Completion time tracking

### 📊 Reporting
- Complete task statistics
- Completion percentage
- Overdue task identification

### 🔍 Advanced Search
- Search multiple fields simultaneously
- Case-insensitive search
- Result count display

### 🎨 UI/UX
- Emoji icons for visual display
- Beautiful formatting
- Clear and user-friendly messages

---

## 📝 Translation Notes

All Persian instructions from the requirements document have been translated to English:

- **مدیریت وظایف** → Task Management
- **ایجاد وظیفه** → Create Task
- **خواندن/نمایش** → Read/Display
- **ویرایش** → Update
- **حذف** → Delete
- **وضعیت** → Status
- **اولویت** → Priority
- **دسته‌بندی** → Category
- **جستجو** → Search
- **فیلتر** → Filter
- **مرتب‌سازی** → Sorting

---

## ✨ Success!

This application is a complete and professional To-Do List that covers all project requirements and is implemented with modern JavaScript techniques and best practices.

**Good luck! 🚀**
