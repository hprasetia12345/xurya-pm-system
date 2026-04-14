const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Role-specific dashboard routes
router.get('/project-manager', async (req, res) => {
    try {
        const mockDashboardData = {
            summary: {
                totalProjects: 8,
                activeProjects: 5,
                completedProjects: 3,
                delayedProjects: 1,
                totalBudget: 2500000000,
                spentBudget: 1500000000,
                remainingBudget: 1000000000
            },
            recentProjects: [
                {
                    id: 1,
                    name: 'Solar Panel Installation - Jakarta',
                    customer: 'PT. Energy Solutions',
                    location: 'Jakarta',
                    capacity: '500 kWp',
                    status: 'in_progress',
                    progress: 65,
                    deadline: '2025-06-15'
                },
                {
                    id: 2,
                    name: 'Wind Turbine Installation - Surabaya',
                    customer: 'PT. Renewable Power',
                    location: 'Surabaya',
                    capacity: '1 MW',
                    status: 'planning',
                    progress: 25,
                    deadline: '2025-08-30'
                }
            ],
            tasks: [
                {
                    id: 1,
                    title: 'Review EPC Contract',
                    project: 'Solar Panel Installation - Jakarta',
                    priority: 'high',
                    dueDate: '2025-04-20',
                    status: 'pending'
                },
                {
                    id: 2,
                    title: 'Approve Budget Deviation',
                    project: 'Wind Turbine Installation - Surabaya',
                    priority: 'medium',
                    dueDate: '2025-04-25',
                    status: 'in_review'
                }
            ],
            teamPerformance: [
                { name: 'Engineering Team', efficiency: 85, tasksCompleted: 12 },
                { name: 'SCM Team', efficiency: 78, tasksCompleted: 8 },
                { name: 'Finance Team', efficiency: 92, tasksCompleted: 15 }
            ]
        };

        res.json({
            success: true,
            data: mockDashboardData
        });
    } catch (error) {
        console.error('Error fetching project manager dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard data'
        });
    }
});

router.get('/engineering', async (req, res) => {
    try {
        const mockDashboardData = {
            summary: {
                totalDesigns: 12,
                pendingReviews: 3,
                completedDesigns: 8,
                inProgressDesigns: 1,
                totalStructuralAnalysis: 6,
                completedAnalysis: 4
            },
            recentProjects: [
                {
                    id: 1,
                    name: 'Solar Panel Installation - Jakarta',
                    phase: 'Design Review',
                    designStatus: 'in_review',
                    structuralStatus: 'pending',
                    nextMilestone: 'Final Design Approval'
                },
                {
                    id: 2,
                    name: 'Wind Turbine Installation - Surabaya',
                    phase: 'Preliminary Design',
                    designStatus: 'in_progress',
                    structuralStatus: 'not_started',
                    nextMilestone: 'Design Submission'
                }
            ],
            tasks: [
                {
                    id: 1,
                    title: 'Review Structural Report',
                    project: 'Solar Panel Installation - Jakarta',
                    priority: 'high',
                    dueDate: '2025-04-18',
                    status: 'pending'
                },
                {
                    id: 2,
                    title: 'Complete DED Checklist',
                    project: 'Wind Turbine Installation - Surabaya',
                    priority: 'medium',
                    dueDate: '2025-04-22',
                    status: 'in_progress'
                }
            ],
            designMetrics: {
                averageReviewTime: 3.5, // days
                approvalRate: 85,
                revisionRate: 15
            }
        };

        res.json({
            success: true,
            data: mockDashboardData
        });
    } catch (error) {
        console.error('Error fetching engineering dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard data'
        });
    }
});

router.get('/scm', async (req, res) => {
    try {
        const mockDashboardData = {
            summary: {
                totalVendors: 25,
                activeVendors: 20,
                totalPurchaseOrders: 15,
                pendingPOs: 3,
                totalInventory: 500,
                lowStockItems: 8,
                totalSpent: 1800000000,
                budgetRemaining: 700000000
            },
            recentPurchaseOrders: [
                {
                    id: 1,
                    poNumber: 'PO-2025-001',
                    vendor: 'SolarTech Indonesia',
                    items: 'Solar Panels 300W x 100',
                    amount: 250000000,
                    status: 'ordered',
                    expectedDelivery: '2025-05-01'
                },
                {
                    id: 2,
                    poNumber: 'PO-2025-002',
                    vendor: 'Energy Solutions Ltd',
                    items: 'Inverter 5kW x 20',
                    amount: 300000000,
                    status: 'delivered',
                    deliveryDate: '2025-04-10'
                }
            ],
            inventoryAlerts: [
                {
                    id: 1,
                    itemName: 'Mounting Structure',
                    currentStock: 30,
                    minStock: 50,
                    status: 'low_stock'
                },
                {
                    id: 2,
                    itemName: 'Cable 10mm',
                    currentStock: 100,
                    minStock: 150,
                    status: 'low_stock'
                }
            ],
            vendorPerformance: [
                { name: 'SolarTech Indonesia', rating: 4.5, onTimeDelivery: 90 },
                { name: 'Energy Solutions Ltd', rating: 4.8, onTimeDelivery: 95 },
                { name: 'Green Energy Corp', rating: 4.2, onTimeDelivery: 85 }
            ]
        };

        res.json({
            success: true,
            data: mockDashboardData
        });
    } catch (error) {
        console.error('Error fetching SCM dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard data'
        });
    }
});

router.get('/admin', async (req, res) => {
    try {
        const mockDashboardData = {
            summary: {
                totalUsers: 45,
                activeUsers: 38,
                totalProjects: 12,
                activeProjects: 8,
                totalRevenue: 2500000000,
                totalExpenses: 1800000000,
                netProfit: 700000000
            },
            systemHealth: {
                serverStatus: 'healthy',
                databaseStatus: 'healthy',
                lastBackup: '2025-04-14 02:00:00',
                uptime: '15 days 8 hours'
            },
            recentActivity: [
                {
                    id: 1,
                    action: 'New user registered',
                    user: 'Sarah Johnson',
                    timestamp: '2025-04-14 10:30:00',
                    details: 'Joined as Senior Engineer'
                },
                {
                    id: 2,
                    action: 'Project completed',
                    project: 'Solar Panel Installation - Bandung',
                    timestamp: '2025-04-14 09:15:00',
                    details: 'Completed on time and under budget'
                }
            ],
            performanceMetrics: {
                projectCompletionRate: 85,
                userSatisfaction: 4.3,
                systemUptime: 99.8,
                responseTime: 120 // ms
            }
        };

        res.json({
            success: true,
            data: mockDashboardData
        });
    } catch (error) {
        console.error('Error fetching admin dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard data'
        });
    }
});

module.exports = router;
