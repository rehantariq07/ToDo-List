var todoInput = document.getElementById('todoInput');
var addBtn = document.getElementById('addBtn');
var todoList = document.getElementById('todoList');
var clearAllBtn = document.getElementById('clearAllBtn');

// Load todos from localStorage
var todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
  clearAllBtn.disabled = todos.length === 0;
}

function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    todoList.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-list-ul fa-3x" style="opacity:0.3; margin-bottom:1rem;"></i><br>
        Your todo list is empty!<br>
        Add some tasks to get started ✍️
      </div>
    `;
    return;
  }

  for (var i = 0; i < todos.length; i++) {
    var todo = todos[i];
    var li = document.createElement('div');
    li.className = 'todo-item';
    li.dataset.index = i;

    li.innerHTML = `
      ${todo.isEditing 
        ? `<input type="text" class="edit-input" value="${todo.text}" autofocus>`
        : `<span class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</span>`
      }
      
      <div class="actions">
        ${todo.isEditing 
          ? `<button class="action-btn check" title="Save"><i class="fas fa-check"></i></button>`
          : `
            <button class="action-btn check" title="Toggle complete">
              <i class="fas ${todo.completed ? 'fa-undo' : 'fa-check'}"></i>
            </button>
            <button class="action-btn edit" title="Edit">
              <i class="fas fa-edit"></i>
            </button>
          `
        }
        <button class="action-btn delete" title="Delete">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    `;

    todoList.appendChild(li);
  }
}

function addTodo() {
  var text = todoInput.value.trim();
  
  if (text === '') {
    todoInput.style.borderColor = '#f56565';
    setTimeout(function() {
      todoInput.style.borderColor = '#ddd';
    }, 1500);
    return;
  }

  todos.push({
    text: text,
    completed: false,
    isEditing: false
  });

  todoInput.value = '';
  saveTodos();
  renderTodos();
}

function handleActions(e) {
  var item = e.target.closest('.todo-item');
  if (!item) return;

  var index = parseInt(item.dataset.index);
  var todo = todos[index];

  // Delete
  if (e.target.closest('.delete')) {
    todos.splice(index, 1);
  }
  // Toggle complete
  else if (e.target.closest('.check') && !todo.isEditing) {
    todo.completed = !todo.completed;
  }
  // Enter edit mode
  else if (e.target.closest('.edit')) {
    todo.isEditing = true;
  }
  // Save edited text
  else if (e.target.closest('.check') && todo.isEditing) {
    var editInput = item.querySelector('.edit-input');
    var newText = editInput.value.trim();
    
    if (newText !== '') {
      todo.text = newText;
    }
    todo.isEditing = false;
  }

  saveTodos();
  renderTodos();
}

// Event Listeners
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTodo();
  }
});

todoList.addEventListener('click', handleActions);

clearAllBtn.addEventListener('click', function() {
  if (confirm('Are you sure you want to delete ALL tasks?')) {
    todos = [];
    saveTodos();
    renderTodos();
  }
});

// Initial render
renderTodos();