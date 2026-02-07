// ========================================
// To-Do List Application
// ========================================

// DOM Element References
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const totalTasksElement = document.getElementById('totalTasks');
const completedTasksElement = document.getElementById('completedTasks');

// Tasks array - will be populated from localStorage or start empty
let tasks = [];

// ========================================
// Initialize Application
// ========================================

/**
 * Initialize the application on page load
 */
const init = () => {
    loadTasksFromStorage();
    renderTasks();
    updateStats();
    attachEventListeners();
};

// ========================================
// Event Listeners
// ========================================

/**
 * Attach all event listeners
 */
const attachEventListeners = () => {
    // Add task on button click
    addButton.addEventListener('click', handleAddTask);
    
    // Add task on Enter key press
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    });
};

// ========================================
// Task Management Functions
// ========================================

/**
 * Handle adding a new task
 */
const handleAddTask = () => {
    const taskText = taskInput.value.trim();
    
    // Validate input
    if (taskText === '') {
        // Add a subtle shake animation to indicate empty input
        taskInput.style.animation = 'shake 0.3s';
        setTimeout(() => {
            taskInput.style.animation = '';
        }, 300);
        taskInput.focus();
        return;
    }
    
    // Create new task object
    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    // Add to tasks array
    tasks.push(newTask);
    
    // Clear input field
    taskInput.value = '';
    taskInput.focus();
    
    // Update UI and storage
    saveTasksToStorage();
    renderTasks();
    updateStats();
};

/**
 * Toggle task completion status
 * @param {number} taskId - The ID of the task to toggle
 */
const toggleTaskCompletion = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
};

/**
 * Delete a task
 * @param {number} taskId - The ID of the task to delete
 */
const deleteTask = (taskId) => {
    // Filter out the task with the given ID
    tasks = tasks.filter(t => t.id !== taskId);
    
    // Update storage and UI
    saveTasksToStorage();
    renderTasks();
    updateStats();
};

// ========================================
// Rendering Functions
// ========================================

/**
 * Render all tasks to the DOM
 */
const renderTasks = () => {
    // Clear existing tasks
    taskList.innerHTML = '';
    
    // Check if there are any tasks
    if (tasks.length === 0) {
        emptyState.classList.add('show');
        return;
    }
    
    emptyState.classList.remove('show');
    
    // Render each task
    tasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
};

/**
 * Create a task element
 * @param {Object} task - Task object containing id, text, and completed status
 * @returns {HTMLElement} The created task list item
 */
const createTaskElement = (task) => {
    // Create list item
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.taskId = task.id;
    
    // Create task content span
    const taskContent = document.createElement('span');
    taskContent.className = 'task-content';
    taskContent.textContent = task.text;
    
    // Toggle completion on click
    taskContent.addEventListener('click', () => {
        toggleTaskCompletion(task.id);
    });
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
    
    // Delete task on click
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering task completion
        deleteTask(task.id);
    });
    
    // Append elements
    li.appendChild(taskContent);
    li.appendChild(deleteBtn);
    
    return li;
};

/**
 * Update task statistics display
 */
const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    totalTasksElement.textContent = `Total: ${total}`;
    completedTasksElement.textContent = `Completed: ${completed}`;
};

// ========================================
// LocalStorage Functions
// ========================================

/**
 * Save tasks to localStorage
 */
const saveTasksToStorage = () => {
    try {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
    }
};

/**
 * Load tasks from localStorage
 */
const loadTasksFromStorage = () => {
    try {
        const storedTasks = localStorage.getItem('todoTasks');
        if (storedTasks) {
            tasks = JSON.parse(storedTasks);
        }
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        tasks = []; // Reset to empty array if there's an error
    }
};

// ========================================
// Add shake animation to CSS dynamically
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// ========================================
// Initialize app when DOM is ready
// ========================================

// Check if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}