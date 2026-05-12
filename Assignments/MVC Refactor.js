// models/taskModel.js

// Mock database
let tasks = [
    { id: 1, title: 'Learn REST APIs', completed: false },
    { id: 2, title: 'Test endpoints with Postman', completed: false }
];

// Helper for IDs
const generateId = () => tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

// Model operations
const TaskModel = {
    findAll: () => {
        return tasks;
    },

    findById: (id) => {
        return tasks.find(t => t.id === id);
    },

    create: (taskData) => {
        const newTask = {
            id: generateId(),
            title: taskData.title,
            completed: taskData.completed || false
        };
        tasks.push(newTask);
        return newTask;
    },

    update: (id, taskData) => {
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex === -1) return null;

        tasks[taskIndex] = {
            id: id,
            title: taskData.title !== undefined ? taskData.title : tasks[taskIndex].title,
            completed: taskData.completed !== undefined ? taskData.completed : tasks[taskIndex].completed
        };
        return tasks[taskIndex];
    },

    delete: (id) => {
        const taskIndex = tasks.findIndex(t => t.id === id);
        if (taskIndex === -1) return null;

        return tasks.splice(taskIndex, 1)[0];
    }
};

module.exports = TaskModel;

// controllers/taskController.js
const TaskModel = require('../models/taskModel');

// 1. GET ALL
const getAllTasks = (req, res) => {
    const tasks = TaskModel.findAll();
    res.status(200).json(tasks);
};

// 2. GET ONE
const getTaskById = (req, res) => {
    const id = parseInt(req.params.id);
    const task = TaskModel.findById(id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
};

// 3. CREATE
const createTask = (req, res) => {
    if (!req.body.title) {
        return res.status(400).json({ error: 'Task title is required' });
    }
    
    const newTask = TaskModel.create(req.body);
    res.status(201).json(newTask);
};

// 4. UPDATE
const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const updatedTask = TaskModel.update(id, req.body);

    if (!updatedTask) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(updatedTask);
};

// 5. DELETE
const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);
    const deletedTask = TaskModel.delete(id);

    if (!deletedTask) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully', task: deletedTask });
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};

// routes/taskRoutes.js
const express = require('express');
const router = express.Router();

// Import the controller functions
const taskController = require('../controllers/taskController');

// Map endpoints to controller functions
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;

// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Import Routes
const taskRoutes = require('./routes/taskRoutes');

// Middleware
app.use(express.json());

// Mount the task routes at the '/tasks' path
app.use('/tasks', taskRoutes);

// Base route
app.get('/', (req, res) => {
    res.send('<h1>Task API (MVC Refactored)</h1>');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});