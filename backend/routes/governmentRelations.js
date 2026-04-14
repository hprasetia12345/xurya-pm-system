const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all government relations data
router.get('/all', async (req, res) => {
    try {
        // Mock government relations data
        const mockData = {
            permits: [
                {
                    id: 1,
                    projectId: 1,
                    projectName: 'Solar Panel Installation - Jakarta',
                    permitType: 'PLN',
                    permitNumber: 'PLN/2025/001',
                    issuingAuthority: 'PLN UP3 Jakarta',
                    status: 'approved',
                    submissionDate: '2025-01-15',
                    expectedDate: '2025-02-15',
                    issuedDate: '2025-02-10',
                    expiryDate: '2026-02-10',
                    documents: ['application.pdf', 'technical_specs.pdf'],
                    notes: 'Permit approved with conditions',
                    assignedTo: 'Idan Syahidan',
                    priority: 'high',
                    createdBy: 'Idan Syahidan',
                    createdDate: '2025-01-15T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2025-02-10T00:00:00.000Z'
                },
                {
                    id: 2,
                    projectId: 2,
                    projectName: 'Wind Turbine Installation - Surabaya',
                    permitType: 'ESDM',
                    permitNumber: 'ESDM/2025/002',
                    issuingAuthority: 'Ministry of Energy',
                    status: 'in_review',
                    submissionDate: '2025-02-01',
                    expectedDate: '2025-03-01',
                    issuedDate: null,
                    expiryDate: null,
                    documents: ['feasibility_study.pdf'],
                    notes: 'Under review by technical team',
                    assignedTo: 'Elivia Yestiana',
                    priority: 'medium',
                    createdBy: 'Elivia Yestiana',
                    createdDate: '2025-02-01T00:00:00.000Z',
                    updatedBy: 'Elivia Yestiana',
                    updatedDate: '2025-02-01T00:00:00.000Z'
                },
                {
                    id: 3,
                    projectId: 3,
                    projectName: 'Solar Hybrid System - Bandung',
                    permitType: 'DJK',
                    permitNumber: 'DJK/2025/003',
                    issuingAuthority: 'Directorate General of Electricity',
                    status: 'pending',
                    submissionDate: '2025-03-01',
                    expectedDate: '2025-04-01',
                    issuedDate: null,
                    expiryDate: null,
                    documents: [],
                    notes: 'Awaiting technical review',
                    assignedTo: 'Idan Syahidan',
                    priority: 'low',
                    createdBy: 'Idan Syahidan',
                    createdDate: '2025-03-01T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2025-03-01T00:00:00.000Z'
                },
                {
                    id: 4,
                    projectId: 4,
                    projectName: 'Rooftop Solar - Medan',
                    permitType: 'LIT',
                    permitNumber: 'LIT/2025/004',
                    issuingAuthority: 'Local Government',
                    status: 'pending',
                    submissionDate: '2025-03-10',
                    expectedDate: '2025-04-10',
                    issuedDate: null,
                    expiryDate: null,
                    documents: ['site_plan.pdf'],
                    notes: 'Awaiting local government approval',
                    assignedTo: 'Elivia Yestiana',
                    priority: 'medium',
                    createdBy: 'Elivia Yestiana',
                    createdDate: '2025-03-10T00:00:00.000Z',
                    updatedBy: 'Elivia Yestiana',
                    updatedDate: '2025-03-10T00:00:00.000Z'
                }
            ],
            stakeholders: [
                {
                    id: 1,
                    name: 'Budi Santoso',
                    position: 'UP3 Manager',
                    organization: 'PLN',
                    department: 'Distribution',
                    contactPerson: 'Budi Santoso',
                    email: 'budi.santoso@pln.co.id',
                    phone: '+62 21 5555 1001',
                    address: 'Jl. MH Thamrin No. 1, Jakarta',
                    jurisdiction: 'Jakarta',
                    level: 'regional',
                    category: 'pln',
                    importance: 'high',
                    notes: 'Key contact for Jakarta region',
                    lastContact: '2025-03-15',
                    nextContact: '2025-04-15',
                    createdBy: 'Idan Syahidan',
                    createdDate: '2025-01-15T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2025-03-15T00:00:00.000Z'
                },
                {
                    id: 2,
                    name: 'Ahmad Wijaya',
                    position: 'Director General',
                    organization: 'Ministry of Energy',
                    department: 'Renewable Energy',
                    contactPerson: 'Ahmad Wijaya',
                    email: 'ahmad.wijaya@esdm.go.id',
                    phone: '+62 21 5555 2001',
                    address: 'Jl. Medan Merdeka Barat No. 6, Jakarta',
                    jurisdiction: 'National',
                    level: 'national',
                    category: 'government',
                    importance: 'high',
                    notes: 'Key decision maker for renewable energy policies',
                    lastContact: '2025-03-10',
                    nextContact: '2025-04-10',
                    createdBy: 'Elivia Yestiana',
                    createdDate: '2025-01-20T00:00:00.000Z',
                    updatedBy: 'Elivia Yestiana',
                    updatedDate: '2025-03-10T00:00:00.000Z'
                },
                {
                    id: 3,
                    name: 'Dewi Lestari',
                    position: 'Section Head',
                    organization: 'Directorate General of Electricity',
                    department: 'Renewable Energy',
                    contactPerson: 'Dewi Lestari',
                    email: 'dewi.lestari@djk.esdm.go.id',
                    phone: '+62 21 5555 3001',
                    address: 'Jl. Gatot Subroto No. 49, Jakarta',
                    jurisdiction: 'National',
                    level: 'national',
                    category: 'government',
                    importance: 'medium',
                    notes: 'Handles DJK permit applications',
                    lastContact: '2025-03-05',
                    nextContact: '2025-04-05',
                    createdBy: 'Idan Syahidan',
                    createdDate: '2025-01-25T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2025-03-05T00:00:00.000Z'
                },
                {
                    id: 4,
                    name: 'Rudi Hermawan',
                    position: 'Regional Manager',
                    organization: 'PLN',
                    department: 'Transmission',
                    contactPerson: 'Rudi Hermawan',
                    email: 'rudi.hermawan@pln.co.id',
                    phone: '+62 31 5555 4001',
                    address: 'Jl. Surabaya No. 10, Surabaya',
                    jurisdiction: 'East Java',
                    level: 'regional',
                    category: 'pln',
                    importance: 'high',
                    notes: 'Key contact for East Java region',
                    lastContact: '2025-03-12',
                    nextContact: '2025-04-12',
                    createdBy: 'Elivia Yestiana',
                    createdDate: '2025-02-01T00:00:00.000Z',
                    updatedBy: 'Elivia Yestiana',
                    updatedDate: '2025-03-12T00:00:00.000Z'
                }
            ],
            policies: [
                {
                    id: 1,
                    title: 'Regulation No. 49/2023 on Rooftop Solar PV',
                    description: 'New regulation for rooftop solar PV installations',
                    category: 'solar',
                    type: 'regulation',
                    issuingBody: 'Ministry of Energy',
                    effectiveDate: '2023-12-01',
                    expiryDate: '2024-12-01',
                    status: 'active',
                    relevance: 'high',
                    summary: 'Updated requirements for rooftop solar PV installations',
                    keyPoints: [
                        'Simplified licensing process',
                        'New capacity limits',
                        'Updated technical standards'
                    ],
                    documents: ['regulation_49_2023.pdf'],
                    tags: ['solar', 'rooftop', 'regulation'],
                    uploadedBy: 'Idan Syahidan',
                    uploadedDate: '2023-12-01T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2023-12-01T00:00:00.000Z'
                },
                {
                    id: 2,
                    title: 'Circular on Net Metering Policy',
                    description: 'Implementation guidelines for net metering',
                    category: 'policy',
                    type: 'circular',
                    issuingBody: 'PLN',
                    effectiveDate: '2024-01-15',
                    expiryDate: '2025-01-15',
                    status: 'active',
                    relevance: 'high',
                    summary: 'Guidelines for implementing net metering systems',
                    keyPoints: [
                        'Tariff structure',
                        'Connection requirements',
                        'Billing procedures'
                    ],
                    documents: ['net_metering_circular.pdf'],
                    tags: ['net-metering', 'policy', 'pln'],
                    uploadedBy: 'Elivia Yestiana',
                    uploadedDate: '2024-01-15T00:00:00.000Z',
                    updatedBy: 'Elivia Yestiana',
                    updatedDate: '2024-01-15T00:00:00.000Z'
                },
                {
                    id: 3,
                    title: 'Guidelines for Solar PV Installation',
                    description: 'Technical guidelines for solar PV system installation',
                    category: 'solar',
                    type: 'guideline',
                    issuingBody: 'Directorate General of Electricity',
                    effectiveDate: '2024-02-01',
                    expiryDate: '2025-02-01',
                    status: 'active',
                    relevance: 'medium',
                    summary: 'Technical requirements and standards for solar PV installations',
                    keyPoints: [
                        'Installation standards',
                        'Safety requirements',
                        'Grid connection procedures'
                    ],
                    documents: ['solar_pv_guidelines.pdf'],
                    tags: ['solar', 'technical', 'guidelines'],
                    uploadedBy: 'Idan Syahidan',
                    uploadedDate: '2024-02-01T00:00:00.000Z',
                    updatedBy: 'Idan Syahidan',
                    updatedDate: '2024-02-01T00:00:00.000Z'
                }
            ]
        };

        res.json({
            success: true,
            data: mockData
        });
    } catch (error) {
        console.error('Error fetching government relations data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch government relations data'
        });
    }
});

