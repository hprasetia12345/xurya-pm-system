const express = require('express');
const { authenticateToken, requirePermission } = require('../middleware/auth');
const { 
    getProjectPhases, 
    updateProjectPhase, 
    approveProjectPhase,
    uploadPhaseDocument, 
    getPhaseDocument,
    initializeProjectPhases
} = require('../controllers/projectPhaseController');

const router = express.Router();

// Get project phases with documents
router.get('/projects/:projectId/phases', authenticateToken, getProjectPhases);

// Update project phase status
router.put('/projects/:projectId/phase', authenticateToken, requirePermission('write'), updateProjectPhase);

// Approve project phase (Manager roles only)
router.post('/projects/:projectId/phase/:phaseId/approve', authenticateToken, approveProjectPhase);

// Upload phase document
router.post('/projects/:projectId/documents', authenticateToken, requirePermission('write'), uploadPhaseDocument);

// Get phase document
router.get('/projects/:projectId/documents/:documentId', authenticateToken, getPhaseDocument);

module.exports = router;
