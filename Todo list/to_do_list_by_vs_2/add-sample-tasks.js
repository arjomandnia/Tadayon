// Sample tasks for testing TaskFlow application
// Open the browser console and paste this script to add 20 random tasks

const sampleTasks = [
    {
        title: "Complete project proposal",
        description: "Write and submit the Q4 project proposal to the management team",
        dueDate: "2025-11-10",
        priority: "high",
        category: "work",
        completed: false
    },
    {
        title: "Buy groceries",
        description: "Milk, bread, eggs, vegetables, and fruits",
        dueDate: "2025-11-06",
        priority: "medium",
        category: "personal",
        completed: false
    },
    {
        title: "Study JavaScript closures",
        description: "Review closure concepts and practice with examples from the textbook",
        dueDate: "2025-11-08",
        priority: "high",
        category: "study",
        completed: false
    },
    {
        title: "Call dentist for appointment",
        description: "Schedule routine checkup for next month",
        dueDate: "2025-11-07",
        priority: "medium",
        category: "personal",
        completed: true
    },
    {
        title: "Update project documentation",
        description: "Add API documentation and update README with new features",
        dueDate: "2025-11-12",
        priority: "high",
        category: "project",
        completed: false
    },
    {
        title: "Prepare presentation slides",
        description: "Create slides for Monday's team meeting on sprint retrospective",
        dueDate: "2025-11-09",
        priority: "high",
        category: "work",
        completed: false
    },
    {
        title: "Read 30 pages of 'Atomic Habits'",
        description: "Continue reading the book for personal development",
        dueDate: "2025-11-06",
        priority: "low",
        category: "personal",
        completed: true
    },
    {
        title: "Fix bug in user authentication",
        description: "Investigate and resolve the session timeout issue reported by users",
        dueDate: "2025-11-05",
        priority: "high",
        category: "project",
        completed: false
    },
    {
        title: "Organize desk workspace",
        description: "Clean up desk, organize cables, and file documents",
        dueDate: "2025-11-15",
        priority: "low",
        category: "personal",
        completed: false
    },
    {
        title: "Review pull requests",
        description: "Review 3 pending PRs from team members before EOD",
        dueDate: "2025-11-05",
        priority: "medium",
        category: "work",
        completed: true
    },
    {
        title: "Complete React tutorial chapter 5",
        description: "Learn about hooks and state management in React",
        dueDate: "2025-11-11",
        priority: "medium",
        category: "study",
        completed: false
    },
    {
        title: "Plan weekend trip",
        description: "Research destinations, book hotel, and create itinerary",
        dueDate: "2025-11-08",
        priority: "low",
        category: "personal",
        completed: false
    },
    {
        title: "Attend team standup meeting",
        description: "Daily standup at 9:30 AM - discuss progress and blockers",
        dueDate: "2025-11-05",
        priority: "medium",
        category: "work",
        completed: true
    },
    {
        title: "Refactor database queries",
        description: "Optimize slow queries in the user dashboard module",
        dueDate: "2025-11-13",
        priority: "medium",
        category: "project",
        completed: false
    },
    {
        title: "Practice Python exercises",
        description: "Complete 10 problems from LeetCode focusing on data structures",
        dueDate: "2025-11-07",
        priority: "high",
        category: "study",
        completed: false
    },
    {
        title: "Send birthday card to mom",
        description: "Don't forget mom's birthday next week!",
        dueDate: "2025-11-14",
        priority: "high",
        category: "personal",
        completed: false
    },
    {
        title: "Deploy staging environment",
        description: "Deploy latest changes to staging for QA testing",
        dueDate: "2025-11-06",
        priority: "high",
        category: "project",
        completed: false
    },
    {
        title: "Water plants",
        description: "Water all indoor plants and check soil moisture",
        dueDate: "2025-11-05",
        priority: "low",
        category: "personal",
        completed: true
    },
    {
        title: "Write unit tests",
        description: "Add unit tests for the new payment processing module",
        dueDate: "2025-11-10",
        priority: "high",
        category: "work",
        completed: false
    },
    {
        title: "Learn CSS Grid layout",
        description: "Watch tutorial series on CSS Grid and practice with examples",
        dueDate: "2025-11-09",
        priority: "medium",
        category: "study",
        completed: false
    }
];

// Generate tasks with proper IDs and timestamps
let taskIdCounter = 1;
const tasksToAdd = sampleTasks.map((task, index) => ({
    id: taskIdCounter++,
    ...task,
    createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() // Random date within last week
}));

// Save to localStorage
localStorage.setItem('taskflow_tasks', JSON.stringify(tasksToAdd));
localStorage.setItem('taskflow_counter', taskIdCounter);

console.log('✅ Successfully added 20 sample tasks!');
console.log('🔄 Please refresh the page to see the tasks.');
console.log(`📊 Tasks breakdown:
- High priority: ${tasksToAdd.filter(t => t.priority === 'high').length}
- Medium priority: ${tasksToAdd.filter(t => t.priority === 'medium').length}
- Low priority: ${tasksToAdd.filter(t => t.priority === 'low').length}
- Completed: ${tasksToAdd.filter(t => t.completed).length}
- Pending: ${tasksToAdd.filter(t => !t.completed).length}
`);

// Auto-reload after 1 second
setTimeout(() => {
    window.location.reload();
}, 1000);