// Permit Management Routes

// Get all permits
router.get('/permits', async (req, res) => {
    try {
        // Mock permits data
        const mockPermits = [
            {
                id: 1,
                projectId: 1,
                projectName: 'Solar Panel Installation - Jakarta',
                permitType: 'PLN',
                permitNumber: 'PLN/2025/001',
                issuingAuthority: 'PLN UP3 Jakarta',
                status: 'approved',
                submissionDate: '2025-01-15',
                expectedDate: '2025-02-15',
                issuedDate: '2025-02-10',
                expiryDate: '2026-02-10',
                documents: ['application.pdf', 'technical_specs.pdf'],
                notes: 'Permit approved with conditions',
                assignedTo: 'Idan Syahidan',
                priority: 'high',
                createdBy: 'Idan Syahidan',
                createdDate: '2025-01-15T00:00:00.000Z',
                updatedBy: 'Idan Syahidan',
                updatedDate: '2025-02-10T00:00:00.000Z'
            },
            {
                id: 2,
                projectId: 2,
                projectName: 'Wind Turbine Installation - Surabaya',
                permitType: 'ESDM',
                permitNumber: 'ESDM/2025/002',
                issuingAuthority: 'Ministry of Energy',
                status: 'in_review',
                submissionDate: '2025-02-01',
                expectedDate: '2025-03-01',
                issuedDate: null,
                expiryDate: null,
                documents: ['feasibility_study.pdf'],
                notes: 'Under review by technical team',
                assignedTo: 'Elivia Yestiana',
                priority: 'medium',
                createdBy: 'Elivia Yestiana',
                createdDate: '2025-02-01T00:00:00.000Z',
                updatedBy: 'Elivia Yestiana',
                updatedDate: '2025-02-01T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockPermits
        });
    } catch (error) {
        console.error('Error fetching permits:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch permits'
        });
    }
});

