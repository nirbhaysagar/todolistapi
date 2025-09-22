const validateTask = (req, res, next) => {
    const { title, description, status, priority, dueDate } = req.body;
    
    // Check required fields
    if (!title || title.trim().length === 0) {
        return res.status(400).json({ 
            error: "Title is required and cannot be empty" 
        });
    }
    
    if (!dueDate) {
        return res.status(400).json({ 
            error: "Due date is required" 
        });
    }
    
    // Validate title length
    if (title.length > 100) {
        return res.status(400).json({ 
            error: "Title cannot exceed 100 characters" 
        });
    }
    
    // Validate description length if provided
    if (description && description.length > 500) {
        return res.status(400).json({ 
            error: "Description cannot exceed 500 characters" 
        });
    }
    
    // Validate status enum
    const validStatuses = ["pending", "completed", "in-progress"];
    if (status && !validStatuses.includes(status)) {
        return res.status(400).json({ 
            error: "Status must be one of: pending, completed, in-progress" 
        });
    }
    
    // Validate priority enum
    const validPriorities = ["low", "medium", "high"];
    if (priority && !validPriorities.includes(priority)) {
        return res.status(400).json({ 
            error: "Priority must be one of: low, medium, high" 
        });
    }
    
    // Validate due date format
    if (dueDate && isNaN(new Date(dueDate).getTime())) {
        return res.status(400).json({ 
            error: "Due date must be a valid date" 
        });
    }
    
    // If all validations pass, move to next middleware
    next();
};

module.exports = validateTask;
