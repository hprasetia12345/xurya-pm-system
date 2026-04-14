const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all projects for post-commercial monitoring
router.get('/projects', async (req, res) => {
    try {
        // Mock projects data for post-commercial monitoring
        const mockProjects = [
            {
                id: 1,
                name: 'Solar Panel Installation - Jakarta',
                customerName: 'PT. Energy Solutions Indonesia',
                location: 'Jakarta, Indonesia',
                capacity: '500 kWp',
                completionDate: new Date(Date.now() - 86400000 * 365).toISOString(),
                guaranteedIRR: 12.5,
                actualIRR: 13.2,
                projectedIRR: 12.5,
                annualProduction: 650,
                projectedProduction: 620,
                revenue: 325000000,
                operatingCosts: 45000000,
                maintenanceCosts: 25000000,
                downtimeHours: 24,
                availability: 98.5,
                performanceRatio: 85.2,
                mpgStatus: 'compliant',
                nextMaintenanceDate: new Date(Date.now() + 86400000 * 7).toISOString()
            },
            {
                id: 2,
                name: 'Wind Turbine Installation - Surabaya',
                customerName: 'PT. Renewable Power Surabaya',
                location: 'Surabaya, Indonesia',
                capacity: '1 MW',
                completionDate: new Date(Date.now() - 86400000 * 180).toISOString(),
                guaranteedIRR: 11.8,
                actualIRR: 11.2,
                projectedIRR: 11.8,
                annualProduction: 1200,
                projectedProduction: 1250,
                revenue: 600000000,
                operatingCosts: 85000000,
                maintenanceCosts: 45000000,
                downtimeHours: 48,
                availability: 97.2,
                performanceRatio: 82.5,
                mpgStatus: 'non-compliant',
                nextMaintenanceDate: new Date(Date.now() + 86400000 * 14).toISOString()
            },
            {
                id: 3,
                name: 'Solar Hybrid System - Bandung',
                customerName: 'PT. Green Energy Bandung',
                location: 'Bandung, Indonesia',
                capacity: '750 kWp',
                completionDate: new Date(Date.now() - 86400000 * 90).toISOString(),
                guaranteedIRR: 13.0,
                actualIRR: null,
                projectedIRR: 13.0,
                annualProduction: null,
                projectedProduction: 950,
                revenue: null,
                operatingCosts: null,
                maintenanceCosts: null,
                downtimeHours: null,
                availability: null,
                performanceRatio: null,
                mpgStatus: 'pending',
                nextMaintenanceDate: new Date(Date.now() + 86400000 * 21).toISOString()
            },
            {
                id: 4,
                name: 'Rooftop Solar - Medan',
                customerName: 'PT. Solar Medan',
                location: 'Medan, Indonesia',
                capacity: '250 kWp',
                completionDate: new Date(Date.now() - 86400000 * 45).toISOString(),
                guaranteedIRR: 14.2,
                actualIRR: 14.8,
                projectedIRR: 14.2,
                annualProduction: 320,
                projectedProduction: 310,
                revenue: 160000000,
                operatingCosts: 22000000,
                maintenanceCosts: 12000000,
                downtimeHours: 12,
                availability: 99.1,
                performanceRatio: 87.8,
                mpgStatus: 'compliant',
                nextMaintenanceDate: new Date(Date.now() + 86400000 * 10).toISOString()
            },
            {
                id: 5,
                name: 'Industrial Solar - Makassar',
                customerName: 'PT. Industrial Makassar',
                location: 'Makassar, Indonesia',
                capacity: '2 MW',
                completionDate: new Date(Date.now() - 86400000 * 30).toISOString(),
                guaranteedIRR: 10.5,
                actualIRR: null,
                projectedIRR: 10.5,
                annualProduction: null,
                projectedProduction: 2800,
                revenue: null,
                operatingCosts: null,
                maintenanceCosts: null,
                downtimeHours: null,
                availability: null,
                performanceRatio: null,
                mpgStatus: 'pending',
                nextMaintenanceDate: new Date(Date.now() + 86400000 * 28).toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockProjects
        });
    } catch (error) {
        console.error('Error fetching projects:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch projects'
        });
    }
});

