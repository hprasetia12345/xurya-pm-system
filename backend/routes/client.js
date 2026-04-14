const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Mock data for Client Portal
const mockClientData = {
  projects: [
    {
      id: 1,
      projectName: 'Solar Panel Installation - Jakarta',
      clientName: 'PT. Jakarta Renewable Energy',
      projectType: 'Solar PV',
      location: 'Jakarta, Indonesia',
      capacityKwp: 500,
      totalInvestment: 2500000000,
      startDate: '2025-01-01',
      endDate: '2025-06-30',
      status: 'in_progress',
      overallProgress: 65,
      actualIRR: 12.8,
      targetIRR: 12.5,
      monthlyProduction: 75000,
      expectedAnnualProduction: 900000,
      carbonReduction: 450,
      milestones: [
        {
          id: 1,
          name: 'Site Preparation',
          status: 'completed',
          progress: 100,
          plannedDate: '2025-01-15',
          actualDate: '2025-01-12',
          description: 'Site survey, ground preparation, and foundation setup'
        },
        {
          id: 2,
          name: 'Foundation Work',
          status: 'completed',
          progress: 100,
          plannedDate: '2025-02-15',
          actualDate: '2025-02-10',
          description: 'Concrete foundation and structural work'
        },
        {
          id: 3,
          name: 'Panel Installation',
          status: 'in_progress',
          progress: 75,
          plannedDate: '2025-03-30',
          actualDate: null,
          description: 'Solar panel mounting and electrical installation'
        },
        {
          id: 4,
          name: 'Grid Connection',
          status: 'pending',
          progress: 0,
          plannedDate: '2025-04-30',
          actualDate: null,
          description: 'Grid connection and commissioning'
        },
        {
          id: 5,
          name: 'Final Testing',
          status: 'pending',
          progress: 0,
          plannedDate: '2025-05-15',
          actualDate: null,
          description: 'System testing and performance verification'
        },
        {
          id: 6,
          name: 'Handover',
          status: 'pending',
          progress: 0,
          plannedDate: '2025-06-30',
          actualDate: null,
          description: 'Project handover and documentation'
        }
      ],
      kpis: [
        {
          id: 1,
          name: 'Energy Production',
          value: 75000,
          unit: 'kWh/month',
          target: 90000,
          progress: 83,
          trend: 'up'
        },
        {
          id: 2,
          name: 'Carbon Reduction',
          value: 450,
          unit: 'tons CO2/year',
          target: 500,
          progress: 90,
          trend: 'up'
        },
        {
          id: 3,
          name: 'Cost Savings',
          value: 850000000,
          unit: 'IDR/year',
          target: 1000000000,
          progress: 85,
          trend: 'up'
        },
        {
          id: 4,
          name: 'System Availability',
          value: 98.5,
          unit: '%',
          target: 99,
          progress: 99,
          trend: 'stable'
        }
      ],
      documents: [
        {
          id: 1,
          name: 'Project Proposal',
          type: 'proposal',
          uploadedDate: '2025-01-01',
          fileSize: '2.5 MB',
          status: 'approved',
          filePath: '/uploads/documents/project_proposal.pdf'
        },
        {
          id: 2,
          name: 'Monthly Progress Report - March',
          type: 'report',
          uploadedDate: '2025-03-31',
          fileSize: '1.8 MB',
          status: 'approved',
          filePath: '/uploads/documents/march_progress_report.pdf'
        },
        {
          id: 3,
          name: 'Performance Analysis',
          type: 'analysis',
          uploadedDate: '2025-03-15',
          fileSize: '3.2 MB',
          status: 'approved',
          filePath: '/uploads/documents/performance_analysis.pdf'
        }
      ]
    },
    {
      id: 2,
      projectName: 'Wind Turbine Installation - Surabaya',
      clientName: 'PT. Surabaya Wind Power',
      projectType: 'Wind',
      location: 'Surabaya, Indonesia',
      capacityKwp: 750,
      totalInvestment: 3500000000,
      startDate: '2025-02-01',
      endDate: '2025-08-31',
      status: 'in_progress',
      overallProgress: 35,
      actualIRR: 14.5,
      targetIRR: 14.2,
      monthlyProduction: 120000,
      expectedAnnualProduction: 1440000,
      carbonReduction: 720,
      milestones: [
        {
          id: 1,
          name: 'Turbine Foundation',
          status: 'completed',
          progress: 100,
          plannedDate: '2025-02-28',
          actualDate: '2025-02-25',
          description: 'Foundation construction and civil works'
        },
        {
          id: 2,
          name: 'Turbine Installation',
          status: 'in_progress',
          progress: 45,
          plannedDate: '2025-04-30',
          actualDate: null,
          description: 'Turbine assembly and installation'
        },
        {
          id: 3,
          name: 'Grid Connection',
          status: 'pending',
          progress: 0,
          plannedDate: '2025-06-30',
          actualDate: null,
          description: 'Grid connection and commissioning'
        }
      ],
      kpis: [
        {
          id: 1,
          name: 'Energy Production',
          value: 120000,
          unit: 'kWh/month',
          target: 144000,
          progress: 83,
          trend: 'up'
        },
        {
          id: 2,
          name: 'Carbon Reduction',
          value: 720,
          unit: 'tons CO2/year',
          target: 800,
          progress: 90,
          trend: 'up'
        },
        {
          id: 3,
          name: 'Cost Savings',
          value: 1200000000,
          unit: 'IDR/year',
          target: 1400000000,
          progress: 86,
          trend: 'up'
        }
      ],
      documents: [
        {
          id: 4,
          name: 'Wind Resource Assessment',
          type: 'assessment',
          uploadedDate: '2025-02-01',
          fileSize: '4.2 MB',
          status: 'approved',
          filePath: '/uploads/documents/wind_resource_assessment.pdf'
        }
      ]
    }
  ]
};

