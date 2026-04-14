import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const ProtectedRoute = ({ children, requiredRole = null, allowedPaths = [] }) => {
  const { isAuthenticated, loading, user } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check if user has access to the current path based on JobDesc and Org Chart
  const hasPathAccess = () => {
    const currentPath = location.pathname
    const userEmail = user?.email
    const userRole = user?.role

    // Super Admin has access to all paths
    if (userRole === 'super_admin') {
      return true
    }

    // Masviki Agam (Project Manager) - Specific path access
    if (userEmail === 'masviki.agam@xurya.com') {
      const allowedPaths = [
        '/dashboard',
        '/projects',
        '/profile',
        '/tasks',
        '/team',
        '/reports',
        '/pm/bast',
        '/post-commercial',
        '/government-relations',
        '/es-qhse'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }

    // Government Relations Team - Specific path access
    if (userEmail === 'idan.syahidan@xurya.com' || userEmail === 'elivia.yestiana@xurya.com') {
      const allowedPaths = [
        '/dashboard',
        '/projects',
        '/profile',
        '/tasks',
        '/team',
        '/reports',
        '/government-relations',
        '/es-qhse'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }
    
    // E&S and QHSE Team - Specific path access
    if (userEmail === 'hse@xurya.com' || userEmail === 'quality@xurya.com') {
      const allowedPaths = [
        '/dashboard',
        '/projects',
        '/profile',
        '/tasks',
        '/team',
        '/reports',
        '/es-qhse'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }
    
    // EPC Contractor - External user with limited access
    if (userRole === 'epc_contractor') {
      const allowedPaths = [
        '/dashboard',
        '/profile',
        '/epc-portal'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }
    
    // Vendor/Supplier - External user with limited access
    if (userRole === 'vendor_supplier') {
      const allowedPaths = [
        '/dashboard',
        '/profile',
        '/vendor-portal'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }
    
    // Client/Stakeholder - External user with limited access
    if (userRole === 'client_stakeholder') {
      const allowedPaths = [
        '/dashboard',
        '/profile',
        '/client-portal'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }
    
    // Monika Adriani (Structural Engineer Lead) - Specific path access
    if (userEmail === 'monika.adriani@xurya.com') {
      const allowedPaths = [
        '/dashboard',
        '/projects',
        '/engineering/preliminary-design',
        '/engineering/ded-management',
        '/engineering/structural-analysis',
        '/design',
        '/analysis',
        '/profile',
        '/tasks'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }

    // Iqbal Januari (Supply Chain Manager) - Specific path access
    if (userEmail === 'iqbal.januari@xurya.com') {
      const allowedPaths = [
        '/dashboard',
        '/projects',
        '/scm/purchase-requests',
        '/scm/vendor-management',
        '/scm/inventory',
        '/vendors',
        '/inventory',
        '/orders',
        '/purchase-requests',
        '/profile',
        '/tasks'
      ]
      return allowedPaths.some(path => currentPath.startsWith(path))
    }

    // Role-based default access
    const rolePaths = {
      project_manager: ['/dashboard', '/projects', '/team', '/reports', '/profile', '/tasks'],
      engineering_lead: ['/dashboard', '/projects', '/engineering', '/design', '/analysis', '/profile', '/tasks'],
      scm_manager: ['/dashboard', '/projects', '/scm', '/vendors', '/inventory', '/orders', '/purchase-requests', '/profile', '/tasks'],
      procurement_staff: ['/dashboard', '/projects', '/scm', '/purchase-requests', '/vendors', '/inventory', '/profile', '/tasks']
    }

    const userAllowedPaths = rolePaths[userRole] || ['/dashboard', '/profile']
    return userAllowedPaths.some(path => currentPath.startsWith(path))
  }

  // Check if specific role is required
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/access-denied" state={{ from: location }} replace />
  }

  // Check path access
  if (!hasPathAccess()) {
    return <Navigate to="/access-denied" state={{ from: location }} replace />
  }

  return children
}

// Access Denied Component
export const AccessDenied = () => {
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access this page. This area is restricted based on your role and department.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-500 mb-2">Requested URL:</p>
            <p className="text-sm font-mono text-gray-700 break-all">{from}</p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => window.history.back()}
              className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Go Back
            </button>
            <a
              href="/dashboard"
              className="block w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-lg hover:from-orange-600 hover:to-yellow-600 transition-all text-center"
            >
              Return to Dashboard
            </a>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              If you believe this is an error, please contact your system administrator.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export { ProtectedRoute }
export default ProtectedRoute
