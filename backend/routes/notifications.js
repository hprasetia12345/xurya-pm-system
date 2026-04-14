const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get notifications for a specific user
router.get('/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        
        // For now, return mock data since we don't have notifications table yet
        const mockNotifications = [
            {
                id: 1,
                user_id: parseInt(userId),
                title: 'New Project Assigned',
                message: 'You have been assigned to a new project: Solar Panel Installation',
                type: 'project',
                read: false,
                created_at: new Date().toISOString()
            },
            {
                id: 2,
                user_id: parseInt(userId),
                title: 'Task Deadline Approaching',
                message: 'Task "Design Review" is due in 2 days',
                type: 'task',
                read: false,
                created_at: new Date(Date.now() - 86400000).toISOString()
            },
            {
                id: 3,
                user_id: parseInt(userId),
                title: 'Document Uploaded',
                message: 'New document uploaded to project: Site Survey Report',
                type: 'document',
                read: true,
                created_at: new Date(Date.now() - 172800000).toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockNotifications
        });
    } catch (error) {
        console.error('Error fetching notifications:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications'
        });
    }
});

// Mark notification as read
router.put('/:notificationId/read', async (req, res) => {
    try {
        const { notificationId } = req.params;
        
        // For now, just return success since we don't have database table yet
        res.json({
            success: true,
            message: 'Notification marked as read'
        });
    } catch (error) {
        console.error('Error marking notification as read:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
});

// Mark all notifications as read for a user
router.put('/user/:userId/read-all', async (req, res) => {
    try {
        const { userId } = req.params;
        
        // For now, just return success since we don't have database table yet
        res.json({
            success: true,
            message: 'All notifications marked as read'
        });
    } catch (error) {
        console.error('Error marking all notifications as read:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to mark all notifications as read'
        });
    }
});

module.exports = router;
