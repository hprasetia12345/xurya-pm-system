const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all BAST documents
router.get('/bast-management', async (req, res) => {
    try {
        // Mock BAST data
        const mockBASTData = [
            {
                id: 1,
                bastNumber: 'BAST-2025-001',
                projectId: 1,
                projectName: 'Solar Panel Installation - Jakarta',
                customerId: 1,
                customerName: 'PT. Energy Solutions Indonesia',
                epcId: 1,
                epcPartner: 'SolarTech Indonesia',
                status: 'pending_customer',
                createdDate: new Date().toISOString(),
                expectedHandoverDate: new Date(Date.now() + 86400000 * 30).toISOString(),
                actualHandoverDate: null,
                signatures: {
                    xurya: {
                        signed: true,
                        signedBy: 'Masviki Agam',
                        signedDate: new Date().toISOString(),
                        signature: 'digital_signature_xurya_1_1718356800000'
                    },
                    customer: {
                        signed: false,
                        signedBy: null,
                        signedDate: null,
                        signature: null
                    },
                    epc: {
                        signed: true,
                        signedBy: 'John Doe',
                        signedDate: new Date(Date.now() - 86400000).toISOString(),
                        signature: 'digital_signature_epc_1_1718270400000'
                    }
                },
                omHandover: {
                    asBuiltDrawings: {
                        signed: false,
                        documents: [],
                        engineerSignature: '',
                        signingDate: ''
                    },
                    trainingHandover: {
                        completed: false,
                        trainingDate: '',
                        participants: [],
                        trainerName: '',
                        trainingMaterials: []
                    },
                    xuryaAppSetup: {
                        activated: false,
                        setupDate: '',
                        appVersion: '',
                        customerAccountCreated: false,
                        monitoringEnabled: false
                    }
                },
                omHandoverCompleted: false
            },
            {
                id: 2,
                bastNumber: 'BAST-2025-002',
                projectId: 2,
                projectName: 'Wind Turbine Installation - Surabaya',
                customerId: 2,
                customerName: 'PT. Renewable Power Surabaya',
                epcId: 2,
                epcPartner: 'Energy Solutions Ltd',
                status: 'draft',
                createdDate: new Date(Date.now() - 86400000 * 7).toISOString(),
                expectedHandoverDate: new Date(Date.now() + 86400000 * 60).toISOString(),
                actualHandoverDate: null,
                signatures: {
                    xurya: {
                        signed: false,
                        signedBy: null,
                        signedDate: null,
                        signature: null
                    },
                    customer: {
                        signed: false,
                        signedBy: null,
                        signedDate: null,
                        signature: null
                    },
                    epc: {
                        signed: false,
                        signedBy: null,
                        signedDate: null,
                        signature: null
                    }
                },
                omHandover: {
                    asBuiltDrawings: {
                        signed: false,
                        documents: [],
                        engineerSignature: '',
                        signingDate: ''
                    },
                    trainingHandover: {
                        completed: false,
                        trainingDate: '',
                        participants: [],
                        trainerName: '',
                        trainingMaterials: []
                    },
                    xuryaAppSetup: {
                        activated: false,
                        setupDate: '',
                        appVersion: '',
                        customerAccountCreated: false,
                        monitoringEnabled: false
                    }
                },
                omHandoverCompleted: false
            },
            {
                id: 3,
                bastNumber: 'BAST-2025-003',
                projectId: 3,
                projectName: 'Solar Hybrid System - Bandung',
                customerId: 3,
                customerName: 'PT. Green Energy Bandung',
                epcId: 3,
                epcPartner: 'Green Energy Corp',
                status: 'signed',
                createdDate: new Date(Date.now() - 86400000 * 14).toISOString(),
                expectedHandoverDate: new Date(Date.now() - 86400000 * 7).toISOString(),
                actualHandoverDate: new Date(Date.now() - 86400000 * 5).toISOString(),
                signatures: {
                    xurya: {
                        signed: true,
                        signedBy: 'Masviki Agam',
                        signedDate: new Date(Date.now() - 86400000 * 10).toISOString(),
                        signature: 'digital_signature_xurya_3_1718184000000'
                    },
                    customer: {
                        signed: true,
                        signedBy: 'Jane Smith',
                        signedDate: new Date(Date.now() - 86400000 * 6).toISOString(),
                        signature: 'digital_signature_customer_3_1718268800000'
                    },
                    epc: {
                        signed: true,
                        signedBy: 'Mike Johnson',
                        signedDate: new Date(Date.now() - 86400000 * 8).toISOString(),
                        signature: 'digital_signature_epc_3_1718193600000'
                    }
                },
                omHandover: {
                    asBuiltDrawings: {
                        signed: true,
                        documents: ['As-Built Drawing 1', 'As-Built Drawing 2'],
                        engineerSignature: 'Monika Adriani',
                        signingDate: new Date(Date.now() - 86400000 * 5).toISOString()
                    },
                    trainingHandover: {
                        completed: true,
                        trainingDate: new Date(Date.now() - 86400000 * 4).toISOString(),
                        participants: ['John Customer', 'Jane Customer'],
                        trainerName: 'Sarah Trainer',
                        trainingMaterials: ['Training Manual', 'User Guide']
                    },
                    xuryaAppSetup: {
                        activated: true,
                        setupDate: new Date(Date.now() - 86400000 * 3).toISOString(),
                        appVersion: 'v2.1.0',
                        customerAccountCreated: true,
                        monitoringEnabled: true
                    }
                },
                omHandoverCompleted: true
            }
        ];

        res.json({
            success: true,
            data: mockBASTData
        });
    } catch (error) {
        console.error('Error fetching BAST data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch BAST data'
        });
    }
});

