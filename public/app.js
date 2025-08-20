// Frontend logic (vanilla JS) — talks to the Express API
const listEl = document.getElementById('todo-list');
const inputEl = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const filters = document.querySelector('.filters');
let todos = [];
let currentFilter = 'all';

async function fetchTodos() {
  const res = await fetch('/api/todos');
  const data = await res.json();
  todos = data;
  render();
}

async function addTodo() {
  const title = inputEl.value.trim();
  if (!title) return;
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  if (res.ok) {
    const created = await res.json();
    todos.unshift(created);
    inputEl.value = '';
    render();
  } else {
    alert('Xatolik: todo qo\'shilmadi');
  }
}

// Toggle completed using the explicit update endpoint
async function toggleTodo(todo) {
  const res = await fetch('/api/todos/update', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: todo._id, completed: !todo.completed })
  });
  if (res.ok) {
    const updated = await res.json();
    const idx = todos.findIndex(t => t._id === updated._id);
    if (idx >= 0) todos[idx] = updated;
    render();
  } else {
    alert('Xatolik: yangilab bo\'lmadi');
  }
}

function render() {
  let filtered = todos;
  if (currentFilter === 'active') filtered = todos.filter(t => !t.completed);
  if (currentFilter === 'completed') filtered = todos.filter(t => t.completed);

  listEl.innerHTML = '';
  for (const t of filtered) {
    const li = document.createElement('li');
    li.className = 'todo';

    const title = document.createElement('div');
    title.className = 'todo-title' + (t.completed ? ' completed' : '');
    title.textContent = t.title;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'icon-btn';
    toggleBtn.title = t.completed ? 'Bekor qilish (uncomplete)' : 'Complete (trash)';
    toggleBtn.textContent = t.completed ? '↺' : '🗑️';
    toggleBtn.addEventListener('click', () => toggleTodo(t));

    actions.appendChild(toggleBtn);

    li.appendChild(title);
    li.appendChild(actions);
    listEl.appendChild(li);
  }
}

// Event listeners
addBtn.addEventListener('click', addTodo);
inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});
filters.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.filter;
    render();
  }
});

// Init
fetchTodos();
