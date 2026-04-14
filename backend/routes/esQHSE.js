const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all E&S and QHSE data
router.get('/all', async (req, res) => {
    try {
        // Mock E&S and QHSE data
        const mockData = {
            audits: [
                {
                    id: 1,
                    projectId: 1,
                    projectName: 'Solar Panel Installation - Jakarta',
                    auditDate: '2025-03-15',
                    auditorName: 'John Smith',
                    auditType: 'routine',
                    location: 'Jakarta Site',
                    weatherConditions: 'Clear',
                    safetyScore: 85,
                    environmentalScore: 90,
                    findings: [
                        { category: 'safety', severity: 'medium', description: 'Some safety signs need replacement' },
                        { category: 'environmental', severity: 'low', description: 'Minor waste management issue' }
                    ],
                    recommendations: [
                        'Replace safety signs within 2 weeks',
                        'Improve waste segregation procedures'
                    ],
                    followUpRequired: true,
                    followUpDate: '2025-03-29',
                    status: 'completed',
                    documents: ['audit_report.pdf', 'photos.zip'],
                    notes: 'Overall good performance with minor issues',
                    createdBy: 'John Smith',
                    createdDate: '2025-03-15T00:00:00.000Z',
                    updatedBy: 'John Smith',
                    updatedDate: '2025-03-15T00:00:00.000Z'
                },
                {
                    id: 2,
                    projectId: 2,
                    projectName: 'Wind Turbine Installation - Surabaya',
                    auditDate: '2025-03-10',
                    auditorName: 'Sarah Johnson',
                    auditType: 'incident',
                    location: 'Surabaya Site',
                    weatherConditions: 'Rainy',
                    safetyScore: 75,
                    environmentalScore: 80,
                    findings: [
                        { category: 'safety', severity: 'high', description: 'Fall protection system needs attention' },
                        { category: 'environmental', severity: 'medium', description: 'Spill containment inadequate' }
                    ],
                    recommendations: [
                        'Immediate inspection of fall protection',
                        'Upgrade spill containment system'
                    ],
                    followUpRequired: true,
                    followUpDate: '2025-03-17',
                    status: 'ongoing',
                    documents: ['incident_report.pdf'],
                    notes: 'Incident investigation completed',
                    createdBy: 'Sarah Johnson',
                    createdDate: '2025-03-10T00:00:00.000Z',
                    updatedBy: 'Sarah Johnson',
                    updatedDate: '2025-03-10T00:00:00.000Z'
                },
                {
                    id: 3,
                    projectId: 3,
                    projectName: 'Solar Hybrid System - Bandung',
                    auditDate: '2025-03-05',
                    auditorName: 'Mike Davis',
                    auditType: 'compliance',
                    location: 'Bandung Site',
                    weatherConditions: 'Cloudy',
                    safetyScore: 92,
                    environmentalScore: 88,
                    findings: [
                        { category: 'safety', severity: 'low', description: 'Minor documentation gaps' }
                    ],
                    recommendations: [
                        'Update safety documentation',
                        'Conduct refresher training'
                    ],
                    followUpRequired: false,
                    followUpDate: '',
                    status: 'completed',
                    documents: ['compliance_audit.pdf'],
                    notes: 'Compliance audit successful',
                    createdBy: 'Mike Davis',
                    createdDate: '2025-03-05T00:00:00.000Z',
                    updatedBy: 'Mike Davis',
                    updatedDate: '2025-03-05T00:00:00.000Z'
                }
            ],
            equipment: [
                {
                    id: 1,
                    projectId: 1,
                    projectName: 'Solar Panel Installation - Jakarta',
                    equipmentName: 'Safety Harness - Set A',
                    equipmentType: 'personal_protective_equipment',
                    serialNumber: 'SH-2025-001',
                    location: 'Main Site Office',
                    lastInspectionDate: '2025-03-01',
                    nextInspectionDate: '2025-04-01',
                    inspectionFrequency: 'monthly',
                    status: 'good',
                    condition: 'Excellent condition, no issues found',
                    inspectorName: 'Mike Davis',
                    findings: 'No issues found',
                    maintenanceRequired: false,
                    maintenanceNotes: '',
                    certificationNumber: 'PPE-2025-001',
                    certificationExpiry: '2025-12-31',
                    documents: ['inspection_report.pdf'],
                    createdBy: 'Mike Davis',
                    createdDate: '2025-03-01T00:00:00.000Z',
                    updatedBy: 'Mike Davis',
                    updatedDate: '2025-03-01T00:00:00.000Z'
                },
                {
                    id: 2,
                    projectId: 2,
                    projectName: 'Wind Turbine Installation - Surabaya',
                    equipmentName: 'Fire Extinguisher - ABC Type',
                    equipmentType: 'fire_safety',
                    serialNumber: 'FE-2025-002',
                    location: 'Site Storage',
                    lastInspectionDate: '2025-03-05',
                    nextInspectionDate: '2025-04-05',
                    inspectionFrequency: 'monthly',
                    status: 'needs_attention',
                    condition: 'Pressure gauge showing low',
                    inspectorName: 'Tom Wilson',
                    findings: 'Pressure gauge below recommended level',
                    maintenanceRequired: true,
                    maintenanceNotes: 'Requires recharging within 1 week',
                    certificationNumber: 'FS-2025-002',
                    certificationExpiry: '2025-06-30',
                    documents: ['inspection_report.pdf'],
                    createdBy: 'Tom Wilson',
                    createdDate: '2025-03-05T00:00:00.000Z',
                    updatedBy: 'Tom Wilson',
                    updatedDate: '2025-03-05T00:00:00.000Z'
                },
                {
                    id: 3,
                    projectId: 3,
                    projectName: 'Solar Hybrid System - Bandung',
                    equipmentName: 'Fall Protection System',
                    equipmentType: 'fall_protection',
                    serialNumber: 'FP-2025-003',
                    location: 'Installation Area',
                    lastInspectionDate: '2025-03-10',
                    nextInspectionDate: '2025-04-10',
                    inspectionFrequency: 'monthly',
                    status: 'good',
                    condition: 'All components in good condition',
                    inspectorName: 'John Smith',
                    findings: 'No issues found',
                    maintenanceRequired: false,
                    maintenanceNotes: '',
                    certificationNumber: 'FP-2025-003',
                    certificationExpiry: '2025-09-30',
                    documents: ['inspection_report.pdf'],
                    createdBy: 'John Smith',
                    createdDate: '2025-03-10T00:00:00.000Z',
                    updatedBy: 'John Smith',
                    updatedDate: '2025-03-10T00:00:00.000Z'
                }
            ],
            certifications: [
                {
                    id: 1,
                    certificationName: 'ISO 45001:2018 - Occupational Health and Safety',
                    certificationType: 'iso',
                    issuingBody: 'SGS',
                    certificationNumber: 'ISO-45001-2025-001',
                    issuedDate: '2025-01-15',
                    expiryDate: '2026-01-15',
                    status: 'active',
                    scope: 'Solar and Wind Energy Projects',
                    owner: 'Quality Department',
                    reminderDays: 90,
                    documents: ['iso_certificate.pdf'],
                    notes: 'Annual surveillance audit due in October',
                    autoRenewal: true,
                    createdBy: 'Quality Department',
                    createdDate: '2025-01-15T00:00:00.000Z',
                    updatedBy: 'Quality Department',
                    updatedDate: '2025-01-15T00:00:00.000Z'
                },
                {
                    id: 2,
                    certificationName: 'B Corp Certification',
                    certificationType: 'b_corp',
                    issuingBody: 'B Lab',
                    certificationNumber: 'BCORP-2025-002',
                    issuedDate: '2025-02-01',
                    expiryDate: '2026-02-01',
                    status: 'active',
                    scope: 'Corporate Social Responsibility',
                    owner: 'CSR Department',
                    reminderDays: 120,
                    documents: ['bcorp_certificate.pdf'],
                    notes: 'Recertification process starts in November',
                    autoRenewal: false,
                    createdBy: 'CSR Department',
                    createdDate: '2025-02-01T00:00:00.000Z',
                    updatedBy: 'CSR Department',
                    updatedDate: '2025-02-01T00:00:00.000Z'
                },
                {
                    id: 3,
                    certificationName: 'ISO 14001:2015 - Environmental Management',
                    certificationType: 'iso',
                    issuingBody: 'TÜV SÜD',
                    certificationNumber: 'ISO-14001-2025-003',
                    issuedDate: '2025-03-01',
                    expiryDate: '2026-03-01',
                    status: 'expiring_soon',
                    scope: 'Environmental Management System',
                    owner: 'Environmental Department',
                    reminderDays: 60,
                    documents: ['iso_14001_certificate.pdf'],
                    notes: 'Expiring in 30 days - renewal process initiated',
                    autoRenewal: true,
                    createdBy: 'Environmental Department',
                    createdDate: '2025-03-01T00:00:00.000Z',
                    updatedBy: 'Environmental Department',
                    updatedDate: '2025-03-01T00:00:00.000Z'
                },
                {
                    id: 4,
                    certificationName: 'ISO 9001:2015 - Quality Management',
                    certificationType: 'iso',
                    issuingBody: 'Bureau Veritas',
                    certificationNumber: 'ISO-9001-2025-004',
                    issuedDate: '2025-01-10',
                    expiryDate: '2027-01-10',
                    status: 'active',
                    scope: 'Quality Management System',
                    owner: 'Quality Department',
                    reminderDays: 90,
                    documents: ['iso_9001_certificate.pdf'],
                    notes: 'Next surveillance audit in July',
                    autoRenewal: true,
                    createdBy: 'Quality Department',
                    createdDate: '2025-01-10T00:00:00.000Z',
                    updatedBy: 'Quality Department',
                    updatedDate: '2025-01-10T00:00:00.000Z'
                }
            ]
        };

        res.json({
            success: true,
            data: mockData
        });
    } catch (error) {
        console.error('Error fetching E&S and QHSE data:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch E&S and QHSE data'
        });
    }
});

