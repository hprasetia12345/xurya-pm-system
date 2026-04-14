import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Users, 
  Building, 
  Calendar,
  Download,
  Upload,
  Eye,
  Edit,
  Save,
  X,
  Plus,
  Search,
  Filter,
  Settings,
  UserCheck,
  FileCheck,
  Monitor,
  GraduationCap,
  Smartphone
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const BASTManagement = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [bastData, setBastData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedBAST, setSelectedBAST] = useState(null)
  const [showDetails, setShowDetails] = useState(false)
  const [showOMForm, setShowOMForm] = useState(false)
  const [signingBAST, setSigningBAST] = useState(null)

  // O&M Handover Form State
  const [omForm, setOmForm] = useState({
    projectId: '',
    bastId: '',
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
  })

  useEffect(() => {
    fetchBASTData()
  }, [])

  const fetchBASTData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/scm/bast-management')
      setBastData(response.data.data || [])
    } catch (error) {
      console.error('Error fetching BAST data:', error)
    } finally {
      setLoading(false)
    }
  }

  const canSignOffBAST = () => {
    // Only Project Manager (Masviki Agam) or Head of Project (Albert Sinaga) can sign-off
    const allowedEmails = ['masviki.agam@xurya.com', 'albert.sinaga@xurya.com']
    const allowedRoles = ['project_manager', 'head_of_project']
    
    return allowedEmails.includes(user?.email) || allowedRoles.includes(user?.role)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return 'text-gray-600 bg-gray-100'
      case 'pending_xurya': return 'text-orange-600 bg-orange-100'
      case 'pending_customer': return 'text-blue-600 bg-blue-100'
      case 'pending_epc': return 'text-purple-600 bg-purple-100'
      case 'signed': return 'text-green-600 bg-green-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'draft': return <FileText className="w-4 h-4" />
      case 'pending_xurya': return <Clock className="w-4 h-4" />
      case 'pending_customer': return <Users className="w-4 h-4" />
      case 'pending_epc': return <Building className="w-4 h-4" />
      case 'signed': return <CheckCircle className="w-4 h-4" />
      case 'rejected': return <AlertTriangle className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const filteredBAST = bastData.filter(bast => {
    const matchesSearch = 
      bast.projectName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bast.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bast.epcPartner?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bast.bastNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || bast.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleBASTSignOff = async (bastId, party) => {
    if (!canSignOffBAST()) {
      alert('You are not authorized to sign off BAST documents')
      return
    }

    try {
      setSigningBAST(bastId)
      await axios.put(`/scm/bast-management/${bastId}/sign`, {
        party: party, // 'xurya', 'customer', or 'epc'
        signedBy: user.first_name + ' ' + user.last_name,
        signedDate: new Date().toISOString(),
        signature: `digital_signature_${user.id}_${Date.now()}`
      })
      
      fetchBASTData()
      alert(`BAST signed off by ${party} successfully!`)
    } catch (error) {
      console.error('Error signing BAST:', error)
      alert('Failed to sign BAST')
    } finally {
      setSigningBAST(null)
    }
  }

  const handleOMHandoverSubmit = async () => {
    try {
      await axios.post('/scm/bast-management/om-handover', {
        ...omForm,
        submittedBy: user.first_name + ' ' + user.last_name,
        submittedDate: new Date().toISOString()
      })
      
      fetchBASTData()
      setShowOMForm(false)
      alert('O&M Handover submitted successfully!')
    } catch (error) {
      console.error('Error submitting O&M handover:', error)
      alert('Failed to submit O&M handover')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">BAST Management</h1>
            <p className="text-gray-600">Project Handover & Berita Acara Serah Terima Management</p>
            <p className="text-sm text-gray-500 mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total BAST</p>
                  <p className="text-2xl font-bold text-gray-900">{bastData.length}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Signatures</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bastData.filter(b => b.status.includes('pending')).length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Signed BAST</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bastData.filter(b => b.status === 'signed').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">O&M Ready</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bastData.filter(b => b.omHandoverCompleted).length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-purple-500" />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search BAST..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="pending_xurya">Pending Xurya</option>
                <option value="pending_customer">Pending Customer</option>
                <option value="pending_epc">Pending EPC</option>
                <option value="signed">Signed</option>
                <option value="rejected">Rejected</option>
              </select>
              <button 
                onClick={() => setShowOMForm(true)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>O&M Handover</span>
              </button>
            </div>
          </div>

          {/* BAST List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">BAST Documents</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">BAST Number</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Customer</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">EPC Partner</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Signatures</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBAST.map((bast) => (
                      <tr key={bast.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <FileText className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">{bast.bastNumber}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-900">{bast.projectName}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-900">{bast.customerName}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-900">{bast.epcPartner}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(bast.status)}`}>
                            {getStatusIcon(bast.status)}
                            <span>{bast.status.replace('_', ' ').toUpperCase()}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-col space-y-1">
                            {bast.signatures?.xurya && (
                              <span className="text-xs text-green-600">Xurya: Signed</span>
                            )}
                            {bast.signatures?.customer && (
                              <span className="text-xs text-blue-600">Customer: Signed</span>
                            )}
                            {bast.signatures?.epc && (
                              <span className="text-xs text-purple-600">EPC: Signed</span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedBAST(bast)
                                setShowDetails(true)
                              }}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            {canSignOffBAST() && (
                              <button
                                onClick={() => handleBASTSignOff(bast.id, 'xurya')}
                                disabled={signingBAST === bast.id}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg disabled:opacity-50"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BAST Details Modal */}
      {showDetails && selectedBAST && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">BAST Details</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Project Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">BAST Number</label>
                      <p className="text-gray-900">{selectedBAST.bastNumber}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Project Name</label>
                      <p className="text-gray-900">{selectedBAST.projectName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Customer</label>
                      <p className="text-gray-900">{selectedBAST.customerName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">EPC Partner</label>
                      <p className="text-gray-900">{selectedBAST.epcPartner}</p>
                    </div>
                  </div>
                </div>

                {/* Signature Status */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Signature Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`p-4 rounded-lg border ${
                      selectedBAST.signatures?.xurya ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center space-x-2 mb-2">
                        <Building className="w-5 h-5 text-orange-600" />
                        <h4 className="font-medium">Xurya</h4>
                      </div>
                      {selectedBAST.signatures?.xurya ? (
                        <div>
                          <p className="text-sm text-green-600">Signed</p>
                          <p className="text-xs text-gray-500">{selectedBAST.signatures.xurya.signedBy}</p>
                          <p className="text-xs text-gray-500">{new Date(selectedBAST.signatures.xurya.signedDate).toLocaleDateString()}</p>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">Pending signature</p>
                      )}
                    </div>
                    
                    <div className={`p-4 rounded-lg border ${
                      selectedBAST.signatures?.customer ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center space-x-2 mb-2">
                        <Users className="w-5 h-5 text-blue-600" />
                        <h4 className="font-medium">Customer</h4>
                      </div>
                      {selectedBAST.signatures?.customer ? (
                        <div>
                          <p className="text-sm text-green-600">Signed</p>
                          <p className="text-xs text-gray-500">{selectedBAST.signatures.customer.signedBy}</p>
                          <p className="text-xs text-gray-500">{new Date(selectedBAST.signatures.customer.signedDate).toLocaleDateString()}</p>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">Pending signature</p>
                      )}
                    </div>
                    
                    <div className={`p-4 rounded-lg border ${
                      selectedBAST.signatures?.epc ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                      <div className="flex items-center space-x-2 mb-2">
                        <Building className="w-5 h-5 text-purple-600" />
                        <h4 className="font-medium">EPC Partner</h4>
                      </div>
                      {selectedBAST.signatures?.epc ? (
                        <div>
                          <p className="text-sm text-green-600">Signed</p>
                          <p className="text-xs text-gray-500">{selectedBAST.signatures.epc.signedBy}</p>
                          <p className="text-xs text-gray-500">{new Date(selectedBAST.signatures.epc.signedDate).toLocaleDateString()}</p>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">Pending signature</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* O&M Handover Status */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">O&M Handover Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileCheck className="w-5 h-5 text-orange-600" />
                        <div>
                          <p className="font-medium">As-Built Drawings</p>
                          <p className="text-sm text-gray-500">Engineer signed drawings</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        selectedBAST.omHandover?.asBuiltDrawings?.signed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedBAST.omHandover?.asBuiltDrawings?.signed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <GraduationCap className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Training Handover</p>
                          <p className="text-sm text-gray-500">Client training completed</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        selectedBAST.omHandover?.trainingHandover?.completed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedBAST.omHandover?.trainingHandover?.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Smartphone className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="font-medium">Xurya App Setup</p>
                          <p className="text-sm text-gray-500">Monitoring app activated</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        selectedBAST.omHandover?.xuryaAppSetup?.activated 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedBAST.omHandover?.xuryaAppSetup?.activated ? 'Activated' : 'Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* O&M Handover Modal */}
      {showOMForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">O&M Handover Form</h2>
                <button
                  onClick={() => setShowOMForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* As-Built Drawings */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <FileCheck className="w-5 h-5 text-orange-600" />
                    <span>As-Built Drawings</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={omForm.asBuiltDrawings.signed}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          asBuiltDrawings: { ...prev.asBuiltDrawings, signed: e.target.checked }
                        }))}
                        className="w-4 h-4 text-orange-600 rounded focus:ring-orange-500"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        All as-built drawings have been signed by the Engineer
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Engineer Signature</label>
                      <input
                        type="text"
                        value={omForm.asBuiltDrawings.engineerSignature}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          asBuiltDrawings: { ...prev.asBuiltDrawings, engineerSignature: e.target.value }
                        }))}
                        placeholder="Engineer name and signature"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Signing Date</label>
                      <input
                        type="date"
                        value={omForm.asBuiltDrawings.signingDate}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          asBuiltDrawings: { ...prev.asBuiltDrawings, signingDate: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Training Handover */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    <span>Training Handover</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={omForm.trainingHandover.completed}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          trainingHandover: { ...prev.trainingHandover, completed: e.target.checked }
                        }))}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        Training handover to client completed
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Training Date</label>
                      <input
                        type="date"
                        value={omForm.trainingHandover.trainingDate}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          trainingHandover: { ...prev.trainingHandover, trainingDate: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Trainer Name</label>
                      <input
                        type="text"
                        value={omForm.trainingHandover.trainerName}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          trainingHandover: { ...prev.trainingHandover, trainerName: e.target.value }
                        }))}
                        placeholder="Trainer name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Participants (comma separated)</label>
                      <input
                        type="text"
                        value={omForm.trainingHandover.participants.join(', ')}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          trainingHandover: { 
                            ...prev.trainingHandover, 
                            participants: e.target.value.split(',').map(p => p.trim()).filter(p => p)
                          }
                        }))}
                        placeholder="Participant 1, Participant 2, ..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Xurya App Setup */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                    <span>Xurya App Setup</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={omForm.xuryaAppSetup.activated}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          xuryaAppSetup: { ...prev.xuryaAppSetup, activated: e.target.checked }
                        }))}
                        className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <label className="text-sm font-medium text-gray-700">
                        Xurya monitoring app activated
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Setup Date</label>
                      <input
                        type="date"
                        value={omForm.xuryaAppSetup.setupDate}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          xuryaAppSetup: { ...prev.xuryaAppSetup, setupDate: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">App Version</label>
                      <input
                        type="text"
                        value={omForm.xuryaAppSetup.appVersion}
                        onChange={(e) => setOmForm(prev => ({
                          ...prev,
                          xuryaAppSetup: { ...prev.xuryaAppSetup, appVersion: e.target.value }
                        }))}
                        placeholder="v2.1.0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={omForm.xuryaAppSetup.customerAccountCreated}
                          onChange={(e) => setOmForm(prev => ({
                            ...prev,
                            xuryaAppSetup: { ...prev.xuryaAppSetup, customerAccountCreated: e.target.checked }
                          }))}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <label className="text-sm font-medium text-gray-700">
                          Customer account created
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={omForm.xuryaAppSetup.monitoringEnabled}
                          onChange={(e) => setOmForm(prev => ({
                            ...prev,
                            xuryaAppSetup: { ...prev.xuryaAppSetup, monitoringEnabled: e.target.checked }
                          }))}
                          className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                        />
                        <label className="text-sm font-medium text-gray-700">
                          Monitoring enabled
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowOMForm(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOMHandoverSubmit}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Submit O&M Handover
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BASTManagement