// Submit IRR & Production data
router.post('/irr-data', async (req, res) => {
    try {
        const irrData = req.body;
        
        // Mock IRR data submission - in real implementation, save to database
        console.log('Submitting IRR & Production data:', irrData);
        
        res.json({
            success: true,
            message: 'IRR & Production data submitted successfully',
            data: {
                id: Date.now(),
                ...irrData,
                submittedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error submitting IRR data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit IRR data'
        });
    }
});

// Get IRR data for a specific project
router.get('/irr-data/:projectId', async (req, res) => {
    try {
        const { projectId } = req.params;
        
        // Mock IRR data - in real implementation, fetch from database
        const mockIRRData = [
            {
                id: 1,
                projectId: parseInt(projectId),
                year: 2024,
                actualIRR: 13.2,
                projectedIRR: 12.5,
                annualProduction: 650,
                projectedProduction: 620,
                revenue: 325000000,
                operatingCosts: 45000000,
                maintenanceCosts: 25000000,
                downtimeHours: 24,
                availability: 98.5,
                performanceRatio: 85.2,
                notes: 'Performance exceeded expectations',
                submittedBy: 'Commercial Team',
                submittedDate: new Date(Date.now() - 86400000 * 30).toISOString()
            },
            {
                id: 2,
                projectId: parseInt(projectId),
                year: 2023,
                actualIRR: 12.8,
                projectedIRR: 12.5,
                annualProduction: 610,
                projectedProduction: 620,
                revenue: 305000000,
                operatingCosts: 42000000,
                maintenanceCosts: 23000000,
                downtimeHours: 36,
                availability: 97.8,
                performanceRatio: 83.5,
                notes: 'First year operation',
                submittedBy: 'Commercial Team',
                submittedDate: new Date(Date.now() - 86400000 * 395).toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockIRRData
        });
    } catch (error) {
        console.error('Error fetching IRR data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch IRR data'
        });
    }
});

// Generate MPG report
router.get('/mpg-report/:projectId', async (req, res) => {
    try {
        const { projectId } = req.params;
        
        // Mock MPG report generation - in real implementation, generate from project history
        const mockMPGReport = {
            id: parseInt(projectId),
            name: `Project ${projectId} - Sample Project`,
            customerName: `Customer ${projectId}`,
            guaranteedIRR: 12.5,
            actualIRR: 13.2,
            projectedIRR: 12.5,
            annualProduction: 650,
            projectedProduction: 620,
            revenue: 325000000,
            operatingCosts: 45000000,
            maintenanceCosts: 25000000,
            downtimeHours: 24,
            availability: 98.5,
            performanceRatio: 85.2,
            mpgStatus: 'compliant',
            generatedDate: new Date().toISOString(),
            generatedBy: 'System',
            
            // Additional MPG details
            performanceMetrics: {
                energyYield: 1300, // kWh/kWp
                specificYield: 1300,
                capacityFactor: 14.8, // %
                systemLosses: 14.8, // %
                degradationRate: 0.5, // % per year
                co2Avoided: 325000, // kg CO2
                treesEquivalent: 5417 // trees
            },
            
            complianceDetails: {
                irrCompliance: {
                    guaranteed: 12.5,
                    actual: 13.2,
                    variance: 5.6, // %
                    status: 'compliant'
                },
                productionCompliance: {
                    guaranteed: 620,
                    actual: 650,
                    variance: 4.8, // %
                    status: 'compliant'
                },
                availabilityCompliance: {
                    guaranteed: 95.0,
                    actual: 98.5,
                    variance: 3.7, // %
                    status: 'compliant'
                }
            },
            
            financialSummary: {
                totalRevenue: 325000000,
                totalCosts: 70000000,
                netProfit: 255000000,
                profitMargin: 78.5,
                paybackPeriod: 4.2, // years
                npv: 1250000000,
                simplePayback: 3.8
            }
        };

        res.json({
            success: true,
            data: mockMPGReport
        });
    } catch (error) {
        console.error('Error generating MPG report:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate MPG report'
        });
    }
});

