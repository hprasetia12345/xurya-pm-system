const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '..', 'uploads', 'vendor');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx|xls|xlsx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, PDF, DOC, DOCX, XLS, XLSX files are allowed.'));
    }
  }
});

// Mock data for Vendor Portal
const mockVendorData = {
  purchaseOrders: [
    {
      id: 1,
      poNumber: 'PO-2025-001',
      projectName: 'Solar Panel Installation - Jakarta',
      projectClient: 'PT. Jakarta Renewable Energy',
      vendorName: 'PT. Solar Tech Indonesia',
      orderDate: '2025-01-15',
      deliveryDate: '2025-02-15',
      totalAmount: 500000000,
      status: 'shipped',
      items: [
        {
          id: 1,
          itemName: 'Solar Panels - 500W',
          quantity: 100,
          unitPrice: 5000000,
          totalPrice: 500000000,
          specifications: 'Monocrystalline, 25-year warranty',
          deliveryStatus: 'shipped',
          trackingNumber: 'TRK123456789',
          shippedDate: '2025-02-01',
          estimatedArrival: '2025-02-10'
        }
      ],
      deliveryAddress: 'Jakarta Site Office, Jl. MH Thamrin No. 1',
      paymentTerms: 'NET 30',
      contactPerson: 'John Doe',
      contactPhone: '+62 21 5555 1001',
      specialInstructions: 'Handle with care, fragile items'
    },
    {
      id: 2,
      poNumber: 'PO-2025-002',
      projectName: 'Wind Turbine Installation - Surabaya',
      projectClient: 'PT. Surabaya Wind Power',
      vendorName: 'PT. Wind Energy Solutions',
      orderDate: '2025-02-01',
      deliveryDate: '2025-03-15',
      totalAmount: 750000000,
      status: 'preparing',
      items: [
        {
          id: 2,
          itemName: 'Wind Turbine Components',
          quantity: 5,
          unitPrice: 150000000,
          totalPrice: 750000000,
          specifications: '2MW turbine, complete assembly kit',
          deliveryStatus: 'preparing',
          trackingNumber: '',
          shippedDate: '',
          estimatedArrival: ''
        }
      ],
      deliveryAddress: 'Surabaya Site, Jl. Surabaya No. 10',
      paymentTerms: 'NET 45',
      contactPerson: 'Jane Smith',
      contactPhone: '+62 31 5555 2001',
      specialInstructions: 'Heavy equipment required for unloading'
    },
    {
      id: 3,
      poNumber: 'PO-2025-003',
      projectName: 'Solar Hybrid System - Bandung',
      projectClient: 'PT. Bandung Green Energy',
      vendorName: 'PT. Hybrid Power Systems',
      orderDate: '2025-02-15',
      deliveryDate: '2025-04-01',
      totalAmount: 300000000,
      status: 'delivered',
      items: [
        {
          id: 3,
          itemName: 'Battery Storage System',
          quantity: 10,
          unitPrice: 30000000,
          totalPrice: 300000000,
          specifications: 'Li-ion 10kWh, modular design',
          deliveryStatus: 'delivered',
          trackingNumber: 'TRK987654321',
          shippedDate: '2025-03-20',
          estimatedArrival: '2025-03-25',
          actualArrival: '2025-03-24'
        }
      ],
      deliveryAddress: 'Bandung Site, Jl. Bandung No. 5',
      paymentTerms: 'NET 30',
      contactPerson: 'Mike Johnson',
      contactPhone: '+62 22 5555 3001',
      specialInstructions: 'Climate-controlled storage required'
    }
  ],
  shipments: [
    {
      id: 1,
      orderId: 1,
      trackingNumber: 'TRK123456789',
      carrierName: 'PT. Express Logistics',
      shippedDate: '2025-02-01',
      estimatedArrival: '2025-02-10',
      actualArrival: null,
      status: 'in_transit',
      currentLocation: 'Jakarta Distribution Center',
      updates: [
        {
          date: '2025-02-01',
          time: '10:00',
          location: 'Vendor Warehouse',
          status: 'Picked up',
          notes: 'Package picked up from vendor warehouse'
        },
        {
          date: '2025-02-02',
          time: '14:30',
          location: 'Jakarta Distribution Center',
          status: 'In Transit',
          notes: 'Arrived at distribution center'
        }
      ]
    },
    {
      id: 2,
      orderId: 3,
      trackingNumber: 'TRK987654321',
      carrierName: 'PT. Fast Delivery',
      shippedDate: '2025-03-20',
      estimatedArrival: '2025-03-25',
      actualArrival: '2025-03-24',
      status: 'delivered',
      currentLocation: 'Bandung Site',
      updates: [
        {
          date: '2025-03-20',
          time: '09:00',
          location: 'Vendor Warehouse',
          status: 'Picked up',
          notes: 'Package picked up from vendor warehouse'
        },
        {
          date: '2025-03-22',
          time: '11:00',
          location: 'Bandung Distribution Center',
          status: 'In Transit',
          notes: 'Arrived at distribution center'
        },
        {
          date: '2025-03-24',
          time: '15:30',
          location: 'Bandung Site',
          status: 'Delivered',
          notes: 'Delivered to site, signed by recipient'
        }
      ]
    }
  ]
};

