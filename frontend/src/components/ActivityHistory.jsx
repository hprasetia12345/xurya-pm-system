import React, { useState, useEffect } from 'react'
import { 
  Clock, 
  User, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Calendar, 
  Filter,
  Search,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  Activity,
  Settings,
  Edit,
  Trash2,
  Plus,
  ArrowRight
} from 'lucide-react'
import axios from 'axios'

const ActivityHistory = ({ projectId }) => {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [dateRange, setDateRange] = useState('7days')
  const [expandedActivities, setExpandedActivities] = useState(new Set())
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (projectId) {
      fetchActivityHistory()
    }
  }, [projectId, dateRange])

  const fetchActivityHistory = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/projects/${projectId}/activity-history`, {
        params: {
          dateRange: dateRange,
          limit: 100
        }
      })
      
      if (response.data.success) {
        setActivities(response.data.data || getMockActivities())
      }
    } catch (error) {
      console.error('Error fetching activity history:', error)
      setActivities(getMockActivities())
    } finally {
      setLoading(false)
    }
  }

  const getMockActivities = () => {
    return [
      {
        id: 1,
        type: 'status_change',
        action: 'Status Updated',
        description: 'Masviki Agam mengubah status DED menjadi Approved',
        userId: 1,
        userName: 'Masviki Agam',
        userRole: 'project_manager',
        userEmail: 'masviki.agam@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'ded',
        entityId: 1,
        entityName: 'Detailed Engineering Design',
        oldValue: 'Pending Review',
        newValue: 'Approved',
        timestamp: '2025-04-13T14:30:00.000Z',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: {
          documentType: 'DED',
          documentNumber: 'DED-2025-001',
          approvalReason: 'Technical requirements met'
        }
      },
      {
        id: 2,
        type: 'task_assigned',
        action: 'Task Assigned',
        description: 'Masviki Agam menugaskan "Site Survey and Preparation" ke John Doe',
        userId: 1,
        userName: 'Masviki Agam',
        userRole: 'project_manager',
        userEmail: 'masviki.agam@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'task',
        entityId: 1,
        entityName: 'Site Survey and Preparation',
        oldValue: null,
        newValue: 'John Doe',
        timestamp: '2025-04-13T10:15:00.000Z',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: {
          taskId: 1,
          taskPriority: 'high',
          dueDate: '2025-04-20'
        }
      },
      {
        id: 3,
        type: 'document_uploaded',
        action: 'Document Uploaded',
        description: 'Jane Smith mengupload "Foundation Certificate"',
        userId: 2,
        userName: 'Jane Smith',
        userRole: 'engineering_lead',
        userEmail: 'jane.smith@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'document',
        entityId: 2,
        entityName: 'Foundation Certificate',
        oldValue: null,
        newValue: 'foundation_certificate.pdf',
        timestamp: '2025-04-12T16:45:00.000Z',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        metadata: {
          fileSize: '2.5 MB',
          fileType: 'PDF',
          documentCategory: 'certification'
        }
      },
      {
        id: 4,
        type: 'milestone_completed',
        action: 'Milestone Completed',
        description: 'Jane Smith menyelesaikan milestone "Foundation Work"',
        userId: 2,
        userName: 'Jane Smith',
        userRole: 'engineering_lead',
        userEmail: 'jane.smith@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'milestone',
        entityId: 2,
        entityName: 'Foundation Work',
        oldValue: 'in_progress',
        newValue: 'completed',
        timestamp: '2025-04-11T09:30:00.000Z',
        ipAddress: '192.168.1.101',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        metadata: {
          completedDate: '2025-04-11',
          actualProgress: 100,
          plannedProgress: 100
        }
      },
      {
        id: 5,
        type: 'project_phase_change',
        action: 'Project Phase Updated',
        description: 'John Doe mengubah fase proyek dari "Foundation Work" ke "Panel Installation"',
        userId: 3,
        userName: 'John Doe',
        userRole: 'epc_contractor',
        userEmail: 'john.doe@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'project_phase',
        entityId: 3,
        entityName: 'Panel Installation',
        oldValue: 'Foundation Work',
        newValue: 'Panel Installation',
        timestamp: '2025-04-10T14:20:00.000Z',
        ipAddress: '192.168.1.102',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: {
          previousPhase: 'Foundation Work',
          newPhase: 'Panel Installation',
          phaseProgress: 65
        }
      },
      {
        id: 6,
        type: 'comment_added',
        action: 'Comment Added',
        description: 'Mike Johnson menambahkan komentar pada task "Solar Panel Mounting"',
        userId: 4,
        userName: 'Mike Johnson',
        userRole: 'epc_contractor',
        userEmail: 'mike.johnson@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'task',
        entityId: 3,
        entityName: 'Solar Panel Mounting',
        oldValue: null,
        newValue: 'Installation progress updated to 75%. Need additional materials for remaining work.',
        timestamp: '2025-04-09T11:45:00.000Z',
        ipAddress: '192.168.1.103',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: {
          taskId: 3,
          commentType: 'progress_update',
          taskProgress: 75
        }
      },
      {
        id: 7,
        type: 'budget_updated',
        action: 'Budget Updated',
        description: 'Masviki Agam mengupdate anggaran proyek',
        userId: 1,
        userName: 'Masviki Agam',
        userRole: 'project_manager',
        userEmail: 'masviki.agam@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'budget',
        entityId: 1,
        entityName: 'Project Budget',
        oldValue: 'Rp 2,400,000,000',
        newValue: 'Rp 2,500,000,000',
        timestamp: '2025-04-08T13:15:00.000Z',
        ipAddress: '192.168.1.100',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: {
          budgetCategory: 'total_budget',
          changeReason: 'Additional scope added',
          approvalRequired: true
        }
      },
      {
        id: 8,
        type: 'user_login',
        action: 'User Login',
        description: 'Monika Adriani login ke sistem',
        userId: 5,
        userName: 'Monika Adriani',
        userRole: 'engineering_lead',
        userEmail: 'monika.adriani@xurya.com',
        projectId: 1,
        projectName: 'Solar Panel Installation - Jakarta',
        entityType: 'user_session',
        entityId: null,
        entityName: null,
        oldValue: null,
        newValue: 'login',
        timestamp: '2025-04-07T08:00:00.000Z',
        ipAddress: '192.168.1.104',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        metadata: {
          loginTime: '2025-04-07T08:00:00.000Z',
          sessionDuration: '2h 30m'
        }
      }
    ]
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'status_change':
        return <CheckCircle className="w-4 h-4" />
      case 'task_assigned':
        return <User className="w-4 h-4" />
      case 'document_uploaded':
        return <FileText className="w-4 h-4" />
      case 'milestone_completed':
        return <CheckCircle className="w-4 h-4" />
      case 'project_phase_change':
        return <ArrowRight className="w-4 h-4" />
      case 'comment_added':
        return <Activity className="w-4 h-4" />
      case 'budget_updated':
        return <Settings className="w-4 h-4" />
      case 'user_login':
        return <User className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'status_change':
        return 'bg-blue-100 text-blue-600'
      case 'task_assigned':
        return 'bg-green-100 text-green-600'
      case 'document_uploaded':
        return 'bg-purple-100 text-purple-600'
      case 'milestone_completed':
        return 'bg-green-100 text-green-600'
      case 'project_phase_change':
        return 'bg-orange-100 text-orange-600'
      case 'comment_added':
        return 'bg-gray-100 text-gray-600'
      case 'budget_updated':
        return 'bg-red-100 text-red-600'
      case 'user_login':
        return 'bg-gray-100 text-gray-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const formatDateTime = (dateString) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString('id-ID'),
      time: date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    }
  }

  const toggleActivityExpansion = (activityId) => {
    const newExpanded = new Set(expandedActivities)
    if (newExpanded.has(activityId)) {
      newExpanded.delete(activityId)
    } else {
      newExpanded.add(activityId)
    }
    setExpandedActivities(newExpanded)
  }

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.entityName?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = activeFilter === 'all' || activity.type === activeFilter
    
    return matchesSearch && matchesFilter
  })

  const exportActivityHistory = () => {
    const csvContent = [
      ['Timestamp', 'User', 'Action', 'Description', 'Entity', 'Old Value', 'New Value'],
      ...filteredActivities.map(activity => [
        activity.timestamp,
        activity.userName,
        activity.action,
        activity.description,
        activity.entityName || '',
        activity.oldValue || '',
        activity.newValue || ''
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `activity-history-${projectId}-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-lg p-4">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Activity History</h3>
          <p className="text-sm text-gray-500">Track all actions and changes in this project</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
          <button
            onClick={exportActivityHistory}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">All Activities</option>
                <option value="status_change">Status Changes</option>
                <option value="task_assigned">Task Assignments</option>
                <option value="document_uploaded">Document Uploads</option>
                <option value="milestone_completed">Milestone Completions</option>
                <option value="project_phase_change">Phase Changes</option>
                <option value="comment_added">Comments</option>
                <option value="budget_updated">Budget Updates</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="1day">Last 24 Hours</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
                <option value="all">All Time</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Activities List */}
      <div className="space-y-4">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No activities found</p>
          </div>
        ) : (
          filteredActivities.map((activity) => {
            const { date, time } = formatDateTime(activity.timestamp)
            const isExpanded = expandedActivities.has(activity.id)
            
            return (
              <div
                key={activity.id}
                className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.action}
                          </p>
                          <span className="text-xs text-gray-500">
                            by {activity.userName}
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2">
                          {activity.description}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{date}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{time}</span>
                          </span>
                          {activity.entityName && (
                            <span className="flex items-center space-x-1">
                              <FileText className="w-3 h-3" />
                              <span>{activity.entityName}</span>
                            </span>
                          )}
                        </div>
                        
                        {/* Value Changes */}
                        {(activity.oldValue !== null || activity.newValue !== null) && (
                          <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                            {activity.oldValue !== null && (
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-red-600">From:</span>
                                <span className="text-gray-700">{activity.oldValue}</span>
                              </div>
                            )}
                            {activity.newValue !== null && (
                              <div className="flex items-center space-x-2">
                                <span className="text-green-600">To:</span>
                                <span className="text-gray-700">{activity.newValue}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-1 ml-2">
                        <button
                          onClick={() => toggleActivityExpansion(activity.id)}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Toggle details"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    
                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div>
                            <p className="font-medium text-gray-700 mb-1">User Details</p>
                            <p className="text-gray-600">{activity.userName} ({activity.userRole})</p>
                            <p className="text-gray-500">{activity.userEmail}</p>
                          </div>
                          
                          <div>
                            <p className="font-medium text-gray-700 mb-1">Technical Details</p>
                            <p className="text-gray-600">IP: {activity.ipAddress}</p>
                            <p className="text-gray-500">Type: {activity.type}</p>
                          </div>
                          
                          {activity.metadata && Object.keys(activity.metadata).length > 0 && (
                            <div className="md:col-span-2">
                              <p className="font-medium text-gray-700 mb-1">Additional Information</p>
                              <div className="space-y-1">
                                {Object.entries(activity.metadata).map(([key, value]) => (
                                  <div key={key} className="flex items-center space-x-2">
                                    <span className="text-gray-600 capitalize">{key.replace(/_/g, ' ')}:</span>
                                    <span className="text-gray-500">{String(value)}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
      
      {/* Load More */}
      {filteredActivities.length > 0 && activities.length > filteredActivities.length && (
        <div className="mt-6 text-center">
          <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
            Load More Activities
          </button>
        </div>
      )}
    </div>
  )
}

export default ActivityHistory