// Schedule maintenance
router.post('/maintenance-schedule', async (req, res) => {
    try {
        const maintenanceData = req.body;
        
        // Mock maintenance scheduling - in real implementation, save to database
        console.log('Scheduling maintenance:', maintenanceData);
        
        res.json({
            success: true,
            message: 'Maintenance scheduled successfully',
            data: {
                id: Date.now(),
                ...maintenanceData,
                scheduledAt: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error scheduling maintenance:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to schedule maintenance'
        });
    }
});

// Get maintenance schedule
router.get('/maintenance-schedule/:projectId', async (req, res) => {
    try {
        const { projectId } = req.params;
        
        // Mock maintenance schedule - in real implementation, fetch from database
        const mockMaintenanceSchedule = [
            {
                id: 1,
                projectId: parseInt(projectId),
                maintenanceType: 'routine',
                scheduledDate: new Date(Date.now() + 86400000 * 7).toISOString(),
                estimatedDuration: '4 hours',
                assignedTo: 'Technician A',
                priority: 'medium',
                description: 'Routine inspection and cleaning of solar panels',
                requiredParts: ['Cleaning solution', 'Safety harness', 'Multimeter'],
                estimatedCost: 500000,
                status: 'scheduled',
                createdBy: 'O&M Manager',
                createdDate: new Date(Date.now() - 86400000 * 7).toISOString()
            },
            {
                id: 2,
                projectId: parseInt(projectId),
                maintenanceType: 'preventive',
                scheduledDate: new Date(Date.now() + 86400000 * 30).toISOString(),
                estimatedDuration: '8 hours',
                assignedTo: 'Technician B',
                priority: 'high',
                description: 'Preventive maintenance of inverter and electrical components',
                requiredParts: ['Inverter spare parts', 'Electrical components', 'Thermal camera'],
                estimatedCost: 2000000,
                status: 'planned',
                createdBy: 'O&M Manager',
                createdDate: new Date(Date.now() - 86400000 * 5).toISOString()
            },
            {
                id: 3,
                projectId: parseInt(projectId),
                maintenanceType: 'corrective',
                scheduledDate: new Date(Date.now() + 86400000 * 14).toISOString(),
                estimatedDuration: '6 hours',
                assignedTo: 'Technician C',
                priority: 'high',
                description: 'Corrective maintenance for underperforming string',
                requiredParts: ['Solar panels', 'Connectors', 'Cabling'],
                estimatedCost: 1500000,
                status: 'pending',
                createdBy: 'O&M Manager',
                createdDate: new Date(Date.now() - 86400000 * 3).toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockMaintenanceSchedule
        });
    } catch (error) {
        console.error('Error fetching maintenance schedule:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch maintenance schedule'
        });
    }
});

// Get all maintenance schedules
router.get('/maintenance-schedule', async (req, res) => {
    try {
        // Mock all maintenance schedules - in real implementation, fetch from database
        const mockAllMaintenanceSchedule = [
            {
                id: 1,
                projectId: 1,
                projectName: 'Solar Panel Installation - Jakarta',
                maintenanceType: 'routine',
                scheduledDate: new Date(Date.now() + 86400000 * 7).toISOString(),
                estimatedDuration: '4 hours',
                assignedTo: 'Technician A',
                priority: 'medium',
                description: 'Routine inspection and cleaning of solar panels',
                status: 'scheduled'
            },
            {
                id: 2,
                projectId: 2,
                projectName: 'Wind Turbine Installation - Surabaya',
                maintenanceType: 'preventive',
                scheduledDate: new Date(Date.now() + 86400000 * 14).toISOString(),
                estimatedDuration: '8 hours',
                assignedTo: 'Technician B',
                priority: 'high',
                description: 'Preventive maintenance of turbine components',
                status: 'planned'
            },
            {
                id: 3,
                projectId: 3,
                projectName: 'Solar Hybrid System - Bandung',
                maintenanceType: 'routine',
                scheduledDate: new Date(Date.now() + 86400000 * 21).toISOString(),
                estimatedDuration: '6 hours',
                assignedTo: 'Technician C',
                priority: 'medium',
                description: 'Routine inspection of hybrid system',
                status: 'pending'
            },
            {
                id: 4,
                projectId: 4,
                projectName: 'Rooftop Solar - Medan',
                maintenanceType: 'corrective',
                scheduledDate: new Date(Date.now() + 86400000 * 10).toISOString(),
                estimatedDuration: '4 hours',
                assignedTo: 'Technician D',
                priority: 'high',
                description: 'Corrective maintenance for inverter issue',
                status: 'scheduled'
            },
            {
                id: 5,
                projectId: 5,
                projectName: 'Industrial Solar - Makassar',
                maintenanceType: 'preventive',
                scheduledDate: new Date(Date.now() + 86400000 * 28).toISOString(),
                estimatedDuration: '12 hours',
                assignedTo: 'Technician E',
                priority: 'high',
                description: 'Major preventive maintenance of industrial system',
                status: 'planned'
            }
        ];

        res.json({
            success: true,
            data: mockAllMaintenanceSchedule
        });
    } catch (error) {
        console.error('Error fetching all maintenance schedules:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch maintenance schedules'
        });
    }
});

// Update maintenance status
router.put('/maintenance-schedule/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, completedDate, notes } = req.body;
        
        // Mock status update - in real implementation, update in database
        console.log(`Updating maintenance ${id} status to:`, { status, completedDate, notes });
        
        res.json({
            success: true,
            message: 'Maintenance status updated successfully',
            data: {
                id: parseInt(id),
                status: status,
                completedDate: completedDate || new Date().toISOString(),
                notes: notes,
                updatedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating maintenance status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update maintenance status'
        });
    }
});

module.exports = router;
