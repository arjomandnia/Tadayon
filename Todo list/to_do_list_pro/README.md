# 📋 To-Do List Application - Professional Modular Version

A professional, well-structured To-Do List application built with **modular architecture** using Node.js and ES6+ arrow functions with **persistent JSON storage**.

---

## 🎯 Project Overview

This is a complete task management application with **persistent data storage** divided into two core modules:

1. **`to_do_utils.js`** - Business Logic & Data Layer (All Functions + Storage)
2. **`to_do_english.js`** - Application Layer (Main Program & Demo)
3. **`tasks_data.json`** - Persistent Storage (Auto-generated)

---

## 🏗️ Architecture

```
to_do_list_pro/
├── to_do_utils.js      # Business logic + data storage operations
├── to_do_english.js    # Main application file
├── tasks_data.json     # Persistent data storage (auto-generated)
├── package.json        # Project configuration (CommonJS module)
├── .gitignore          # Git ignore file
├── JS_VS_CJS_EXPLANATION.md  # Explanation of .js vs .cjs formats
└── README.md           # This file
```

### Module Dependencies

```
to_do_english.js
    ↓ imports
to_do_utils.js
    ↓ uses
tasks_data.json (file system)
```

---

## 📦 Module Descriptions

### 1️⃣ `to_do_utils.js` - Business Logic & Data Layer

**Purpose:** Contains all business logic, validation, data storage, and utility functions.

**Responsibilities:**
- Persistent JSON file storage (load/save operations)
- Task CRUD operations with validation
- Status management
- Search and filter operations
- Sorting algorithms
- Display formatting
- Error handling
- Date serialization/deserialization

**Key Function Categories:**

#### 📝 CRUD Operations

- `createTask()` - Create new task with validation
- `getAllTasks()` - Get all tasks
- `getTaskById()` - Get single task
- `updateTask()` - Update task with validation
- `deleteTask()` - Delete single task
- `deleteMultipleTasks()` - Delete multiple tasks
- `deleteCompletedTasks()` - Delete completed tasks

#### 📊 Status Management

- `markAsDone(id)` - Mark task as done
- `markAsNotDone(id)` - Mark task as not done
- `markAsInProgress(id)` - Mark task as in progress
- `getStatistics()` - Get task statistics
- `markCategoryAsDone(category)` - Mark category as done

#### 🔍 Filter & Search

- `searchTasks(query)` - Search by text
- `filterByStatus(status)` - Filter by status
- `filterByPriority(priority)` - Filter by priority
- `filterByCategory(category)` - Filter by category
- `filterByDate(period)` - Filter by date period

#### 🔤 Sorting

- `sortTasks(criteria, order)` - Sort by various criteria

#### 🎨 Display

- `displayTask(task)` - Format single task
- `displayAllTasks()` - Format all tasks
- `displayStatistics()` - Format statistics

**Storage Format:**

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Task Title",
      "description": "Description",
      "dueDate": "2025-11-15",
      "priority": "high",
      "category": "work",
      "status": "todo",
      "createdAt": "2025-11-01T10:30:00.000Z",
      "updatedAt": "2025-11-01T10:30:00.000Z",
      "completedAt": null
    }
  ],
  "nextId": 2
}
```

---

### 2️⃣ `to_do_english.js` - Application Layer

**Purpose:** Main program that uses utility functions to run the application.

**Responsibilities:**

- Import utility functions
- Run demo/test scenarios
- Demonstrate all features
- Act as entry point

**Features:**

- Creates sample tasks
- Demonstrates all CRUD operations
- Shows filtering, searching, sorting
- Displays statistics
- Clean, formatted output

---

## 🚀 How to Run

### Prerequisites

- Node.js installed (v12 or higher)

### Running the Application

```powershell
# Navigate to the project directory
cd "c:\Users\arjma\Desktop\Intelligent programing\Tadayon\Todo list\to_do_list_pro"

# Run the main application
node to_do_english.js
```

---

## 💻 Usage Examples

### As a Module (Import in Your Own Code)

```javascript
// Import the utilities module
const todoUtils = require('./to_do_utils.js');

