const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

// Recuperar tareas de la base de datos
async function fetchTasks() {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...header
    }
  });
  return await response.json();
}

// Agregar tarea a la base de datos
async function addTask(text) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...header
    },
    body: JSON.stringify({ tarea: text, realizado: false })
  });
  return await response.json();
}

// Actualizar tarea (completar/incompletar)
async function toggleTask(id, realizado) {
  await fetch(`${url}&id=eq.${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      ...header
    },
    body: JSON.stringify({ realizado })
  });
}

// Borrar tarea
async function deleteTask(id) {
  await fetch(`${url}&id=eq.${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...header
    }
  });
}

// Renderizar una sola tarea
function renderTask(task) {
  const li = document.createElement('li');
  li.className = task.realizado ? 'completed' : '';
  li.innerHTML = `
    ${task.tarea}
    <div class="actions">
      <button class="complete-btn">✓</button>
      <button class="delete-btn">✕</button>
    </div>
  `;
  // Completar tarea
  li.querySelector('.complete-btn').addEventListener('click', async () => {
    await toggleTask(task.id, !task.realizado);
    renderTasks();
  });
  // Eliminar tarea
  li.querySelector('.delete-btn').addEventListener('click', async () => {
    await deleteTask(task.id);
    renderTasks();
  });
  list.appendChild(li);
}

// Renderizar todas las tareas
async function renderTasks() {
  const tasks = await fetchTasks();
  list.innerHTML = '';
  tasks.forEach(renderTask);
}

// Agregar tarea desde el formulario
form.addEventListener('submit', async e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== '') {
    // Mostrar la tarea inmediatamente
    const [newTask] = await addTask(text);
    if (newTask) renderTask(newTask);
    input.value = '';
    // Sincronizar con la base de datos en segundo plano
    setTimeout(renderTasks, 1000);
  }
});

// Inicializar
renderTasks();


