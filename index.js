
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const taskRoutes = require("./src/routes/taskRoutes");
const connectDB = require("./src/database/db");
const errorHandler = require("./src/middleware/errorHandler");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
connectDB();

// Routes
app.use("/api/tasks", taskRoutes);

// Root route
app.get("/", (req, res) => {
    res.json({ 
        message: "Todo List API", 
        version: "1.0.0",
        endpoints: {
            "GET /api/tasks": "Get all tasks",
            "POST /api/tasks": "Create a new task",
            "GET /api/tasks/:id": "Get a single task",
            "PUT /api/tasks/:id": "Update a task",
            "DELETE /api/tasks/:id": "Delete a task"
        }
    });
});

// Error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📋 API available at http://localhost:${PORT}/api/tasks`);
});




