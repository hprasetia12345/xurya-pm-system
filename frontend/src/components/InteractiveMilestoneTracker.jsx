import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useChecklistAutoSave } from '../hooks/useAutoSave'
import AutoSaveStatus from '../components/AutoSaveStatus'
import axios from 'axios'
import {
  ChevronRight,
  ChevronDown,
  CheckCircle,
  Circle,
  Clock,
  AlertCircle,
  FileText,
  Upload,
  Download,
  Calendar,
  User,
  Shield,
  Award,
  Gavel,
  ClipboardCheck,
  TrendingUp,
  Building,
  Zap,
  Target,
  Flag,
  Lock,
  Unlock
} from 'lucide-react'

const InteractiveMilestoneTracker = ({ projectId, currentPhase, onPhaseUpdate }) => {
  const { user } = useAuth()
  const [phases, setPhases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedPhase, setExpandedPhase] = useState(null)
  const [documents, setDocuments] = useState({})
  const [approvingPhase, setApprovingPhase] = useState(null)
  const [uploadingDoc, setUploadingDoc] = useState(null)

  // Define 8 project phases with complete PDP document requirements
  const phaseDefinitions = {
    sales_lead: {
      name: 'Sales Lead',
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'Initial lead identification and qualification',
      documents: [
        'Lead Qualification Form',
        'Initial Contact Report',
        'Customer Requirements Document',
        'Site Visit Request',
        'Preliminary Assessment'
      ]
    },
    sales_pitch: {
      name: 'Sales Pitch',
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      description: 'Project proposal and presentation',
      documents: [
        'Sales Presentation Deck',
        'Technical Proposal',
        'Commercial Proposal',
        'ROI Analysis',
        'Project Timeline'
      ]
    },
    feasibility_study: {
      name: 'Feasibility Study',
      icon: ClipboardCheck,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: 'Technical and financial feasibility analysis',
      documents: [
        'Feasibility Study Report',
        'Site Survey Results',
        'Energy Yield Analysis',
        'Financial Model',
        'Risk Assessment'
      ]
    },
    negotiation: {
      name: 'Negotiation',
      icon: Gavel,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      description: 'Contract negotiation and agreement',
      documents: [
        'Negotiation Summary',
        'Term Sheet',
        'Commercial Agreement Draft',
        'Technical Specifications',
        'Legal Review'
      ]
    },
    due_diligence: {
      name: 'Due Diligence',
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      description: 'Final due diligence and approval',
      documents: [
        'Signed EPC Contract',
        'Material Purchase Request (module only)',
        'Final Structural Analysis',
        'Permit Applications',
        'Environmental Impact Assessment'
      ]
    },
    ded: {
      name: 'Detailed Engineering Design',
      icon: Building,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      description: 'Detailed engineering and design work',
      documents: [
        'DED Signed by ENG & EPC',
        'DED QC Checklist Completed',
        'Structural Design Drawings',
        'Electrical Design Drawings',
        'Civil Engineering Plans',
        'Safety Design Review',
        'Technical Specifications',
        'Bill of Materials'
      ]
    },
    construction: {
      name: 'Construction',
      icon: Zap,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'Project construction and implementation',
      documents: [
        'Construction Permit',
        'Site Preparation Report',
        'Foundation Completion Certificate',
        'Module Installation Report',
        'Electrical Installation Certificate',
        'Commissioning Test Results',
        'Safety Inspection Report',
        'Construction Completion Certificate'
      ]
    },
    commercial: {
      name: 'Commercial',
      icon: Award,
      color: 'text-teal-600',
      bgColor: 'bg-teal-100',
      description: 'Commercial operation and handover',
      documents: [
        'Commercial Operation Certificate',
        'Grid Connection Approval',
        'Power Purchase Agreement',
        'Operation & Maintenance Manual',
        'Warranty Documents',
        'Final Acceptance Certificate',
        'Handover Documentation',
        'Performance Test Results'
      ]
    }
  }

  useEffect(() => {
    fetchPhases()
  }, [projectId])

  const fetchPhases = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/project-phases/projects/${projectId}/phases`)
      if (response.data.success) {
        setPhases(response.data.data)
        
        // Group documents by phase
        const docsByPhase = {}
        response.data.data.forEach(phase => {
          docsByPhase[phase.id] = phase.documents || []
        })
        setDocuments(docsByPhase)
      }
    } catch (error) {
      console.error('Error fetching phases:', error)
      setError('Failed to load project phases')
    } finally {
      setLoading(false)
    }
  }

  const getPhaseOrder = (phaseId) => {
    const order = ['sales_lead', 'sales_pitch', 'feasibility_study', 'negotiation', 'due_diligence', 'ded', 'construction', 'commercial']
    return order.indexOf(phaseId)
  }

  const canApprovePhase = () => {
    const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp']
    return allowedRoles.includes(user?.role)
  }

  // Check if user can interact with checklist items
  const canInteractWithChecklist = () => {
    // Only specific roles can interact with checklist items
    const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp']
    const allowedUsers = ['masviki.agam@xurya.com', 'admin@xurya.com']
    
    return (
      allowedRoles.includes(user?.role) ||
      allowedUsers.includes(user?.email)
    )
  }

  // Check if user can upload documents
  const canUploadDocuments = () => {
    // Engineering team and project managers can upload documents
    const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp', 'engineering_lead', 'structural_engineer']
    const allowedUsers = ['masviki.agam@xurya.com', 'monika.adriani@xurya.com', 'admin@xurya.com']
    
    return (
      allowedRoles.includes(user?.role) ||
      allowedUsers.includes(user?.email)
    )
  }

  // Check if phase can be approved (all documents uploaded)
  const canApproveCurrentPhase = (phase) => {
    if (!canApprovePhase()) return false
    if (!phase || !phase.status) return false
    if (phase.status === 'completed') return false
    
    // Check if all required documents are uploaded
    const requiredDocs = phaseDefinitions[phase.id]?.documents || []
    const uploadedDocs = documents[phase.id] || []
    
    return requiredDocs.length === uploadedDocs.length
  }

  // Check if next phase is locked (interlock system)
  const isNextPhaseLocked = (phaseId) => {
    const currentPhaseOrder = getPhaseOrder(currentPhase)
    const phaseOrder = getPhaseOrder(phaseId)
    
    // If this is the current phase or already completed, not locked
    if (phaseOrder <= currentPhaseOrder) return false
    
    // Check if all previous phases are completed and have all documents
    for (let i = 0; i < phaseOrder; i++) {
      const prevPhaseId = Object.keys(phaseDefinitions)[i]
      const prevPhase = phases.find(p => p.id === prevPhaseId)
      
      // If previous phase doesn't exist or not completed, lock this phase
      if (!prevPhase || prevPhase.status !== 'completed') return true
      
      // Check if all required documents are uploaded for previous phase
      const requiredDocs = phaseDefinitions[prevPhaseId]?.documents || []
      const uploadedDocs = documents[prevPhaseId] || []
      
      if (requiredDocs.length !== uploadedDocs.length) return true
    }
    
    return false
  }

  const handlePhaseApproval = async (phaseId) => {
    if (!canApproveCurrentPhase(phases.find(p => p.id === phaseId))) return
    
    setApprovingPhase(phaseId)
    try {
      const currentPhaseOrder = getPhaseOrder(phaseId)
      const nextPhaseIndex = currentPhaseOrder + 1
      const allPhases = Object.keys(phaseDefinitions)
      
      if (nextPhaseIndex >= allPhases.length) {
        // Project is complete
        await axios.post(`/data/projects/${projectId}/complete`)
        if (onPhaseUpdate) onPhaseUpdate('completed')
      } else {
        const nextPhaseId = allPhases[nextPhaseIndex]
        await axios.post(`/project-phases/projects/${projectId}/phase/${nextPhaseId}/approve`)
        if (onPhaseUpdate) onPhaseUpdate(nextPhaseId)
      }
      
      // Refresh phases data
      fetchPhases()
    } catch (error) {
      console.error('Error approving phase:', error)
      setError('Failed to approve phase')
    } finally {
      setApprovingPhase(null)
    }
  }

  const handleDocumentUpload = async (phaseId, documentName, file) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('documentName', documentName)
      formData.append('phaseId', phaseId)
      
      setUploadingDoc(`${phaseId}-${documentName}`)
      await axios.post(`/project-phases/projects/${projectId}/documents`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      
      // Refresh phases data
      fetchPhases()
    } catch (error) {
      console.error('Error uploading document:', error)
      setError('Failed to upload document')
    } finally {
      setUploadingDoc(null)
    }
  }

  const getPhaseStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'active':
        return <Clock className="w-5 h-5 text-blue-600" />
      case 'blocked':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return <Circle className="w-5 h-5 text-gray-400" />
    }
  }

  const getDocumentStatus = (phaseId, documentName) => {
    const docs = documents[phaseId] || []
    const doc = docs.find(d => d.document_name === documentName)
    return doc ? 'uploaded' : 'pending'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        <span className="ml-2 text-gray-600">Loading milestone tracker...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <AlertCircle className="w-8 h-8 text-red-500 mr-2" />
        <span className="text-red-600">{error}</span>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Project Milestone Tracker</h2>
        <p className="text-gray-600">Track project progress through 8 development phases</p>
      </div>

      {/* Visual Progress Tracker */}
      <div className="mb-8">
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gray-300"></div>
          
          {/* Phase Items */}
          {Object.entries(phaseDefinitions).map(([phaseId, phaseDef], index) => {
            const phase = phases.find(p => p.id === phaseId)
            const isExpanded = expandedPhase === phaseId
            const phaseOrder = getPhaseOrder(phaseId)
            const currentPhaseOrder = getPhaseOrder(currentPhase)
            const isActive = phaseOrder <= currentPhaseOrder
            const isCurrentPhase = phaseId === currentPhase
            const isLocked = isNextPhaseLocked(phaseId)
            const canApprove = canApproveCurrentPhase(phase)
            
            return (
              <div key={phaseId} className="relative flex items-start mb-6">
                {/* Phase Circle */}
                <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  isCurrentPhase 
                    ? 'border-orange-500 bg-orange-100' 
                    : isActive 
                      ? 'border-green-500 bg-green-100' 
                      : 'border-gray-300 bg-white'
                }`}>
                  {isLocked ? (
                    <Lock className="w-4 h-4 text-gray-400" />
                  ) : (
                    getPhaseStatusIcon(phase?.status)
                  )}
                </div>

                {/* Phase Content */}
                <div className="ml-6 flex-1">
                  <div
                    className={`bg-gray-50 rounded-xl p-4 cursor-pointer transition-all ${
                      isCurrentPhase ? 'ring-2 ring-orange-500 bg-orange-50' : ''
                    } ${isLocked ? 'opacity-60' : ''}`}
                    onClick={() => setExpandedPhase(isExpanded ? null : phaseId)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${phaseDef.bgColor}`}>
                          <phaseDef.icon className={`w-4 h-4 ${phaseDef.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{phaseDef.name}</h3>
                          <p className="text-sm text-gray-600">{phaseDef.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {isLocked && (
                          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                            Locked
                          </span>
                        )}
                        {isCurrentPhase && (
                          <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                            Current
                          </span>
                        )}
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`} />
                      </div>
                    </div>

                    {/* Document Checklist (Expanded) */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-gray-900">Document Checklist</h4>
                          <span className="text-sm text-gray-600">
                            {documents[phaseId]?.length || 0} / {phaseDef.documents.length} uploaded
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          {phaseDef.documents.map((docName, docIndex) => {
                            const docStatus = getDocumentStatus(phaseId, docName)
                            const isUploading = uploadingDoc === `${phaseId}-${docName}`
                            
                            return (
                              <div key={docIndex} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                                <div className="flex items-center space-x-3">
                                  <div className={`w-4 h-4 rounded-full border-2 ${
                                    docStatus === 'uploaded' 
                                      ? 'bg-green-500 border-green-500' 
                                      : 'border-gray-300'
                                  }`}>
                                    {docStatus === 'uploaded' && (
                                      <CheckCircle className="w-3 h-3 text-white" />
                                    )}
                                  </div>
                                  <span className="text-sm font-medium text-gray-900">{docName}</span>
                                </div>
                                
                                <div className="flex items-center space-x-2">
                                  {docStatus === 'uploaded' ? (
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                      Uploaded
                                    </span>
                                  ) : (
                                    <label className="cursor-pointer">
                                      <input
                                        type="file"
                                        className="hidden"
                                        onChange={(e) => {
                                          const file = e.target.files[0]
                                          if (file) handleDocumentUpload(phaseId, docName, file)
                                        }}
                                        disabled={isLocked || isUploading}
                                      />
                                      <button
                                        className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
                                          isLocked || isUploading
                                            ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                                            : 'bg-orange-100 text-orange-700 border-orange-300 hover:bg-orange-200'
                                        }`}
                                        disabled={isLocked || isUploading}
                                      >
                                        {isUploading ? 'Uploading...' : 'Upload'}
                                      </button>
                                    </label>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>

                        {/* Approve Phase Button */}
                        {isCurrentPhase && canApprove && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <button
                              onClick={() => handlePhaseApproval(phaseId)}
                              disabled={approvingPhase === phaseId || !canApproveCurrentPhase(phase)}
                              className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                                approvingPhase === phaseId || !canApproveCurrentPhase(phase)
                                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                  : 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:from-orange-600 hover:to-yellow-600'
                              }`}
                            >
                              {approvingPhase === phaseId ? 'Approving...' : 'Approve Phase'}
                            </button>
                            {!canApproveCurrentPhase(phase) && (
                              <p className="text-xs text-red-600 mt-2">
                                All documents must be uploaded before approving this phase
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default InteractiveMilestoneTracker
