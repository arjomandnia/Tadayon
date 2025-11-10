# Modern To-Do List Web Application

A clean, modern, and fully functional to-do list application built with vanilla HTML, CSS, and JavaScript.

## 🎯 Features

### Core Functionality
- ✅ **Add Tasks** - Create tasks with title, description, due date, priority, and category
- ✏️ **Edit Tasks** - Modify existing tasks through an intuitive modal interface
- 🗑️ **Delete Tasks** - Remove individual tasks with confirmation
- ✓ **Toggle Completion** - Mark tasks as complete/incomplete with a checkbox
- 💾 **Persistent Storage** - All tasks saved to browser's localStorage

### Advanced Features
- 🔍 **Search** - Real-time search through task titles and descriptions
- 🎚️ **Filtering**
  - By status (All / Completed / Pending)
  - By priority (All / Low / Medium / High)
  - By category (All / Personal / Work / Study / Project)
- 📊 **Sorting**
  - By due date (ascending/descending)
  - By priority level
  - Alphabetically by title
- 📈 **Task Overview** - Live count of completed and remaining tasks
- 🔄 **Bulk Actions**
  - Mark all tasks as completed
  - Delete all completed tasks

### Design Features
- 🎨 Modern gradient UI with purple theme
- 🎯 Color-coded priorities:
  - 🟢 Low (Green)
  - 🟡 Medium (Yellow)
  - 🔴 High (Red)
- ⚠️ Overdue task indicators
- 📱 Fully responsive design (Desktop, Tablet, Mobile)
- ✨ Smooth animations and transitions
- 🎭 Modal-based task editing
- 💬 Toast notifications for user actions

## 📁 File Structure

```
to_do_list_by_vs/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Application logic and functionality
└── README.md          # This file
```

## 🚀 Getting Started

1. **Open the application**
   - Simply open `index.html` in any modern web browser
   - No installation or build process required

2. **Add your first task**
   - Fill in the task form at the top
   - Click "Add Task" button

3. **Manage your tasks**
   - Check the checkbox to mark tasks complete
   - Click "Edit" to modify a task
   - Click "Delete" to remove a task
   - Use filters and search to organize your view

## 💻 Technical Details

### Technologies Used
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with flexbox, gradients, and animations
- **Vanilla JavaScript** - No frameworks or libraries required

### Browser Compatibility
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11 (not supported - requires modern browser)

### Local Storage
Tasks are automatically saved to browser's localStorage:
- Persists across page refreshes
- Unique to each browser/device
- No server or database required

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (Full layout)
- **Tablet**: 768px - 1199px (Adjusted layout)
- **Mobile**: < 768px (Stacked layout)
- **Small Mobile**: < 480px (Optimized for small screens)

## 🎨 Color Scheme

- **Primary Gradient**: Purple (#667eea) to Deep Purple (#764ba2)
- **Background**: White (#ffffff)
- **Text**: Dark Gray (#333)
- **Borders**: Light Gray (#e0e0e0)
- **Priority Colors**:
  - Low: Green (#d4edda)
  - Medium: Yellow (#fff3cd)
  - High: Red (#f8d7da)

## 📋 Task Properties

Each task contains:
- **Title** (required) - Main task description
- **Description** (optional) - Additional details
- **Due Date** (optional) - Deadline for the task
- **Priority** - Low, Medium, or High
- **Category** - Personal, Work, Study, or Project
- **Status** - Completed or Pending
- **Created Date** - Automatically tracked

## 🔧 Customization

### Adding New Categories
Edit the category dropdown in `index.html` (lines 47-52):
```html
<select id="taskCategory">
    <option value="personal">Personal</option>
    <option value="work">Work</option>
    <option value="study">Study</option>
    <option value="project">Project</option>
    <!-- Add your custom category here -->
</select>
```

### Changing Colors
Modify CSS variables in `styles.css`:
- Header gradient: line 18-19
- Priority colors: lines 356-368
- Button colors: lines 136-166

## 🐛 Known Limitations

- Tasks are stored locally (not synced across devices)
- No user authentication or multi-user support
- Maximum storage depends on browser localStorage limits
- No recurring task functionality
- No task attachments or file uploads

## 🔮 Future Enhancements

Potential features to add:
- [ ] Dark mode toggle
- [ ] Task tags/labels
- [ ] Drag and drop reordering
- [ ] Export tasks to CSV/JSON
- [ ] Import tasks from file
- [ ] Task reminders/notifications
- [ ] Subtasks/checklist items
- [ ] Task statistics and analytics
- [ ] Cloud sync capability
- [ ] Collaboration features

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created as a demonstration of modern web development practices using vanilla JavaScript.

---

**Enjoy organizing your tasks! 📝✨**