// Get client portal data
router.get('/portal-data', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Client portal data retrieved successfully',
      data: mockClientData
    });
  } catch (error) {
    console.error('Error fetching client portal data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get projects for client
router.get('/projects', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Projects retrieved successfully',
      data: mockClientData.projects
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project details
router.get('/projects/:projectId', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Project details retrieved successfully',
      data: project
    });
  } catch (error) {
    console.error('Error fetching project details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project milestones
router.get('/projects/:projectId/milestones', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Milestones retrieved successfully',
      data: project.milestones
    });
  } catch (error) {
    console.error('Error fetching milestones:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project KPIs
router.get('/projects/:projectId/kpis', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'KPIs retrieved successfully',
      data: project.kpis
    });
  } catch (error) {
    console.error('Error fetching KPIs:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project documents
router.get('/projects/:projectId/documents', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Documents retrieved successfully',
      data: project.documents
    });
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project performance data
router.get('/projects/:projectId/performance', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Generate mock performance data
    const performanceData = {
      energyProduction: {
        monthly: [
          { month: 'Jan', actual: 65000, target: 75000 },
          { month: 'Feb', actual: 72000, target: 75000 },
          { month: 'Mar', actual: 75000, target: 75000 },
          { month: 'Apr', actual: 78000, target: 75000 },
          { month: 'May', actual: 82000, target: 75000 },
          { month: 'Jun', actual: 85000, target: 75000 }
        ],
        annual: {
          actual: project.monthlyProduction * 12,
          target: project.expectedAnnualProduction
        }
      },
      carbonReduction: {
        monthly: [
          { month: 'Jan', actual: 380, target: 420 },
          { month: 'Feb', actual: 410, target: 420 },
          { month: 'Mar', actual: 450, target: 420 },
          { month: 'Apr', actual: 470, target: 420 },
          { month: 'May', actual: 500, target: 420 },
          { month: 'Jun', actual: 520, target: 420 }
        ],
        annual: {
          actual: project.carbonReduction,
          target: project.carbonReduction * 1.1
        }
      },
      costSavings: {
        monthly: [
          { month: 'Jan', actual: 750000000, target: 850000000 },
          { month: 'Feb', actual: 800000000, target: 850000000 },
          { month: 'Mar', actual: 850000000, target: 850000000 },
          { month: 'Apr', actual: 880000000, target: 850000000 },
          { month: 'May', actual: 920000000, target: 850000000 },
          { month: 'Jun', actual: 950000000, target: 850000000 }
        ],
        annual: {
          actual: 850000000 * 12,
          target: 1000000000 * 12
        }
      }
    };
    
    res.json({
      success: true,
      message: 'Performance data retrieved successfully',
      data: performanceData
    });
  } catch (error) {
    console.error('Error fetching performance data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Download document
router.get('/documents/:documentId/download', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const documentId = parseInt(req.params.documentId);
    
    let document = null;
    let project = null;
    
    // Find document across all projects
    for (const p of mockClientData.projects) {
      const doc = p.documents.find(d => d.id === documentId);
      if (doc) {
        document = doc;
        project = p;
        break;
      }
    }
    
    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }
    
    // For demo purposes, we'll return a mock file
    // In production, this would serve the actual file
    const filePath = path.join(__dirname, '..', 'uploads', 'documents', document.fileName || 'sample.pdf');
    
    if (fs.existsSync(filePath)) {
      res.download(filePath, document.name);
    } else {
      // Create a mock file for demo
      const mockFilePath = path.join(__dirname, '..', 'uploads', 'documents', 'sample.pdf');
      if (!fs.existsSync(path.dirname(mockFilePath))) {
        fs.mkdirSync(path.dirname(mockFilePath), { recursive: true });
      }
      
      // Create a simple text file as placeholder
      fs.writeFileSync(mockFilePath.replace('.pdf', '.txt'), `Document: ${document.name}\nType: ${document.type}\nUploaded: ${document.uploadedDate}\n\nThis is a sample document for demonstration purposes.`);
      
      res.download(mockFilePath.replace('.pdf', '.txt'), document.name + '.txt');
    }
  } catch (error) {
    console.error('Error downloading document:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project timeline
router.get('/projects/:projectId/timeline', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Generate timeline data
    const timeline = project.milestones.map(milestone => ({
      id: milestone.id,
      title: milestone.name,
      date: milestone.actualDate || milestone.plannedDate,
      status: milestone.status,
      progress: milestone.progress,
      description: milestone.description,
      type: milestone.status === 'completed' ? 'success' : milestone.status === 'in_progress' ? 'warning' : 'info'
    }));
    
    res.json({
      success: true,
      message: 'Timeline retrieved successfully',
      data: timeline
    });
  } catch (error) {
    console.error('Error fetching timeline:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project summary statistics
router.get('/projects/:projectId/summary', authenticateToken, requireRole(['client_stakeholder']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockClientData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    const summary = {
      projectInfo: {
        name: project.projectName,
        type: project.projectType,
        location: project.location,
        capacity: project.capacityKwp,
        investment: project.totalInvestment,
        status: project.status,
        progress: project.overallProgress
      },
      performance: {
        irr: {
          actual: project.actualIRR,
          target: project.targetIRR,
          performance: ((project.actualIRR / project.targetIRR) * 100).toFixed(1)
        },
        production: {
          monthly: project.monthlyProduction,
          annual: project.expectedAnnualProduction,
          efficiency: ((project.monthlyProduction / (project.capacityKwp * 150)) * 100).toFixed(1) // Assuming 150 kWh/kWp/month average
        },
        environmental: {
          carbonReduction: project.carbonReduction,
          treesEquivalent: Math.round(project.carbonReduction * 16.5), // 1 ton CO2 = ~16.5 trees
          homesPowered: Math.round(project.expectedAnnualProduction / 900) // Assuming 900 kWh/month per home
        }
      },
      milestones: {
        total: project.milestones.length,
        completed: project.milestones.filter(m => m.status === 'completed').length,
        inProgress: project.milestones.filter(m => m.status === 'in_progress').length,
        pending: project.milestones.filter(m => m.status === 'pending').length
      },
      documents: {
        total: project.documents.length,
        approved: project.documents.filter(d => d.status === 'approved').length,
        pending: project.documents.filter(d => d.status === 'pending').length
      }
    };
    
    res.json({
      success: true,
      message: 'Project summary retrieved successfully',
      data: summary
    });
  } catch (error) {
    console.error('Error fetching project summary:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
