import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/Sidebar'
import {
  Shield,
  Upload,
  FileText,
  Calculator,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  Building,
  Zap,
  Save,
  Eye,
  Download,
  Award,
  HardHat,
  Wrench,
  Activity
} from 'lucide-react'
import axios from 'axios'

const StructuralAnalysis = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [analysisData, setAnalysisData] = useState({})
  const [finalReports, setFinalReports] = useState({})
  const [dedChecklist, setDedChecklist] = useState({})
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('analysis')

  // DED QC Checklist items based on PDP
  const dedChecklistItems = [
    {
      id: 'structural_calculations',
      title: 'Structural Calculations',
      description: 'Load calculations, stress analysis, and structural integrity verification',
      category: 'Technical',
      required: true
    },
    {
      id: 'foundation_design',
      title: 'Foundation Design',
      description: 'Soil analysis, foundation type selection, and structural foundation plans',
      category: 'Technical',
      required: true
    },
    {
      id: 'mounting_system',
      title: 'Mounting System Design',
      description: 'Solar panel mounting structure and support system design',
      category: 'Technical',
      required: true
    },
    {
      id: 'wind_load_analysis',
      title: 'Wind Load Analysis',
      description: 'Wind pressure calculations and structural wind resistance',
      category: 'Technical',
      required: true
    },
    {
      id: 'seismic_analysis',
      title: 'Seismic Analysis',
      description: 'Earthquake load calculations and seismic resistance design',
      category: 'Technical',
      required: true
    },
    {
      id: 'material_specifications',
      title: 'Material Specifications',
      description: 'Detailed material requirements and specifications',
      category: 'Documentation',
      required: true
    },
    {
      id: 'quality_control_plan',
      title: 'Quality Control Plan',
      description: 'QC procedures and inspection requirements',
      category: 'Documentation',
      required: true
    },
    {
      id: 'safety_compliance',
      title: 'Safety Compliance',
      description: 'Safety standards and regulatory compliance verification',
      category: 'Compliance',
      required: true
    },
    {
      id: 'environmental_impact',
      title: 'Environmental Impact Assessment',
      description: 'Environmental considerations and impact analysis',
      category: 'Compliance',
      required: false
    },
    {
      id: 'maintenance_plan',
      title: 'Maintenance Plan',
      description: 'Structural maintenance requirements and schedule',
      category: 'Documentation',
      required: false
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
    // Initialize analysis data for selected project
    setAnalysisData({
      projectId: project.id,
      projectName: project.project_name,
      structuralLoad: '',
      windSpeed: '',
      seismicZone: '',
      foundationType: '',
      mountingSystem: '',
      materialSpecs: '',
      calculations: '',
      notes: '',
      analysisDate: new Date().toISOString().split('T')[0]
    })
    
    // Initialize DED checklist
    const checklist = {}
    dedChecklistItems.forEach(item => {
      checklist[item.id] = {
        completed: false,
        notes: '',
        checkedBy: '',
        checkedDate: '',
        documents: []
      }
    })
    setDedChecklist(checklist)
  }

  const handleAnalysisSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      // Simulate API call to save analysis data
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Analysis data saved:', analysisData)
      
      // Show success message
      alert('Structural analysis data saved successfully!')
    } catch (error) {
      console.error('Error saving analysis:', error)
      alert('Failed to save analysis data')
    } finally {
      setSaving(false)
    }
  }

  const handleReportUpload = async (file) => {
    if (!file) return
    
    setUploading(true)
    
    try {
      // Simulate file upload
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Update final reports state
      setFinalReports(prev => ({
        ...prev,
        [selectedProject.id]: {
          fileName: file.name,
          uploadDate: new Date().toISOString(),
          uploadedBy: user.first_name + ' ' + user.last_name,
          status: 'uploaded'
        }
      }))
      
      alert('Final structural report uploaded successfully!')
    } catch (error) {
      console.error('Error uploading report:', error)
      alert('Failed to upload report')
    } finally {
      setUploading(false)
    }
  }

  const handleChecklistToggle = (itemId, completed) => {
    setDedChecklist(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        completed,
        checkedBy: completed ? user.first_name + ' ' + user.last_name : '',
        checkedDate: completed ? new Date().toISOString() : ''
      }
    }))
  }

  const handleChecklistNotes = (itemId, notes) => {
    setDedChecklist(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        notes
      }
    }))
  }

  const canReviewComplete = () => {
    // Only Monika Adriani can click Review Complete
    if (user?.email !== 'monika.adriani@xurya.com') return false
    
    // Check if all required items are completed
    const requiredItems = dedChecklistItems.filter(item => item.required)
    return requiredItems.every(item => dedChecklist[item.id]?.completed)
  }

  const handleReviewComplete = async () => {
    if (!canReviewComplete()) return
    
    try {
      // Simulate API call to complete review
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      alert('Design review completed! Ready for construction team.')
      console.log('Review completed by:', user.email)
    } catch (error) {
      console.error('Error completing review:', error)
      alert('Failed to complete review')
    }
  }

  const getChecklistProgress = () => {
    const completed = dedChecklistItems.filter(item => dedChecklist[item.id]?.completed).length
    const total = dedChecklistItems.length
    return { completed, total, percentage: (completed / total) * 100 }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Structural Analysis...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Shield className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">Structural Analysis</h1>
                </div>
                <p className="text-purple-100 text-lg">Engineering Team - Technical Analysis & Quality Control</p>
                <p className="text-purple-200 text-sm mt-1">{user?.first_name} {user?.last_name} - {user?.role}</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-4">Select Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedProject?.id === project.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Building className="w-5 h-5 text-purple-600" />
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
              {/* Tab Navigation */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="flex space-x-1 mb-6">
                  <button
                    onClick={() => setActiveTab('analysis')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'analysis'
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Calculator className="w-4 h-4 inline mr-2" />
                    Analysis Data
                  </button>
                  <button
                    onClick={() => setActiveTab('checklist')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'checklist'
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 inline mr-2" />
                    DED QC Checklist
                  </button>
                  <button
                    onClick={() => setActiveTab('reports')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === 'reports'
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <FileText className="w-4 h-4 inline mr-2" />
                    Final Reports
                  </button>
                </div>

                {/* Analysis Data Tab */}
                {activeTab === 'analysis' && (
                  <form onSubmit={handleAnalysisSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Structural Load (kN/m²)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          value={analysisData.structuralLoad}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, structuralLoad: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          placeholder="Enter structural load"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Wind Speed (m/s)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          value={analysisData.windSpeed}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, windSpeed: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          placeholder="Enter wind speed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Seismic Zone
                        </label>
                        <select
                          value={analysisData.seismicZone}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, seismicZone: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        >
                          <option value="">Select seismic zone</option>
                          <option value="zone-1">Zone 1 (Low)</option>
                          <option value="zone-2">Zone 2 (Medium)</option>
                          <option value="zone-3">Zone 3 (High)</option>
                          <option value="zone-4">Zone 4 (Very High)</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Foundation Type
                        </label>
                        <select
                          value={analysisData.foundationType}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, foundationType: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        >
                          <option value="">Select foundation type</option>
                          <option value="concrete-pile">Concrete Pile</option>
                          <option value="steel-frame">Steel Frame</option>
                          <option value="ground-mount">Ground Mount</option>
                          <option value="roof-mount">Roof Mount</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Mounting System
                        </label>
                        <select
                          value={analysisData.mountingSystem}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, mountingSystem: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        >
                          <option value="">Select mounting system</option>
                          <option value="fixed-tilt">Fixed Tilt</option>
                          <option value="single-axis">Single Axis Tracking</option>
                          <option value="dual-axis">Dual Axis Tracking</option>
                          <option value="adjustable">Adjustable Tilt</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Analysis Date
                        </label>
                        <input
                          type="date"
                          value={analysisData.analysisDate}
                          onChange={(e) => setAnalysisData(prev => ({ ...prev, analysisDate: e.target.value }))}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Material Specifications
                      </label>
                      <textarea
                        value={analysisData.materialSpecs}
                        onChange={(e) => setAnalysisData(prev => ({ ...prev, materialSpecs: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Enter material specifications..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Calculations & Analysis
                      </label>
                      <textarea
                        value={analysisData.calculations}
                        onChange={(e) => setAnalysisData(prev => ({ ...prev, calculations: e.target.value }))}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Enter detailed calculations and analysis..."
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Notes & Observations
                      </label>
                      <textarea
                        value={analysisData.notes}
                        onChange={(e) => setAnalysisData(prev => ({ ...prev, notes: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Enter additional notes..."
                      />
                    </div>
                    
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>{saving ? 'Saving...' : 'Save Analysis'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* DED QC Checklist Tab */}
                {activeTab === 'checklist' && (
                  <div className="space-y-6">
                    {/* Progress Overview */}
                    <div className="bg-purple-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-purple-900">QC Progress</h3>
                        <span className="text-purple-700 font-medium">
                          {getChecklistProgress().completed} / {getChecklistProgress().total} completed
                        </span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${getChecklistProgress().percentage}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Checklist Items */}
                    <div className="space-y-4">
                      {dedChecklistItems.map((item) => (
                        <div key={item.id} className="border border-gray-200 rounded-xl p-4">
                          <div className="flex items-start space-x-4">
                            <input
                              type="checkbox"
                              id={item.id}
                              checked={dedChecklist[item.id]?.completed || false}
                              onChange={(e) => handleChecklistToggle(item.id, e.target.checked)}
                              className="mt-1 w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            />
                            <div className="flex-1">
                              <label htmlFor={item.id} className="flex items-center space-x-2 cursor-pointer">
                                <h4 className="font-medium text-gray-900">{item.title}</h4>
                                {item.required && (
                                  <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Required</span>
                                )}
                                <span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">{item.category}</span>
                              </label>
                              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                              
                              <div className="mt-3 space-y-2">
                                <input
                                  type="text"
                                  placeholder="Add notes..."
                                  value={dedChecklist[item.id]?.notes || ''}
                                  onChange={(e) => handleChecklistNotes(item.id, e.target.value)}
                                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                                />
                                
                                {dedChecklist[item.id]?.completed && (
                                  <div className="text-xs text-gray-500">
                                    Checked by: {dedChecklist[item.id]?.checkedBy} on{' '}
                                    {new Date(dedChecklist[item.id]?.checkedDate).toLocaleDateString()}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Review Complete Button */}
                    <div className="border-t pt-6">
                      <button
                        onClick={handleReviewComplete}
                        disabled={!canReviewComplete()}
                        className={`w-full px-6 py-3 rounded-lg font-medium transition-all ${
                          canReviewComplete()
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <Award className="w-4 h-4 inline mr-2" />
                        Review Complete
                      </button>
                      
                      {!canReviewComplete() && user?.email === 'monika.adriani@xurya.com' && (
                        <p className="text-sm text-red-600 mt-2 text-center">
                          All required items must be completed before review can be finalized
                        </p>
                      )}
                      
                      {user?.email !== 'monika.adriani@xurya.com' && (
                        <p className="text-sm text-gray-500 mt-2 text-center">
                          Only Monika Adriani (Structural Lead) can complete the review
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Final Reports Tab */}
                {activeTab === 'reports' && (
                  <div className="space-y-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Final Structural Report</h3>
                      <p className="text-gray-600 mb-4">
                        Upload the final structural analysis report for {selectedProject.project_name}
                      </p>
                      
                      <input
                        type="file"
                        id="report-upload"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => handleReportUpload(e.target.files[0])}
                      />
                      <label
                        htmlFor="report-upload"
                        className={`inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 cursor-pointer transition-all ${
                          uploading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        {uploading ? 'Uploading...' : 'Choose File'}
                      </label>
                    </div>
                    
                    {finalReports[selectedProject.id] && (
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div className="flex-1">
                            <h4 className="font-medium text-green-900">Report Uploaded Successfully</h4>
                            <p className="text-sm text-green-700">{finalReports[selectedProject.id].fileName}</p>
                            <p className="text-xs text-green-600">
                              Uploaded by {finalReports[selectedProject.id].uploadedBy} on{' '}
                              {new Date(finalReports[selectedProject.id].uploadDate).toLocaleDateString()}
                            </p>
                          </div>
                          <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default StructuralAnalysis