// HSE Audit Management Routes

// Get all audits
router.get('/audits', async (req, res) => {
    try {
        // Mock audits data
        const mockAudits = [
            {
                id: 1,
                projectId: 1,
                projectName: 'Solar Panel Installation - Jakarta',
                auditDate: '2025-03-15',
                auditorName: 'John Smith',
                auditType: 'routine',
                location: 'Jakarta Site',
                weatherConditions: 'Clear',
                safetyScore: 85,
                environmentalScore: 90,
                findings: [
                    { category: 'safety', severity: 'medium', description: 'Some safety signs need replacement' },
                    { category: 'environmental', severity: 'low', description: 'Minor waste management issue' }
                ],
                recommendations: [
                    'Replace safety signs within 2 weeks',
                    'Improve waste segregation procedures'
                ],
                followUpRequired: true,
                followUpDate: '2025-03-29',
                status: 'completed',
                documents: ['audit_report.pdf', 'photos.zip'],
                notes: 'Overall good performance with minor issues',
                createdBy: 'John Smith',
                createdDate: '2025-03-15T00:00:00.000Z',
                updatedBy: 'John Smith',
                updatedDate: '2025-03-15T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockAudits
        });
    } catch (error) {
        console.error('Error fetching audits:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch audits'
        });
    }
});

