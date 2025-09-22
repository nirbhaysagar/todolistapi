const taskService = require("../services/taskService");

// Creating task
const createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.body);
        res.status(201).json({ task });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
};

// Getting all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.status(200).json({ tasks });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
};

// Get a single task
const getaSingleTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.getTaskById(id);
        res.status(200).json({ task });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
};

// Update a task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.updateTask(id, req.body);
        res.status(200).json({ task });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.deleteTask(id);
        res.status(200).json({ task });
    } catch(err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { createTask, getTasks, getaSingleTask, updateTask, deleteTask };