// Get vendor portal data
router.get('/portal-data', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Vendor portal data retrieved successfully',
      data: mockVendorData
    });
  } catch (error) {
    console.error('Error fetching vendor portal data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update order status
router.post('/update-order-status', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    const { orderId, status, notes, estimatedDelivery, trackingNumber, carrierName } = req.body;
    
    // Validate required fields
    if (!orderId || !status) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: orderId, status'
      });
    }
    
    // Find the purchase order
    const order = mockVendorData.purchaseOrders.find(po => po.id === parseInt(orderId));
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Purchase order not found'
      });
    }
    
    // Update order status
    order.status = status;
    order.notes = notes;
    order.estimatedDelivery = estimatedDelivery;
    order.trackingNumber = trackingNumber;
    order.carrierName = carrierName;
    order.updatedBy = req.user.first_name + ' ' + req.user.last_name;
    order.updatedDate = new Date().toISOString();
    
    // Update item delivery status
    order.items.forEach(item => {
      item.deliveryStatus = status;
      item.trackingNumber = trackingNumber;
      if (status === 'shipped') {
        item.shippedDate = new Date().toISOString().split('T')[0];
        item.estimatedArrival = estimatedDelivery;
      }
    });
    
    // Create shipment record if status is shipped
    if (status === 'shipped' && trackingNumber) {
      const existingShipment = mockVendorData.shipments.find(s => s.orderId === parseInt(orderId));
      if (!existingShipment) {
        const newShipment = {
          id: mockVendorData.shipments.length + 1,
          orderId: parseInt(orderId),
          trackingNumber: trackingNumber,
          carrierName: carrierName || 'Unknown Carrier',
          shippedDate: new Date().toISOString().split('T')[0],
          estimatedArrival: estimatedDelivery,
          actualArrival: null,
          status: 'shipped',
          currentLocation: 'Vendor Warehouse',
          updates: [
            {
              date: new Date().toISOString().split('T')[0],
              time: new Date().toTimeString().split(' ')[0].substring(0, 5),
              location: 'Vendor Warehouse',
              status: 'Shipped',
              notes: 'Package shipped from vendor warehouse'
            }
          ]
        };
        mockVendorData.shipments.push(newShipment);
      }
    }
    
    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update delivery status
router.post('/update-delivery-status', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    const { orderId, deliveryStatus, shippedDate, estimatedArrival, actualArrival, carrierName, trackingNumber, deliveryNotes } = req.body;
    
    // Validate required fields
    if (!orderId || !deliveryStatus) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: orderId, deliveryStatus'
      });
    }
    
    // Find the shipment
    const shipment = mockVendorData.shipments.find(s => s.orderId === parseInt(orderId));
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: 'Shipment not found'
      });
    }
    
    // Update shipment status
    shipment.status = deliveryStatus;
    shipment.shippedDate = shippedDate;
    shipment.estimatedArrival = estimatedArrival;
    shipment.actualArrival = actualArrival;
    shipment.carrierName = carrierName;
    shipment.trackingNumber = trackingNumber;
    shipment.deliveryNotes = deliveryNotes;
    shipment.updatedBy = req.user.first_name + ' ' + req.user.last_name;
    shipment.updatedDate = new Date().toISOString();
    
    // Add update to tracking history
    const newUpdate = {
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0].substring(0, 5),
      location: shipment.currentLocation || 'Unknown',
      status: deliveryStatus.replace('_', ' ').toUpperCase(),
      notes: deliveryNotes || `Status updated to ${deliveryStatus.replace('_', ' ')}`
    };
    
    shipment.updates.push(newUpdate);
    
    // Update current location based on status
    if (deliveryStatus === 'delivered') {
      shipment.currentLocation = 'Destination';
    } else if (deliveryStatus === 'in_transit') {
      shipment.currentLocation = 'In Transit';
    }
    
    // Update purchase order
    const order = mockVendorData.purchaseOrders.find(po => po.id === parseInt(orderId));
    if (order) {
      order.status = deliveryStatus === 'delivered' ? 'delivered' : 'shipped';
      order.items.forEach(item => {
        item.deliveryStatus = deliveryStatus;
        if (actualArrival) {
          item.actualArrival = actualArrival;
        }
      });
    }
    
    res.json({
      success: true,
      message: 'Delivery status updated successfully',
      data: shipment
    });
  } catch (error) {
    console.error('Error updating delivery status:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get purchase orders
router.get('/purchase-orders', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Purchase orders retrieved successfully',
      data: mockVendorData.purchaseOrders
    });
  } catch (error) {
    console.error('Error fetching purchase orders:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get shipments
router.get('/shipments', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Shipments retrieved successfully',
      data: mockVendorData.shipments
    });
  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get shipment details
router.get('/shipments/:trackingNumber', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    const trackingNumber = req.params.trackingNumber;
    
    const shipment = mockVendorData.shipments.find(s => s.trackingNumber === trackingNumber);
    if (!shipment) {
      return res.status(404).json({
        success: false,
        message: 'Shipment not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Shipment details retrieved successfully',
      data: shipment
    });
  } catch (error) {
    console.error('Error fetching shipment details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get order details
router.get('/orders/:orderId', authenticateToken, requireRole(['vendor_supplier']), (req, res) => {
  try {
    const orderId = parseInt(req.params.orderId);
    
    const order = mockVendorData.purchaseOrders.find(po => po.id === orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Order details retrieved successfully',
      data: order
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Upload delivery documents
router.post('/upload-delivery-documents', authenticateToken, requireRole(['vendor_supplier']), upload.array('documents', 5), (req, res) => {
  try {
    const { orderId, documentType, notes } = req.body;
    
    if (!orderId || !documentType) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: orderId, documentType'
      });
    }
    
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded'
      });
    }
    
    const uploadedDocuments = req.files.map(file => ({
      fileName: file.filename,
      originalName: file.originalname,
      fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      uploadedDate: new Date().toISOString(),
      documentType: documentType,
      notes: notes,
      uploadedBy: req.user.first_name + ' ' + req.user.last_name
    }));
    
    res.json({
      success: true,
      message: 'Documents uploaded successfully',
      data: uploadedDocuments
    });
  } catch (error) {
    console.error('Error uploading documents:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
