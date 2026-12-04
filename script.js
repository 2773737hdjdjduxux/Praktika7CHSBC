// Початковий масив завдань-об'єктів (Практична 1)
let tasks = [
  { id: 1, text: 'Вивчити HTML', done: true, priority: 'low' },
  { id: 2, text: 'Написати CSS-стилі', done: false, priority: 'medium' },
  { id: 3, text: 'Зробити JavaScript-логіку', done: false, priority: 'high' },
];

let nextId = tasks.length + 1;

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const list = document.getElementById('task-list');
const counter = document.getElementById('counter');
const clearDoneBtn = document.getElementById('clear-done');

const PRIORITY_LABELS = {
  low: 'Низький',
  medium: 'Середній',
  high: 'Високий',
};

// Відображення списку
function render() {
  list.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');

    li.classList.add('task', `priority-${task.priority}`);

    if (task.done) {
      li.classList.add('done');
    }

    li.dataset.id = task.id;

    const text = document.createElement('span');
    text.classList.add('task-text');
    text.textContent = task.text;

    const badge = document.createElement('span');
    badge.classList.add('priority-badge');
    badge.textContent = PRIORITY_LABELS[task.priority];

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Видалити';

    const doneBtn = document.createElement('button');
    doneBtn.classList.add('done-btn');

    if (task.done) {
      doneBtn.classList.add('is-done');
      doneBtn.textContent = '✓';
    } else {
      doneBtn.textContent = '';
    }

    doneBtn.title = task.done ? 'Позначити невиконаним' : 'Позначити виконаним';

    li.append(doneBtn, text, badge, deleteBtn);
    list.append(li);
  });

  updateCounter();
}

// Лічильник (Практична 1)
function updateCounter() {
  const total = tasks.length;
  const doneCount = tasks.filter((task) => task.done).length;
  counter.textContent = `Всього завдань: ${total} | Виконано: ${doneCount}`;
}

// Додавання завдання (Практична 2)
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === '') return;

  tasks.push({
    id: nextId++,
    text: text,
    done: false,
    priority: prioritySelect.value,
  });

  input.value = '';
  input.focus();
  render();
});

// Делегування подій на список
list.addEventListener('click', (event) => {
  const li = event.target.closest('li');
  if (!li) return;

  const id = Number(li.dataset.id);

  if (event.target.classList.contains('delete-btn')) {
    deleteTask(id, li);
  }

  if (event.target.classList.contains('done-btn')) {
    toggleTask(id, li);
  }
});

// Перемикання статусу з анімацією
function toggleTask(id, li) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  li.classList.add('pop');

  setTimeout(() => {
    task.done = !task.done;
    render();
  }, 150);
}

// Видалення з анімацією
function deleteTask(id, li) {
  li.classList.add('removing');

  setTimeout(() => {
    tasks = tasks.filter((t) => t.id !== id);
    render();
  }, 300);
}

// Очистка виконаних завдань
clearDoneBtn.addEventListener('click', () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});

// Старт
render();
