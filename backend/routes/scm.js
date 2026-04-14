const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Vendors routes
router.get('/vendors', async (req, res) => {
    try {
        // Mock vendors data
        const mockVendors = [
            {
                id: 1,
                name: 'SolarTech Indonesia',
                type: 'EPC',
                contact_person: 'John Doe',
                email: 'john@solartech.id',
                phone: '+62 21 5555 1234',
                address: 'Jakarta, Indonesia',
                specialties: ['Solar Panel Installation', 'Maintenance'],
                rating: 4.5,
                status: 'active',
                created_at: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Energy Solutions Ltd',
                type: 'Supplier',
                contact_person: 'Jane Smith',
                email: 'jane@energysolutions.com',
                phone: '+62 21 5555 5678',
                address: 'Surabaya, Indonesia',
                specialties: ['Solar Panels', 'Inverters'],
                rating: 4.8,
                status: 'active',
                created_at: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Green Energy Corp',
                type: 'EPC',
                contact_person: 'Mike Johnson',
                email: 'mike@greenenergy.co.id',
                phone: '+62 21 5555 9012',
                address: 'Bandung, Indonesia',
                specialties: ['Wind Energy', 'Solar Hybrid'],
                rating: 4.2,
                status: 'inactive',
                created_at: new Date().toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockVendors
        });
    } catch (error) {
        console.error('Error fetching vendors:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch vendors'
        });
    }
});

router.post('/vendors', async (req, res) => {
    try {
        const vendorData = req.body;
        
        // Mock creation - in real implementation, save to database
        const newVendor = {
            id: Date.now(),
            ...vendorData,
            created_at: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Vendor created successfully',
            data: newVendor
        });
    } catch (error) {
        console.error('Error creating vendor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create vendor'
        });
    }
});

router.put('/vendors/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const vendorData = req.body;
        
        // Mock update - in real implementation, update in database
        const updatedVendor = {
            id: parseInt(id),
            ...vendorData,
            updated_at: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Vendor updated successfully',
            data: updatedVendor
        });
    } catch (error) {
        console.error('Error updating vendor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update vendor'
        });
    }
});

router.delete('/vendors/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Mock deletion - in real implementation, delete from database
        
        res.json({
            success: true,
            message: 'Vendor deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting vendor:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete vendor'
        });
    }
});

router.put('/vendors/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        // Mock status update - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Vendor status updated successfully'
        });
    } catch (error) {
        console.error('Error updating vendor status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update vendor status'
        });
    }
});

// Purchase Requests routes
router.get('/purchase-requests', async (req, res) => {
    try {
        // Mock purchase requests data
        const mockPRs = [
            {
                id: 1,
                pr_number: 'PR-2025-001',
                project_id: 1,
                project_name: 'Solar Panel Installation - Jakarta',
                requested_by: 'John Doe',
                requested_date: new Date().toISOString(),
                items: [
                    {
                        name: 'Solar Panels 300W',
                        quantity: 100,
                        unit_price: 2500000,
                        total_price: 250000000
                    }
                ],
                total_amount: 250000000,
                status: 'pending',
                approved_by: null,
                approved_date: null
            },
            {
                id: 2,
                pr_number: 'PR-2025-002',
                project_id: 2,
                project_name: 'Wind Turbine Installation - Surabaya',
                requested_by: 'Jane Smith',
                requested_date: new Date(Date.now() - 86400000).toISOString(),
                items: [
                    {
                        name: 'Inverter 5kW',
                        quantity: 20,
                        unit_price: 15000000,
                        total_price: 300000000
                    }
                ],
                total_amount: 300000000,
                status: 'approved',
                approved_by: 'Mike Johnson',
                approved_date: new Date().toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockPRs
        });
    } catch (error) {
        console.error('Error fetching purchase requests:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch purchase requests'
        });
    }
});

router.post('/purchase-requests', async (req, res) => {
    try {
        const prData = req.body;
        
        // Mock creation - in real implementation, save to database
        const newPR = {
            id: Date.now(),
            pr_number: `PR-2025-${String(Date.now()).slice(-3)}`,
            ...prData,
            created_at: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Purchase request created successfully',
            data: newPR
        });
    } catch (error) {
        console.error('Error creating purchase request:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create purchase request'
        });
    }
});

router.put('/purchase-requests/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const prData = req.body;
        
        // Mock update - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Purchase request updated successfully'
        });
    } catch (error) {
        console.error('Error updating purchase request:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update purchase request'
        });
    }
});

