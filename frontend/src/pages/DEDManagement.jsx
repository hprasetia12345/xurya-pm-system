import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import {
  Building,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Upload,
  Download,
  Eye,
  Save,
  Calculator,
  Shield,
  Wrench,
  Zap,
  Award,
  Users,
  Calendar,
  TrendingUp,
  Activity,
  HardHat
} from 'lucide-react'
import axios from 'axios'

const DEDManagement = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [dedDocuments, setDedDocuments] = useState({})
  const [designData, setDesignData] = useState({})
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  // DED Document categories based on PDP
  const dedDocumentCategories = [
    {
      id: 'structural_drawings',
      title: 'Structural Design Drawings',
      description: 'Complete structural drawings and plans',
      required: true,
      documents: [
        'Foundation Plans',
        'Structural Layout',
        'Load Calculations',
        'Steel Structure Details',
        'Connection Details'
      ]
    },
    {
      id: 'electrical_drawings',
      title: 'Electrical Design Drawings',
      description: 'Electrical system design and schematics',
      required: true,
      documents: [
        'Single Line Diagram',
        'Layout Plans',
        'Cable Routing',
        'Equipment Specifications',
        'Protection Systems'
      ]
    },
    {
      id: 'civil_engineering',
      title: 'Civil Engineering Plans',
      description: 'Civil and site engineering documents',
      required: true,
      documents: [
        'Site Layout',
        'Grading Plans',
        'Drainage Systems',
        'Access Roads',
        'Utility Connections'
      ]
    },
    {
      id: 'safety_design',
      title: 'Safety Design Review',
      description: 'Safety and compliance documentation',
      required: true,
      documents: [
        'Safety Analysis',
        'Risk Assessment',
        'Emergency Plans',
        'Safety Procedures',
        'Compliance Certificates'
      ]
    },
    {
      id: 'technical_specifications',
      title: 'Technical Specifications',
      description: 'Detailed technical specifications',
      required: true,
      documents: [
        'Material Specifications',
        'Equipment Specifications',
        'Installation Guidelines',
        'Testing Procedures',
        'Quality Standards'
      ]
    },
    {
      id: 'bill_materials',
      title: 'Bill of Materials',
      description: 'Complete bill of materials',
      required: true,
      documents: [
        'Structural Materials',
        'Electrical Components',
        'Civil Materials',
        'Equipment List',
        'Quantity Takeoffs'
      ]
    }
  ]

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/data/projects')
      setProjects(response.data.data.projects || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleProjectSelect = (project) => {
    setSelectedProject(project)
    
    // Initialize design data
    setDesignData({
      projectId: project.id,
      projectName: project.project_name,
      designEngineer: user.first_name + ' ' + user.last_name,
      designDate: new Date().toISOString().split('T')[0],
      revision: '1.0',
      status: 'in_progress',
      completion: 0,
      notes: ''
    })
    
    // Initialize DED documents
    const docs = {}
    dedDocumentCategories.forEach(category => {
      docs[category.id] = {
        category: category.title,
        documents: category.documents.map(doc => ({
          name: doc,
          status: 'pending',
          uploadedBy: '',
          uploadDate: '',
          fileUrl: '',
          notes: ''
        }))
      }
    })
    setDedDocuments(docs)
  }

  const handleDesignUpdate = (field, value) => {
    setDesignData(prev => ({ ...prev, [field]: value }))
  }

  const handleDocumentUpload = async (categoryId, documentName, file) => {
    if (!file) return
    
    setUploading(true)
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Update document status
      setDedDocuments(prev => ({
        ...prev,
        [categoryId]: {
          ...prev[categoryId],
          documents: prev[categoryId].documents.map(doc =>
            doc.name === documentName
              ? {
                  ...doc,
                  status: 'uploaded',
                  uploadedBy: user.first_name + ' ' + user.last_name,
                  uploadDate: new Date().toISOString(),
                  fileUrl: URL.createObjectURL(file),
                  fileName: file.name
                }
              : doc
          )
        }
      }))
      
      // Update overall completion
      updateCompletion()
      
      alert(`${documentName} uploaded successfully!`)
    } catch (error) {
      console.error('Error uploading document:', error)
      alert('Failed to upload document')
    } finally {
      setUploading(false)
    }
  }

  const updateCompletion = () => {
    const allDocuments = Object.values(dedDocuments).flatMap(cat => cat.documents)
    const uploadedDocs = allDocuments.filter(doc => doc.status === 'uploaded')
    const completion = Math.round((uploadedDocs.length / allDocuments.length) * 100)
    
    setDesignData(prev => ({ ...prev, completion }))
  }

  const handleSaveDesign = async () => {
    setSaving(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      alert('DED design data saved successfully!')
    } catch (error) {
      console.error('Error saving design:', error)
      alert('Failed to save design data')
    } finally {
      setSaving(false)
    }
  }

  const getDocumentStatus = (status) => {
    switch (status) {
      case 'uploaded':
        return { color: 'text-green-600', bg: 'bg-green-100', icon: CheckCircle }
      case 'pending':
        return { color: 'text-yellow-600', bg: 'bg-yellow-100', icon: Clock }
      default:
        return { color: 'text-gray-600', bg: 'bg-gray-100', icon: AlertCircle }
    }
  }

  const getOverallProgress = () => {
    const allDocuments = Object.values(dedDocuments).flatMap(cat => cat.documents)
    const uploadedDocs = allDocuments.filter(doc => doc.status === 'uploaded')
    return {
      uploaded: uploadedDocs.length,
      total: allDocuments.length,
      percentage: allDocuments.length > 0 ? Math.round((uploadedDocs.length / allDocuments.length) * 100) : 0
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading DED Management...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-teal-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Building className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">DED Management</h1>
                </div>
                <p className="text-blue-100 text-lg">Detailed Engineering Design - Engineering Team</p>
                <p className="text-blue-200 text-sm mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white text-sm font-medium">Engineering Module</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Project Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Select Project for DED</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedProject?.id === project.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Building className="w-5 h-5 text-blue-600" />
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{project.project_name}</h3>
                      <p className="text-sm text-gray-600">{project.location}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedProject && (
            <>
              {/* Design Overview */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Design Overview</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Design Engineer</label>
                    <input
                      type="text"
                      value={designData.designEngineer}
                      onChange={(e) => handleDesignUpdate('designEngineer', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Design Date</label>
                    <input
                      type="date"
                      value={designData.designDate}
                      onChange={(e) => handleDesignUpdate('designDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Revision</label>
                    <input
                      type="text"
                      value={designData.revision}
                      onChange={(e) => handleDesignUpdate('revision', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., 1.0, 1.1, 2.0"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={designData.status}
                    onChange={(e) => handleDesignUpdate('status', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="in_progress">In Progress</option>
                    <option value="review">Under Review</option>
                    <option value="approved">Approved</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={designData.notes}
                    onChange={(e) => handleDesignUpdate('notes', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Add design notes and observations..."
                  />
                </div>
                
                <div className="flex justify-end">
                  <button
                    onClick={handleSaveDesign}
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-500 text-white rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Save Design'}</span>
                  </button>
                </div>
              </div>

              {/* Progress Overview */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Overall Progress</h2>
                
                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-blue-900 font-medium">Documents Uploaded</span>
                    <span className="text-blue-700 font-bold">
                      {getOverallProgress().uploaded} / {getOverallProgress().total}
                    </span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${getOverallProgress().percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-2xl font-bold text-blue-900">{getOverallProgress().percentage}%</span>
                    <span className="text-blue-700 ml-2">Complete</span>
                  </div>
                </div>
              </div>

              {/* Document Categories */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Document Categories</h2>
                
                <div className="space-y-6">
                  {dedDocumentCategories.map((category) => (
                    <div key={category.id} className="border border-gray-200 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                          <p className="text-sm text-gray-600">{category.description}</p>
                        </div>
                        {category.required && (
                          <span className="px-3 py-1 text-sm bg-red-100 text-red-800 rounded-full">Required</span>
                        )}
                      </div>
                      
                      <div className="space-y-3">
                        {category.documents.map((doc) => {
                          const docData = dedDocuments[category.id]?.documents.find(d => d.name === doc)
                          const status = docData?.status || 'pending'
                          const statusInfo = getDocumentStatus(status)
                          const StatusIcon = statusInfo.icon
                          
                          return (
                            <div key={doc} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex items-center space-x-3">
                                <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
                                <div>
                                  <h4 className="font-medium text-gray-900">{doc}</h4>
                                  {docData?.uploadedBy && (
                                    <p className="text-xs text-gray-500">
                                      Uploaded by {docData.uploadedBy} on{' '}
                                      {new Date(docData.uploadDate).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.color}`}>
                                  {status}
                                </span>
                                
                                {docData?.fileUrl && (
                                  <>
                                    <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg">
                                      <Eye className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg">
                                      <Download className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                
                                <label className="cursor-pointer">
                                  <input
                                    type="file"
                                    className="hidden"
                                    accept=".pdf,.doc,.docx,.dwg,.dxf"
                                    onChange={(e) => handleDocumentUpload(category.id, doc, e.target.files[0])}
                                    disabled={uploading}
                                  />
                                  <button
                                    className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
                                      uploading
                                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        : 'bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200'
                                    }`}
                                    disabled={uploading}
                                  >
                                    {uploading ? 'Uploading...' : 'Upload'}
                                  </button>
                                </label>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default DEDManagement
