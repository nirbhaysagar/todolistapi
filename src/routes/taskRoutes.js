const express = require("express");
const {createTask, getTasks, getaSingleTask, updateTask, deleteTask} = require("../controllers/taskController");
const asyncHandler = require("../middleware/asyncHandler");
const validateTask = require("../middleware/validateTask");
const validateObjectId = require("../middleware/validateObjectId");
// const auth = require("../middleware/auth");

const router = express.Router();

// Task routes with middleware
router.post("/", validateTask, asyncHandler(createTask));
router.get("/", asyncHandler(getTasks));
router.get("/:id", validateObjectId, asyncHandler(getaSingleTask));
router.put("/:id", validateObjectId, validateTask, asyncHandler(updateTask));
router.delete("/:id", validateObjectId, asyncHandler(deleteTask));

module.exports = router;