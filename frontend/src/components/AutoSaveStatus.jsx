import React from 'react'

const AutoSaveStatus = ({ status, hasUnsavedChanges }) => {
  if (!hasUnsavedChanges && status === 'idle') return null

  const getStatusConfig = () => {
    switch (status) {
      case 'saving':
        return {
          text: 'Saving...',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          icon: 'spinner'
        }
      case 'saved':
        return {
          text: 'Saved',
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          icon: 'check'
        }
      case 'error':
        return {
          text: 'Save failed',
          color: 'text-red-600',
          bgColor: 'bg-red-100',
          icon: 'error'
        }
      default:
        return {
          text: 'Unsaved changes',
          color: 'text-orange-600',
          bgColor: 'bg-orange-100',
          icon: 'unsaved'
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${config.bgColor} ${config.color}`}>
      {config.icon === 'spinner' && (
        <div className="animate-spin rounded-full h-3 w-3 border-b border-current"></div>
      )}
      {config.icon === 'check' && (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )}
      {config.icon === 'error' && (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      )}
      {config.icon === 'unsaved' && (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      )}
      <span>{config.text}</span>
    </div>
  )
}

export default AutoSaveStatus
