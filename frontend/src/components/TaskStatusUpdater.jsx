import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Square, 
  MessageSquare,
  MoreVertical,
  Edit,
  Trash2
} from 'lucide-react'
import axios from 'axios'

const TaskStatusUpdater = ({ task, onTaskUpdate, showActions = true }) => {
  const { user } = useAuth()
  const [isUpdating, setIsUpdating] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [comments, setComments] = useState([])
  const [isAddingComment, setIsAddingComment] = useState(false)

  const statusConfig = {
    todo: {
      label: 'To Do',
      icon: Square,
      color: 'bg-gray-100 text-gray-700 border-gray-300',
      nextStatus: 'in_progress'
    },
    in_progress: {
      label: 'In Progress',
      icon: Clock,
      color: 'bg-blue-100 text-blue-700 border-blue-300',
      nextStatus: 'done'
    },
    done: {
      label: 'Done',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-700 border-green-300',
      nextStatus: null
    },
    cancelled: {
      label: 'Cancelled',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-700 border-red-300',
      nextStatus: null
    }
  }

  const currentStatus = statusConfig[task.status] || statusConfig.todo

  const handleStatusChange = async (newStatus) => {
    if (!newStatus || isUpdating) return

    setIsUpdating(true)
    try {
      const response = await axios.put(`/api/tasks/${task.id}/status`, {
        status: newStatus,
        notes: `Status updated by ${user.first_name} ${user.last_name}`
      })

      if (response.data.success) {
        onTaskUpdate && onTaskUpdate(response.data.data)
      }
    } catch (error) {
      console.error('Error updating task status:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleAddComment = async () => {
    if (!newComment.trim() || isAddingComment) return

    setIsAddingComment(true)
    try {
      const response = await axios.post(`/api/tasks/${task.id}/comments`, {
        comment: newComment.trim()
      })

      if (response.data.success) {
        setComments(prev => [response.data.data, ...prev])
        setNewComment('')
      }
    } catch (error) {
      console.error('Error adding comment:', error)
    } finally {
      setIsAddingComment(false)
    }
  }

  const loadComments = async () => {
    try {
      const response = await axios.get(`/api/tasks/${task.id}`)
      if (response.data.success) {
        setComments(response.data.data.comments || [])
      }
    } catch (error) {
      console.error('Error loading comments:', error)
    }
  }

  useEffect(() => {
    if (showComments) {
      loadComments()
    }
  }, [showComments])

  const canUpdateStatus = () => {
    if (user.role === 'super_admin') return true
    if (user.role === 'project_manager') return true
    if (task.assignee_id === user.id) return true
    return false
  }

  const getNextStatusButton = () => {
    const nextStatus = currentStatus.nextStatus
    if (!nextStatus || !canUpdateStatus()) return null

    const nextConfig = statusConfig[nextStatus]
    const Icon = nextConfig.icon

    return (
      <button
        onClick={() => handleStatusChange(nextStatus)}
        disabled={isUpdating}
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all duration-200 ${
          isUpdating 
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:shadow-md active:scale-95'
        } ${nextConfig.color}`}
      >
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">
          {isUpdating ? 'Updating...' : `Mark as ${nextConfig.label}`}
        </span>
      </button>
    )
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{task.task_name}</h4>
          <p className="text-sm text-gray-600 mb-2">{task.description}</p>
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>
            {task.assignee_first_name && (
              <span>Assigned to: {task.assignee_first_name} {task.assignee_last_name}</span>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border ${currentStatus.color}`}>
            <currentStatus.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{currentStatus.label}</span>
          </div>
          
          {showActions && (
            <div className="relative">
              <button className="p-1 text-gray-400 hover:text-gray-600">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && canUpdateStatus() && (
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            {getNextStatusButton()}
            
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-medium">
                {comments.length > 0 ? `${comments.length} Comments` : 'Add Comment'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          {/* Add Comment */}
          {canUpdateStatus() && (
            <div className="flex space-x-2 mb-4">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                disabled={isAddingComment}
              />
              <button
                onClick={handleAddComment}
                disabled={isAddingComment || !newComment.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
              >
                {isAddingComment ? 'Adding...' : 'Post'}
              </button>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {comments.length === 0 ? (
              <p className="text-center text-gray-500 text-sm py-4">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-blue-600">
                      {comment.first_name?.[0] || 'U'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {comment.first_name} {comment.last_name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{comment.comment}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskStatusUpdater
