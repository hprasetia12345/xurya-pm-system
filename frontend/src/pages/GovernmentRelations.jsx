import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  FileText, 
  Users, 
  Building, 
  Shield, 
  Briefcase, 
  Upload, 
  Download, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Settings, 
  Save, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  TrendingUp, 
  BookOpen, 
  FileCheck, 
  UserCheck, 
  Award, 
  Flag, 
  Target, 
  Globe, 
  Lock, 
  Unlock
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const GovernmentRelations = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPermit, setSelectedPermit] = useState(null)
  const [selectedStakeholder, setSelectedStakeholder] = useState(null)
  const [selectedPolicy, setSelectedPolicy] = useState(null)
  const [showPermitForm, setShowPermitForm] = useState(false)
  const [showStakeholderForm, setShowStakeholderForm] = useState(false)
  const [showPolicyForm, setShowPolicyForm] = useState(false)

  // Permit Form State
  const [permitForm, setPermitForm] = useState({
    projectId: '',
    projectName: '',
    permitType: '',
    permitNumber: '',
    issuingAuthority: '',
    status: 'pending',
    submissionDate: '',
    expectedDate: '',
    issuedDate: '',
    expiryDate: '',
    documents: [],
    notes: '',
    assignedTo: '',
    priority: 'medium'
  })

  // Stakeholder Form State
  const [stakeholderForm, setStakeholderForm] = useState({
    name: '',
    position: '',
    organization: '',
    department: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    jurisdiction: '',
    level: 'national',
    category: 'pln',
    importance: 'medium',
    notes: '',
    lastContact: '',
    nextContact: ''
  })

  // Policy Form State
  const [policyForm, setPolicyForm] = useState({
    title: '',
    description: '',
    category: '',
    type: 'regulation',
    issuingBody: '',
    effectiveDate: '',
    expiryDate: '',
    status: 'active',
    relevance: 'high',
    summary: '',
    keyPoints: [],
    documents: [],
    tags: [],
    uploadedBy: '',
    uploadedDate: ''
  })

  useEffect(() => {
    fetchGovernmentRelationsData()
  }, [])

  const fetchGovernmentRelationsData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/government-relations/all')
      // Mock data for now
      setGovernmentRelationsData(response.data.data || getMockData())
    } catch (error) {
      console.error('Error fetching government relations data:', error)
      setGovernmentRelationsData(getMockData())
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => {
    return {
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
          priority: 'high'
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
          priority: 'medium'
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
          priority: 'low'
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
          nextContact: '2025-04-15'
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
          nextContact: '2025-04-10'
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
          nextContact: '2025-04-05'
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
          keyPoints: ['Simplified licensing process', 'New capacity limits', 'Updated technical standards'],
          documents: ['regulation_49_2023.pdf'],
          tags: ['solar', 'rooftop', 'regulation'],
          uploadedBy: 'Idan Syahidan',
          uploadedDate: '2023-12-01'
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
          keyPoints: ['Tariff structure', 'Connection requirements', 'Billing procedures'],
          documents: ['net_metering_circular.pdf'],
          tags: ['net-metering', 'policy', 'pln'],
          uploadedBy: 'Elivia Yestiana',
          uploadedDate: '2024-01-15'
        }
      ]
    }
  }

  const [governmentRelationsData, setGovernmentRelationsData] = useState(getMockData())

  const canEditPermits = () => {
    // Only Gov't Relation department users can edit permits
    const allowedEmails = ['idan.syahidan@xurya.com', 'elivia.yestiana@xurya.com']
    const allowedRoles = ['gov_relations_manager', 'gov_relations_staff']
    
    return allowedEmails.includes(user?.email) || allowedRoles.includes(user?.role)
  }

  const getPermitStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100'
      case 'in_review': return 'text-blue-600 bg-blue-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'expired': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPermitStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4" />
      case 'in_review': return <Clock className="w-4 h-4" />
      case 'pending': return <AlertTriangle className="w-4 h-4" />
      case 'rejected': return <XCircle className="w-4 h-4" />
      case 'expired': return <AlertTriangle className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handlePermitSubmit = async () => {
    try {
      await axios.post('/government-relations/permits', {
        ...permitForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchGovernmentRelationsData()
      setShowPermitForm(false)
      alert('Permit created successfully!')
    } catch (error) {
      console.error('Error creating permit:', error)
      alert('Failed to create permit')
    }
  }

  const handleStakeholderSubmit = async () => {
    try {
      await axios.post('/government-relations/stakeholders', {
        ...stakeholderForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchGovernmentRelationsData()
      setShowStakeholderForm(false)
      alert('Stakeholder added successfully!')
    } catch (error) {
      console.error('Error adding stakeholder:', error)
      alert('Failed to add stakeholder')
    }
  }

  const handlePolicySubmit = async () => {
    try {
      const formData = new FormData()
      Object.keys(policyForm).forEach(key => {
        if (Array.isArray(policyForm[key])) {
          formData.append(key, JSON.stringify(policyForm[key]))
        } else {
          formData.append(key, policyForm[key])
        }
      })
      
      await axios.post('/government-relations/policies', formData)
      
      fetchGovernmentRelationsData()
      setShowPolicyForm(false)
      alert('Policy uploaded successfully!')
    } catch (error) {
      console.error('Error uploading policy:', error)
      alert('Failed to upload policy')
    }
  }

  const handlePermitStatusUpdate = async (permitId, newStatus) => {
    if (!canEditPermits()) {
      alert('You are not authorized to change permit status')
      return
    }

    try {
      await axios.put(`/government-relations/permits/${permitId}/status`, {
        status: newStatus,
        updatedBy: user.first_name + ' ' + user.last_name,
        updatedDate: new Date().toISOString()
      })
      
      fetchGovernmentRelationsData()
      alert('Permit status updated successfully!')
    } catch (error) {
      console.error('Error updating permit status:', error)
      alert('Failed to update permit status')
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Government Relations</h1>
            <p className="text-gray-600">Permit Management, Stakeholder Relations, and Policy Repository</p>
            <p className="text-sm text-gray-500 mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Overview</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('permits')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'permits'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Permits</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('stakeholders')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'stakeholders'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>Stakeholders</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('policies')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'policies'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Policies</span>
                  </div>
                </button>
              </nav>
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Permits</p>
                      <p className="text-2xl font-bold text-gray-900">{governmentRelationsData.permits.length}</p>
                      <p className="text-sm text-green-600">3 this month</p>
                    </div>
                    <FileText className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Permits</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {governmentRelationsData.permits.filter(p => p.status === 'approved').length}
                      </p>
                      <p className="text-sm text-blue-600">65% approved</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Stakeholders</p>
                      <p className="text-2xl font-bold text-gray-900">{governmentRelationsData.stakeholders.length}</p>
                      <p className="text-sm text-purple-600">Key contacts</p>
                    </div>
                    <Users className="w-8 h-8 text-purple-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Policies</p>
                      <p className="text-2xl font-bold text-gray-900">{governmentRelationsData.policies.length}</p>
                      <p className="text-sm text-orange-600">Latest updates</p>
                    </div>
                    <BookOpen className="w-8 h-8 text-orange-500" />
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {governmentRelationsData.permits.slice(0, 3).map((permit) => (
                    <div key={permit.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getPermitStatusColor(permit.status)}`}>
                          {getPermitStatusIcon(permit.status)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{permit.permitType} Permit</p>
                          <p className="text-sm text-gray-500">{permit.projectName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{permit.status.toUpperCase()}</p>
                        <p className="text-xs text-gray-500">{permit.submissionDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Permits Tab */}
          {activeTab === 'permits' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Permit Acquisition Tracker</h3>
                  <button
                    onClick={() => setShowPermitForm(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Permit</span>
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Permit Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Permit Number</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Authority</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Submission</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {governmentRelationsData.permits.map((permit) => (
                        <tr key={permit.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{permit.projectName}</p>
                              <p className="text-sm text-gray-500">Assigned to: {permit.assignedTo}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{permit.permitType}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{permit.permitNumber || 'N/A'}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{permit.issuingAuthority}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getPermitStatusColor(permit.status)}`}>
                              {getPermitStatusIcon(permit.status)}
                              <span>{permit.status.toUpperCase()}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{permit.submissionDate}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedPermit(permit)
                                  setShowPermitForm(true)
                                }}
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              {canEditPermits() && (
                                <button
                                  onClick={() => handlePermitStatusUpdate(permit.id, 'approved')}
                                  className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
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
              </div>
            </div>
          )}

          {/* Stakeholders Tab */}
          {activeTab === 'stakeholders' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Stakeholder Database</h3>
                  <button
                    onClick={() => setShowStakeholderForm(true)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Stakeholder</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {governmentRelationsData.stakeholders.map((stakeholder) => (
                    <div key={stakeholder.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-lg ${getImportanceColor(stakeholder.importance)}`}>
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{stakeholder.name}</h4>
                            <p className="text-sm text-gray-500">{stakeholder.position}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getImportanceColor(stakeholder.importance)}`}>
                          {stakeholder.importance}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Building className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{stakeholder.organization}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{stakeholder.email}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{stakeholder.phone}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{stakeholder.jurisdiction}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xs text-gray-500">Last contact: {stakeholder.lastContact}</span>
                        <button
                          onClick={() => {
                            setSelectedStakeholder(stakeholder)
                            setShowStakeholderForm(true)
                          }}
                          className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Policies Tab */}
          {activeTab === 'policies' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Policy Repository</h3>
                  <button
                    onClick={() => setShowPolicyForm(true)}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Policy</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  {governmentRelationsData.policies.map((policy) => (
                    <div key={policy.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-orange-100">
                            <BookOpen className="w-4 h-4 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{policy.title}</h4>
                            <p className="text-sm text-gray-500">{policy.issuingBody}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                            {policy.status}
                          </span>
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                            {policy.type}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{policy.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {policy.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          <span>Effective: {policy.effectiveDate}</span>
                          {policy.expiryDate && <span> | Expires: {policy.expiryDate}</span>}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedPolicy(policy)
                              setShowPolicyForm(true)
                            }}
                            className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {policy.documents && policy.documents.length > 0 && (
                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                              <Download className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Permit Form Modal */}
      {showPermitForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedPermit ? 'Edit Permit' : 'Add Permit'}
                </h2>
                <button
                  onClick={() => setShowPermitForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handlePermitSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={permitForm.projectId}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select Project</option>
                      <option value="1">Solar Panel Installation - Jakarta</option>
                      <option value="2">Wind Turbine Installation - Surabaya</option>
                      <option value="3">Solar Hybrid System - Bandung</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Permit Type</label>
                    <select
                      value={permitForm.permitType}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, permitType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select Permit Type</option>
                      <option value="PLN">PLN Permit</option>
                      <option value="ESDM">ESDM Permit</option>
                      <option value="DJK">DJK Permit</option>
                      <option value="LIT">LIT Permit</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Permit Number</label>
                    <input
                      type="text"
                      value={permitForm.permitNumber}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, permitNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Authority</label>
                    <input
                      type="text"
                      value={permitForm.issuingAuthority}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, issuingAuthority: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={permitForm.status}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_review">In Review</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="expired">Expired</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                    <input
                      type="date"
                      value={permitForm.submissionDate}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, submissionDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Date</label>
                    <input
                      type="date"
                      value={permitForm.expectedDate}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, expectedDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issued Date</label>
                    <input
                      type="date"
                      value={permitForm.issuedDate}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, issuedDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="date"
                      value={permitForm.expiryDate}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, expiryDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                    <input
                      type="text"
                      value={permitForm.assignedTo}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, assignedTo: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={permitForm.priority}
                      onChange={(e) => setPermitForm(prev => ({ ...prev, priority: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={permitForm.notes}
                    onChange={(e) => setPermitForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowPermitForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {selectedPermit ? 'Update Permit' : 'Create Permit'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Stakeholder Form Modal */}
      {showStakeholderForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedStakeholder ? 'Edit Stakeholder' : 'Add Stakeholder'}
                </h2>
                <button
                  onClick={() => setShowStakeholderForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleStakeholderSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={stakeholderForm.name}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                    <input
                      type="text"
                      value={stakeholderForm.position}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, position: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Organization</label>
                    <input
                      type="text"
                      value={stakeholderForm.organization}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, organization: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                    <input
                      type="text"
                      value={stakeholderForm.department}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, department: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={stakeholderForm.email}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={stakeholderForm.phone}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jurisdiction</label>
                    <input
                      type="text"
                      value={stakeholderForm.jurisdiction}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, jurisdiction: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                    <select
                      value={stakeholderForm.level}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, level: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="local">Local</option>
                      <option value="regional">Regional</option>
                      <option value="national">National</option>
                      <option value="international">International</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={stakeholderForm.category}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="pln">PLN</option>
                      <option value="government">Government</option>
                      <option value="regulator">Regulator</option>
                      <option value="supplier">Supplier</option>
                      <option value="customer">Customer</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Importance</label>
                    <select
                      value={stakeholderForm.importance}
                      onChange={(e) => setStakeholderForm(prev => ({ ...prev, importance: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <textarea
                    value={stakeholderForm.address}
                    onChange={(e) => setStakeholderForm(prev => ({ ...prev, address: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={stakeholderForm.notes}
                    onChange={(e) => setStakeholderForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowStakeholderForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    {selectedStakeholder ? 'Update Stakeholder' : 'Add Stakeholder'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Policy Form Modal */}
      {showPolicyForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedPolicy ? 'Edit Policy' : 'Upload Policy'}
                </h2>
                <button
                  onClick={() => setShowPolicyForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handlePolicySubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={policyForm.title}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={policyForm.category}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">Select Category</option>
                      <option value="solar">Solar</option>
                      <option value="wind">Wind</option>
                      <option value="general">General</option>
                      <option value="regulation">Regulation</option>
                      <option value="policy">Policy</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      value={policyForm.type}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="regulation">Regulation</option>
                      <option value="circular">Circular</option>
                      <option value="guideline">Guideline</option>
                      <option value="memorandum">Memorandum</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Body</label>
                    <input
                      type="text"
                      value={policyForm.issuingBody}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, issuingBody: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Effective Date</label>
                    <input
                      type="date"
                      value={policyForm.effectiveDate}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, effectiveDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="date"
                      value={policyForm.expiryDate}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, expiryDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Relevance</label>
                    <select
                      value={policyForm.relevance}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, relevance: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={policyForm.status}
                      onChange={(e) => setPolicyForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="active">Active</option>
                      <option value="expired">Expired</option>
                      <option value="superseded">Superseded</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={policyForm.description}
                    onChange={(e) => setPolicyForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Summary</label>
                  <textarea
                    value={policyForm.summary}
                    onChange={(e) => setPolicyForm(prev => ({ ...prev, summary: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Key Points (comma separated)</label>
                  <input
                    type="text"
                    value={policyForm.keyPoints.join(', ')}
                    onChange={(e) => setPolicyForm(prev => ({
                      ...prev,
                      keyPoints: e.target.value.split(',').map(p => p.trim()).filter(p => p)
                    }))}
                    placeholder="Point 1, Point 2, Point 3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={policyForm.tags.join(', ')}
                    onChange={(e) => setPolicyForm(prev => ({
                      ...prev,
                      tags: e.target.value.split(',').map(p => p.trim()).filter(p => p)
                    }))}
                    placeholder="solar, regulation, 2023"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Documents</label>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => setPolicyForm(prev => ({
                      ...prev,
                      documents: Array.from(e.target.files)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowPolicyForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    {selectedPolicy ? 'Update Policy' : 'Upload Policy'}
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

export default GovernmentRelations