// Create a new task
const task = todoUtils.createTask(
    'My Task',
    'Task description',
    '2025-11-15',
    'high',
    'work',
    'todo'
);

// Get all tasks
const allTasks = todoUtils.getAllTasks();

// Search tasks
const results = todoUtils.searchTasks('project');

// Filter by priority
const highPriority = todoUtils.filterByPriority('high');

// Sort tasks
const sorted = todoUtils.sortTasks('priority', 'desc');

// Display statistics
console.log(todoUtils.displayStatistics());
```

---

## 🎨 Features

### 💾 Persistent Storage

- **JSON file-based storage** - All tasks saved to `tasks_data.json`
- **Auto-save on every change** - Create, update, delete operations automatically save
- **Data survives restarts** - Tasks are preserved between application runs
- **Date serialization** - Properly handles Date objects in JSON format
- **Error handling** - Graceful handling of file read/write errors

### ✅ Complete CRUD Operations

- Create tasks with validation (saved to file)
- Read single or all tasks (loaded from file)
- Update any task field (saved to file)
- Delete single or multiple tasks (saved to file)

### 📊 Status Management

- Mark tasks as: todo, in-progress, done
- Track completion time
- Get task statistics
- Bulk status updates by category

### 🔍 Advanced Search & Filter

- Search by title, description, category
- Filter by status (todo, in-progress, done)
- Filter by priority (low, medium, high)
- Filter by category
- Filter by date (today, week, overdue)

### 🔤 Flexible Sorting

- Sort by priority
- Sort by due date
- Sort by title (alphabetical)
- Sort by category
- Sort by status
- Sort by creation date
- Ascending or descending order

### 🎯 Task Properties

- **ID**: Unique identifier (auto-generated)
- **Title**: Task name (required)
- **Description**: Detailed description
- **Due Date**: Deadline
- **Priority**: low, medium, high
- **Category**: work, study, project, personal, health, general
- **Status**: todo, in-progress, done
- **Created At**: Creation timestamp
- **Updated At**: Last update timestamp
- **Completed At**: Completion timestamp

---

## 📊 Sample Output

```text
🎯 TO-DO LIST APPLICATION - MODULAR VERSION
════════════════════════════════════════════════════════════

📝 Section 1: Creating new tasks
────────────────────────────────────────────────────────────
✅ 5 tasks created successfully

📋 All Tasks (5 tasks)

⭕ [1] Complete JavaScript Project
   Category: project | Priority: 🔴 high
   Status: todo | Due: 2025-11-15
   Description: Implement To-Do List with all features

📊 Task Statistics:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Total tasks: 5
   ✅ Completed: 0
   🔄 In Progress: 0
   ⭕ To-Do: 5
   📈 Completion Rate: 0%
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🎓 Benefits of Modular Architecture

### Separation of Concerns

- Business logic and data storage in one module
- Application logic separate and clean
- Easy to understand and navigate

### Maintainability

- Easy to locate and fix bugs
- Changes are isolated
- Clear code organization

### Reusability

- Utility functions can be used in multiple projects
- Can be easily adapted for web, API, or desktop interfaces

### Testability

- Each function can be tested independently
- Easy to write unit tests
- Clear input/output contracts

### Scalability

- Easy to add new features
- Ready for database integration
- Can be adapted for different platforms

---

## 🔧 Technical Details

### Programming Concepts Used

#### ES6+ Features

- Arrow functions (`=>`)
- Template literals (`` `${variable}` ``)
- Destructuring
- Spread operator (`...`)
- Default parameters
- `const` and `let`

#### File I/O Operations

- `fs.readFileSync()` - Synchronous file reading
- `fs.writeFileSync()` - Synchronous file writing
- `fs.existsSync()` - Check file existence
- JSON serialization/deserialization
- Date object handling in JSON
- Error handling for file operations

#### Array Methods

