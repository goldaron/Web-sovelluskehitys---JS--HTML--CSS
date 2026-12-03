// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

// add your code here
const ul = document.querySelector('ul');
const dialog = document.querySelector('dialog');
const addBtn = document.querySelector('.add-btn');
const cancelBtn = dialog.querySelector('.cancel-btn');
const form = dialog.querySelector('form');
const taskInput = form.querySelector('input[type="text"]');

function createTodoElement(item) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = `todo-${item.id}`;
  checkbox.checked = item.completed;

  checkbox.addEventListener('change', () => {
    item.completed = checkbox.checked;
    console.log(todoList);
  });

  const label = document.createElement('label');
  label.htmlFor = `todo-${item.id}`;
  label.textContent = item.task;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', `Delete ${item.task}`);
  deleteBtn.title = 'Delete';

  deleteBtn.addEventListener('click', () => {
    const index = todoList.findIndex((t) => t.id === item.id);
    if (index !== -1) {
      todoList.splice(index, 1);
    }
    ul.removeChild(li);
    console.log(todoList);
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(deleteBtn);

  return li;
}

for (const item of todoList) {
  ul.appendChild(createTodoElement(item));
}

addBtn.addEventListener('click', () => {
  form.reset();
  dialog.showModal();
});

cancelBtn.addEventListener('click', () => {
  dialog.close();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const taskText = taskInput.value.trim();
  if (!taskText) {
    return;
  }

  const nextId =
    todoList.length > 0 ? Math.max(...todoList.map((t) => t.id)) + 1 : 1;
  const newItem = {
    id: nextId,
    task: taskText,
    completed: false,
  };

  todoList.push(newItem);
  ul.appendChild(createTodoElement(newItem));
  console.log(todoList);

  form.reset();
  dialog.close();
});

// Light-dismiss fallback for browsers without native dialog closedby support
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, el) => {
    const r = el.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, dialog);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, dialog)) {
      dialog.close();
    }
  });
}
