import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import {
  FileText,
  Upload,
  Download,
  Eye,
  CheckCircle,
  AlertCircle,
  Clock,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calculator,
  Calendar,
  Users,
  Building,
  Scale,
  Gavel,
  Bell,
  Award,
  Target,
  Activity,
  BarChart3,
  PieChart,
  Receipt,
  CreditCard
} from 'lucide-react'
import axios from 'axios'

const LegalFinanceReview = ({ projectId }) => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('contract')
  const [contracts, setContracts] = useState([])
  const [invoices, setInvoices] = useState([])
  const [projectBudget, setProjectBudget] = useState({})
  const [uploading, setUploading] = useState(false)
  const [notifications, setNotifications] = useState([])
  
  // Contract form data
  const [contractData, setContractData] = useState({
    contractType: '',
    contractTitle: '',
    contractNumber: '',
    signedDate: '',
    effectiveDate: '',
    expiryDate: '',
    value: '',
    currency: 'USD',
    vendor: '',
    description: '',
    file: null
  })

  useEffect(() => {
    fetchData()
  }, [projectId])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch contracts
      const contractResponse = await axios.get(`/legal/projects/${projectId}/contracts`)
      setContracts(contractResponse.data.data || [])
      
      // Fetch invoices
      const invoiceResponse = await axios.get(`/finance/projects/${projectId}/invoices`)
      setInvoices(invoiceResponse.data.data || [])
      
      // Fetch project budget
      const budgetResponse = await axios.get(`/finance/projects/${projectId}/budget`)
      setProjectBudget(budgetResponse.data.data || {})
      
      // Fetch notifications
      const notificationResponse = await axios.get(`/notifications/user/${user.id}`)
      setNotifications(notificationResponse.data.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContractUpload = async () => {
    if (!contractData.file) {
      alert('Please select a contract file')
      return
    }
    
    setUploading(true)
    
    try {
      const formData = new FormData()
      formData.append('file', contractData.file)
      formData.append('projectId', projectId)
      formData.append('contractType', contractData.contractType)
      formData.append('contractTitle', contractData.contractTitle)
      formData.append('contractNumber', contractData.contractNumber)
      formData.append('signedDate', contractData.signedDate)
      formData.append('effectiveDate', contractData.effectiveDate)
      formData.append('expiryDate', contractData.expiryDate)
      formData.append('value', contractData.value)
      formData.append('currency', contractData.currency)
      formData.append('vendor', contractData.vendor)
      formData.append('description', contractData.description)
      formData.append('uploadedBy', user.first_name + ' ' + user.last_name)
      
      await axios.post('/legal/contracts/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      // Reset form
      setContractData({
        contractType: '',
        contractTitle: '',
        contractNumber: '',
        signedDate: '',
        effectiveDate: '',
        expiryDate: '',
        value: '',
        currency: 'USD',
        vendor: '',
        description: '',
        file: null
      })
      
      fetchData()
      alert('Contract uploaded successfully!')
    } catch (error) {
      console.error('Error uploading contract:', error)
      alert('Failed to upload contract')
    } finally {
      setUploading(false)
    }
  }

  const handleFinanceApproval = async (invoiceId) => {
    try {
      await axios.put(`/finance/invoices/${invoiceId}/approve`, {
        approvedBy: user.first_name + ' ' + user.last_name,
        approvedDate: new Date().toISOString()
      })
      
      fetchData()
      alert('Invoice approved successfully!')
    } catch (error) {
      console.error('Error approving invoice:', error)
      alert('Failed to approve invoice')
    }
  }

  const getBudgetStatus = () => {
    const targetBudget = projectBudget.targetBudget || 0
    const actualCost = projectBudget.actualCost || 0
    const variance = targetBudget - actualCost
    const variancePercentage = targetBudget > 0 ? (variance / targetBudget) * 100 : 0
    
    return {
      targetBudget,
      actualCost,
      variance,
      variancePercentage,
      status: variance >= 0 ? 'under' : 'over'
    }
  }

  const getContractStatusColor = (status) => {
    switch (status) {
      case 'signed': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'expired': return 'text-red-600 bg-red-100'
      case 'review': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getInvoiceStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'paid': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const budgetStatus = getBudgetStatus()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        <span className="ml-3 text-gray-600">Loading Legal & Finance data...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Notification Badge */}
      {notifications.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 text-red-600" />
            <div className="flex-1">
              <h4 className="font-medium text-red-900">Pending Approvals</h4>
              <p className="text-sm text-red-700">
                You have {notifications.length} document(s) awaiting Finance approval
              </p>
            </div>
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {notifications.length}
            </span>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('contract')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'contract'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Contract Review</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('budget')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'budget'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Calculator className="w-4 h-4" />
              <span>Budget Monitoring</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('invoices')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'invoices'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Receipt className="w-4 h-4" />
              <span>Invoices</span>
            </div>
          </button>
        </nav>
      </div>

      {/* Contract Review Tab */}
      {activeTab === 'contract' && (
        <div className="space-y-6">
          {/* Contract Upload Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Contract</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contract Type</label>
                <select
                  value={contractData.contractType}
                  onChange={(e) => setContractData(prev => ({ ...prev, contractType: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="">Select Type</option>
                  <option value="epc">EPC Contract</option>
                  <option value="ppa">Power Purchase Agreement</option>
                  <option value="supply">Supply Agreement</option>
                  <option value="maintenance">Maintenance Contract</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contract Title</label>
                <input
                  type="text"
                  value={contractData.contractTitle}
                  onChange={(e) => setContractData(prev => ({ ...prev, contractTitle: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Contract title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contract Number</label>
                <input
                  type="text"
                  value={contractData.contractNumber}
                  onChange={(e) => setContractData(prev => ({ ...prev, contractNumber: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Contract number"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
                <input
                  type="text"
                  value={contractData.vendor}
                  onChange={(e) => setContractData(prev => ({ ...prev, vendor: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Vendor name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contract Value</label>
                <input
                  type="number"
                  value={contractData.value}
                  onChange={(e) => setContractData(prev => ({ ...prev, value: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Contract value"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={contractData.currency}
                  onChange={(e) => setContractData(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="USD">USD</option>
                  <option value="IDR">IDR</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Signed Date</label>
                <input
                  type="date"
                  value={contractData.signedDate}
                  onChange={(e) => setContractData(prev => ({ ...prev, signedDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                <input
                  type="date"
                  value={contractData.effectiveDate}
                  onChange={(e) => setContractData(prev => ({ ...prev, effectiveDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                <input
                  type="date"
                  value={contractData.expiryDate}
                  onChange={(e) => setContractData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={contractData.description}
                onChange={(e) => setContractData(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Contract description"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Contract File</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setContractData(prev => ({ ...prev, file: e.target.files[0] }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            
            <button
              onClick={handleContractUpload}
              disabled={uploading}
              className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <Upload className="w-4 h-4" />
              <span>{uploading ? 'Uploading...' : 'Upload Contract'}</span>
            </button>
          </div>

          {/* Contracts List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contracts</h3>
              
              <div className="space-y-4">
                {contracts.map((contract) => (
                  <div key={contract.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <FileText className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{contract.contractTitle}</h4>
                          <p className="text-sm text-gray-500">{contract.contractNumber}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-sm text-gray-600">{contract.vendor}</span>
                            <span className="text-sm text-gray-600">{contract.contractType}</span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getContractStatusColor(contract.status)}`}>
                              {contract.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <span className="text-gray-600">Value: {contract.currency} {contract.value}</span>
                          <span className="text-gray-600">Signed: {new Date(contract.signedDate).toLocaleDateString()}</span>
                        </div>
                        <div className="text-gray-500">
                          Uploaded by {contract.uploadedBy} on {new Date(contract.uploadDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {contracts.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Contracts Found</h4>
                  <p className="text-gray-600">Upload your first contract to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Budget Monitoring Tab */}
      {activeTab === 'budget' && (
        <div className="space-y-6">
          {/* Budget Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Target Budget</p>
                  <p className="text-2xl font-bold text-gray-900">${budgetStatus.targetBudget.toLocaleString()}</p>
                </div>
                <Target className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Actual Cost</p>
                  <p className="text-2xl font-bold text-gray-900">${budgetStatus.actualCost.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Variance</p>
                  <p className={`text-2xl font-bold ${budgetStatus.status === 'under' ? 'text-green-600' : 'text-red-600'}`}>
                    ${Math.abs(budgetStatus.variance).toLocaleString()}
                  </p>
                  <p className={`text-sm ${budgetStatus.status === 'under' ? 'text-green-600' : 'text-red-600'}`}>
                    {budgetStatus.status === 'under' ? 'Under Budget' : 'Over Budget'}
                  </p>
                </div>
                {budgetStatus.status === 'under' ? (
                  <TrendingDown className="w-8 h-8 text-green-500" />
                ) : (
                  <TrendingUp className="w-8 h-8 text-red-500" />
                )}
              </div>
            </div>
          </div>

          {/* Budget Progress Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Progress</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Budget Utilization</span>
                  <span className="text-sm text-gray-600">
                    {budgetStatus.targetBudget > 0 ? Math.round((budgetStatus.actualCost / budgetStatus.targetBudget) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full transition-all duration-300 ${
                      budgetStatus.status === 'under' ? 'bg-green-500' : 'bg-red-500'
                    }`}
                    style={{
                      width: `${Math.min((budgetStatus.actualCost / budgetStatus.targetBudget) * 100, 100)}%`
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Remaining Budget</p>
                  <p className="text-lg font-bold text-gray-900">
                    ${Math.max(0, budgetStatus.variance).toLocaleString()}
                  </p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Variance %</p>
                  <p className={`text-lg font-bold ${budgetStatus.status === 'under' ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(budgetStatus.variancePercentage).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Budget Categories */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Breakdown</h3>
            
            <div className="space-y-4">
              {projectBudget.categories?.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <PieChart className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{category.name}</h4>
                      <p className="text-sm text-gray-500">{category.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">${category.budget.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">${category.spent.toLocaleString()} spent</p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8">
                  <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Budget Data</h4>
                  <p className="text-gray-600">Budget categories will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Invoices Tab */}
      {activeTab === 'invoices' && (
        <div className="space-y-6">
          {/* Invoice Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Invoices</p>
                  <p className="text-xl font-bold text-gray-900">{invoices.length}</p>
                </div>
                <Receipt className="w-6 h-6 text-gray-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-xl font-bold text-yellow-600">
                    {invoices.filter(inv => inv.status === 'pending').length}
                  </p>
                </div>
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Approved</p>
                  <p className="text-xl font-bold text-green-600">
                    {invoices.filter(inv => inv.status === 'approved').length}
                  </p>
                </div>
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-xl font-bold text-gray-900">
                    ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-6 h-6 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Invoices Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoices</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Invoice #</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Vendor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Due Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-center py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{invoice.invoiceNumber}</div>
                          <div className="text-sm text-gray-500">{new Date(invoice.invoiceDate).toLocaleDateString()}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-900">{invoice.vendor}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-900">{invoice.description}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">${invoice.amount.toLocaleString()}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="text-gray-900">{new Date(invoice.dueDate).toLocaleDateString()}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getInvoiceStatusColor(invoice.status)}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg">
                              <Eye className="w-4 h-4" />
                            </button>
                            
                            {invoice.status === 'pending' && (
                              <button
                                onClick={() => handleFinanceApproval(invoice.id)}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                                title="Approve"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {invoices.length === 0 && (
                <div className="text-center py-8">
                  <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">No Invoices Found</h4>
                  <p className="text-gray-600">Invoices will appear here when available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LegalFinanceReview
