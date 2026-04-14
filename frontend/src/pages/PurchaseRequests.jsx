import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import {
  ShoppingCart,
  Users,
  Package,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Upload,
  Download,
  Eye,
  Save,
  Send,
  Building,
  MapPin,
  Zap,
  Award,
  TrendingUp,
  Activity,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import axios from 'axios'

const PurchaseRequests = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [purchaseRequests, setPurchaseRequests] = useState([])
  const [projects, setProjects] = useState([])
  const [vendors, setVendors] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingPR, setEditingPR] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  
  // Form data
  const [formData, setFormData] = useState({
    projectId: '',
    vendorId: '',
    requestTitle: '',
    description: '',
    items: [{ name: '', quantity: '', unit: '', unitPrice: '', specifications: '' }],
    urgency: 'normal',
    expectedDeliveryDate: '',
    budgetCode: '',
    costCenter: '',
    attachments: []
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch purchase requests
      const prResponse = await axios.get('/scm/purchase-requests')
      setPurchaseRequests(prResponse.data.data || [])
      
      // Fetch projects
      const projectResponse = await axios.get('/data/projects')
      setProjects(projectResponse.data.data.projects || [])
      
      // Fetch vendors
      const vendorResponse = await axios.get('/scm/vendors')
      setVendors(vendorResponse.data.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items]
    newItems[index][field] = value
    setFormData(prev => ({ ...prev, items: newItems }))
  }

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { name: '', quantity: '', unit: '', unitPrice: '', specifications: '' }]
    }))
  }

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, items: newItems }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      // Calculate total amount
      const totalAmount = formData.items.reduce((sum, item) => {
        return sum + (parseFloat(item.quantity) * parseFloat(item.unitPrice) || 0)
      }, 0)
      
      const prData = {
        ...formData,
        totalAmount,
        requestedBy: user.first_name + ' ' + user.last_name,
        requestedDate: new Date().toISOString(),
        status: 'pending',
        department: user.department
      }
      
      if (editingPR) {
        // Update existing PR
        await axios.put(`/scm/purchase-requests/${editingPR.id}`, prData)
      } else {
        // Create new PR
        await axios.post('/scm/purchase-requests', prData)
      }
      
      // Reset form and refresh data
      setFormData({
        projectId: '',
        vendorId: '',
        requestTitle: '',
        description: '',
        items: [{ name: '', quantity: '', unit: '', unitPrice: '', specifications: '' }],
        urgency: 'normal',
        expectedDeliveryDate: '',
        budgetCode: '',
        costCenter: '',
        attachments: []
      })
      setShowForm(false)
      setEditingPR(null)
      fetchData()
      
      alert(editingPR ? 'Purchase Request updated successfully!' : 'Purchase Request submitted successfully!')
    } catch (error) {
      console.error('Error saving PR:', error)
      alert('Failed to save Purchase Request')
    } finally {
      setSaving(false)
    }
  }

  const handleApprove = async (prId) => {
    if (user?.email !== 'iqbal.januari@xurya.com') {
      alert('Only Iqbal Januari (SCM Manager) can approve purchase requests')
      return
    }
    
    try {
      await axios.put(`/scm/purchase-requests/${prId}/approve`, {
        approvedBy: user.first_name + ' ' + user.last_name,
        approvedDate: new Date().toISOString()
      })
      
      fetchData()
      alert('Purchase Request approved successfully!')
    } catch (error) {
      console.error('Error approving PR:', error)
      alert('Failed to approve Purchase Request')
    }
  }

  const handleReject = async (prId) => {
    if (user?.email !== 'iqbal.januari@xurya.com') {
      alert('Only Iqbal Januari (SCM Manager) can reject purchase requests')
      return
    }
    
    const reason = prompt('Please enter rejection reason:')
    if (!reason) return
    
    try {
      await axios.put(`/scm/purchase-requests/${prId}/reject`, {
        rejectedBy: user.first_name + ' ' + user.last_name,
        rejectedDate: new Date().toISOString(),
        rejectionReason: reason
      })
      
      fetchData()
      alert('Purchase Request rejected!')
    } catch (error) {
      console.error('Error rejecting PR:', error)
      alert('Failed to reject Purchase Request')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'approved': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'processing': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent': return 'text-red-600 bg-red-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'normal': return 'text-blue-600 bg-blue-100'
      case 'low': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredPRs = purchaseRequests.filter(pr => {
    const matchesSearch = pr.requestTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.description?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || pr.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const canApprove = () => {
    return user?.email === 'iqbal.januari@xurya.com'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Purchase Requests...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <ShoppingCart className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">Purchase Requests</h1>
                </div>
                <p className="text-orange-100 text-lg">Supply Chain Management - Material Procurement</p>
                <p className="text-orange-200 text-sm mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>New PR</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search purchase requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>
              <div className="lg:w-48">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="processing">Processing</option>
                </select>
              </div>
            </div>
          </div>

          {/* Purchase Requests Table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Purchase Requests</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">PR #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Title</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Vendor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Urgency</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Requested By</th>
                      <th className="text-center py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPRs.map((pr) => (
                      <tr key={pr.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">PR-{String(pr.id).padStart(4, '0')}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{pr.requestTitle}</div>
                            <div className="text-sm text-gray-500">{pr.items?.length || 0} items</div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Building className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900">{projects.find(p => p.id === pr.projectId)?.project_name || 'N/A'}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900">{vendors.find(v => v.id === pr.vendorId)?.name || 'N/A'}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <DollarSign className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">${pr.totalAmount?.toFixed(2) || '0.00'}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(pr.status)}`}>
                            {pr.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(pr.urgency)}`}>
                            {pr.urgency}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-sm text-gray-900">{pr.requestedBy}</div>
                          <div className="text-xs text-gray-500">{new Date(pr.requestedDate).toLocaleDateString()}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                              <Eye className="w-4 h-4" />
                            </button>
                            
                            {pr.status === 'pending' && canApprove() && (
                              <>
                                <button
                                  onClick={() => handleApprove(pr.id)}
                                  className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                                  title="Approve"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleReject(pr.id)}
                                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                                  title="Reject"
                                >
                                  <AlertCircle className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredPRs.length === 0 && (
                <div className="text-center py-12">
                  <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Purchase Requests Found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PR Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">
                {editingPR ? 'Edit Purchase Request' : 'New Purchase Request'}
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Request Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.requestTitle}
                    onChange={(e) => handleFormChange('requestTitle', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter request title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project *</label>
                  <select
                    required
                    value={formData.projectId}
                    onChange={(e) => handleFormChange('projectId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">Select Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>{project.project_name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vendor *</label>
                  <select
                    required
                    value={formData.vendorId}
                    onChange={(e) => handleFormChange('vendorId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">Select Vendor</option>
                    {vendors.map(vendor => (
                      <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Urgency</label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => handleFormChange('urgency', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expected Delivery Date</label>
                  <input
                    type="date"
                    value={formData.expectedDeliveryDate}
                    onChange={(e) => handleFormChange('expectedDeliveryDate', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget Code</label>
                  <input
                    type="text"
                    value={formData.budgetCode}
                    onChange={(e) => handleFormChange('budgetCode', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter budget code"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter description and requirements"
                />
              </div>
              
              {/* Items */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Items</h3>
                  <button
                    type="button"
                    onClick={addItem}
                    className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Item</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  {formData.items.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Item Name *</label>
                          <input
                            type="text"
                            required
                            value={item.name}
                            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Item name"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                          <input
                            type="number"
                            required
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Quantity"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                          <input
                            type="text"
                            value={item.unit}
                            onChange={(e) => handleItemChange(index, 'unit', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="e.g., pcs, kg, m"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Unit Price *</label>
                          <input
                            type="number"
                            step="0.01"
                            required
                            value={item.unitPrice}
                            onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Unit price"
                          />
                        </div>
                        
                        <div className="lg:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Specifications</label>
                          <input
                            type="text"
                            value={item.specifications}
                            onChange={(e) => handleItemChange(index, 'specifications', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            placeholder="Technical specifications"
                          />
                        </div>
                      </div>
                      
                      {formData.items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="mt-4 px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center space-x-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove Item</span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingPR(null)
                    setFormData({
                      projectId: '',
                      vendorId: '',
                      requestTitle: '',
                      description: '',
                      items: [{ name: '', quantity: '', unit: '', unitPrice: '', specifications: '' }],
                      urgency: 'normal',
                      expectedDeliveryDate: '',
                      budgetCode: '',
                      costCenter: '',
                      attachments: []
                    })
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Submit PR'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PurchaseRequests
