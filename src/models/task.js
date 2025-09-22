const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: String,
    status: {type: String, enum: ["pending", "completed", "in-progress"], default: "pending"},
    priority: {type: String, enum: ["low", "medium", "high"], default: "medium"},
    dueDate: {type: Date, required: true},
}, {timestamps: true});

module.exports = mongoose.model("Task", TaskSchema);