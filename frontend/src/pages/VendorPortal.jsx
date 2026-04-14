import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  FileText, 
  Calendar, 
  MapPin, 
  User, 
  Filter, 
  Search, 
  Plus, 
  Edit, 
  Eye, 
  Download, 
  X, 
  Save, 
  Building, 
  Wrench, 
  HardHat, 
  ClipboardCheck, 
  TrendingUp,
  Activity,
  Target,
  Flag,
  FileCheck,
  Ship,
  Warehouse,
  DollarSign,
  Receipt,
  BarChart3,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  AlertTriangle,
  CheckSquare,
  Square
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const VendorPortal = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('orders')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [showDeliveryModal, setShowDeliveryModal] = useState(false)

  // Status Update Form State
  const [statusForm, setStatusForm] = useState({
    orderId: '',
    status: 'pending',
    notes: '',
    estimatedDelivery: '',
    trackingNumber: '',
    carrierName: '',
    updatedBy: user?.first_name + ' ' + user?.last_name,
    updatedDate: new Date().toISOString()
  })

  // Delivery Update Form State
  const [deliveryForm, setDeliveryForm] = useState({
    orderId: '',
    deliveryStatus: 'preparing',
    shippedDate: '',
    estimatedArrival: '',
    actualArrival: '',
    carrierName: '',
    trackingNumber: '',
    deliveryNotes: '',
    uploadedFiles: [],
    updatedBy: user?.first_name + ' ' + user?.last_name,
    updatedDate: new Date().toISOString()
  })

  useEffect(() => {
    fetchVendorData()
  }, [])

  const fetchVendorData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/vendor/portal-data')
      setVendorData(response.data.data || getMockData())
    } catch (error) {
      console.error('Error fetching vendor portal data:', error)
      setVendorData(getMockData())
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => {
    return {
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
    }
  }

  const [vendorData, setVendorData] = useState(getMockData())

  const canAccessVendorPortal = () => {
    return user?.role === 'vendor_supplier'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100'
      case 'shipped': return 'text-blue-600 bg-blue-100'
      case 'preparing': return 'text-yellow-600 bg-yellow-100'
      case 'pending': return 'text-gray-600 bg-gray-100'
      case 'delayed': return 'text-red-600 bg-red-100'
      case 'in_transit': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getDeliveryStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100'
      case 'in_transit': return 'text-blue-600 bg-blue-100'
      case 'shipped': return 'text-purple-600 bg-purple-100'
      case 'preparing': return 'text-yellow-600 bg-yellow-100'
      case 'pending': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleStatusUpdate = async () => {
    try {
      await axios.post('/vendor/update-order-status', statusForm)
      
      fetchVendorData()
      setShowStatusModal(false)
      alert('Order status updated successfully!')
    } catch (error) {
      console.error('Error updating order status:', error)
      alert('Failed to update order status')
    }
  }

  const handleDeliveryUpdate = async () => {
    try {
      await axios.post('/vendor/update-delivery-status', deliveryForm)
      
      fetchVendorData()
      setShowDeliveryModal(false)
      alert('Delivery status updated successfully!')
    } catch (error) {
      console.error('Error updating delivery status:', error)
      alert('Failed to update delivery status')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex">
        <Sidebar />
        <div className="flex-1 lg:ml-64">
          <div className="p-6">
            <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
            <CardSkeleton count={4} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Vendor Portal</h1>
            <p className="text-gray-600">Purchase Order & Delivery Management</p>
            <p className="text-sm text-gray-500 mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'orders'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Receipt className="w-4 h-4" />
                    <span>Purchase Orders</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('shipments')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'shipments'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Truck className="w-4 h-4" />
                    <span>Shipments</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'analytics'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4" />
                    <span>Analytics</span>
                  </div>
                </button>
              </nav>
            </div>
          </div>

          {/* Purchase Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Orders</p>
                      <p className="text-2xl font-bold text-gray-900">{vendorData.purchaseOrders.length}</p>
                      <p className="text-sm text-blue-600">This month</p>
                    </div>
                    <Receipt className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Pending</p>
                      <p className="text-2xl font-bold text-gray-900">1</p>
                      <p className="text-sm text-yellow-600">Preparing</p>
                    </div>
                    <Clock className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Shipped</p>
                      <p className="text-2xl font-bold text-gray-900">1</p>
                      <p className="text-sm text-blue-600">In Transit</p>
                    </div>
                    <Truck className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Delivered</p>
                      <p className="text-2xl font-bold text-gray-900">1</p>
                      <p className="text-sm text-green-600">Completed</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Purchase Orders List */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Purchase Orders</h3>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search orders..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {vendorData.purchaseOrders
                    .filter(order => 
                      order.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      order.projectName.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Receipt className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{order.poNumber}</h4>
                            <p className="text-sm text-gray-500">{order.projectName}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Order: {order.orderDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Delivery: {order.deliveryDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Rp {order.totalAmount.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{order.contactPerson}</span>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Items ({order.items.length})</span>
                        </div>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{item.itemName}</p>
                                <p className="text-xs text-gray-500">{item.specifications}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium text-gray-900">{item.quantity} units</p>
                                <p className="text-xs text-gray-500">Rp {item.unitPrice.toLocaleString('id-ID')}</p>
                              </div>
                              <div className="ml-4">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDeliveryStatusColor(item.deliveryStatus)}`}>
                                  {item.deliveryStatus.replace('_', ' ')}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          {order.deliveryAddress}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedOrder(order)
                              setShowStatusModal(true)
                            }}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                          >
                            Update Status
                          </button>
                          <button
                            onClick={() => {
                              setSelectedOrder(order)
                              setShowDeliveryModal(true)
                            }}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                          >
                            Update Delivery
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Shipments Tab */}
          {activeTab === 'shipments' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Shipments</h3>
                <div className="space-y-4">
                  {vendorData.shipments.map((shipment) => {
                    const order = vendorData.purchaseOrders.find(po => po.id === shipment.orderId)
                    return (
                      <div key={shipment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                              <Truck className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{shipment.trackingNumber}</h4>
                              <p className="text-sm text-gray-500">{order?.projectName || 'Unknown Project'}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDeliveryStatusColor(shipment.status)}`}>
                            {shipment.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <Truck className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{shipment.carrierName}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">Shipped: {shipment.shippedDate}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">ETA: {shipment.estimatedArrival}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{shipment.currentLocation}</span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Tracking Updates</h5>
                          <div className="space-y-2">
                            {shipment.updates.map((update, index) => (
                              <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                                <div className={`w-2 h-2 rounded-full ${
                                  update.status === 'Delivered' ? 'bg-green-500' :
                                  update.status === 'In Transit' ? 'bg-blue-500' :
                                  'bg-gray-400'
                                }`}></div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-gray-900">{update.status}</p>
                                  <p className="text-xs text-gray-500">{update.notes}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-gray-600">{update.date}</p>
                                  <p className="text-xs text-gray-500">{update.time}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            {shipment.actualArrival ? `Delivered on ${shipment.actualArrival}` : 'In transit'}
                          </div>
                          <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                            View Details
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">On-Time Delivery</h3>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
                  <div className="flex items-center space-x-2">
                    <ArrowUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-600">+5% from last month</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Average Delivery Time</h3>
                    <Clock className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">3.2 days</div>
                  <div className="flex items-center space-x-2">
                    <ArrowDown className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-blue-600">-0.5 days from last month</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Total Revenue</h3>
                    <DollarSign className="w-5 h-5 text-purple-500" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">Rp 1.55B</div>
                  <div className="flex items-center space-x-2">
                    <ArrowUp className="w-4 h-4 text-purple-500" />
                    <span className="text-sm text-purple-600">+12% from last month</span>
                  </div>
                </div>
              </div>

              {/* Order Status Chart */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Status Overview</h3>
                <div className="space-y-4">
                  {[
                    { status: 'Delivered', count: 1, color: 'bg-green-500' },
                    { status: 'Shipped', count: 1, color: 'bg-blue-500' },
                    { status: 'Preparing', count: 1, color: 'bg-yellow-500' },
                    { status: 'Pending', count: 0, color: 'bg-gray-500' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-32">
                        <p className="text-sm font-medium text-gray-700">{item.status}</p>
                      </div>
                      <div className="flex-1">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${item.color}`}
                            style={{ width: `${(item.count / vendorData.purchaseOrders.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="w-12 text-right">
                        <p className="text-sm font-medium text-gray-900">{item.count}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Update Order Status</h2>
                <button
                  onClick={() => setShowStatusModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleStatusUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Order</label>
                  <select
                    value={statusForm.orderId}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, orderId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Order</option>
                    {vendorData.purchaseOrders.map(order => (
                      <option key={order.id} value={order.id}>{order.poNumber} - {order.projectName}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={statusForm.status}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="delayed">Delayed</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Delivery Date</label>
                  <input
                    type="date"
                    value={statusForm.estimatedDelivery}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, estimatedDelivery: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tracking Number</label>
                  <input
                    type="text"
                    value={statusForm.trackingNumber}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, trackingNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter tracking number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Carrier Name</label>
                  <input
                    type="text"
                    value={statusForm.carrierName}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, carrierName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter carrier name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={statusForm.notes}
                    onChange={(e) => setStatusForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter status update notes..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowStatusModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Update Status
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delivery Update Modal */}
      {showDeliveryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Update Delivery Status</h2>
                <button
                  onClick={() => setShowDeliveryModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleDeliveryUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Order</label>
                  <select
                    value={deliveryForm.orderId}
                    onChange={(e) => setDeliveryForm(prev => ({ ...prev, orderId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select Order</option>
                    {vendorData.purchaseOrders.map(order => (
                      <option key={order.id} value={order.id}>{order.poNumber} - {order.projectName}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Status</label>
                  <select
                    value={deliveryForm.deliveryStatus}
                    onChange={(e) => setDeliveryForm(prev => ({ ...prev, deliveryStatus: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="preparing">Preparing</option>
                    <option value="shipped">Shipped</option>
                    <option value="in_transit">In Transit</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Shipped Date</label>
                    <input
                      type="date"
                      value={deliveryForm.shippedDate}
                      onChange={(e) => setDeliveryForm(prev => ({ ...prev, shippedDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Arrival</label>
                    <input
                      type="date"
                      value={deliveryForm.estimatedArrival}
                      onChange={(e) => setDeliveryForm(prev => ({ ...prev, estimatedArrival: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Actual Arrival</label>
                  <input
                    type="date"
                    value={deliveryForm.actualArrival}
                    onChange={(e) => setDeliveryForm(prev => ({ ...prev, actualArrival: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Carrier Name</label>
                    <input
                      type="text"
                      value={deliveryForm.carrierName}
                      onChange={(e) => setDeliveryForm(prev => ({ ...prev, carrierName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="Enter carrier name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tracking Number</label>
                    <input
                      type="text"
                      value={deliveryForm.trackingNumber}
                      onChange={(e) => setDeliveryForm(prev => ({ ...prev, trackingNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="Enter tracking number"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Notes</label>
                  <textarea
                    value={deliveryForm.deliveryNotes}
                    onChange={(e) => setDeliveryForm(prev => ({ ...prev, deliveryNotes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter delivery notes..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowDeliveryModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Update Delivery
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VendorPortal