// Create new permit
router.post('/permits', async (req, res) => {
    try {
        const permitData = req.body;
        
        // Mock permit creation - in real implementation, save to database
        console.log('Creating permit:', permitData);
        
        res.json({
            success: true,
            message: 'Permit created successfully',
            data: {
                id: Date.now(),
                ...permitData,
                createdBy: permitData.createdBy,
                createdDate: new Date().toISOString(),
                updatedBy: permitData.createdBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error creating permit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create permit'
        });
    }
});

// Update permit status
router.put('/permits/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, updatedBy, updatedDate } = req.body;
        
        // Mock status update - in real implementation, update in database
        console.log(`Updating permit ${id} status to:`, { status, updatedBy, updatedDate });
        
        res.json({
            success: true,
            message: 'Permit status updated successfully',
            data: {
                id: parseInt(id),
                status: status,
                updatedBy: updatedBy,
                updatedDate: updatedDate || new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating permit status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update permit status'
        });
    }
});

// Update permit
router.put('/permits/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const permitData = req.body;
        
        // Mock permit update - in real implementation, update in database
        console.log(`Updating permit ${id}:`, permitData);
        
        res.json({
            success: true,
            message: 'Permit updated successfully',
            data: {
                id: parseInt(id),
                ...permitData,
                updatedBy: permitData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating permit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update permit'
        });
    }
});

