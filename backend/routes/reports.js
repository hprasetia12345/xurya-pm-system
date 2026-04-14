const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Reports routes
router.get('/:reportType', async (req, res) => {
    try {
        const { reportType } = req.params;
        const { period = 'month' } = req.query;
        
        let reportData;
        
        switch (reportType) {
            case 'overview':
                reportData = {
                    totalProjects: 12,
                    revenue: 2500000000,
                    activeUsers: 45,
                    completionRate: 78,
                    projectStatusData: [
                        { name: 'Completed', value: 8 },
                        { name: 'In Progress', value: 3 },
                        { name: 'Pending', value: 1 }
                    ],
                    revenueTrendData: [
                        { month: 'Jan', revenue: 200000000 },
                        { month: 'Feb', revenue: 300000000 },
                        { month: 'Mar', revenue: 250000000 },
                        { month: 'Apr', revenue: 350000000 }
                    ],
                    projectDetails: [
                        {
                            name: 'Solar Panel Installation - Jakarta',
                            status: 'completed',
                            progress: 100,
                            revenue: 500000000,
                            completion: 100
                        },
                        {
                            name: 'Wind Turbine Installation - Surabaya',
                            status: 'in_progress',
                            progress: 65,
                            revenue: 750000000,
                            completion: 65
                        }
                    ]
                };
                break;
                
            case 'projects':
                reportData = {
                    totalProjects: 12,
                    activeProjects: 8,
                    completedProjects: 4,
                    delayedProjects: 2,
                    projectsByStatus: [
                        { name: 'Planning', value: 2 },
                        { name: 'In Progress', value: 6 },
                        { name: 'Completed', value: 4 }
                    ],
                    projectsByType: [
                        { name: 'Solar', value: 8 },
                        { name: 'Wind', value: 3 },
                        { name: 'Hybrid', value: 1 }
                    ]
                };
                break;
                
            case 'financial':
                reportData = {
                    totalRevenue: 2500000000,
                    totalExpenses: 1800000000,
                    netProfit: 700000000,
                    profitMargin: 28,
                    revenueByMonth: [
                        { month: 'Jan', revenue: 200000000, expenses: 150000000 },
                        { month: 'Feb', revenue: 300000000, expenses: 220000000 },
                        { month: 'Mar', revenue: 250000000, expenses: 180000000 },
                        { month: 'Apr', revenue: 350000000, expenses: 250000000 }
                    ],
                    expensesByCategory: [
                        { name: 'Materials', value: 800000000 },
                        { name: 'Labor', value: 600000000 },
                        { name: 'Equipment', value: 400000000 }
                    ]
                };
                break;
                
            case 'performance':
                reportData = {
                    averageCompletionTime: 45,
                    onTimeDelivery: 85,
                    qualityScore: 92,
                    customerSatisfaction: 4.3,
                    performanceMetrics: [
                        { name: 'Efficiency', value: 78 },
                        { name: 'Quality', value: 92 },
                        { name: 'Speed', value: 85 },
                        { name: 'Cost Control', value: 88 }
                    ],
                    teamPerformance: [
                        { name: 'Engineering', score: 90 },
                        { name: 'Project Management', score: 85 },
                        { name: 'Supply Chain', score: 88 },
                        { name: 'Quality Control', score: 92 }
                    ]
                };
                break;
                
            default:
                return res.status(400).json({
                    success: false,
                    message: 'Invalid report type'
                });
        }
        
        res.json({
            success: true,
            data: reportData
        });
    } catch (error) {
        console.error('Error fetching report data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch report data'
        });
    }
});

module.exports = router;
