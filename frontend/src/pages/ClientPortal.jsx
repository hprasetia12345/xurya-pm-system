import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  Eye, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  Users, 
  Target, 
  Flag, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  FileText, 
  Download, 
  BarChart3, 
  PieChart, 
  Activity, 
  Building, 
  Zap, 
  Wind, 
  Sun, 
  Award, 
  Shield, 
  DollarSign, 
  ArrowUp, 
  ArrowDown, 
  Info, 
  Filter, 
  Search 
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const ClientPortal = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [showProjectModal, setShowProjectModal] = useState(false)

  useEffect(() => {
    fetchClientData()
  }, [])

  const fetchClientData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/client/portal-data')
      setClientData(response.data.data || getMockData())
    } catch (error) {
      console.error('Error fetching client portal data:', error)
      setClientData(getMockData())
    } finally {
      setLoading(false)
    }
  }

  const getMockData = () => {
    return {
      projects: [
        {
          id: 1,
          projectName: 'Solar Panel Installation - Jakarta',
          clientName: 'PT. Jakarta Renewable Energy',
          projectType: 'Solar PV',
          location: 'Jakarta, Indonesia',
          capacityKwp: 500,
          totalInvestment: 2500000000,
          startDate: '2025-01-01',
          endDate: '2025-06-30',
          status: 'in_progress',
          overallProgress: 65,
          actualIRR: 12.8,
          targetIRR: 12.5,
          monthlyProduction: 75000,
          expectedAnnualProduction: 900000,
          carbonReduction: 450,
          milestones: [
            {
              id: 1,
              name: 'Site Preparation',
              status: 'completed',
              progress: 100,
              plannedDate: '2025-01-15',
              actualDate: '2025-01-12',
              description: 'Site survey, ground preparation, and foundation setup'
            },
            {
              id: 2,
              name: 'Foundation Work',
              status: 'completed',
              progress: 100,
              plannedDate: '2025-02-15',
              actualDate: '2025-02-10',
              description: 'Concrete foundation and structural work'
            },
            {
              id: 3,
              name: 'Panel Installation',
              status: 'in_progress',
              progress: 75,
              plannedDate: '2025-03-30',
              actualDate: null,
              description: 'Solar panel mounting and electrical installation'
            },
            {
              id: 4,
              name: 'Grid Connection',
              status: 'pending',
              progress: 0,
              plannedDate: '2025-04-30',
              actualDate: null,
              description: 'Grid connection and commissioning'
            },
            {
              id: 5,
              name: 'Final Testing',
              status: 'pending',
              progress: 0,
              plannedDate: '2025-05-15',
              actualDate: null,
              description: 'System testing and performance verification'
            },
            {
              id: 6,
              name: 'Handover',
              status: 'pending',
              progress: 0,
              plannedDate: '2025-06-30',
              actualDate: null,
              description: 'Project handover and documentation'
            }
          ],
          kpis: [
            {
              id: 1,
              name: 'Energy Production',
              value: 75000,
              unit: 'kWh/month',
              target: 90000,
              progress: 83,
              trend: 'up'
            },
            {
              id: 2,
              name: 'Carbon Reduction',
              value: 450,
              unit: 'tons CO2/year',
              target: 500,
              progress: 90,
              trend: 'up'
            },
            {
              id: 3,
              name: 'Cost Savings',
              value: 850000000,
              unit: 'IDR/year',
              target: 1000000000,
              progress: 85,
              trend: 'up'
            },
            {
              id: 4,
              name: 'System Availability',
              value: 98.5,
              unit: '%',
              target: 99,
              progress: 99,
              trend: 'stable'
            }
          ],
          documents: [
            {
              id: 1,
              name: 'Project Proposal',
              type: 'proposal',
              uploadedDate: '2025-01-01',
              fileSize: '2.5 MB',
              status: 'approved'
            },
            {
              id: 2,
              name: 'Monthly Progress Report - March',
              type: 'report',
              uploadedDate: '2025-03-31',
              fileSize: '1.8 MB',
              status: 'approved'
            },
            {
              id: 3,
              name: 'Performance Analysis',
              type: 'analysis',
              uploadedDate: '2025-03-15',
              fileSize: '3.2 MB',
              status: 'approved'
            }
          ]
        },
        {
          id: 2,
          projectName: 'Wind Turbine Installation - Surabaya',
          clientName: 'PT. Surabaya Wind Power',
          projectType: 'Wind',
          location: 'Surabaya, Indonesia',
          capacityKwp: 750,
          totalInvestment: 3500000000,
          startDate: '2025-02-01',
          endDate: '2025-08-31',
          status: 'in_progress',
          overallProgress: 35,
          actualIRR: 14.5,
          targetIRR: 14.2,
          monthlyProduction: 120000,
          expectedAnnualProduction: 1440000,
          carbonReduction: 720,
          milestones: [
            {
              id: 1,
              name: 'Turbine Foundation',
              status: 'completed',
              progress: 100,
              plannedDate: '2025-02-28',
              actualDate: '2025-02-25',
              description: 'Foundation construction and civil works'
            },
            {
              id: 2,
              name: 'Turbine Installation',
              status: 'in_progress',
              progress: 45,
              plannedDate: '2025-04-30',
              actualDate: null,
              description: 'Turbine assembly and installation'
            },
            {
              id: 3,
              name: 'Grid Connection',
              status: 'pending',
              progress: 0,
              plannedDate: '2025-06-30',
              actualDate: null,
              description: 'Grid connection and commissioning'
            }
          ],
          kpis: [
            {
              id: 1,
              name: 'Energy Production',
              value: 120000,
              unit: 'kWh/month',
              target: 144000,
              progress: 83,
              trend: 'up'
            },
            {
              id: 2,
              name: 'Carbon Reduction',
              value: 720,
              unit: 'tons CO2/year',
              target: 800,
              progress: 90,
              trend: 'up'
            },
            {
              id: 3,
              name: 'Cost Savings',
              value: 1200000000,
              unit: 'IDR/year',
              target: 1400000000,
              progress: 86,
              trend: 'up'
            }
          ],
          documents: [
            {
              id: 4,
              name: 'Wind Resource Assessment',
              type: 'assessment',
              uploadedDate: '2025-02-01',
              fileSize: '4.2 MB',
              status: 'approved'
            }
          ]
        }
      ]
    }
  }

  const [clientData, setClientData] = useState(getMockData())

  const canAccessClientPortal = () => {
    return user?.role === 'client_stakeholder'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in_progress': return 'text-blue-600 bg-blue-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'delayed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getProgressColor = (progress) => {
    if (progress >= 90) return 'bg-green-500'
    if (progress >= 70) return 'bg-blue-500'
    if (progress >= 50) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <ArrowUp className="w-4 h-4 text-green-500" />
      case 'down': return <ArrowDown className="w-4 h-4 text-red-500" />
      default: return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex">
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Client Portal</h1>
            <p className="text-gray-600">Project Monitoring Dashboard</p>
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
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4" />
                    <span>Overview</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'projects'
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4" />
                    <span>Projects</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('milestones')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'milestones'
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Flag className="w-4 h-4" />
                    <span>Milestones</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('reports')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'reports'
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Reports</span>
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
                      <p className="text-sm text-gray-600">Active Projects</p>
                      <p className="text-2xl font-bold text-gray-900">{clientData.projects.length}</p>
                      <p className="text-sm text-purple-600">2 ongoing</p>
                    </div>
                    <Building className="w-8 h-8 text-purple-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Capacity</p>
                      <p className="text-2xl font-bold text-gray-900">{clientData.projects.reduce((sum, p) => sum + p.capacityKwp, 0)} kWp</p>
                      <p className="text-sm text-green-600">+250 kWp</p>
                    </div>
                    <Zap className="w-8 h-8 text-green-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg IRR</p>
                      <p className="text-2xl font-bold text-gray-900">13.7%</p>
                      <p className="text-sm text-blue-600">Above target</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Carbon Reduction</p>
                      <p className="text-2xl font-bold text-gray-900">{clientData.projects.reduce((sum, p) => sum + p.carbonReduction, 0)} tons</p>
                      <p className="text-sm text-green-600">Per year</p>
                    </div>
                    <Shield className="w-8 h-8 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Project Performance Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Performance Overview</h3>
                <div className="space-y-4">
                  {clientData.projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${project.projectType === 'Solar PV' ? 'bg-yellow-100' : 'bg-blue-100'}`}>
                            {project.projectType === 'Solar PV' ? <Sun className="w-5 h-5 text-yellow-600" /> : <Wind className="w-5 h-5 text-blue-600" />}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{project.projectName}</h4>
                            <p className="text-sm text-gray-500">{project.location}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                          {project.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.capacityKwp} kWp</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">IRR: {project.actualIRR}%</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.endDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.overallProgress}%</span>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                          <span className="text-sm text-gray-500">{project.overallProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getProgressColor(project.overallProgress)}`}
                            style={{ width: `${project.overallProgress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          {project.milestones.filter(m => m.status === 'completed').length} of {project.milestones.length} milestones completed
                        </div>
                        <button
                          onClick={() => {
                            setSelectedProject(project)
                            setShowProjectModal(true)
                          }}
                          className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* KPI Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Performance Indicators</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {clientData.projects.flatMap(project => project.kpis).map((kpi, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{kpi.name}</h4>
                        {getTrendIcon(kpi.trend)}
                      </div>
                      <div className="flex items-baseline space-x-2 mb-2">
                        <span className="text-2xl font-bold text-gray-900">{kpi.value.toLocaleString('id-ID')}</span>
                        <span className="text-sm text-gray-500">{kpi.unit}</span>
                      </div>
                      <div className="mb-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">Progress</span>
                          <span className="text-sm text-gray-500">{kpi.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getProgressColor(kpi.progress)}`}
                            style={{ width: `${kpi.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        Target: {kpi.target.toLocaleString('id-ID')} {kpi.unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Project Details</h3>
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  {clientData.projects
                    .filter(project => 
                      project.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      project.location.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className={`p-3 rounded-lg ${project.projectType === 'Solar PV' ? 'bg-yellow-100' : 'bg-blue-100'}`}>
                            {project.projectType === 'Solar PV' ? <Sun className="w-6 h-6 text-yellow-600" /> : <Wind className="w-6 h-6 text-blue-600" />}
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-gray-900">{project.projectName}</h4>
                            <p className="text-sm text-gray-500">{project.clientName}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(project.status)}`}>
                          {project.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Project Information</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Type:</span>
                              <span className="text-sm font-medium">{project.projectType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Capacity:</span>
                              <span className="text-sm font-medium">{project.capacityKwp} kWp</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Location:</span>
                              <span className="text-sm font-medium">{project.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Investment:</span>
                              <span className="text-sm font-medium">Rp {project.totalInvestment.toLocaleString('id-ID')}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Timeline</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Start Date:</span>
                              <span className="text-sm font-medium">{project.startDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">End Date:</span>
                              <span className="text-sm font-medium">{project.endDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Progress:</span>
                              <span className="text-sm font-medium">{project.overallProgress}%</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Performance</h5>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Target IRR:</span>
                              <span className="text-sm font-medium">{project.targetIRR}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Actual IRR:</span>
                              <span className="text-sm font-medium text-green-600">{project.actualIRR}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Monthly Production:</span>
                              <span className="text-sm font-medium">{project.monthlyProduction.toLocaleString('id-ID')} kWh</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <h5 className="text-sm font-medium text-gray-700 mb-2">Environmental Impact</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-green-50 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <Shield className="w-5 h-5 text-green-600" />
                              <span className="text-sm font-medium text-green-800">Carbon Reduction</span>
                            </div>
                            <p className="text-2xl font-bold text-green-900">{project.carbonReduction}</p>
                            <p className="text-sm text-green-700">tons CO2/year</p>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <Zap className="w-5 h-5 text-blue-600" />
                              <span className="text-sm font-medium text-blue-800">Annual Production</span>
                            </div>
                            <p className="text-2xl font-bold text-blue-900">{project.expectedAnnualProduction.toLocaleString('id-ID')}</p>
                            <p className="text-sm text-blue-700">kWh/year</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Milestones Tab */}
          {activeTab === 'milestones' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Milestone Tracker</h3>
                <div className="space-y-6">
                  {clientData.projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-4">{project.projectName}</h4>
                      <div className="space-y-3">
                        {project.milestones.map((milestone, index) => (
                          <div key={milestone.id} className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                milestone.status === 'completed' ? 'bg-green-100' :
                                milestone.status === 'in_progress' ? 'bg-blue-100' :
                                'bg-gray-100'
                              }`}>
                                {milestone.status === 'completed' ? 
                                  <CheckCircle className="w-4 h-4 text-green-600" /> :
                                  milestone.status === 'in_progress' ? 
                                  <Clock className="w-4 h-4 text-blue-600" /> :
                                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                }
                              </div>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h5 className="font-medium text-gray-900">{milestone.name}</h5>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(milestone.status)}`}>
                                  {milestone.status.replace('_', ' ')}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>Planned: {milestone.plannedDate}</span>
                                </div>
                                {milestone.actualDate && (
                                  <div className="flex items-center space-x-1">
                                    <CheckCircle className="w-4 h-4" />
                                    <span>Actual: {milestone.actualDate}</span>
                                  </div>
                                )}
                                <div className="flex items-center space-x-1">
                                  <Target className="w-4 h-4" />
                                  <span>{milestone.progress}%</span>
                                </div>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                <div 
                                  className={`h-2 rounded-full ${getProgressColor(milestone.progress)}`}
                                  style={{ width: `${milestone.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Documents & Reports</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Document Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Upload Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Size</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientData.projects.flatMap(project => 
                        project.documents.map(doc => (
                          <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <FileText className="w-4 h-4 text-gray-400" />
                                <span className="font-medium text-gray-900">{doc.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.type}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{project.projectName}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.uploadedDate}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.fileSize}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                                {doc.status}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg">
                                  <Download className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Project Details Modal */}
      {showProjectModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.projectName}</h2>
                <button
                  onClick={() => setShowProjectModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Project Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Overview</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Client:</span>
                        <span className="text-sm font-medium">{selectedProject.clientName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Type:</span>
                        <span className="text-sm font-medium">{selectedProject.projectType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Capacity:</span>
                        <span className="text-sm font-medium">{selectedProject.capacityKwp} kWp</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Location:</span>
                        <span className="text-sm font-medium">{selectedProject.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Investment:</span>
                        <span className="text-sm font-medium">Rp {selectedProject.totalInvestment.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Target IRR:</span>
                        <span className="text-sm font-medium">{selectedProject.targetIRR}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Actual IRR:</span>
                        <span className="text-sm font-medium text-green-600">{selectedProject.actualIRR}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Monthly Production:</span>
                        <span className="text-sm font-medium">{selectedProject.monthlyProduction.toLocaleString('id-ID')} kWh</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Annual Production:</span>
                        <span className="text-sm font-medium">{selectedProject.expectedAnnualProduction.toLocaleString('id-ID')} kWh</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Carbon Reduction:</span>
                        <span className="text-sm font-medium">{selectedProject.carbonReduction} tons CO2/year</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Milestones */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Milestone Progress</h3>
                  <div className="space-y-3">
                    {selectedProject.milestones.map((milestone, index) => (
                      <div key={milestone.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{milestone.name}</h4>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(milestone.status)}`}>
                            {milestone.status.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{milestone.description}</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-500">Progress: {milestone.progress}%</span>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span>Planned: {milestone.plannedDate}</span>
                            {milestone.actualDate && (
                              <>
                                <CheckCircle className="w-4 h-4" />
                                <span>Actual: {milestone.actualDate}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getProgressColor(milestone.progress)}`}
                            style={{ width: `${milestone.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ClientPortal