// Delete permit
router.delete('/permits/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock permit deletion - in real implementation, delete from database
        console.log(`Deleting permit ${id}`);
        
        res.json({
            success: true,
            message: 'Permit deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting permit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete permit'
        });
    }
});

// Stakeholder Management Routes

// Get all stakeholders
router.get('/stakeholders', async (req, res) => {
    try {
        // Mock stakeholders data
        const mockStakeholders = [
            {
                id: 1,
                name: 'Budi Santoso',
                position: 'UP3 Manager',
                organization: 'PLN',
                department: 'Distribution',
                contactPerson: 'Budi Santoso',
                email: 'budi.santoso@pln.co.id',
                phone: '+62 21 5555 1001',
                address: 'Jl. MH Thamrin No. 1, Jakarta',
                jurisdiction: 'Jakarta',
                level: 'regional',
                category: 'pln',
                importance: 'high',
                notes: 'Key contact for Jakarta region',
                lastContact: '2025-03-15',
                nextContact: '2025-04-15',
                createdBy: 'Idan Syahidan',
                createdDate: '2025-01-15T00:00:00.000Z',
                updatedBy: 'Idan Syahidan',
                updatedDate: '2025-03-15T00:00:00.000Z'
            },
            {
                id: 2,
                name: 'Ahmad Wijaya',
                position: 'Director General',
                organization: 'Ministry of Energy',
                department: 'Renewable Energy',
                contactPerson: 'Ahmad Wijaya',
                email: 'ahmad.wijaya@esdm.go.id',
                phone: '+62 21 5555 2001',
                address: 'Jl. Medan Merdeka Barat No. 6, Jakarta',
                jurisdiction: 'National',
                level: 'national',
                category: 'government',
                importance: 'high',
                notes: 'Key decision maker for renewable energy policies',
                lastContact: '2025-03-10',
                nextContact: '2025-04-10',
                createdBy: 'Elivia Yestiana',
                createdDate: '2025-01-20T00:00:00.000Z',
                updatedBy: 'Elivia Yestiana',
                updatedDate: '2025-03-10T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockStakeholders
        });
    } catch (error) {
        console.error('Error fetching stakeholders:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch stakeholders'
        });
    }
});

// Create new stakeholder
router.post('/stakeholders', async (req, res) => {
    try {
        const stakeholderData = req.body;
        
        // Mock stakeholder creation - in real implementation, save to database
        console.log('Creating stakeholder:', stakeholderData);
        
        res.json({
            success: true,
            message: 'Stakeholder created successfully',
            data: {
                id: Date.now(),
                ...stakeholderData,
                createdBy: stakeholderData.createdBy,
                createdDate: new Date().toISOString(),
                updatedBy: stakeholderData.createdBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error creating stakeholder:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create stakeholder'
        });
    }
});

// Update stakeholder
router.put('/stakeholders/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const stakeholderData = req.body;
        
        // Mock stakeholder update - in real implementation, update in database
        console.log(`Updating stakeholder ${id}:`, stakeholderData);
        
        res.json({
            success: true,
            message: 'Stakeholder updated successfully',
            data: {
                id: parseInt(id),
                ...stakeholderData,
                updatedBy: stakeholderData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating stakeholder:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update stakeholder'
        });
    }
});

