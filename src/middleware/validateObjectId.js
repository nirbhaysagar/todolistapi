const mongoose = require("mongoose");

const validateObjectId = (req, res, next) => {
    const { id } = req.params;
    
    // Check if id is provided
    if (!id) {
        return res.status(400).json({ error: "ID is required" });
    }
    
    // Check if id is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: "Invalid ID format" });
    }
    
    // If valid, move to next middleware
    next();
};

module.exports = validateObjectId;
