const express = require('express');
const { authenticateToken, requirePermission } = require('../middleware/auth');
const { 
    updateTaskStatus, 
    getTaskDetails, 
    addTaskComment,
    createTaskCommentsTable 
} = require('../controllers/taskController');

const router = express.Router();

// Initialize task comments table
createTaskCommentsTable();

// Update task status (real-time sync)
router.put('/tasks/:taskId/status', authenticateToken, requirePermission('write'), updateTaskStatus);

// Get task details with real-time updates
router.get('/tasks/:taskId', authenticateToken, getTaskDetails);

// Add task comment
router.post('/tasks/:taskId/comments', authenticateToken, addTaskComment);

module.exports = router;
