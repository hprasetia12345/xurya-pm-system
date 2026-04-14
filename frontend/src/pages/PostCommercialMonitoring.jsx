import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Zap, 
  Calendar, 
  FileText, 
  Settings, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Save, 
  X, 
  BarChart3, 
  Activity, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Wrench, 
  MapPin, 
  Users, 
  Target, 
  Award, 
  Calculator, 
  FileCheck, 
  CalendarDays
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const PostCommercialMonitoring = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [projects, setProjects] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showIRRForm, setShowIRRForm] = useState(false)
  const [showMPGReport, setShowMPGReport] = useState(false)
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false)

  // IRR & Production Form State
  const [irrForm, setIrrForm] = useState({
    projectId: '',
    year: new Date().getFullYear(),
    actualIRR: '',
    projectedIRR: '',
    annualProduction: '',
    projectedProduction: '',
    revenue: '',
    operatingCosts: '',
    maintenanceCosts: '',
    downtimeHours: '',
    availability: '',
    performanceRatio: '',
    notes: ''
  })

  // Maintenance Form State
  const [maintenanceForm, setMaintenanceForm] = useState({
    projectId: '',
    maintenanceType: 'routine',
    scheduledDate: '',
    estimatedDuration: '',
    assignedTo: '',
    priority: 'medium',
    description: '',
    requiredParts: [],
    estimatedCost: '',
    status: 'scheduled'
  })

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/post-commercial/projects')
      setProjects(response.data.data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const canAccessIRR = () => {
    // Commercial team access
    const allowedRoles = ['commercial_manager', 'finance_manager', 'project_manager']
    const allowedEmails = ['masviki.agam@xurya.com', 'finance@xurya.com']
    
    return allowedRoles.includes(user?.role) || allowedEmails.includes(user?.email)
  }

  const canAccessMaintenance = () => {
    // O&M team access
    const allowedRoles = ['om_manager', 'maintenance_manager', 'project_manager']
    const allowedEmails = ['masviki.agam@xurya.com', 'om@xurya.com']
    
    return allowedRoles.includes(user?.role) || allowedEmails.includes(user?.email)
  }

  const canAccessMPG = () => {
    // Both Commercial and O&M can access MPG reports
    return canAccessIRR() || canAccessMaintenance()
  }

  const handleIRRSubmit = async () => {
    try {
      await axios.post('/post-commercial/irr-data', {
        ...irrForm,
        submittedBy: user.first_name + ' ' + user.last_name,
        submittedDate: new Date().toISOString()
      })
      
      fetchProjects()
      setShowIRRForm(false)
      alert('IRR & Production data submitted successfully!')
    } catch (error) {
      console.error('Error submitting IRR data:', error)
      alert('Failed to submit IRR data')
    }
  }

  const handleMaintenanceSubmit = async () => {
    try {
      await axios.post('/post-commercial/maintenance-schedule', {
        ...maintenanceForm,
        createdBy: user.first_name + ' ' + user.last_name,
        createdDate: new Date().toISOString()
      })
      
      fetchProjects()
      setShowMaintenanceForm(false)
      alert('Maintenance scheduled successfully!')
    } catch (error) {
      console.error('Error scheduling maintenance:', error)
      alert('Failed to schedule maintenance')
    }
  }

  const generateMPGReport = async (projectId) => {
    try {
      const response = await axios.get(`/post-commercial/mpg-report/${projectId}`)
      setSelectedProject(response.data.data)
      setShowMPGReport(true)
    } catch (error) {
      console.error('Error generating MPG report:', error)
      alert('Failed to generate MPG report')
    }
  }

  const filteredProjects = projects.filter(project => {
    const matchesSearch = 
      project.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location?.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Post-Commercial Monitoring</h1>
            <p className="text-gray-600">Project Performance Analysis & Maintenance Management</p>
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
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4" />
                    <span>Overview</span>
                  </div>
                </button>
                
                {canAccessIRR() && (
                  <button
                    onClick={() => setActiveTab('irr-production')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'irr-production'
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>IRR & Production</span>
                    </div>
                  </button>
                )}
                
                {canAccessMPG() && (
                  <button
                    onClick={() => setActiveTab('mpg-reports')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'mpg-reports'
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <FileCheck className="w-4 h-4" />
                      <span>MPG Reports</span>
                    </div>
                  </button>
                )}
                
                {canAccessMaintenance() && (
                  <button
                    onClick={() => setActiveTab('maintenance')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'maintenance'
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Wrench className="w-4 h-4" />
                      <span>Maintenance</span>
                    </div>
                  </button>
                )}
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
                      <p className="text-sm text-gray-600">Active Projects</p>
                      <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                      <p className="text-sm text-green-600">+2 this month</p>
                    </div>
                    <Target className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Average IRR</p>
                      <p className="text-2xl font-bold text-gray-900">12.5%</p>
                      <p className="text-sm text-green-600">+0.8% vs target</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Production</p>
                      <p className="text-2xl font-bold text-gray-900">2,450 MWh</p>
                      <p className="text-sm text-blue-600">This year</p>
                    </div>
                    <Zap className="w-8 h-8 text-orange-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Scheduled Maintenance</p>
                      <p className="text-2xl font-bold text-gray-900">18</p>
                      <p className="text-sm text-orange-600">This month</p>
                    </div>
                    <CalendarDays className="w-8 h-8 text-purple-500" />
                  </div>
                </div>
              </div>

              {/* Projects List */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Active Projects</h3>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Search projects..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Customer</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">IRR</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Production</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Next Maintenance</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProjects.map((project) => (
                          <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div>
                                <p className="font-medium text-gray-900">{project.name}</p>
                                <p className="text-sm text-gray-500">{project.location}</p>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{project.customerName}</span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <span className="text-gray-900">{project.actualIRR || 'N/A'}%</span>
                                {project.actualIRR && (
                                  <span className={`text-xs px-2 py-1 rounded-full ${
                                    parseFloat(project.actualIRR) >= parseFloat(project.projectedIRR)
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {parseFloat(project.actualIRR) >= parseFloat(project.projectedIRR) ? 'Above' : 'Below'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{project.annualProduction || 'N/A'} MWh</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">
                                {project.nextMaintenanceDate || 'Not scheduled'}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                {canAccessIRR() && (
                                  <button
                                    onClick={() => {
                                      setIrrForm(prev => ({ ...prev, projectId: project.id }))
                                      setShowIRRForm(true)
                                    }}
                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
                                  >
                                    <Calculator className="w-4 h-4" />
                                  </button>
                                )}
                                {canAccessMPG() && (
                                  <button
                                    onClick={() => generateMPGReport(project.id)}
                                    className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                                  >
                                    <FileText className="w-4 h-4" />
                                  </button>
                                )}
                                {canAccessMaintenance() && (
                                  <button
                                    onClick={() => {
                                      setMaintenanceForm(prev => ({ ...prev, projectId: project.id }))
                                      setShowMaintenanceForm(true)
                                    }}
                                    className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg"
                                  >
                                    <Wrench className="w-4 h-4" />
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
          )}

          {/* IRR & Production Tab */}
          {activeTab === 'irr-production' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">IRR & Production Data</h3>
                  <button
                    onClick={() => setShowIRRForm(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Data</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* IRR Performance */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">IRR Performance</h4>
                    <div className="space-y-4">
                      {projects.slice(0, 5).map((project) => (
                        <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{project.name}</p>
                            <p className="text-sm text-gray-500">Target: {project.projectedIRR || 'N/A'}%</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{project.actualIRR || 'N/A'}%</p>
                            {project.actualIRR && (
                              <p className={`text-sm ${
                                parseFloat(project.actualIRR) >= parseFloat(project.projectedIRR)
                                  ? 'text-green-600'
                                  : 'text-red-600'
                              }`}>
                                {parseFloat(project.actualIRR) >= parseFloat(project.projectedIRR) ? 'Above target' : 'Below target'}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Production Performance */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Production Performance</h4>
                    <div className="space-y-4">
                      {projects.slice(0, 5).map((project) => (
                        <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{project.name}</p>
                            <p className="text-sm text-gray-500">Target: {project.projectedProduction || 'N/A'} MWh</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{project.annualProduction || 'N/A'} MWh</p>
                            {project.annualProduction && project.projectedProduction && (
                              <p className={`text-sm ${
                                parseFloat(project.annualProduction) >= parseFloat(project.projectedProduction)
                                  ? 'text-green-600'
                                  : 'text-red-600'
                              }`}>
                                {parseFloat(project.annualProduction) >= parseFloat(project.projectedProduction) ? 'Above target' : 'Below target'}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MPG Reports Tab */}
          {activeTab === 'mpg-reports' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">MPG Reports</h3>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Export All</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">{project.name}</h4>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          project.mpgStatus === 'compliant' ? 'bg-green-100 text-green-800' :
                          project.mpgStatus === 'non-compliant' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {project.mpgStatus || 'Pending'}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Guaranteed IRR:</span>
                          <span className="text-sm font-medium">{project.guaranteedIRR || 'N/A'}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Actual IRR:</span>
                          <span className="text-sm font-medium">{project.actualIRR || 'N/A'}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Performance:</span>
                          <span className="text-sm font-medium">{project.performanceRatio || 'N/A'}%</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => generateMPGReport(project.id)}
                        className="w-full mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <FileText className="w-4 h-4" />
                        <span>View Report</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Maintenance Tab */}
          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Maintenance Schedule</h3>
                  <button
                    onClick={() => setShowMaintenanceForm(true)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Schedule Maintenance</span>
                  </button>
                </div>
                
                {/* Calendar View */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* This Month */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">This Month</h4>
                    <div className="space-y-3">
                      {projects.slice(0, 3).map((project, index) => (
                        <div key={project.id} className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                          <Calendar className="w-5 h-5 text-purple-600" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{project.name}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(Date.now() + (index * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString()} - Routine Inspection
                            </p>
                          </div>
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
                            Scheduled
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Next Month */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-4">Next Month</h4>
                    <div className="space-y-3">
                      {projects.slice(3, 6).map((project, index) => (
                        <div key={project.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <Calendar className="w-5 h-5 text-gray-600" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{project.name}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(Date.now() + ((index + 4) * 7 * 24 * 60 * 60 * 1000)).toLocaleDateString()} - Major Maintenance
                            </p>
                          </div>
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                            Planned
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* IRR Form Modal */}
      {showIRRForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">IRR & Production Data</h2>
                <button
                  onClick={() => setShowIRRForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleIRRSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={irrForm.projectId}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select Project</option>
                      {projects.map(project => (
                        <option key={project.id} value={project.id}>{project.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                    <input
                      type="number"
                      value={irrForm.year}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, year: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Actual IRR (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.actualIRR}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, actualIRR: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Projected IRR (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.projectedIRR}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, projectedIRR: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Annual Production (MWh)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.annualProduction}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, annualProduction: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Projected Production (MWh)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.projectedProduction}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, projectedProduction: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Revenue ($)</label>
                    <input
                      type="number"
                      value={irrForm.revenue}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, revenue: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Operating Costs ($)</label>
                    <input
                      type="number"
                      value={irrForm.operatingCosts}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, operatingCosts: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Costs ($)</label>
                    <input
                      type="number"
                      value={irrForm.maintenanceCosts}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, maintenanceCosts: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Downtime Hours</label>
                    <input
                      type="number"
                      value={irrForm.downtimeHours}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, downtimeHours: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Availability (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.availability}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, availability: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Performance Ratio (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={irrForm.performanceRatio}
                      onChange={(e) => setIrrForm(prev => ({ ...prev, performanceRatio: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={irrForm.notes}
                    onChange={(e) => setIrrForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowIRRForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Submit Data
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Maintenance Form Modal */}
      {showMaintenanceForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Schedule Maintenance</h2>
                <button
                  onClick={() => setShowMaintenanceForm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleMaintenanceSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={maintenanceForm.projectId}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    >
                      <option value="">Select Project</option>
                      {projects.map(project => (
                        <option key={project.id} value={project.id}>{project.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Type</label>
                    <select
                      value={maintenanceForm.maintenanceType}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, maintenanceType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="routine">Routine Inspection</option>
                      <option value="preventive">Preventive Maintenance</option>
                      <option value="corrective">Corrective Maintenance</option>
                      <option value="emergency">Emergency Maintenance</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Date</label>
                    <input
                      type="date"
                      value={maintenanceForm.scheduledDate}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, scheduledDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Duration</label>
                    <input
                      type="text"
                      value={maintenanceForm.estimatedDuration}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, estimatedDuration: e.target.value }))}
                      placeholder="e.g., 4 hours, 2 days"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                    <input
                      type="text"
                      value={maintenanceForm.assignedTo}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, assignedTo: e.target.value }))}
                      placeholder="Technician name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={maintenanceForm.priority}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, priority: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost ($)</label>
                    <input
                      type="number"
                      value={maintenanceForm.estimatedCost}
                      onChange={(e) => setMaintenanceForm(prev => ({ ...prev, estimatedCost: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={maintenanceForm.description}
                    onChange={(e) => setMaintenanceForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    placeholder="Describe the maintenance work to be performed"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Required Parts (comma separated)</label>
                  <input
                    type="text"
                    value={maintenanceForm.requiredParts.join(', ')}
                    onChange={(e) => setMaintenanceForm(prev => ({
                      ...prev,
                      requiredParts: e.target.value.split(',').map(p => p.trim()).filter(p => p)
                    }))}
                    placeholder="Part 1, Part 2, Part 3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowMaintenanceForm(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Schedule Maintenance
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MPG Report Modal */}
      {showMPGReport && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">MPG Report</h2>
                <button
                  onClick={() => setShowMPGReport(false)}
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
                      <label className="block text-sm font-medium text-gray-700">Project Name</label>
                      <p className="text-gray-900">{selectedProject.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Customer</label>
                      <p className="text-gray-900">{selectedProject.customerName}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Guaranteed IRR</label>
                      <p className="text-gray-900">{selectedProject.guaranteedIRR || 'N/A'}%</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Actual IRR</label>
                      <p className="text-gray-900">{selectedProject.actualIRR || 'N/A'}%</p>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Performance Ratio</label>
                      <p className="text-gray-900">{selectedProject.performanceRatio || 'N/A'}%</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Availability</label>
                      <p className="text-gray-900">{selectedProject.availability || 'N/A'}%</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Annual Production</label>
                      <p className="text-gray-900">{selectedProject.annualProduction || 'N/A'} MWh</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Downtime Hours</label>
                      <p className="text-gray-900">{selectedProject.downtimeHours || 'N/A'} hours</p>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Revenue</label>
                      <p className="text-gray-900">${selectedProject.revenue || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Operating Costs</label>
                      <p className="text-gray-900">${selectedProject.operatingCosts || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Maintenance Costs</label>
                      <p className="text-gray-900">${selectedProject.maintenanceCosts || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Net Profit</label>
                      <p className="text-gray-900">
                        ${selectedProject.revenue && selectedProject.operatingCosts && selectedProject.maintenanceCosts 
                          ? (parseFloat(selectedProject.revenue) - parseFloat(selectedProject.operatingCosts) - parseFloat(selectedProject.maintenanceCosts)).toFixed(2)
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compliance Status */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Status</h3>
                  <div className={`p-4 rounded-lg ${
                    selectedProject.mpgStatus === 'compliant' ? 'bg-green-50 border-green-200' :
                    selectedProject.mpgStatus === 'non-compliant' ? 'bg-red-50 border-red-200' :
                    'bg-yellow-50 border-yellow-200'
                  }`}>
                    <div className="flex items-center space-x-2">
                      {selectedProject.mpgStatus === 'compliant' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : selectedProject.mpgStatus === 'non-compliant' ? (
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                      ) : (
                        <Clock className="w-5 h-5 text-yellow-600" />
                      )}
                      <span className={`font-medium ${
                        selectedProject.mpgStatus === 'compliant' ? 'text-green-800' :
                        selectedProject.mpgStatus === 'non-compliant' ? 'text-red-800' :
                        'text-yellow-800'
                      }`}>
                        {selectedProject.mpgStatus ? selectedProject.mpgStatus.toUpperCase() : 'PENDING'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {selectedProject.mpgStatus === 'compliant' 
                        ? 'Project meets all MPG requirements'
                        : selectedProject.mpgStatus === 'non-compliant'
                        ? 'Project does not meet MPG requirements'
                        : 'MPG assessment in progress'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowMPGReport(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PostCommercialMonitoring
