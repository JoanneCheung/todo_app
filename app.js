// State management
let todos = [];
let currentFilter = 'all';

// DOM elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');
const mainSection = document.getElementById('main-section');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed');

// Initialize app
function init() {
    loadTodos();
    renderTodos();
    updateUI();
    attachEventListeners();
}

// Event listeners
function attachEventListeners() {
    todoForm.addEventListener('submit', handleAddTodo);
    clearCompletedBtn.addEventListener('click', handleClearCompleted);
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilterChange);
    });
}

// Handle adding a new todo
function handleAddTodo(e) {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    
    if (text === '') {
        return;
    }
    
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(newTodo);
    saveTodos();
    renderTodos();
    updateUI();
    
    todoInput.value = '';
    todoInput.focus();
}

// Handle toggling todo completion
function handleToggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateUI();
    }
}

// Handle deleting a todo
function handleDeleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
    updateUI();
}

// Handle filter change
function handleFilterChange(e) {
    const filter = e.target.dataset.filter;
    currentFilter = filter;
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    renderTodos();
}

// Handle clearing completed todos
function handleClearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
    updateUI();
}

// Get filtered todos based on current filter
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

// Render todos to the DOM
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    todoList.innerHTML = '';
    
    filteredTodos.forEach(todo => {
        const li = createTodoElement(todo);
        todoList.appendChild(li);
    });
}

// Create a todo element
function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.dataset.id = todo.id;
    
    // Checkbox
    const checkbox = document.createElement('div');
    checkbox.className = 'todo-checkbox';
    checkbox.addEventListener('click', () => handleToggleTodo(todo.id));
    
    // Text
    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;
    
    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.addEventListener('click', () => handleDeleteTodo(todo.id));
    
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);
    
    return li;
}

// Update UI elements (count, visibility, etc.)
function updateUI() {
    const activeTodos = todos.filter(t => !t.completed);
    const completedTodos = todos.filter(t => t.completed);
    
    // Update count
    const count = activeTodos.length;
    todoCount.textContent = `${count} ${count === 1 ? 'item' : 'items'} left`;
    
    // Show/hide main section
    if (todos.length === 0) {
        mainSection.classList.remove('show');
    } else {
        mainSection.classList.add('show');
    }
    
    // Show/hide clear completed button
    if (completedTodos.length === 0) {
        clearCompletedBtn.classList.add('hidden');
    } else {
        clearCompletedBtn.classList.remove('hidden');
    }
}

// Local storage functions
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        try {
            todos = JSON.parse(savedTodos);
        } catch (error) {
            console.error('Error loading todos:', error);
            todos = [];
        }
    }
}

// Initialize the app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}