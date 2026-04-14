import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import {
  Package,
  Truck,
  MapPin,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Building,
  Zap,
  Battery,
  TrendingUp,
  Activity,
  BarChart3,
  Download,
  Upload,
  RefreshCw,
  Users,
  DollarSign
} from 'lucide-react'
import axios from 'axios'

const Inventory = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [materials, setMaterials] = useState([])
  const [projects, setProjects] = useState([])
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [projectFilter, setProjectFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState(null)
  const [saving, setSaving] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState(null)
  const [activeTab, setActiveTab] = useState('tracking')
  
  // Form data
  const [formData, setFormData] = useState({
    projectId: '',
    purchaseOrderId: '',
    materialName: '',
    category: '',
    quantity: '',
    unit: '',
    unitPrice: '',
    supplier: '',
    expectedDeliveryDate: '',
    actualDeliveryDate: '',
    trackingNumber: '',
    status: 'ordered',
    storageLocation: '',
    specifications: '',
    notes: ''
  })

  // Material categories
  const materialCategories = [
    { id: 'solar_panels', name: 'Solar Panels', icon: Zap },
    { id: 'inverters', name: 'Inverters', icon: Activity },
    { id: 'batteries', name: 'Battery Storage', icon: Battery },
    { id: 'mounting_systems', name: 'Mounting Systems', icon: Package },
    { id: 'electrical', name: 'Electrical Components', icon: TrendingUp },
    { id: 'cables', name: 'Cables & Wiring', icon: BarChart3 },
    { id: 'safety_equipment', name: 'Safety Equipment', icon: Users },
    { id: 'tools', name: 'Tools & Equipment', icon: Package }
  ]

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch materials
      const materialResponse = await axios.get('/scm/materials')
      setMaterials(materialResponse.data.data || [])
      
      // Fetch projects
      const projectResponse = await axios.get('/data/projects')
      setProjects(projectResponse.data.data.projects || [])
      
      // Fetch purchase orders
      const poResponse = await axios.get('/scm/purchase-orders')
      setPurchaseOrders(poResponse.data.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      const materialData = {
        ...formData,
        addedBy: user.first_name + ' ' + user.last_name,
        addedDate: new Date().toISOString(),
        totalValue: parseFloat(formData.quantity) * parseFloat(formData.unitPrice)
      }
      
      if (editingMaterial) {
        await axios.put(`/scm/materials/${editingMaterial.id}`, materialData)
      } else {
        await axios.post('/scm/materials', materialData)
      }
      
      // Reset form and refresh data
      setFormData({
        projectId: '',
        purchaseOrderId: '',
        materialName: '',
        category: '',
        quantity: '',
        unit: '',
        unitPrice: '',
        supplier: '',
        expectedDeliveryDate: '',
        actualDeliveryDate: '',
        trackingNumber: '',
        status: 'ordered',
        storageLocation: '',
        specifications: '',
        notes: ''
      })
      setShowForm(false)
      setEditingMaterial(null)
      fetchData()
      
      alert(editingMaterial ? 'Material updated successfully!' : 'Material added successfully!')
    } catch (error) {
      console.error('Error saving material:', error)
      alert('Failed to save material')
    } finally {
      setSaving(false)
    }
  }

  const handleStatusUpdate = async (materialId, newStatus) => {
    try {
      await axios.put(`/scm/materials/${materialId}/status`, { 
        status: newStatus,
        updatedBy: user.first_name + ' ' + user.last_name,
        updatedDate: new Date().toISOString()
      })
      fetchData()
    } catch (error) {
      console.error('Error updating material status:', error)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ordered': return 'text-blue-600 bg-blue-100'
      case 'in_transit': return 'text-yellow-600 bg-yellow-100'
      case 'arrived': return 'text-green-600 bg-green-100'
      case 'delivered': return 'text-purple-600 bg-purple-100'
      case 'delayed': return 'text-red-600 bg-red-100'
      case 'cancelled': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ordered': return Clock
      case 'in_transit': return Truck
      case 'arrived': return Package
      case 'delivered': return CheckCircle
      case 'delayed': return AlertCircle
      case 'cancelled': return AlertCircle
      default: return Clock
    }
  }

  const getCategoryIcon = (categoryId) => {
    const category = materialCategories.find(cat => cat.id === categoryId)
    return category ? category.icon : Package
  }

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.materialName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.supplier?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || material.status === statusFilter
    const matchesProject = projectFilter === 'all' || material.projectId === projectFilter
    return matchesSearch && matchesStatus && matchesProject
  })

  const getStatusStats = () => {
    const stats = {
      total: materials.length,
      ordered: materials.filter(m => m.status === 'ordered').length,
      inTransit: materials.filter(m => m.status === 'in_transit').length,
      arrived: materials.filter(m => m.status === 'arrived').length,
      delivered: materials.filter(m => m.status === 'delivered').length,
      delayed: materials.filter(m => m.status === 'delayed').length
    }
    return stats
  }

  const stats = getStatusStats()

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Material Tracking...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-teal-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Package className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">Material Tracking</h1>
                </div>
                <p className="text-green-100 text-lg">Supply Chain Management - Inventory & Logistics</p>
                <p className="text-green-200 text-sm mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={fetchData}
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors flex items-center space-x-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Refresh</span>
                </button>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Material</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Status Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <Package className="w-8 h-8 text-gray-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Ordered</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.ordered}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Transit</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.inTransit}</p>
                </div>
                <Truck className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Arrived</p>
                  <p className="text-2xl font-bold text-green-600">{stats.arrived}</p>
                </div>
                <Package className="w-8 h-8 text-green-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Delivered</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.delivered}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Delayed</p>
                  <p className="text-2xl font-bold text-red-600">{stats.delayed}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-400" />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search materials..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
              </div>
              <div className="lg:w-48">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="all">All Status</option>
                  <option value="ordered">Ordered</option>
                  <option value="in_transit">In Transit</option>
                  <option value="arrived">Arrived</option>
                  <option value="delivered">Delivered</option>
                  <option value="delayed">Delayed</option>
                </select>
              </div>
              <div className="lg:w-48">
                <select
                  value={projectFilter}
                  onChange={(e) => setProjectFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="all">All Projects</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.project_name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Materials Table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Material Tracking</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Material</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Quantity</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Supplier</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Tracking #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Expected</th>
                      <th className="text-center py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMaterials.map((material) => {
                      const StatusIcon = getStatusIcon(material.status)
                      const CategoryIcon = getCategoryIcon(material.category)
                      
                      return (
                        <tr key={material.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded-lg ${getStatusColor(material.status)}`}>
                                <CategoryIcon className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">{material.materialName}</div>
                                <div className="text-sm text-gray-500">{material.specifications}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-gray-900">
                              {materialCategories.find(cat => cat.id === material.category)?.name || 'N/A'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Building className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-900">
                                {projects.find(p => p.id === material.projectId)?.project_name || 'N/A'}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-gray-900">{material.quantity} {material.unit}</div>
                              <div className="text-sm text-gray-500">${material.unitPrice}/unit</div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-900">{material.supplier}</div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <StatusIcon className="w-4 h-4 text-gray-400" />
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(material.status)}`}>
                                {material.status.replace('_', ' ')}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm font-mono text-gray-900">
                              {material.trackingNumber || 'N/A'}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-sm text-gray-900">
                              {new Date(material.expectedDeliveryDate).toLocaleDateString()}
                            </div>
                            {material.actualDeliveryDate && (
                              <div className="text-xs text-green-600">
                                Delivered: {new Date(material.actualDeliveryDate).toLocaleDateString()}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center space-x-2">
                              <button
                                onClick={() => setSelectedMaterial(material)}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              
                              <button
                                onClick={() => handleEdit(material)}
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              
                              {/* Status Update Buttons */}
                              <div className="relative">
                                <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                                  <Activity className="w-4 h-4" />
                                </button>
                                
                                {/* Dropdown for status update */}
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10 hidden">
                                  <div className="py-1">
                                    <button
                                      onClick={() => handleStatusUpdate(material.id, 'ordered')}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      Mark as Ordered
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(material.id, 'in_transit')}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      Mark as In Transit
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(material.id, 'arrived')}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      Mark as Arrived
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(material.id, 'delivered')}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      Mark as Delivered
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(material.id, 'delayed')}
                                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                      Mark as Delayed
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              
              {filteredMaterials.length === 0 && (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Materials Found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Material Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingMaterial ? 'Edit Material' : 'Add New Material'}
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Material Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.materialName}
                    onChange={(e) => handleFormChange('materialName', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter material name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select Category</option>
                    {materialCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project *</label>
                  <select
                    required
                    value={formData.projectId}
                    onChange={(e) => handleFormChange('projectId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.project_name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order</label>
                  <select
                    value={formData.purchaseOrderId}
                    onChange={(e) => handleFormChange('purchaseOrderId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select PO (Optional)</option>
                    {purchaseOrders.map(po => (
                      <option key={po.id} value={po.id}>PO-{String(po.id).padStart(4, '0')}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity *</label>
                  <input
                    type="number"
                    required
                    value={formData.quantity}
                    onChange={(e) => handleFormChange('quantity', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Quantity"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit *</label>
                  <input
                    type="text"
                    required
                    value={formData.unit}
                    onChange={(e) => handleFormChange('unit', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="e.g., pcs, kg, m"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit Price *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.unitPrice}
                    onChange={(e) => handleFormChange('unitPrice', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Unit price"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Supplier *</label>
                  <input
                    type="text"
                    required
                    value={formData.supplier}
                    onChange={(e) => handleFormChange('supplier', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Supplier name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expected Delivery Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.expectedDeliveryDate}
                    onChange={(e) => handleFormChange('expectedDeliveryDate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tracking Number</label>
                  <input
                    type="text"
                    value={formData.trackingNumber}
                    onChange={(e) => handleFormChange('trackingNumber', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Tracking number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Storage Location</label>
                  <input
                    type="text"
                    value={formData.storageLocation}
                    onChange={(e) => handleFormChange('storageLocation', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Storage location"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleFormChange('status', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="ordered">Ordered</option>
                    <option value="in_transit">In Transit</option>
                    <option value="arrived">Arrived</option>
                    <option value="delivered">Delivered</option>
                    <option value="delayed">Delayed</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Specifications</label>
                <textarea
                  value={formData.specifications}
                  onChange={(e) => handleFormChange('specifications', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Technical specifications"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleFormChange('notes', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="Additional notes"
                />
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingMaterial(null)
                    setFormData({
                      projectId: '',
                      purchaseOrderId: '',
                      materialName: '',
                      category: '',
                      quantity: '',
                      unit: '',
                      unitPrice: '',
                      supplier: '',
                      expectedDeliveryDate: '',
                      actualDeliveryDate: '',
                      trackingNumber: '',
                      status: 'ordered',
                      storageLocation: '',
                      specifications: '',
                      notes: ''
                    })
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:from-green-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save Material'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Material Detail Modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">{selectedMaterial.materialName}</h2>
                <button
                  onClick={() => setSelectedMaterial(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Material Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Package className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Category</p>
                        <p className="font-medium">{materialCategories.find(cat => cat.id === selectedMaterial.category)?.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <DollarSign className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Quantity & Price</p>
                        <p className="font-medium">{selectedMaterial.quantity} {selectedMaterial.unit} @ ${selectedMaterial.unitPrice}/unit</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Supplier</p>
                        <p className="font-medium">{selectedMaterial.supplier}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Storage Location</p>
                        <p className="font-medium">{selectedMaterial.storageLocation || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Tracking Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Building className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Project</p>
                        <p className="font-medium">{projects.find(p => p.id === selectedMaterial.projectId)?.project_name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Truck className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Tracking Number</p>
                        <p className="font-medium">{selectedMaterial.trackingNumber || 'N/A'}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Expected Delivery</p>
                        <p className="font-medium">{new Date(selectedMaterial.expectedDeliveryDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    {selectedMaterial.actualDeliveryDate && (
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-500">Actual Delivery</p>
                          <p className="font-medium">{new Date(selectedMaterial.actualDeliveryDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {selectedMaterial.specifications && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Specifications</h3>
                  <p className="text-gray-600">{selectedMaterial.specifications}</p>
                </div>
              )}
              
              {selectedMaterial.notes && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes</h3>
                  <p className="text-gray-600">{selectedMaterial.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Inventory