// Create new audit
router.post('/audits', async (req, res) => {
    try {
        const auditData = req.body;
        
        // Mock audit creation - in real implementation, save to database
        console.log('Creating HSE audit:', auditData);
        
        res.json({
            success: true,
            message: 'HSE audit created successfully',
            data: {
                id: Date.now(),
                ...auditData,
                createdBy: auditData.createdBy,
                createdDate: new Date().toISOString(),
                updatedBy: auditData.createdBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error creating HSE audit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create HSE audit'
        });
    }
});

// Update audit
router.put('/audits/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const auditData = req.body;
        
        // Mock audit update - in real implementation, update in database
        console.log(`Updating audit ${id}:`, auditData);
        
        res.json({
            success: true,
            message: 'HSE audit updated successfully',
            data: {
                id: parseInt(id),
                ...auditData,
                updatedBy: auditData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating HSE audit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update HSE audit'
        });
    }
});

// Delete audit
router.delete('/audits/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock audit deletion - in real implementation, delete from database
        console.log(`Deleting audit ${id}`);
        
        res.json({
            success: true,
            message: 'HSE audit deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting HSE audit:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete HSE audit'
        });
    }
});

// Safety Equipment Management Routes

// Get all equipment
router.get('/equipment', async (req, res) => {
    try {
        // Mock equipment data
        const mockEquipment = [
            {
                id: 1,
                projectId: 1,
                projectName: 'Solar Panel Installation - Jakarta',
                equipmentName: 'Safety Harness - Set A',
                equipmentType: 'personal_protective_equipment',
                serialNumber: 'SH-2025-001',
                location: 'Main Site Office',
                lastInspectionDate: '2025-03-01',
                nextInspectionDate: '2025-04-01',
                inspectionFrequency: 'monthly',
                status: 'good',
                condition: 'Excellent condition, no issues found',
                inspectorName: 'Mike Davis',
                findings: 'No issues found',
                maintenanceRequired: false,
                maintenanceNotes: '',
                certificationNumber: 'PPE-2025-001',
                certificationExpiry: '2025-12-31',
                documents: ['inspection_report.pdf'],
                createdBy: 'Mike Davis',
                createdDate: '2025-03-01T00:00:00.000Z',
                updatedBy: 'Mike Davis',
                updatedDate: '2025-03-01T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockEquipment
        });
    } catch (error) {
        console.error('Error fetching equipment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch equipment'
        });
    }
});

