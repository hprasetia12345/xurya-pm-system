const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Users routes
router.get('/users', async (req, res) => {
    try {
        // Mock users data
        const mockUsers = [
            {
                id: 1,
                first_name: 'Admin',
                last_name: 'User',
                email: 'admin@xurya.com',
                role: 'super_admin',
                department: 'management',
                job_title: 'System Administrator',
                phone: '+62 21 5555 0001',
                location: 'Jakarta',
                created_at: new Date().toISOString(),
                last_login: new Date().toISOString()
            },
            {
                id: 2,
                first_name: 'Masviki',
                last_name: 'Agam',
                email: 'masviki.agam@xurya.com',
                role: 'project_manager',
                department: 'project_management',
                job_title: 'Project Manager',
                phone: '+62 21 5555 0002',
                location: 'Jakarta',
                created_at: new Date().toISOString(),
                last_login: new Date(Date.now() - 86400000).toISOString()
            },
            {
                id: 3,
                first_name: 'Monika',
                last_name: 'Adriani',
                email: 'monika.adriani@xurya.com',
                role: 'engineering_lead',
                department: 'engineering',
                job_title: 'Structural Engineer Lead',
                phone: '+62 21 5555 0003',
                location: 'Bandung',
                created_at: new Date().toISOString(),
                last_login: new Date(Date.now() - 86400000 * 2).toISOString()
            },
            {
                id: 4,
                first_name: 'Iqbal',
                last_name: 'Januari',
                email: 'iqbal.januari@xurya.com',
                role: 'scm_manager',
                department: 'supply_chain',
                job_title: 'Supply Chain Manager',
                phone: '+62 21 5555 0004',
                location: 'Surabaya',
                created_at: new Date().toISOString(),
                last_login: new Date(Date.now() - 86400000 * 3).toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockUsers
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users'
        });
    }
});

// Settings routes
router.get('/settings', async (req, res) => {
    try {
        // Mock settings data
        const mockSettings = {
            general: {
                siteName: 'Xurya PM',
                siteDescription: 'Energy Management System',
                timezone: 'Asia/Jakarta',
                language: 'en',
                dateFormat: 'DD/MM/YYYY'
            },
            notifications: {
                emailNotifications: true,
                pushNotifications: true,
                projectUpdates: true,
                deadlineAlerts: true,
                systemUpdates: false
            },
            security: {
                sessionTimeout: 30,
                passwordMinLength: 8,
                require2FA: false,
                sessionTimeoutWarning: 5
            },
            database: {
                backupFrequency: 'daily',
                retentionDays: 90,
                autoCleanup: true,
                maxFileSize: 10
            }
        };

        res.json({
            success: true,
            data: mockSettings
        });
    } catch (error) {
        console.error('Error fetching settings:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch settings'
        });
    }
});

router.put('/settings', async (req, res) => {
    try {
        const settingsData = req.body;
        
        // Mock update - in real implementation, save to database/config
        
        res.json({
            success: true,
            message: 'Settings updated successfully',
            data: settingsData
        });
    } catch (error) {
        console.error('Error updating settings:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update settings'
        });
    }
});

router.post('/settings/reset', async (req, res) => {
    try {
        // Mock reset - in real implementation, reset to default values
        
        res.json({
            success: true,
            message: 'Settings reset to default successfully'
        });
    } catch (error) {
        console.error('Error resetting settings:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to reset settings'
        });
    }
});

module.exports = router;
