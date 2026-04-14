import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Bell, 
  X, 
  Check, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  FileText, 
  User, 
  Calendar, 
  Clock,
  Eye,
  EyeOff,
  Settings,
  Trash2,
  Filter,
  Search
} from 'lucide-react'
import axios from 'axios'

const NotificationCenter = () => {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const dropdownRef = useRef(null)

  useEffect(() => {
    fetchNotifications()
    
    // Set up polling for real-time updates
    const interval = setInterval(fetchNotifications, 30000) // Poll every 30 seconds
    
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    
    return () => {
      clearInterval(interval)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const fetchNotifications = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/notifications', {
        params: {
          userId: user?.id,
          limit: 50,
          unreadOnly: false
        }
      })
      
      if (response.data.success) {
        setNotifications(response.data.data || [])
        setUnreadCount(response.data.data?.filter(n => !n.read).length || 0)
      }
    } catch (error) {
      console.error('Error fetching notifications:', error)
      // Use mock data if API fails
      setNotifications(getMockNotifications())
      setUnreadCount(getMockNotifications().filter(n => !n.read).length)
    } finally {
      setLoading(false)
    }
  }

  const getMockNotifications = () => {
    return [
      {
        id: 1,
        type: 'task_assigned',
        title: 'New Task Assigned',
        message: 'You have been assigned to "Site Survey and Preparation" task for Solar Panel Installation - Jakarta',
        userId: user?.id,
        projectId: 1,
        taskId: 1,
        read: false,
        createdAt: '2025-04-13T10:30:00.000Z',
        priority: 'high',
        actionUrl: '/projects/1',
        metadata: {
          assignedBy: 'Masviki Agam',
          taskName: 'Site Survey and Preparation',
          projectName: 'Solar Panel Installation - Jakarta'
        }
      },
      {
        id: 2,
        type: 'document_approval',
        title: 'Document Approval Required',
        message: 'Foundation Certificate document requires your approval for Solar Panel Installation - Jakarta',
        userId: user?.id,
        projectId: 1,
        documentId: 2,
        read: false,
        createdAt: '2025-04-13T09:15:00.000Z',
        priority: 'medium',
        actionUrl: '/projects/1/documents',
        metadata: {
          documentName: 'Foundation Certificate',
          uploadedBy: 'Jane Smith',
          projectName: 'Solar Panel Installation - Jakarta'
        }
      },
      {
        id: 3,
        type: 'project_phase_change',
        title: 'Project Phase Updated',
        message: 'Solar Panel Installation - Jakarta has moved to "Panel Installation" phase',
        userId: user?.id,
        projectId: 1,
        read: true,
        createdAt: '2025-04-12T14:20:00.000Z',
        priority: 'low',
        actionUrl: '/projects/1',
        metadata: {
          previousPhase: 'Foundation Work',
          newPhase: 'Panel Installation',
          projectName: 'Solar Panel Installation - Jakarta',
          updatedBy: 'John Doe'
        }
      },
      {
        id: 4,
        type: 'milestone_completed',
        title: 'Milestone Completed',
        message: 'Foundation Work milestone has been completed for Solar Panel Installation - Jakarta',
        userId: user?.id,
        projectId: 1,
        milestoneId: 2,
        read: true,
        createdAt: '2025-04-11T16:45:00.000Z',
        priority: 'medium',
        actionUrl: '/projects/1/milestones',
        metadata: {
          milestoneName: 'Foundation Work',
          completedBy: 'Jane Smith',
          projectName: 'Solar Panel Installation - Jakarta'
        }
      },
      {
        id: 5,
        type: 'system_update',
        title: 'System Update',
        message: 'New EPC Portal features have been added to the system',
        userId: user?.id,
        read: true,
        createdAt: '2025-04-10T11:00:00.000Z',
        priority: 'low',
        actionUrl: '/dashboard',
        metadata: {
          updateType: 'feature_release',
          version: 'v2.1.0'
        }
      }
    ]
  }

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(`/api/notifications/${notificationId}/read`)
      
      setNotifications(prev => 
        prev.map(n => 
          n.id === notificationId ? { ...n, read: true } : n
        )
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Error marking notification as read:', error)
      // Optimistic update
      setNotifications(prev => 
        prev.map(n => 
          n.id === notificationId ? { ...n, read: true } : n
        )
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    }
  }

  const markAllAsRead = async () => {
    try {
      await axios.put('/api/notifications/mark-all-read', {
        userId: user?.id
      })
      
      setNotifications(prev => 
        prev.map(n => ({ ...n, read: true }))
      )
      setUnreadCount(0)
    } catch (error) {
      console.error('Error marking all notifications as read:', error)
      // Optimistic update
      setNotifications(prev => 
        prev.map(n => ({ ...n, read: true }))
      )
      setUnreadCount(0)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(`/api/notifications/${notificationId}`)
      
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      const deletedNotification = notifications.find(n => n.id === notificationId)
      if (deletedNotification && !deletedNotification.read) {
        setUnreadCount(prev => Math.max(0, prev - 1))
      }
    } catch (error) {
      console.error('Error deleting notification:', error)
      // Optimistic update
      const deletedNotification = notifications.find(n => n.id === notificationId)
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      if (deletedNotification && !deletedNotification.read) {
        setUnreadCount(prev => Math.max(0, prev - 1))
      }
    }
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task_assigned':
        return <User className="w-4 h-4" />
      case 'document_approval':
        return <FileText className="w-4 h-4" />
      case 'project_phase_change':
        return <Calendar className="w-4 h-4" />
      case 'milestone_completed':
        return <CheckCircle className="w-4 h-4" />
      case 'system_update':
        return <Info className="w-4 h-4" />
      default:
        return <Bell className="w-4 h-4" />
    }
  }

  const getNotificationColor = (type, priority, read) => {
    if (read) return 'bg-gray-100 text-gray-600'
    
    if (priority === 'high') return 'bg-red-100 text-red-600'
    if (priority === 'medium') return 'bg-orange-100 text-orange-600'
    
    // Xurya orange for unread notifications
    return 'bg-orange-100 text-orange-600'
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-orange-500'
      case 'low': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now - date) / 60000)
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`
    return `${Math.floor(diffInMinutes / 1440)} days ago`
  }

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = activeFilter === 'all' ||
                         (activeFilter === 'unread' && !notification.read) ||
                         (activeFilter === 'read' && notification.read) ||
                         (activeFilter === 'high' && notification.priority === 'high')
    
    return matchesSearch && matchesFilter
  })

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id)
    }
    
    // Navigate to action URL if exists
    if (notification.actionUrl) {
      window.location.href = notification.actionUrl
    }
    
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Icon with Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-96 overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Search and Filter */}
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
              </div>
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
                <option value="high">High Priority</option>
              </select>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-64 overflow-y-auto">
            {loading ? (
              <div className="p-4 text-center text-gray-500">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-2"></div>
                Loading notifications...
              </div>
            ) : filteredNotifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                No notifications found
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      !notification.read ? 'bg-orange-50' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${getNotificationColor(notification.type, notification.priority, notification.read)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                              {notification.title}
                            </p>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center space-x-2 mt-2">
                              <span className="text-xs text-gray-400">
                                {formatTimeAgo(notification.createdAt)}
                              </span>
                              {notification.priority === 'high' && (
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-1 ml-2">
                            {!notification.read && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  markAsRead(notification.id)
                                }}
                                className="p-1 text-orange-600 hover:text-orange-700"
                                title="Mark as read"
                              >
                                <Eye className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteNotification(notification.id)
                              }}
                              className="p-1 text-gray-400 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-3 border-t border-gray-200">
              <button
                onClick={() => window.location.href = '/notifications'}
                className="w-full text-center text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                View All Notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default NotificationCenter
