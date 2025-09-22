const Task = require("../models/task");

const createTask = async (taskData) => {
    const newTask = new Task(taskData);
    return await newTask.save();
};

const getAllTasks = async (filters = {}) => {
    return await Task.find(filters).sort({createdAt: -1});
};

const getTaskById = async(id) => {
    const task = await Task.findById(id);
    if(!task) {
        throw new Error('Task not found');
    }
    return task;
};

const updateTask = async(id, updateData) => {
    const task = await Task.findByIdAndUpdate(id, updateData, {new: true});
    if(!task) {
        throw new Error('Task not found');
    }
    return task;
};

const deleteTask = async (id) => {
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
        throw new Error('Task not found');
    }
    return task;
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};