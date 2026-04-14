import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import { 
  Construction, 
  Upload, 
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
  Package,
  Truck,
  Users
} from 'lucide-react'
import { PageLoadingSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import axios from 'axios'

const EPCPortal = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('projects')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedTask, setSelectedTask] = useState(null)
  const [showProgressModal, setShowProgressModal] = useState(false)
  const [showDocumentModal, setShowDocumentModal] = useState(false)

  // Progress Form State
  const [progressForm, setProgressForm] = useState({
    taskId: '',
    projectId: '',
    progressPercentage: 0,
    status: 'in_progress',
    notes: '',
    completionDate: '',
    issues: '',
    nextSteps: '',
    uploadedFiles: []
  })

  // Document Form State
  const [documentForm, setDocumentForm] = useState({
    projectId: '',
    taskId: '',
    documentType: 'deliverable',
    documentName: '',
    documentDescription: '',
    documentFile: null,
    uploadedBy: user?.first_name + ' ' + user?.last_name,
    uploadedDate: new Date().toISOString()
  })

  useEffect(() => {
    fetchEPCData()
  }, [])

  const fetchEPCData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/epc/portal-data')
      setEPCData(response.data.data || getMockData())
    } catch (error) {
      console.error('Error fetching EPC portal data:', error)
      setEPCData(getMockData())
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
          location: 'Jakarta, Indonesia',
          projectType: 'Solar PV',
          capacityKwp: 500,
          startDate: '2025-01-01',
          endDate: '2025-06-30',
          status: 'in_progress',
          overallProgress: 65,
          assignedTo: 'EPC Contractor A',
          contractValue: 2500000000,
          milestones: [
            { id: 1, name: 'Site Preparation', status: 'completed', progress: 100, dueDate: '2025-01-15' },
            { id: 2, name: 'Foundation Work', status: 'completed', progress: 100, dueDate: '2025-02-15' },
            { id: 3, name: 'Panel Installation', status: 'in_progress', progress: 75, dueDate: '2025-03-30' },
            { id: 4, name: 'Electrical Work', status: 'pending', progress: 0, dueDate: '2025-04-30' }
          ],
          tasks: [
            {
              id: 1,
              taskName: 'Site Survey and Preparation',
              taskType: 'preparation',
              status: 'completed',
              progress: 100,
              assignedTo: 'John Doe',
              startDate: '2025-01-01',
              endDate: '2025-01-15',
              deliverables: ['site_survey_report.pdf', 'preparation_photos.zip']
            },
            {
              id: 2,
              taskName: 'Foundation Installation',
              taskType: 'construction',
              status: 'completed',
              progress: 100,
              assignedTo: 'Jane Smith',
              startDate: '2025-01-16',
              endDate: '2025-02-15',
              deliverables: ['foundation_certificate.pdf', 'inspection_report.pdf']
            },
            {
              id: 3,
              taskName: 'Solar Panel Mounting',
              taskType: 'installation',
              status: 'in_progress',
              progress: 75,
              assignedTo: 'Mike Johnson',
              startDate: '2025-02-16',
              endDate: '2025-03-30',
              deliverables: ['mounting_progress_report.pdf']
            }
          ]
        },
        {
          id: 2,
          projectName: 'Wind Turbine Installation - Surabaya',
          clientName: 'PT. Surabaya Wind Power',
          location: 'Surabaya, Indonesia',
          projectType: 'Wind',
          capacityKwp: 750,
          startDate: '2025-02-01',
          endDate: '2025-08-31',
          status: 'in_progress',
          overallProgress: 35,
          assignedTo: 'EPC Contractor A',
          contractValue: 3500000000,
          milestones: [
            { id: 1, name: 'Turbine Foundation', status: 'completed', progress: 100, dueDate: '2025-02-28' },
            { id: 2, name: 'Turbine Installation', status: 'in_progress', progress: 45, dueDate: '2025-04-30' },
            { id: 3, name: 'Grid Connection', status: 'pending', progress: 0, dueDate: '2025-06-30' }
          ],
          tasks: [
            {
              id: 4,
              taskName: 'Turbine Foundation Construction',
              taskType: 'construction',
              status: 'completed',
              progress: 100,
              assignedTo: 'Robert Chen',
              startDate: '2025-02-01',
              endDate: '2025-02-28',
              deliverables: ['foundation_completion_report.pdf']
            },
            {
              id: 5,
              taskName: 'Turbine Assembly',
              taskType: 'installation',
              status: 'in_progress',
              progress: 45,
              assignedTo: 'Lisa Wong',
              startDate: '2025-03-01',
              endDate: '2025-04-30',
              deliverables: []
            }
          ]
        }
      ],
      documents: [
        {
          id: 1,
          projectId: 1,
          taskId: 1,
          documentName: 'Site Survey Report',
          documentType: 'deliverable',
          fileName: 'site_survey_report.pdf',
          uploadedBy: 'John Doe',
          uploadedDate: '2025-01-15T00:00:00.000Z',
          fileSize: '2.5 MB',
          status: 'approved'
        },
        {
          id: 2,
          projectId: 1,
          taskId: 2,
          documentName: 'Foundation Certificate',
          documentType: 'deliverable',
          fileName: 'foundation_certificate.pdf',
          uploadedBy: 'Jane Smith',
          uploadedDate: '2025-02-15T00:00:00.000Z',
          fileSize: '1.8 MB',
          status: 'approved'
        },
        {
          id: 3,
          projectId: 1,
          taskId: 3,
          documentName: 'Mounting Progress Report',
          documentType: 'progress_report',
          fileName: 'mounting_progress_report.pdf',
          uploadedBy: 'Mike Johnson',
          uploadedDate: '2025-03-15T00:00:00.000Z',
          fileSize: '3.2 MB',
          status: 'pending_review'
        }
      ]
    }
  }

  const [epcData, setEPCData] = useState(getMockData())

  const canAccessEPCPortal = () => {
    return user?.role === 'epc_contractor'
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

  const handleProgressSubmit = async () => {
    try {
      await axios.post('/epc/update-progress', {
        ...progressForm,
        updatedBy: user?.first_name + ' ' + user?.last_name,
        updatedDate: new Date().toISOString()
      })
      
      fetchEPCData()
      setShowProgressModal(false)
      alert('Progress updated successfully!')
    } catch (error) {
      console.error('Error updating progress:', error)
      alert('Failed to update progress')
    }
  }

  const handleDocumentUpload = async () => {
    try {
      const formData = new FormData()
      formData.append('projectId', documentForm.projectId)
      formData.append('taskId', documentForm.taskId)
      formData.append('documentType', documentForm.documentType)
      formData.append('documentName', documentForm.documentName)
      formData.append('documentDescription', documentForm.documentDescription)
      formData.append('documentFile', documentForm.documentFile)
      formData.append('uploadedBy', documentForm.uploadedBy)
      formData.append('uploadedDate', documentForm.uploadedDate)

      await axios.post('/epc/upload-document', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      fetchEPCData()
      setShowDocumentModal(false)
      alert('Document uploaded successfully!')
    } catch (error) {
      console.error('Error uploading document:', error)
      alert('Failed to upload document')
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">EPC Portal</h1>
            <p className="text-gray-600">Construction Progress Management</p>
            <p className="text-sm text-gray-500 mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'projects'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Construction className="w-4 h-4" />
                    <span>My Projects</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('tasks')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'tasks'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Tasks</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'documents'
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Deliverables</span>
                  </div>
                </button>
              </nav>
            </div>
          </div>

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Projects</p>
                      <p className="text-2xl font-bold text-gray-900">{epcData.projects.length}</p>
                      <p className="text-sm text-orange-600">2 ongoing</p>
                    </div>
                    <Construction className="w-8 h-8 text-orange-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg Progress</p>
                      <p className="text-2xl font-bold text-gray-900">50%</p>
                      <p className="text-sm text-blue-600">On track</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-blue-500" />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Completed Tasks</p>
                      <p className="text-2xl font-bold text-gray-900">8</p>
                      <p className="text-sm text-green-600">This month</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </div>
              </div>

              {/* Projects List */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Projects</h3>
                <div className="space-y-4">
                  {epcData.projects.map((project) => (
                    <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-orange-100 rounded-lg">
                            <Construction className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{project.projectName}</h4>
                            <p className="text-sm text-gray-500">{project.clientName}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                          {project.status.replace('_', ' ')}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Building className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.capacityKwp} kWp</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{project.endDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Target className="w-4 h-4 text-gray-400" />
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
                          onClick={() => setSelectedProject(project)}
                          className="px-3 py-1 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tasks Tab */}
          {activeTab === 'tasks' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Construction Tasks</h3>
                  <button
                    onClick={() => setShowProgressModal(true)}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Update Progress</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  {epcData.projects.flatMap(project => 
                    project.tasks.map(task => (
                      <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${getStatusColor(task.status)}`}>
                              <Wrench className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{task.taskName}</h4>
                              <p className="text-sm text-gray-500">{project.projectName}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                            {task.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{task.assignedTo}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{task.endDate}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Activity className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{task.taskType}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Target className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{task.progress}%</span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700">Task Progress</span>
                            <span className="text-sm text-gray-500">{task.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${getProgressColor(task.progress)}`}
                              style={{ width: `${task.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            {task.deliverables.length} deliverables uploaded
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedTask(task)
                                setShowProgressModal(true)
                              }}
                              className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                            >
                              Update Progress
                            </button>
                            <button
                              onClick={() => {
                                setSelectedTask(task)
                                setShowDocumentModal(true)
                              }}
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                            >
                              Upload Document
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Deliverable Documents</h3>
                  <button
                    onClick={() => setShowDocumentModal(true)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Document</span>
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Document Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Project</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Uploaded By</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Date</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Size</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {epcData.documents.map((doc) => {
                        const project = epcData.projects.find(p => p.id === doc.projectId)
                        return (
                          <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-2">
                                <FileText className="w-4 h-4 text-gray-400" />
                                <span className="font-medium text-gray-900">{doc.documentName}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{project?.projectName || 'Unknown'}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.documentType.replace('_', ' ')}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.uploadedBy}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{new Date(doc.uploadedDate).toLocaleDateString()}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className="text-gray-900">{doc.fileSize}</span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                                doc.status === 'pending_review' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {doc.status.replace('_', ' ')}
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
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Progress Update Modal */}
      {showProgressModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Update Task Progress</h2>
                <button
                  onClick={() => setShowProgressModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleProgressSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={progressForm.projectId}
                      onChange={(e) => setProgressForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">Select Project</option>
                      {epcData.projects.map(project => (
                        <option key={project.id} value={project.id}>{project.projectName}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Task</label>
                    <select
                      value={progressForm.taskId}
                      onChange={(e) => setProgressForm(prev => ({ ...prev, taskId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="">Select Task</option>
                      {epcData.projects.flatMap(project => 
                        project.tasks.map(task => (
                          <option key={task.id} value={task.id}>{task.taskName}</option>
                        ))
                      )}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Progress (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={progressForm.progressPercentage}
                      onChange={(e) => setProgressForm(prev => ({ ...prev, progressPercentage: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={progressForm.status}
                      onChange={(e) => setProgressForm(prev => ({ ...prev, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="delayed">Delayed</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Completion Date</label>
                    <input
                      type="date"
                      value={progressForm.completionDate}
                      onChange={(e) => setProgressForm(prev => ({ ...prev, completionDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={progressForm.notes}
                    onChange={(e) => setProgressForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter progress notes..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issues (if any)</label>
                  <textarea
                    value={progressForm.issues}
                    onChange={(e) => setProgressForm(prev => ({ ...prev, issues: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Describe any issues encountered..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Next Steps</label>
                  <textarea
                    value={progressForm.nextSteps}
                    onChange={(e) => setProgressForm(prev => ({ ...prev, nextSteps: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Describe next steps..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowProgressModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    Update Progress
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Document Upload Modal */}
      {showDocumentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Upload Deliverable Document</h2>
                <button
                  onClick={() => setShowDocumentModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleDocumentUpload} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                    <select
                      value={documentForm.projectId}
                      onChange={(e) => setDocumentForm(prev => ({ ...prev, projectId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Select Project</option>
                      {epcData.projects.map(project => (
                        <option key={project.id} value={project.id}>{project.projectName}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Task</label>
                    <select
                      value={documentForm.taskId}
                      onChange={(e) => setDocumentForm(prev => ({ ...prev, taskId: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Select Task</option>
                      {epcData.projects.flatMap(project => 
                        project.tasks.map(task => (
                          <option key={task.id} value={task.id}>{task.taskName}</option>
                        ))
                      )}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                    <select
                      value={documentForm.documentType}
                      onChange={(e) => setDocumentForm(prev => ({ ...prev, documentType: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="deliverable">Deliverable</option>
                      <option value="progress_report">Progress Report</option>
                      <option value="inspection">Inspection Report</option>
                      <option value="certificate">Certificate</option>
                      <option value="drawing">Drawing</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Document Name</label>
                    <input
                      type="text"
                      value={documentForm.documentName}
                      onChange={(e) => setDocumentForm(prev => ({ ...prev, documentName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="Enter document name"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={documentForm.documentDescription}
                    onChange={(e) => setDocumentForm(prev => ({ ...prev, documentDescription: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    placeholder="Enter document description..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
                  <input
                    type="file"
                    onChange={(e) => setDocumentForm(prev => ({ ...prev, documentFile: e.target.files[0] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.dwg,.dxf,.png,.jpg,.jpeg"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Accepted formats: PDF, DOC, DOCX, XLS, XLSX, DWG, DXF, PNG, JPG, JPEG
                  </p>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowDocumentModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Upload Document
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

export default EPCPortal
