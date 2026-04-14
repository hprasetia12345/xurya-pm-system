const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Team routes
router.get('/members', async (req, res) => {
    try {
        // Mock team members data
        const mockTeamMembers = [
            {
                id: 1,
                first_name: 'Masviki',
                last_name: 'Agam',
                email: 'masviki.agam@xurya.com',
                role: 'project_manager',
                department: 'project_management',
                job_title: 'Project Manager',
                phone: '+62 21 5555 0002',
                location: 'Jakarta',
                join_date: new Date(Date.now() - 86400000 * 365).toISOString(),
                skills: ['Project Management', 'Solar Energy', 'Team Leadership'],
                projects_count: 8,
                status: 'active'
            },
            {
                id: 2,
                first_name: 'Monika',
                last_name: 'Adriani',
                email: 'monika.adriani@xurya.com',
                role: 'engineering_lead',
                department: 'engineering',
                job_title: 'Structural Engineer Lead',
                phone: '+62 21 5555 0003',
                location: 'Bandung',
                join_date: new Date(Date.now() - 86400000 * 730).toISOString(),
                skills: ['Structural Analysis', 'AutoCAD', 'Project Design'],
                projects_count: 12,
                status: 'active'
            },
            {
                id: 3,
                first_name: 'Iqbal',
                last_name: 'Januari',
                email: 'iqbal.januari@xurya.com',
                role: 'scm_manager',
                department: 'supply_chain',
                job_title: 'Supply Chain Manager',
                phone: '+62 21 5555 0004',
                location: 'Surabaya',
                join_date: new Date(Date.now() - 86400000 * 540).toISOString(),
                skills: ['Procurement', 'Vendor Management', 'Logistics'],
                projects_count: 6,
                status: 'active'
            },
            {
                id: 4,
                first_name: 'Sarah',
                last_name: 'Johnson',
                email: 'sarah.johnson@xurya.com',
                role: 'engineer',
                department: 'engineering',
                job_title: 'Senior Engineer',
                phone: '+62 21 5555 0005',
                location: 'Jakarta',
                join_date: new Date(Date.now() - 86400000 * 180).toISOString(),
                skills: ['Electrical Engineering', 'System Design', 'Quality Control'],
                projects_count: 4,
                status: 'active'
            },
            {
                id: 5,
                first_name: 'David',
                last_name: 'Chen',
                email: 'david.chen@xurya.com',
                role: 'procurement_staff',
                department: 'supply_chain',
                job_title: 'Procurement Specialist',
                phone: '+62 21 5555 0006',
                location: 'Jakarta',
                join_date: new Date(Date.now() - 86400000 * 90).toISOString(),
                skills: ['Purchasing', 'Vendor Relations', 'Cost Analysis'],
                projects_count: 3,
                status: 'active'
            }
        ];

        res.json({
            success: true,
            data: mockTeamMembers
        });
    } catch (error) {
        console.error('Error fetching team members:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch team members'
        });
    }
});

module.exports = router;