// Create new equipment
router.post('/equipment', async (req, res) => {
    try {
        const equipmentData = req.body;
        
        // Mock equipment creation - in real implementation, save to database
        console.log('Creating safety equipment:', equipmentData);
        
        res.json({
            success: true,
            message: 'Safety equipment added successfully',
            data: {
                id: Date.now(),
                ...equipmentData,
                createdBy: equipmentData.createdBy,
                createdDate: new Date().toISOString(),
                updatedBy: equipmentData.createdBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error creating safety equipment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create safety equipment'
        });
    }
});

// Update equipment
router.put('/equipment/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const equipmentData = req.body;
        
        // Mock equipment update - in real implementation, update in database
        console.log(`Updating equipment ${id}:`, equipmentData);
        
        res.json({
            success: true,
            message: 'Safety equipment updated successfully',
            data: {
                id: parseInt(id),
                ...equipmentData,
                updatedBy: equipmentData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating safety equipment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update safety equipment'
        });
    }
});

// Delete equipment
router.delete('/equipment/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock equipment deletion - in real implementation, delete from database
        console.log(`Deleting equipment ${id}`);
        
        res.json({
            success: true,
            message: 'Safety equipment deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting safety equipment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete safety equipment'
        });
    }
});

// Certification Management Routes

// Get all certifications
router.get('/certifications', async (req, res) => {
    try {
        // Mock certifications data
        const mockCertifications = [
            {
                id: 1,
                certificationName: 'ISO 45001:2018 - Occupational Health and Safety',
                certificationType: 'iso',
                issuingBody: 'SGS',
                certificationNumber: 'ISO-45001-2025-001',
                issuedDate: '2025-01-15',
                expiryDate: '2026-01-15',
                status: 'active',
                scope: 'Solar and Wind Energy Projects',
                owner: 'Quality Department',
                reminderDays: 90,
                documents: ['iso_certificate.pdf'],
                notes: 'Annual surveillance audit due in October',
                autoRenewal: true,
                createdBy: 'Quality Department',
                createdDate: '2025-01-15T00:00:00.000Z',
                updatedBy: 'Quality Department',
                updatedDate: '2025-01-15T00:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            data: mockCertifications
        });
    } catch (error) {
        console.error('Error fetching certifications:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch certifications'
        });
    }
});

