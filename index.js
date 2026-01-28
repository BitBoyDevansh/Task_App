const base_URL = 'http://localhost:3000';
window.onload = loadTasks;
document.getElementById('addBtn').addEventListener('click', addTask);

async function loadTasks() {
    const response = await fetch(`${base_URL}/tasks`);
    const tasks = await response.json();

    const list = document.getElementById('taskList');
    list.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';

        deleteBtn.onclick = async () => {
            await deleteTask(task.id);
            loadTasks();
        };

        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === "") {
        alert('Please enter a task');
        return;
    }

    await fetch(`${base_URL}/task`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: taskText })
    })
    input.value = '';
    loadTasks();
}

async function deleteTask(id) {
    const response = await fetch(`${base_URL}/task/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        alert('Failed to delete task');
    }
}