- `map()` - Transform arrays
- `filter()` - Filter arrays
- `find()` - Find element
- `findIndex()` - Find index
- `forEach()` - Iterate
- `sort()` - Sort arrays

#### Module System

- CommonJS (`require`, `module.exports`)
- Encapsulation

---

## 🌟 Advanced Features

### Error Handling

- Validation on task creation
- ID not found errors
- Invalid status/priority errors
- File I/O error handling
- JSON parse error handling
- Graceful fallback to initial data on errors
- Clear error messages

### Data Validation

- Required fields checking
- Enum validation (status, priority)
- Type checking
- Trim whitespace

### Smart Features

- Auto-generated IDs
- Timestamps (created, updated, completed)
- Completion rate calculation
- Overdue task detection
- Persistent storage across sessions

---

## 📝 API Reference

### Task Object Structure

```javascript
{
    id: 1,                              // Unique ID (auto-generated)
    title: "Task Title",                // Required
    description: "Description",         // Optional
    dueDate: "2025-11-15",             // Optional (ISO date string)
    priority: "high",                   // low, medium, high
    category: "work",                   // Any string
    status: "todo",                     // todo, in-progress, done
    createdAt: Date,                    // Auto-generated
    updatedAt: Date,                    // Auto-updated
    completedAt: Date | null            // Set when status = done
}
```

### Statistics Object Structure

```javascript
{
    total: 5,           // Total number of tasks
    done: 2,            // Completed tasks
    inProgress: 1,      // In-progress tasks
    todo: 2,            // Todo tasks
    completionRate: 40  // Percentage (0-100)
}
```

---

## 🚀 Future Enhancements

- [✅] ~~Add persistent storage (JSON file)~~ **COMPLETED**
- [ ] Add user authentication
- [ ] Add task attachments
- [ ] Add subtasks
- [ ] Add recurring tasks
- [ ] Add notifications/reminders
- [ ] Add task priority auto-adjustment
- [ ] Add export/import functionality (CSV, backup)
- [ ] Add RESTful API
- [ ] Add web interface
- [ ] Migrate to database (SQLite, MongoDB)

---

## 📚 Learning Outcomes

By studying this code, you'll learn:

1. ✅ Modular architecture design
2. ✅ JSON file-based persistent storage
3. ✅ File I/O operations in Node.js
4. ✅ Date serialization/deserialization
5. ✅ Arrow functions and ES6+ syntax
6. ✅ Array manipulation methods
7. ✅ Error handling best practices
8. ✅ Data validation
9. ✅ Module imports/exports (CommonJS)
10. ✅ Clean code principles

---

## 👨‍💻 Development Best Practices Used

- ✅ Clear function names
- ✅ Comprehensive comments
- ✅ JSDoc documentation
- ✅ Consistent formatting
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ Single Responsibility Principle
- ✅ Input validation
- ✅ Error handling
- ✅ Edge case handling

---
---

## 📄 License

Free to use for educational purposes.

---

## 🙏 Acknowledgments

Built as a demonstration of:

- Professional JavaScript development
- Modular architecture
- Clean code principles
- ES6+ best practices
- Persistent data storage

---

## 📞 Support

For questions or issues:

1. Check the code comments
2. Review this README
3. Experiment with the demo

---

## 📂 Data File Structure

The `tasks_data.json` file is automatically created in the same directory as the application files:

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Complete JavaScript Project",
      "description": "Implement To-Do List with all features",
      "dueDate": "2025-11-15",
      "priority": "high",
      "category": "project",
      "status": "in-progress",
      "createdAt": "2025-11-01T08:30:00.000Z",
      "updatedAt": "2025-11-01T09:15:00.000Z",
      "completedAt": null
    }
  ],
  "nextId": 2
}
```

**Features:**

- ✅ Pretty-formatted JSON (2-space indentation)
- ✅ ISO 8601 date format for timestamps
- ✅ Auto-incremented ID counter
- ✅ Human-readable and editable

---

**Version: 2.0.0 - Streamlined 3-File Architecture with Persistent JSON Storage**

*Last Updated: November 1, 2025*