// Create new certification
router.post('/certifications', async (req, res) => {
    try {
        const certificationData = req.body;
        
        // Mock certification creation - in real implementation, save to database
        console.log('Creating certification:', certificationData);
        
        res.json({
            success: true,
            message: 'Certification added successfully',
            data: {
                id: Date.now(),
                ...certificationData,
                createdBy: certificationData.createdBy,
                createdDate: new Date().toISOString(),
                updatedBy: certificationData.createdBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error creating certification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create certification'
        });
    }
});

// Update certification
router.put('/certifications/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const certificationData = req.body;
        
        // Mock certification update - in real implementation, update in database
        console.log(`Updating certification ${id}:`, certificationData);
        
        res.json({
            success: true,
            message: 'Certification updated successfully',
            data: {
                id: parseInt(id),
                ...certificationData,
                updatedBy: certificationData.updatedBy,
                updatedDate: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error updating certification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update certification'
        });
    }
});

// Delete certification
router.delete('/certifications/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock certification deletion - in real implementation, delete from database
        console.log(`Deleting certification ${id}`);
        
        res.json({
            success: true,
            message: 'Certification deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting certification:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete certification'
        });
    }
});

// Report Generation Route

// Generate E&S Report
router.post('/generate-report', async (req, res) => {
    try {
        const reportData = req.body;
        
        // Mock report generation - in real implementation, generate PDF/Excel report
        console.log('Generating E&S report:', reportData);
        
        // Simulate report generation
        const reportUrl = `/reports/es-qhse-report-${Date.now()}.pdf`;
        
        // Simulate sending emails to shareholders
        console.log('Sending report to shareholders:', reportData.recipients);
        
        res.json({
            success: true,
            message: 'E&S Report generated and sent to shareholders successfully',
            data: {
                reportId: Date.now(),
                reportUrl: reportUrl,
                generatedAt: new Date().toISOString(),
                recipients: reportData.recipients,
                format: reportData.format,
                sections: {
                    audits: reportData.includeAudits,
                    equipment: reportData.includeEquipment,
                    certifications: reportData.includeCertifications
                }
            }
        });
    } catch (error) {
        console.error('Error generating E&S report:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate E&S report'
        });
    }
});

// Get certification reminders
router.get('/certification-reminders', async (req, res) => {
    try {
        // Mock certification reminders
        const mockReminders = [
            {
                id: 3,
                certificationName: 'ISO 14001:2015 - Environmental Management',
                expiryDate: '2026-03-01',
                daysUntilExpiry: 30,
                reminderDays: 60,
                status: 'expiring_soon',
                owner: 'Environmental Department',
                actionRequired: 'Renewal process initiated'
            }
        ];

        res.json({
            success: true,
            data: mockReminders
        });
    } catch (error) {
        console.error('Error fetching certification reminders:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch certification reminders'
        });
    }
});

// Get equipment inspection schedule
router.get('/equipment-schedule', async (req, res) => {
    try {
        // Mock equipment inspection schedule
        const mockSchedule = [
            {
                id: 1,
                equipmentName: 'Safety Harness - Set A',
                nextInspectionDate: '2025-04-01',
                inspectionFrequency: 'monthly',
                daysUntilInspection: 15,
                status: 'scheduled',
                inspectorName: 'Mike Davis'
            },
            {
                id: 2,
                equipmentName: 'Fire Extinguisher - ABC Type',
                nextInspectionDate: '2025-04-05',
                inspectionFrequency: 'monthly',
                daysUntilInspection: 19,
                status: 'scheduled',
                inspectorName: 'Tom Wilson'
            }
        ];

        res.json({
            success: true,
            data: mockSchedule
        });
    } catch (error) {
        console.error('Error fetching equipment schedule:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch equipment schedule'
        });
    }
});

module.exports = router;