router.put('/purchase-requests/:id/approve', async (req, res) => {
    try {
        const { id } = req.params;
        const { approvedBy, approvedDate } = req.body;
        
        // Mock approval - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Purchase request approved successfully'
        });
    } catch (error) {
        console.error('Error approving purchase request:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to approve purchase request'
        });
    }
});

router.put('/purchase-requests/:id/reject', async (req, res) => {
    try {
        const { id } = req.params;
        const { rejectedBy, rejectedDate, rejectionReason } = req.body;
        
        // Mock rejection - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Purchase request rejected successfully'
        });
    } catch (error) {
        console.error('Error rejecting purchase request:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to reject purchase request'
        });
    }
});

// Materials routes
router.get('/materials', async (req, res) => {
    try {
        // Mock materials data
        const mockMaterials = [
            {
                id: 1,
                name: 'Solar Panel 300W',
                description: 'High efficiency monocrystalline solar panel',
                category: 'Solar Panels',
                unit: 'pcs',
                current_stock: 500,
                min_stock: 100,
                unit_price: 2500000,
                supplier: 'SolarTech Indonesia',
                location: 'Warehouse A',
                status: 'available',
                last_updated: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Inverter 5kW',
                description: 'Grid-tie solar inverter with monitoring',
                category: 'Inverters',
                unit: 'pcs',
                current_stock: 50,
                min_stock: 20,
                unit_price: 15000000,
                supplier: 'Energy Solutions Ltd',
                location: 'Warehouse B',
                status: 'available',
                last_updated: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Mounting Structure',
                description: 'Aluminum mounting structure for roof installation',
                category: 'Mounting',
                unit: 'set',
                current_stock: 30,
                min_stock: 50,
                unit_price: 5000000,
                supplier: 'Green Energy Corp',
                location: 'Warehouse A',
                status: 'low_stock',
                last_updated: new Date().toISOString()
            }
        ];

        res.json({
            success: true,
            data: mockMaterials
        });
    } catch (error) {
        console.error('Error fetching materials:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch materials'
        });
    }
});

router.post('/materials', async (req, res) => {
    try {
        const materialData = req.body;
        
        // Mock creation - in real implementation, save to database
        const newMaterial = {
            id: Date.now(),
            ...materialData,
            created_at: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Material created successfully',
            data: newMaterial
        });
    } catch (error) {
        console.error('Error creating material:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create material'
        });
    }
});

router.put('/materials/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const materialData = req.body;
        
        // Mock update - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Material updated successfully'
        });
    } catch (error) {
        console.error('Error updating material:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update material'
        });
    }
});

router.put('/materials/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, updatedBy, updatedDate } = req.body;
        
        // Mock status update - in real implementation, update in database
        
        res.json({
            success: true,
            message: 'Material status updated successfully'
        });
    } catch (error) {
        console.error('Error updating material status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update material status'
        });
    }
});

// Purchase Orders routes
router.get('/purchase-orders', async (req, res) => {
    try {
        // Mock purchase orders data
        const mockPOs = [
            {
                id: 1,
                po_number: 'PO-2025-001',
                vendor_id: 1,
                vendor_name: 'SolarTech Indonesia',
                items: [
                    {
                        name: 'Solar Panels 300W',
                        quantity: 100,
                        unit_price: 2500000,
                        total_price: 250000000
                    }
                ],
                total_amount: 250000000,
                status: 'ordered',
                order_date: new Date().toISOString(),
                expected_delivery: new Date(Date.now() + 86400000 * 14).toISOString(),
                tracking_number: 'TRK123456789'
            },
            {
                id: 2,
                po_number: 'PO-2025-002',
                vendor_id: 2,
                vendor_name: 'Energy Solutions Ltd',
                items: [
                    {
                        name: 'Inverter 5kW',
                        quantity: 20,
                        unit_price: 15000000,
                        total_price: 300000000
                    }
                ],
                total_amount: 300000000,
                status: 'in_transit',
                order_date: new Date(Date.now() - 86400000 * 7).toISOString(),
                expected_delivery: new Date(Date.now() + 86400000 * 7).toISOString(),
                tracking_number: 'TRK987654321'
            }
        ];

        res.json({
            success: true,
            data: mockPOs
        });
    } catch (error) {
        console.error('Error fetching purchase orders:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch purchase orders'
        });
    }
});

module.exports = router;
