const express = require('express');
const { 
    getUserProjects, 
    getUserTasks, 
    getProjectDetails, 
    deleteProject,
    getDashboardData, 
    completeProject,
    searchGlobal 
} = require('../controllers/dataController');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// Dashboard data
router.get('/dashboard', authenticateToken, getDashboardData);

// Projects
router.get('/projects', authenticateToken, getUserProjects);
router.get('/projects/:projectId', authenticateToken, getProjectDetails);
router.delete('/projects/:projectId', authenticateToken, requirePermission('write'), deleteProject);
router.post('/projects/:projectId/complete', authenticateToken, requirePermission('write'), completeProject);

// Tasks
router.get('/tasks', authenticateToken, getUserTasks);

// Global search
router.get('/search', authenticateToken, searchGlobal);

module.exports = router;
