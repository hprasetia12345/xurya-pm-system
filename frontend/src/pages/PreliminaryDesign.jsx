import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import {
  FileText,
  Calculator,
  Upload,
  Download,
  Eye,
  Save,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  Zap,
  Building,
  MapPin,
  Sun,
  Battery,
  Activity,
  Calendar,
  Users,
  Award,
  Target,
  Lightbulb,
  BarChart3
} from 'lucide-react'
import axios from 'axios'

const PreliminaryDesign = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [designData, setDesignData] = useState({})
  const [preliminaryDocs, setPreliminaryDocs] = useState({})
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('design')

  // Preliminary design categories
  const preliminaryCategories = [
    {
      id: 'site_assessment',
      title: 'Site Assessment',
      description: 'Initial site evaluation and feasibility',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      documents: [
        'Site Survey Report',
        'Location Analysis',
        'Accessibility Assessment',
        'Environmental Impact',
        'Land Use Evaluation'
      ]
    },
    {
      id: 'solar_resource',
      title: 'Solar Resource Assessment',
      description: 'Solar irradiance and energy potential analysis',
      icon: Sun,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      documents: [
        'Solar Irradiance Data',
        'Shading Analysis',
        'Weather Patterns',
        'Energy Yield Estimate',
        'Performance Modeling'
      ]
    },
    {
      id: 'system_design',
      title: 'System Design',
      description: 'Preliminary system configuration and layout',
      icon: Zap,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      documents: [
        'System Configuration',
        'Layout Design',
        'Equipment Selection',
        'Capacity Planning',
        'Interconnection Design'
      ]
    },
    {
      id: 'energy_storage',
      title: 'Energy Storage Analysis',
      description: 'Battery storage and energy management',
      icon: Battery,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      documents: [
        'Storage Requirements',
        'Battery Specifications',
        'Energy Management',
        'Backup Systems',
        'Grid Integration'
      ]
    },
    {
      id: 'economic_analysis',
      title: 'Economic Analysis',
      description: 'Cost-benefit and financial feasibility',
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      documents: [
        'Cost Estimation',
        'ROI Analysis',
        'Payback Period',
        'Financial Projections',
        'Risk Assessment'
      ]
    },
    {
      id: 'technical_specifications',
      title: 'Technical Specifications',
      description: 'Technical requirements and specifications',
      icon: Calculator,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      documents: [
        'Technical Requirements',
        'Performance Standards',
        'Quality Specifications',
        'Safety Requirements',
        'Compliance Standards'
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
      estimatedCapacity: '',
      systemType: '',
      location: project.location,
      customer: project.customer,
      status: 'preliminary',
      priority: 'medium',
      completion: 0,
      notes: '',
      estimatedCost: '',
      timeline: '',
      risks: '',
      recommendations: ''
    })
    
    // Initialize preliminary documents
    const docs = {}
    preliminaryCategories.forEach(category => {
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
    setPreliminaryDocs(docs)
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
      setPreliminaryDocs(prev => ({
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
    const allDocuments = Object.values(preliminaryDocs).flatMap(cat => cat.documents)
    const uploadedDocs = allDocuments.filter(doc => doc.status === 'uploaded')
    const completion = Math.round((uploadedDocs.length / allDocuments.length) * 100)
    
    setDesignData(prev => ({ ...prev, completion }))
  }

  const handleSaveDesign = async () => {
    setSaving(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      alert('Preliminary design saved successfully!')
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
    const allDocuments = Object.values(preliminaryDocs).flatMap(cat => cat.documents)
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
          <p className="text-gray-600">Loading Preliminary Design...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <FileText className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">Preliminary Design</h1>
                </div>
                <p className="text-indigo-100 text-lg">Initial Design & Feasibility Analysis - Engineering Team</p>
                <p className="text-indigo-200 text-sm mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-4">Select Project for Preliminary Design</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedProject?.id === project.id
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="w-5 h-5 text-indigo-600" />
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
              {/* Design Information */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Design Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Design Engineer</label>
                    <input
                      type="text"
                      value={designData.designEngineer}
                      onChange={(e) => handleDesignUpdate('designEngineer', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Design Date</label>
                    <input
                      type="date"
                      value={designData.designDate}
                      onChange={(e) => handleDesignUpdate('designDate', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Capacity (kWp)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={designData.estimatedCapacity}
                      onChange={(e) => handleDesignUpdate('estimatedCapacity', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter estimated capacity"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">System Type</label>
                    <select
                      value={designData.systemType}
                      onChange={(e) => handleDesignUpdate('systemType', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="">Select system type</option>
                      <option value="rooftop">Rooftop Solar</option>
                      <option value="ground-mount">Ground Mount</option>
                      <option value="floating">Floating Solar</option>
                      <option value="carport">Solar Carport</option>
                      <option value="agri-voltaic">Agri-voltaic</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={designData.priority}
                      onChange={(e) => handleDesignUpdate('priority', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={designData.status}
                      onChange={(e) => handleDesignUpdate('status', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option value="preliminary">Preliminary</option>
                      <option value="detailed">Detailed Design</option>
                      <option value="review">Under Review</option>
                      <option value="approved">Approved</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Cost (USD)</label>
                    <input
                      type="number"
                      step="1000"
                      value={designData.estimatedCost}
                      onChange={(e) => handleDesignUpdate('estimatedCost', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter estimated cost"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Timeline (months)</label>
                    <input
                      type="number"
                      step="1"
                      value={designData.timeline}
                      onChange={(e) => handleDesignUpdate('timeline', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Enter timeline in months"
                    />
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Risks & Challenges</label>
                    <textarea
                      value={designData.risks}
                      onChange={(e) => handleDesignUpdate('risks', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Identify potential risks and challenges..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Recommendations</label>
                    <textarea
                      value={designData.recommendations}
                      onChange={(e) => handleDesignUpdate('recommendations', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Provide design recommendations..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={designData.notes}
                      onChange={(e) => handleDesignUpdate('notes', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Add additional notes..."
                    />
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <button
                    onClick={handleSaveDesign}
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Save Design'}</span>
                  </button>
                </div>
              </div>

              {/* Progress Overview */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Document Progress</h2>
                
                <div className="bg-indigo-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-indigo-900 font-medium">Documents Uploaded</span>
                    <span className="text-indigo-700 font-bold">
                      {getOverallProgress().uploaded} / {getOverallProgress().total}
                    </span>
                  </div>
                  <div className="w-full bg-indigo-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${getOverallProgress().percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-2xl font-bold text-indigo-900">{getOverallProgress().percentage}%</span>
                    <span className="text-indigo-700 ml-2">Complete</span>
                  </div>
                </div>
              </div>

              {/* Document Categories */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Design Categories</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {preliminaryCategories.map((category) => {
                    const CategoryIcon = category.icon
                    const categoryDocs = preliminaryDocs[category.id]?.documents || []
                    const uploadedCount = categoryDocs.filter(doc => doc.status === 'uploaded').length
                    
                    return (
                      <div key={category.id} className="border border-gray-200 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-3 rounded-lg ${category.bgColor}`}>
                              <CategoryIcon className={`w-6 h-6 ${category.color}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900">{category.title}</h3>
                              <p className="text-sm text-gray-600">{category.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">{uploadedCount}</div>
                            <div className="text-sm text-gray-500">/ {category.documents.length}</div>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          {category.documents.map((doc) => {
                            const docData = categoryDocs.find(d => d.name === doc)
                            const status = docData?.status || 'pending'
                            const statusInfo = getDocumentStatus(status)
                            const StatusIcon = statusInfo.icon
                            
                            return (
                              <div key={doc} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-2">
                                  <StatusIcon className={`w-4 h-4 ${statusInfo.color}`} />
                                  <span className="text-sm font-medium text-gray-900">{doc}</span>
                                </div>
                                
                                <div className="flex items-center space-x-2">
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusInfo.bg} ${statusInfo.color}`}>
                                    {status}
                                  </span>
                                  
                                  <label className="cursor-pointer">
                                    <input
                                      type="file"
                                      className="hidden"
                                      accept=".pdf,.doc,.docx,.dwg,.dxf,.xlsx"
                                      onChange={(e) => handleDocumentUpload(category.id, doc, e.target.files[0])}
                                      disabled={uploading}
                                    />
                                    <button
                                      className={`px-2 py-1 text-xs rounded-lg border transition-colors ${
                                        uploading
                                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                          : 'bg-indigo-100 text-indigo-700 border-indigo-300 hover:bg-indigo-200'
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
                    )
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default PreliminaryDesign
