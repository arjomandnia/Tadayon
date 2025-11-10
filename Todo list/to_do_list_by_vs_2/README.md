# TaskFlow - Modern Task Manager

A sleek, dark-themed task management application with a professional sidebar layout inspired by modern productivity tools.

## 🎨 Design Features

### Visual Design
- 🌑 **Dark Theme** - Modern dark UI with carefully crafted color palette
- 🎯 **Sidebar Layout** - Professional left sidebar with filters and controls
- 📱 **Fully Responsive** - Seamless experience on desktop, tablet, and mobile
- ✨ **Smooth Animations** - Polished hover effects and transitions
- 🎭 **Modal Interface** - Clean modal for adding/editing tasks
- 🔔 **Toast Notifications** - Non-intrusive success/error messages

### Color Scheme
- **Background**: Deep black (#0f0f0f, #1a1a1a, #252525)
- **Primary Blue**: #3b82f6
- **Success Green**: #22c55e
- **Danger Red**: #ef4444
- **Warning Orange**: #f59e0b

## 🚀 Features

### Core Functionality
✅ **Create Tasks** - Add tasks with title, description, due date, priority, and category  
✏️ **Edit Tasks** - Update any task through modal interface  
✓ **Toggle Completion** - Mark tasks complete/incomplete with checkbox  
🗑️ **Delete Tasks** - Remove tasks with confirmation dialog  
💾 **Auto-Save** - All data persisted to localStorage  

### Advanced Features
🔍 **Smart Search** - Search by title, description, or category  
🎚️ **Multi-Filter System**:
  - Status (All / Pending / Completed)
  - Priority (All / Low / Medium / High)
  - Category (All / Personal / Work / Study / Project)

📊 **Flexible Sorting**:
  - Due Date (Newest/Oldest)
  - Priority Level
  - Alphabetical Order

📈 **Live Statistics**:
  - Total tasks count
  - Completed tasks (green)
  - Remaining tasks (red)

🔄 **Bulk Operations**:
  - Mark all tasks as complete
  - Delete all completed tasks

### Task Properties
- **Priority Badges**: Color-coded (Green=Low, Orange=Medium, Red=High)
- **Category Tags**: Visual category indicators
- **Due Date Tracking**: Automatic overdue detection with warning
- **Rich Descriptions**: Multi-line task descriptions
- **Status Indicators**: Visual completion state

## 📁 Project Structure

```
to_do_list_by_vs_2/
├── index.html          # Main HTML structure with sidebar layout
├── styles.css          # Dark theme CSS with modern design
├── script.js           # Application logic and state management
└── README.md          # This documentation
```

## 🎯 Getting Started

1. **Open the Application**
   - Open `index.html` in any modern web browser
   - No build process or dependencies required

2. **Add Your First Task**
   - Click "Add New Task" in the sidebar
   - Fill in the task details in the modal
   - Click "Add Task" to save

3. **Manage Tasks**
   - Check/uncheck to toggle completion
   - Hover over tasks to see Edit/Delete buttons
   - Use filters and search to organize your view

## 💻 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, flexbox, grid
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **LocalStorage API** - Client-side persistence

## 🎨 UI Components

### Sidebar (Left Panel)
- App logo and branding
- Add Task button (primary action)
- Filter dropdowns (Status, Priority, Category)
- Sort options
- Bulk action buttons

### Main Content Area
- Top statistics bar
- Search bar with icon
- Scrollable task list
- Empty state when no tasks

### Task Cards
- Checkbox for completion toggle
- Task title and badges
- Description (optional)
- Due date with overdue indicator
- Hover actions (Edit/Delete)

### Modal Dialog
- Add/Edit task form
- All task fields
- Save/Cancel buttons
- Overlay backdrop with blur effect

## 🔧 Customization

### Adding New Categories
Edit both the form and filter dropdowns in `index.html`:

```html
<!-- In modal form -->
<select id="taskCategory">
    <option value="personal">Personal</option>
    <option value="work">Work</option>
    <option value="study">Study</option>
    <option value="project">Project</option>
    <option value="custom">Custom</option> <!-- Add here -->
</select>

<!-- In sidebar filters -->
<select id="filterCategory">
    <!-- Add matching option -->
</select>
```

### Changing Colors
Modify CSS variables in `styles.css` (lines 8-30):

```css
:root {
    --bg-primary: #0f0f0f;        /* Main background */
    --blue-primary: #3b82f6;       /* Primary color */
    --success: #22c55e;            /* Success/Low priority */
    --danger: #ef4444;             /* Danger/High priority */
    /* ... more variables */
}
```

### Adjusting Sidebar Width
Change in `styles.css` (line 48):

```css
.sidebar {
    width: 360px; /* Change to desired width */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: Full sidebar + main content
- **Tablet** (< 968px): Narrower sidebar (280px)
- **Mobile** (< 768px): Sidebar stacks on top, 50vh max height
- **Small Mobile** (< 480px): Optimized spacing and layout

## ⌨️ Keyboard Shortcuts

- **Escape** - Close modal dialog
- **Enter** (in form) - Submit task

## 🔐 Data Storage

- Tasks stored in browser's localStorage
- Key: `taskflow_tasks`
- Counter key: `taskflow_counter`
- Data persists across sessions
- Private to each browser/device

## 🌟 Key Differences from Version 1

1. **Dark Theme** - Professional dark UI vs light theme
2. **Sidebar Layout** - Left sidebar vs stacked sections
3. **Compact Design** - More tasks visible at once
4. **Modern Aesthetics** - Cleaner, more minimalist design
5. **Better Hierarchy** - Clear visual separation of controls
6. **Improved UX** - Hover actions, better feedback

## 🐛 Browser Support

- ✅ Chrome 90+ (Recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Older browsers may have limited CSS support

## 🔮 Potential Enhancements

- [ ] Keyboard shortcuts for quick task creation
- [ ] Task categories with custom colors
- [ ] Task priority sorting by urgency
- [ ] Drag and drop task reordering
- [ ] Export/import functionality
- [ ] Task templates
- [ ] Recurring tasks
- [ ] Task notes/comments
- [ ] Attachments support
- [ ] Dark/Light theme toggle
- [ ] Multiple task lists/boards
- [ ] Collaboration features
- [ ] Cloud sync
- [ ] Mobile app version

## 📄 License

Open source - Free for personal and commercial use.

## 🎯 Design Inspiration

Interface inspired by modern productivity tools like Linear, Todoist, and Notion, with a focus on:
- Clean, distraction-free design
- Professional dark theme
- Efficient sidebar navigation
- Clear visual hierarchy
- Smooth interactions

---

**Start managing your tasks with style! ✨**
