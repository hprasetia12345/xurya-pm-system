import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  Shield, 
  ClipboardCheck, 
  Award, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Calendar, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download, 
  Upload, 
  Save, 
  X, 
  Users, 
  MapPin, 
  Building, 
  HardHat, 
  Wrench, 
  Flag, 
  TrendingUp, 
  Activity, 
  Target, 
  Bell, 
  Mail, 
  Send, 
  BarChart3, 
  PieChart, 
  Settings, 
  RefreshCw, 
  AlertCircle, 
  CheckSquare, 
  Square,
  FileCheck,
  Timer,
  Zap,
  ShieldCheck
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const ESandQHSE = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedAudit, setSelectedAudit] = useState(null)
  const [selectedEquipment, setSelectedEquipment] = useState(null)
  const [selectedCertification, setSelectedCertification] = useState(null)
  const [showAuditForm, setShowAuditForm] = useState(false)
  const [showEquipmentForm, setShowEquipmentForm] = useState(false)
  const [showCertificationForm, setShowCertificationForm] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)

  // HSE Audit Form State
  const [auditForm, setAuditForm] = useState({
    projectId: '',
    projectName: '',
    auditDate: '',
    auditorName: '',
    auditType: 'routine',
    location: '',
    weatherConditions: '',
    safetyScore: '',
    environmentalScore: '',
    findings: [],
    recommendations: [],
    followUpRequired: false,
    followUpDate: '',
    status: 'ongoing',
    documents: [],
    notes: ''
  })

  // Safety Equipment Form State
  const [equipmentForm, setEquipmentForm] = useState({
    projectId: '',
    projectName: '',
    equipmentName: '',
    equipmentType: '',
    serialNumber: '',
    location: '',
    lastInspectionDate: '',
    nextInspectionDate: '',
    inspectionFrequency: 'monthly',
    status: 'good',
    condition: '',
    inspectorName: '',
    findings: '',
    maintenanceRequired: false,
    maintenanceNotes: '',
    certificationNumber: '',
    certificationExpiry: '',
    documents: []
  })

  // Certification Form State
  const [certificationForm, setCertificationForm] = useState({
    certificationName: '',
    certificationType: 'iso',
    issuingBody: '',
    certificationNumber: '',
    issuedDate: '',
    expiryDate: '',
    status: 'active',
    scope: '',
    owner: '',
    reminderDays: 90,
    documents: [],
    notes: '',
    autoRenewal: false
  })

  // Report Form State
  const [reportForm, setReportForm] = useState({
    reportType: 'monthly',
    startDate: '',
    endDate: '',
    includeAudits: true,
    includeEquipment: true,
    includeCertifications: true,
    recipients: [],
    format: 'pdf',
    customMessage: ''
  })

  useEffect(() => {
    fetchESandQHSEData()
  }, [])

  const fetchESandQHSEData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/es-qhse/all')
      // Mock data for now
      setESandQHSEData(response.data.data || getMockData())
    } catch (error) {
      console.error('Error fetching E&S and QHSE data:', error)
      setESandQHSEData(getMockData())
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => {
    return {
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
          notes: 'Overall good performance with minor issues'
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
          notes: 'Incident investigation completed'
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
          documents: ['inspection_report.pdf']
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
          documents: ['inspection_report.pdf']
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
          autoRenewal: true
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
          autoRenewal: false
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
          autoRenewal: true
        }
      ]
    }
  }

  const [esandQHSEData, setESandQHSEData] = useState(getMockData())

  const canAccessESandQHSE = () => {
    // E&S and QHSE team access
    const allowedRoles = ['hse_manager', 'quality_manager', 'safety_officer', 'project_manager']
    const allowedEmails = ['masviki.agam@xurya.com', 'hse@xurya.com', 'quality@xurya.com']
    
    return allowedRoles.includes(user?.role) || allowedEmails.includes(user?.email)
  }

  const getAuditScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getEquipmentStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100'
      case 'needs_attention': return 'text-yellow-600 bg-yellow-100'
      case 'critical': return 'text-red-600 bg-red-100'
      case 'out_of_service': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getCertificationStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'expiring_soon': return 'text-yellow-600 bg-yellow-100'
      case 'expired': return 'text-red-600 bg-red-100'
      case 'suspended': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const handleAuditSubmit = async () => {
    try {
      await axios.post('/es-qhse/audits', {
        ...auditForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchESandQHSEData()
      setShowAuditForm(false)
      alert('HSE Audit submitted successfully!')
    } catch (error) {
      console.error('Error submitting HSE audit:', error)
      alert('Failed to submit HSE audit')
    }
  }

  const handleEquipmentSubmit = async () => {
    try {
      await axios.post('/es-qhse/equipment', {
        ...equipmentForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchESandQHSEData()
      setShowEquipmentForm(false)
      alert('Safety equipment added successfully!')
    } catch (error) {
      console.error('Error adding safety equipment:', error)
      alert('Failed to add safety equipment')
    }
  }

  const handleCertificationSubmit = async () => {
    try {
      await axios.post('/es-qhse/certifications', {
        ...certificationForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchESandQHSEData()
      setShowCertificationForm(false)
      alert('Certification added successfully!')
    } catch (error) {
      console.error('Error adding certification:', error)
      alert('Failed to add certification')
    }
  }

  const generateESandSReport = async () => {
    try {
      const reportData = {
        ...reportForm,
        generatedBy: user.first_name + ' ' + user.last_name,
        generatedDate: new Date().toISOString(),
        data: {
          audits: esandQHSEData.audits,
          equipment: esandQHSEData.equipment,
          certifications: esandQHSEData.certifications
        }
      }
      
      const response = await axios.post('/es-qhse/generate-report', reportData)
      
      alert('E&S Report generated and sent to shareholders successfully!')
      setShowReportModal(false)
      
      // Download the report
      if (response.data.reportUrl) {
        window.open(response.data.reportUrl, '_blank')
      }
    } catch (error) {
      console.error('Error generating E&S report:', error)
      alert('Failed to generate E&S report')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex">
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">E&S and QHSE</h1>
            <p className="text-gray-600">Health, Safety, Environment & Quality Management System</p>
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
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Overview</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('audits')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'audits'
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ClipboardCheck className="w-4 h-4" />
                    <span>HSE Audits</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('equipment')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'equipment'
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <HardHat className="w-4 h-4" />
                    <span>Safety Equipment</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('certifications')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'certifications'
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4" />
                    <span>Certifications</span>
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
                      <p className="text-sm text-gray-600">Total Audits</p>
                      <p className="text-2xl font-bold text-gray-900">{esandQHSEData.audits.length}</p>
                      <p className="text-sm text-green-600">2 this month</p>
                    </div>
                    <ClipboardCheck className="w-8 h-8 text-green-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg Safety Score</p>
                      <p className="text-2xl font-bold text-gray-900">80%</p>
                      <p className="text-sm text-blue-600">Above target</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Equipment Checked</p>
                      <p className="text-2xl font-bold text-gray-900">{esandQHSEData.equipment.length}</p>
                      <p className="text-sm text-yellow-600">1 needs attention</p>
                    </div>
                    <HardHat className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Certifications</p>
                      <p className="text-2xl font-bold text-gray-900">{esandQHSEData.certifications.length}</p>
                      <p className="text-sm text-orange-600">1 expiring soon</p>
                    </div>
                    <Award className="w-8 h-8 text-orange-500" />
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    onClick={() => setShowAuditForm(true)}
                    className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <ClipboardCheck className="w-6 h-6 text-green-600 mb-2" />
                    <p className="text-sm font-medium text-gray-900">New HSE Audit</p>
                  </button>
                  
                  <button
                    onClick={() => setShowEquipmentForm(true)}
                    className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <HardHat className="w-6 h-6 text-blue-600 mb-2" />
                    <p className="text-sm font-medium text-gray-900">Add Equipment</p>
                  </button>
                  
                  <button
                    onClick={() => setShowCertificationForm(true)}
                    className="p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    <Award className="w-6 h-6 text-purple-600 mb-2" />
                    <p className="text-sm font-medium text-gray-900">Add Certification</p>
                  </button>
                  
                  <button
                    onClick={() => setShowReportModal(true)}
                    className="p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    <FileText className="w-6 h-6 text-orange-600 mb-2" />
                    <p className="text-sm font-medium text-gray-900">Generate Report</p>
                  </button>
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
                <div className="space-y-4">
                  {esandQHSEData.audits.slice(0, 3).map((audit) => (
                    <div key={audit.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getAuditScoreColor(audit.safetyScore)}`}>
                          <ClipboardCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{audit.auditType} Audit</p>
                          <p className="text-sm text-gray-500">{audit.projectName}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">Score: {audit.safetyScore}%</p>
                        <p className="text-xs text-gray-500">{audit.auditDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HSE Audits Tab */}
          {activeTab === 'audits' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">HSE Audit Form</h3>
                  <button
                    onClick={() => setShowAuditForm(true)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Audit</span>
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Audit Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Auditor</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Safety Score</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Env Score</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {esandQHSEData.audits.map((audit) => (
                        <tr key={audit.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{audit.projectName}</p>
                              <p className="text-sm text-gray-500">{audit.location}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{audit.auditDate}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{audit.auditorName}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-gray-900">{audit.auditType}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAuditScoreColor(audit.safetyScore)}`}>
                              {audit.safetyScore}%
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAuditScoreColor(audit.environmentalScore)}`}>
                              {audit.environmentalScore}%
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              audit.status === 'completed' ? 'bg-green-100 text-green-800' :
                              audit.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {audit.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedAudit(audit)
                                  setShowAuditForm(true)
                                }}
                                className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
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

          {/* Safety Equipment Tab */}
          {activeTab === 'equipment' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Safety Equipment Checklist</h3>
                  <button
                    onClick={() => setShowEquipmentForm(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Equipment</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {esandQHSEData.equipment.map((equipment) => (
                    <div key={equipment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className={`p-2 rounded-lg ${getEquipmentStatusColor(equipment.status)}`}>
                            <HardHat className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{equipment.equipmentName}</h4>
                            <p className="text-sm text-gray-500">{equipment.serialNumber}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getEquipmentStatusColor(equipment.status)}`}>
                          {equipment.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Type:</span>
                          <span className="text-sm font-medium">{equipment.equipmentType.replace('_', ' ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Location:</span>
                          <span className="text-sm font-medium">{equipment.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Last Inspection:</span>
                          <span className="text-sm font-medium">{equipment.lastInspectionDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Next Inspection:</span>
                          <span className="text-sm font-medium">{equipment.nextInspectionDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Inspector:</span>
                          <span className="text-sm font-medium">{equipment.inspectorName}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="text-sm text-gray-500">
                          {equipment.maintenanceRequired && (
                            <span className="text-yellow-600">Maintenance Required</span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedEquipment(equipment)
                            setShowEquipmentForm(true)
                          }}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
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

          {/* Certifications Tab */}
          {activeTab === 'certifications' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Certification Tracking</h3>
                  <button
                    onClick={() => setShowCertificationForm(true)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Certification</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  {esandQHSEData.certifications.map((certification) => {
                    const daysUntilExpiry = getDaysUntilExpiry(certification.expiryDate)
                    
                    return (
                      <div key={certification.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${getCertificationStatusColor(certification.status)}`}>
                              <Award className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{certification.certificationName}</h4>
                              <p className="text-sm text-gray-500">{certification.issuingBody}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCertificationStatusColor(certification.status)}`}>
                              {certification.status.replace('_', ' ')}
                            </span>
                            {daysUntilExpiry <= 90 && (
                              <span className="px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-800">
                                {daysUntilExpiry} days left
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Certificate Number:</span>
                              <span className="text-sm font-medium">{certification.certificationNumber}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Issued Date:</span>
                              <span className="text-sm font-medium">{certification.issuedDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Expiry Date:</span>
                              <span className="text-sm font-medium">{certification.expiryDate}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Scope:</span>
                              <span className="text-sm font-medium">{certification.scope}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Owner:</span>
                              <span className="text-sm font-medium">{certification.owner}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Reminder:</span>
                              <span className="text-sm font-medium">{certification.reminderDays} days</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-4">
                          <div className="text-sm text-gray-500">
                            {certification.notes}
                          </div>
                          <button
                            onClick={() => {
                              setSelectedCertification(certification)
                              setShowCertificationForm(true)
                            }}
                            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* HSE Audit Form Modal */}
      {showAuditForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedAudit ? 'Edit HSE Audit' : 'New HSE Audit'}
                </h2>
                <button
                  onClick={() => setShowAuditForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleAuditSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={auditForm.projectId}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    >
                      <option value="">Select Project</option>
                      <option value="1">Solar Panel Installation - Jakarta</option>
                      <option value="2">Wind Turbine Installation - Surabaya</option>
                      <option value="3">Solar Hybrid System - Bandung</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Audit Date</label>
                    <input
                      type="date"
                      value={auditForm.auditDate}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, auditDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auditor Name</label>
                    <input
                      type="text"
                      value={auditForm.auditorName}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, auditorName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Audit Type</label>
                    <select
                      value={auditForm.auditType}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, auditType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="routine">Routine</option>
                      <option value="incident">Incident</option>
                      <option value="compliance">Compliance</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      value={auditForm.location}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weather Conditions</label>
                    <input
                      type="text"
                      value={auditForm.weatherConditions}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, weatherConditions: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Safety Score (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={auditForm.safetyScore}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, safetyScore: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Environmental Score (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={auditForm.environmentalScore}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, environmentalScore: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={auditForm.status}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Follow-up Required</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={auditForm.followUpRequired}
                        onChange={(e) => setAuditForm(prev => ({ ...prev, followUpRequired: e.target.checked }))}
                        className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">Yes</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Follow-up Date</label>
                    <input
                      type="date"
                      value={auditForm.followUpDate}
                      onChange={(e) => setAuditForm(prev => ({ ...prev, followUpDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      disabled={!auditForm.followUpRequired}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Findings</label>
                  <textarea
                    value={auditForm.findings.join('\n')}
                    onChange={(e) => setAuditForm(prev => ({ 
                      ...prev, 
                      findings: e.target.value.split('\n').filter(f => f.trim()) 
                    }))}
                    rows={3}
                    placeholder="Enter findings (one per line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Recommendations</label>
                  <textarea
                    value={auditForm.recommendations.join('\n')}
                    onChange={(e) => setAuditForm(prev => ({ 
                      ...prev, 
                      recommendations: e.target.value.split('\n').filter(r => r.trim()) 
                    }))}
                    rows={3}
                    placeholder="Enter recommendations (one per line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={auditForm.notes}
                    onChange={(e) => setAuditForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowAuditForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    {selectedAudit ? 'Update Audit' : 'Create Audit'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Safety Equipment Form Modal */}
      {showEquipmentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedEquipment ? 'Edit Safety Equipment' : 'Add Safety Equipment'}
                </h2>
                <button
                  onClick={() => setShowEquipmentForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleEquipmentSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={equipmentForm.projectId}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, projectId: e.target.value }))}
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Equipment Name</label>
                    <input
                      type="text"
                      value={equipmentForm.equipmentName}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, equipmentName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Equipment Type</label>
                    <select
                      value={equipmentForm.equipmentType}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, equipmentType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Type</option>
                      <option value="personal_protective_equipment">Personal Protective Equipment</option>
                      <option value="fire_safety">Fire Safety</option>
                      <option value="electrical_safety">Electrical Safety</option>
                      <option value="fall_protection">Fall Protection</option>
                      <option value="first_aid">First Aid</option>
                      <option value="tools">Tools</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
                    <input
                      type="text"
                      value={equipmentForm.serialNumber}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, serialNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      value={equipmentForm.location}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Inspection Date</label>
                    <input
                      type="date"
                      value={equipmentForm.lastInspectionDate}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, lastInspectionDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Next Inspection Date</label>
                    <input
                      type="date"
                      value={equipmentForm.nextInspectionDate}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, nextInspectionDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Inspection Frequency</label>
                    <select
                      value={equipmentForm.inspectionFrequency}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, inspectionFrequency: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="annually">Annually</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={equipmentForm.status}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="good">Good</option>
                      <option value="needs_attention">Needs Attention</option>
                      <option value="critical">Critical</option>
                      <option value="out_of_service">Out of Service</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Inspector Name</label>
                    <input
                      type="text"
                      value={equipmentForm.inspectorName}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, inspectorName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Certification Number</label>
                    <input
                      type="text"
                      value={equipmentForm.certificationNumber}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, certificationNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Certification Expiry</label>
                    <input
                      type="date"
                      value={equipmentForm.certificationExpiry}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, certificationExpiry: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                  <textarea
                    value={equipmentForm.condition}
                    onChange={(e) => setEquipmentForm(prev => ({ ...prev, condition: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Findings</label>
                  <textarea
                    value={equipmentForm.findings}
                    onChange={(e) => setEquipmentForm(prev => ({ ...prev, findings: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={equipmentForm.maintenanceRequired}
                      onChange={(e) => setEquipmentForm(prev => ({ ...prev, maintenanceRequired: e.target.checked }))}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">Yes</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Notes</label>
                  <textarea
                    value={equipmentForm.maintenanceNotes}
                    onChange={(e) => setEquipmentForm(prev => ({ ...prev, maintenanceNotes: e.target.value }))}
                    rows={2}
                    disabled={!equipmentForm.maintenanceRequired}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowEquipmentForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {selectedEquipment ? 'Update Equipment' : 'Add Equipment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Certification Form Modal */}
      {showCertificationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCertification ? 'Edit Certification' : 'Add Certification'}
                </h2>
                <button
                  onClick={() => setShowCertificationForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleCertificationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Certification Name</label>
                    <input
                      type="text"
                      value={certificationForm.certificationName}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, certificationName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Certification Type</label>
                    <select
                      value={certificationForm.certificationType}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, certificationType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="iso">ISO</option>
                      <option value="b_corp">B Corp</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Body</label>
                    <input
                      type="text"
                      value={certificationForm.issuingBody}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, issuingBody: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Certification Number</label>
                    <input
                      type="text"
                      value={certificationForm.certificationNumber}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, certificationNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issued Date</label>
                    <input
                      type="date"
                      value={certificationForm.issuedDate}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, issuedDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="date"
                      value={certificationForm.expiryDate}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, expiryDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={certificationForm.status}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="active">Active</option>
                      <option value="expiring_soon">Expiring Soon</option>
                      <option value="expired">Expired</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Scope</label>
                    <input
                      type="text"
                      value={certificationForm.scope}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, scope: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Owner</label>
                    <input
                      type="text"
                      value={certificationForm.owner}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, owner: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Days</label>
                    <input
                      type="number"
                      value={certificationForm.reminderDays}
                      onChange={(e) => setCertificationForm(prev => ({ ...prev, reminderDays: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Auto Renewal</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={certificationForm.autoRenewal}
                        onChange={(e) => setCertificationForm(prev => ({ ...prev, autoRenewal: e.target.checked }))}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">Enable automatic renewal</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={certificationForm.notes}
                    onChange={(e) => setCertificationForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowCertificationForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    {selectedCertification ? 'Update Certification' : 'Add Certification'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Generate E&S Report</h2>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={generateESandSReport} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                    <select
                      value={reportForm.reportType}
                      onChange={(e) => setReportForm(prev => ({ ...prev, reportType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="annual">Annual</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                    <select
                      value={reportForm.format}
                      onChange={(e) => setReportForm(prev => ({ ...prev, format: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                      <option value="word">Word</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      value={reportForm.startDate}
                      onChange={(e) => setReportForm(prev => ({ ...prev, startDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={reportForm.endDate}
                      onChange={(e) => setReportForm(prev => ({ ...prev, endDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Recipients (comma separated)</label>
                  <input
                    type="text"
                    value={reportForm.recipients.join(', ')}
                    onChange={(e) => setReportForm(prev => ({
                      ...prev,
                      recipients: e.target.value.split(',').map(r => r.trim()).filter(r => r)
                    }))}
                    placeholder="shareholder1@company.com, shareholder2@company.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Custom Message</label>
                  <textarea
                    value={reportForm.customMessage}
                    onChange={(e) => setReportForm(prev => ({ ...prev, customMessage: e.target.value }))}
                    rows={3}
                    placeholder="Add custom message for the recipients"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Include Sections</label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={reportForm.includeAudits}
                        onChange={(e) => setReportForm(prev => ({ ...prev, includeAudits: e.target.checked }))}
                        className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">HSE Audits</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={reportForm.includeEquipment}
                        onChange={(e) => setReportForm(prev => ({ ...prev, includeEquipment: e.target.checked }))}
                        className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">Safety Equipment</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={reportForm.includeCertifications}
                        onChange={(e) => setReportForm(prev => ({ ...prev, includeCertifications: e.target.checked }))}
                        className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">Certifications</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Generate & Send Report</span>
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

export default ESandQHSE
