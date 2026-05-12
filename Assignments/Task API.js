const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// --- MOCK DATABASE ---
// We use 'let' instead of 'const' because we will be modifying this array
let tasks = [
    { id: 1, title: 'Learn REST APIs', completed: false },
    { id: 2, title: 'Test endpoints with Postman', completed: false }
];

// Helper function to generate a new unique ID
const generateId = () => {
    return tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
};

// ==========================================
// CRUD ENDPOINTS
// ==========================================

// 1. READ ALL (GET) - Retrieve all tasks
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

// 2. READ ONE (GET) - Retrieve a specific task by ID
app.get('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
});

// 3. CREATE (POST) - Add a new task
app.post('/tasks', (req, res) => {
    // Validate request body
    if (!req.body.title) {
        return res.status(400).json({ error: 'Task title is required' });
    }

    const newTask = {
        id: generateId(),
        title: req.body.title,
        completed: req.body.completed || false // Default to false if not provided
    };

    tasks.push(newTask);
    res.status(201).json(newTask); // 201 Created
});

// 4. UPDATE (PUT) - Modify an existing task completely
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }
    if (!req.body.title) {
        return res.status(400).json({ error: 'Task title is required for update' });
    }

    // Update the task data
    tasks[taskIndex] = {
        id: taskId,
        title: req.body.title,
        completed: req.body.completed !== undefined ? req.body.completed : tasks[taskIndex].completed
    };

    res.status(200).json(tasks[taskIndex]);
});

// 5. DELETE (DELETE) - Remove a task
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    // Remove the task from the array
    const deletedTask = tasks.splice(taskIndex, 1);
    
    // Return the deleted task (or just a success message)
    res.status(200).json({ message: 'Task successfully deleted', task: deletedTask[0] });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`Task API is running on http://localhost:${PORT}`);
});