const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'task.json');

// Middleware
app.use(cors());
app.use(express.json()); // Built-in body parser
app.use(express.static(__dirname));

// Helper function to read tasks
function readTasks() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// GET: List all tasks
app.get('/tasks', (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
});

// POST: Add a new task
app.post('/task', (req, res) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).json({ message: 'Task is required' });
    }

    const tasks = readTasks();
    tasks.push({ id: Date.now(), text: task });

    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
    res.status(201).json({ message: 'Task added successfully' });
});

// Delete any task
app.delete('/task/:id', (req, res) => {
    const taskId = Number(req.params.id);
    const tasks = readTasks();
    const updatedTasks = tasks.filter(task => task.id !== taskId);

    fs.writeFileSync(DATA_FILE, JSON.stringify(updatedTasks, null, 2));
    res.json({ message: 'Task deleted successfully' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