// Delete stakeholder
router.delete('/stakeholders/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock stakeholder deletion - in real implementation, delete from database
        console.log(`Deleting stakeholder ${id}`);
        
        res.json({
            success: true,
            message: 'Stakeholder deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting stakeholder:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete stakeholder'
        });
    }
});

// Policy Management Routes

// Get all policies
router.get('/policies', async (req, res) => {
    try {
        // Mock policies data
        const mockPolicies = [
            {
                id: 1,
                title: 'Regulation No. 49/2023 on Rooftop Solar PV',
                description: 'New regulation for rooftop solar PV installations',
                category: 'solar',
                type: 'regulation',
                issuingBody: 'Ministry of Energy',
                effectiveDate: '2023-12-01',
                expiryDate: '2024-12-01',
                status: 'active',
                relevance: 'high',
                summary: 'Updated requirements for rooftop solar PV installations',
                keyPoints: [
                    'Simplified licensing process',
                    'New capacity limits',
                    'Updated technical standards'
                ],
                documents: ['regulation_49_2023.pdf'],
                tags: ['solar', 'rooftop', 'regulation'],
                uploadedBy: 'Idan Syahidan',
                uploadedDate: '2023-12-01T00:00:00.000Z',
                updatedBy: 'Idan Syahidan',
                updatedDate: '2023-12-01T00:00:00.000Z'
            },
            {
                id: 2,
                title: 'Circular on Net Metering Policy',
                description: 'Implementation guidelines for net metering',
                category: 'policy',
                type: 'circular',
                issuingBody: 'PLN',
                effectiveDate: '2024-01-15',
                expiryDate: '2025-01-15',
                status: 'active',
                relevance: 'high',
                summary: 'Guidelines for implementing net metering systems',
                keyPoints: [
                    'Tariff structure',
                    'Connection requirements',
                    'Billing procedures'
                ],
                documents: ['net_metering_circular.pdf'],
                tags: ['net-metering', 'policy', 'pln'],
                uploadedBy: 'Elivia Yestiana',
                uploadedDate: '2024-01-15T00:00:00.000Z',
                updatedBy: 'Elivia Yestiana',
                updatedDate: '2024-01-15T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockPolicies
        });
    } catch (error) {
        console.error('Error fetching policies:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch policies'
        });
    }
});

// Upload new policy
router.post('/policies', async (req, res) => {
    try {
        const policyData = req.body;
        
        // Mock policy upload - in real implementation, save to database and handle file uploads
        console.log('Uploading policy:', policyData);
        
        res.json({
            success: true,
            message: 'Policy uploaded successfully',
            data: {
                id: Date.now(),
                ...policyData,
                uploadedBy: policyData.uploadedBy,
                uploadedDate: new Date().toISOString(),
                updatedBy: policyData.uploadedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error uploading policy:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload policy'
        });
    }
});

// Update policy
router.put('/policies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const policyData = req.body;
        
        // Mock policy update - in real implementation, update in database
        console.log(`Updating policy ${id}:`, policyData);
        
        res.json({
            success: true,
            message: 'Policy updated successfully',
            data: {
                id: parseInt(id),
                ...policyData,
                updatedBy: policyData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating policy:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update policy'
        });
    }
});

// Delete policy
router.delete('/policies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock policy deletion - in real implementation, delete from database
        console.log(`Deleting policy ${id}`);
        
        res.json({
            success: true,
            message: 'Policy deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting policy:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete policy'
        });
    }
});

module.exports = router;