// Sign BAST document
router.put('/bast-management/:id/sign', async (req, res) => {
    try {
        const { id } = req.params;
        const { party, signedBy, signedDate, signature } = req.body;
        
        // Mock signing process - in real implementation, update in database
        console.log(`Signing BAST ${id} by ${party}:`, { signedBy, signedDate, signature });
        
        res.json({
            success: true,
            message: `BAST signed successfully by ${party}`,
            data: {
                bastId: parseInt(id),
                party: party,
                signedBy: signedBy,
                signedDate: signedDate,
                signature: signature
            }
        });
    } catch (error) {
        console.error('Error signing BAST:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to sign BAST'
        });
    }
});

// Submit O&M Handover
router.post('/bast-management/om-handover', async (req, res) => {
    try {
        const omHandoverData = req.body;
        
        // Mock O&M handover submission - in real implementation, save to database
        console.log('Submitting O&M Handover:', omHandoverData);
        
        res.json({
            success: true,
            message: 'O&M Handover submitted successfully',
            data: {
                id: Date.now(),
                ...omHandoverData,
                submittedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error submitting O&M handover:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit O&M handover'
        });
    }
});

// Get BAST details by ID
router.get('/bast-management/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock BAST details - in real implementation, fetch from database
        const mockBASTDetails = {
            id: parseInt(id),
            bastNumber: `BAST-2025-${String(id).padStart(3, '0')}`,
            projectId: parseInt(id),
            projectName: `Project ${id} - Sample Project`,
            customerId: parseInt(id),
            customerName: `Customer ${id}`,
            epcId: parseInt(id),
            epcPartner: `EPC Partner ${id}`,
            status: 'pending_customer',
            createdDate: new Date().toISOString(),
            expectedHandoverDate: new Date(Date.now() + 86400000 * 30).toISOString(),
            actualHandoverDate: null,
            signatures: {
                xurya: {
                    signed: true,
                    signedBy: 'Masviki Agam',
                    signedDate: new Date().toISOString(),
                    signature: `digital_signature_xurya_${id}_${Date.now()}`
                },
                customer: {
                    signed: false,
                    signedBy: null,
                    signedDate: null,
                    signature: null
                },
                epc: {
                    signed: true,
                    signedBy: `EPC Manager ${id}`,
                    signedDate: new Date(Date.now() - 86400000).toISOString(),
                    signature: `digital_signature_epc_${id}_${Date.now() - 86400000}`
                }
            },
            documents: [
                {
                    id: 1,
                    name: 'Project Completion Report',
                    type: 'report',
                    uploadedBy: 'Masviki Agam',
                    uploadedDate: new Date().toISOString(),
                    fileUrl: `/documents/bast/${id}/completion_report.pdf`
                },
                {
                    id: 2,
                    name: 'Final Acceptance Certificate',
                    type: 'certificate',
                    uploadedBy: 'Masviki Agam',
                    uploadedDate: new Date().toISOString(),
                    fileUrl: `/documents/bast/${id}/acceptance_certificate.pdf`
                }
            ],
            omHandover: {
                asBuiltDrawings: {
                    signed: false,
                    documents: [],
                    engineerSignature: '',
                    signingDate: ''
                },
                trainingHandover: {
                    completed: false,
                    trainingDate: '',
                    participants: [],
                    trainerName: '',
                    trainingMaterials: []
                },
                xuryaAppSetup: {
                    activated: false,
                    setupDate: '',
                    appVersion: '',
                    customerAccountCreated: false,
                    monitoringEnabled: false
                }
            },
            omHandoverCompleted: false
        };

        res.json({
            success: true,
            data: mockBASTDetails
        });
    } catch (error) {
        console.error('Error fetching BAST details:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch BAST details'
        });
    }
});

// Create new BAST document
router.post('/bast-management', async (req, res) => {
    try {
        const bastData = req.body;
        
        // Mock BAST creation - in real implementation, save to database
        const newBAST = {
            id: Date.now(),
            bastNumber: `BAST-2025-${String(Date.now()).slice(-3)}`,
            ...bastData,
            status: 'draft',
            createdDate: new Date().toISOString(),
            signatures: {
                xurya: { signed: false, signedBy: null, signedDate: null, signature: null },
                customer: { signed: false, signedBy: null, signedDate: null, signature: null },
                epc: { signed: false, signedBy: null, signedDate: null, signature: null }
            },
            omHandover: {
                asBuiltDrawings: { signed: false, documents: [], engineerSignature: '', signingDate: '' },
                trainingHandover: { completed: false, trainingDate: '', participants: [], trainerName: '', trainingMaterials: [] },
                xuryaAppSetup: { activated: false, setupDate: '', appVersion: '', customerAccountCreated: false, monitoringEnabled: false }
            },
            omHandoverCompleted: false
        };

        res.json({
            success: true,
            message: 'BAST document created successfully',
            data: newBAST
        });
    } catch (error) {
        console.error('Error creating BAST document:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create BAST document'
        });
    }
});

// Update BAST document
router.put('/bast-management/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const bastData = req.body;
        
        // Mock BAST update - in real implementation, update in database
        console.log(`Updating BAST ${id}:`, bastData);
        
        res.json({
            success: true,
            message: 'BAST document updated successfully',
            data: {
                id: parseInt(id),
                ...bastData,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating BAST document:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update BAST document'
        });
    }
});

// Delete BAST document
router.delete('/bast-management/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock BAST deletion - in real implementation, delete from database
        console.log(`Deleting BAST ${id}`);
        
        res.json({
            success: true,
            message: 'BAST document deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting BAST document:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete BAST document'
        });
    }
});

module.exports = router;
