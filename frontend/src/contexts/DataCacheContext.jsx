import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import axios from 'axios'

// Cache state reducer
const cacheReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: { ...state.loading, [action.key]: action.payload }
      }
    
    case 'SET_DATA':
      return {
        ...state,
        data: { ...state.data, [action.key]: action.payload },
        lastUpdated: { ...state.lastUpdated, [action.key]: Date.now() },
        loading: { ...state.loading, [action.key]: false },
        error: { ...state.error, [action.key]: null }
      }
    
    case 'SET_ERROR':
      return {
        ...state,
        error: { ...state.error, [action.key]: action.payload },
        loading: { ...state.loading, [action.key]: false }
      }
    
    case 'INVALIDATE_CACHE':
      return {
        ...state,
        data: { ...state.data, [action.key]: null },
        lastUpdated: { ...state.lastUpdated, [action.key]: null }
      }
    
    case 'INVALIDATE_ALL_CACHE':
      return {
        ...state,
        data: {},
        lastUpdated: {}
      }
    
    case 'UPDATE_CACHE_ITEM':
      return {
        ...state,
        data: {
          ...state.data,
          [action.key]: state.data[action.key] 
            ? Array.isArray(state.data[action.key])
              ? state.data[action.key].map(item => 
                  item.id === action.payload.id ? action.payload : item
                )
              : { ...state.data[action.key], ...action.payload }
            : action.payload
        },
        lastUpdated: { ...state.lastUpdated, [action.key]: Date.now() }
      }
    
    case 'ADD_CACHE_ITEM':
      return {
        ...state,
        data: {
          ...state.data,
          [action.key]: state.data[action.key]
            ? Array.isArray(state.data[action.key])
              ? [...state.data[action.key], action.payload]
              : { ...state.data[action.key], ...action.payload }
            : Array.isArray(action.payload) ? action.payload : [action.payload]
        },
        lastUpdated: { ...state.lastUpdated, [action.key]: Date.now() }
      }
    
    case 'REMOVE_CACHE_ITEM':
      return {
        ...state,
        data: {
          ...state.data,
          [action.key]: state.data[action.key]
            ? Array.isArray(state.data[action.key])
              ? state.data[action.key].filter(item => item.id !== action.payload)
              : (() => {
                  const newData = { ...state.data[action.key] }
                  delete newData[action.payload]
                  return newData
                })()
            : state.data[action.key]
        },
        lastUpdated: { ...state.lastUpdated, [action.key]: Date.now() }
      }
    
    default:
      return state
  }
}

// Create context
const DataCacheContext = createContext()

// Cache configuration
const CACHE_CONFIG = {
  // Cache TTL in milliseconds (5 minutes for most data)
  DEFAULT_TTL: 5 * 60 * 1000,
  
  // Different TTL for different data types
  TTL: {
    projects: 10 * 60 * 1000,        // 10 minutes
    users: 30 * 60 * 1000,           // 30 minutes
    tasks: 5 * 60 * 1000,            // 5 minutes
    dashboard: 2 * 60 * 1000,        // 2 minutes
    notifications: 30 * 1000,       // 30 seconds
    reports: 15 * 60 * 1000,         // 15 minutes
    vendors: 20 * 60 * 1000,         // 20 minutes
    inventory: 10 * 60 * 1000,       // 10 minutes
    bast: 15 * 60 * 1000,            // 15 minutes
    postCommercial: 8 * 60 * 1000,  // 8 minutes
    maintenance: 12 * 60 * 1000     // 12 minutes
  }
}

// Provider component
export const DataCacheProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cacheReducer, {
    data: {},
    loading: {},
    error: {},
    lastUpdated: {}
  })

  // Check if cache is valid
  const isCacheValid = useCallback((key) => {
    const lastUpdated = state.lastUpdated[key]
    if (!lastUpdated) return false
    
    const ttl = CACHE_CONFIG.TTL[key] || CACHE_CONFIG.DEFAULT_TTL
    return Date.now() - lastUpdated < ttl
  }, [state.lastUpdated])

  // Generic data fetcher with caching
  const fetchData = useCallback(async (key, fetchFunction, options = {}) => {
    const { forceRefresh = false, ...fetchOptions } = options
    
    // Check if we have valid cached data
    if (!forceRefresh && isCacheValid(key) && state.data[key]) {
      return state.data[key]
    }

    // Set loading state
    dispatch({ type: 'SET_LOADING', key, payload: true })

    try {
      const response = await fetchFunction(fetchOptions)
      const data = response.data?.data || response.data || response
      
      // Cache the data
      dispatch({ type: 'SET_DATA', key, payload: data })
      
      return data
    } catch (error) {
      dispatch({ type: 'SET_ERROR', key, payload: error.message })
      throw error
    }
  }, [isCacheValid, state.data])

  // Specific data fetchers
  const fetchProjects = useCallback(async (options = {}) => {
    return fetchData('projects', async () => {
      const response = await axios.get('/data/projects')
      return response
    }, options)
  }, [fetchData])

  const fetchUsers = useCallback(async (options = {}) => {
    return fetchData('users', async () => {
      const response = await axios.get('/admin/users')
      return response
    }, options)
  }, [fetchData])

  const fetchTasks = useCallback(async (options = {}) => {
    return fetchData('tasks', async () => {
      const response = await axios.get('/data/tasks')
      return response
    }, options)
  }, [fetchData])

  const fetchDashboard = useCallback(async (options = {}) => {
    return fetchData('dashboard', async () => {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      let endpoint = '/data/dashboard'
      
      if (user.role === 'project_manager') {
        endpoint = '/data/dashboard/project-manager'
      } else if (user.role === 'engineering_lead') {
        endpoint = '/data/dashboard/engineering'
      } else if (user.role === 'scm_manager') {
        endpoint = '/data/dashboard/scm'
      } else if (user.role === 'super_admin') {
        endpoint = '/data/dashboard/admin'
      }
      
      const response = await axios.get(endpoint)
      return response
    }, options)
  }, [fetchData])

  const fetchNotifications = useCallback(async (options = {}) => {
    return fetchData('notifications', async () => {
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      const response = await axios.get(`/notifications/user/${user.id}`)
      return response
    }, options)
  }, [fetchData])

  const fetchVendors = useCallback(async (options = {}) => {
    return fetchData('vendors', async () => {
      const response = await axios.get('/scm/vendors')
      return response
    }, options)
  }, [fetchData])

  const fetchInventory = useCallback(async (options = {}) => {
    return fetchData('inventory', async () => {
      const response = await axios.get('/scm/materials')
      return response
    }, options)
  }, [fetchData])

  const fetchReports = useCallback(async (options = {}) => {
    return fetchData('reports', async () => {
      const response = await axios.get('/reports/overview')
      return response
    }, options)
  }, [fetchData])

  const fetchBAST = useCallback(async (options = {}) => {
    return fetchData('bast', async () => {
      const response = await axios.get('/scm/bast-management')
      return response
    }, options)
  }, [fetchData])

  const fetchPostCommercial = useCallback(async (options = {}) => {
    return fetchData('postCommercial', async () => {
      const response = await axios.get('/post-commercial/projects')
      return response
    }, options)
  }, [fetchData])

  const fetchMaintenance = useCallback(async (options = {}) => {
    return fetchData('maintenance', async () => {
      const response = await axios.get('/post-commercial/maintenance-schedule')
      return response
    }, options)
  }, [fetchData])

  // Cache management functions
  const invalidateCache = useCallback((key) => {
    dispatch({ type: 'INVALIDATE_CACHE', key })
  }, [])

  const invalidateAllCache = useCallback(() => {
    dispatch({ type: 'INVALIDATE_ALL_CACHE' })
  }, [])

  const updateCacheItem = useCallback((key, item) => {
    dispatch({ type: 'UPDATE_CACHE_ITEM', key, payload: item })
  }, [])

  const addCacheItem = useCallback((key, item) => {
    dispatch({ type: 'ADD_CACHE_ITEM', key, payload: item })
  }, [])

  const removeCacheItem = useCallback((key, itemId) => {
    dispatch({ type: 'REMOVE_CACHE_ITEM', key, payload: itemId })
  }, [])

  // Prefetch common data
  const prefetchData = useCallback(async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    
    // Prefetch based on user role
    const prefetchPromises = []
    
    // Always prefetch dashboard
    prefetchPromises.push(fetchDashboard({ silent: true }))
    
    // Prefetch user-specific data
    if (user.role === 'project_manager' || user.role === 'super_admin') {
      prefetchPromises.push(fetchProjects({ silent: true }))
      prefetchPromises.push(fetchBAST({ silent: true }))
      prefetchPromises.push(fetchPostCommercial({ silent: true }))
    }
    
    if (user.role === 'super_admin') {
      prefetchPromises.push(fetchUsers({ silent: true }))
    }
    
    if (user.role === 'scm_manager' || user.role === 'super_admin') {
      prefetchPromises.push(fetchVendors({ silent: true }))
      prefetchPromises.push(fetchInventory({ silent: true }))
    }
    
    try {
      await Promise.allSettled(prefetchPromises)
    } catch (error) {
      console.warn('Prefetch failed:', error)
    }
  }, [fetchDashboard, fetchProjects, fetchUsers, fetchBAST, fetchPostCommercial, fetchVendors, fetchInventory])

  // Auto-refresh notifications (they change frequently)
  useEffect(() => {
    const interval = setInterval(() => {
      if (isCacheValid('notifications')) {
        // Force refresh notifications
        fetchNotifications({ forceRefresh: true, silent: true }).catch(() => {
          // Silent fail for background refresh
        })
      }
    }, CACHE_CONFIG.TTL.notifications)

    return () => clearInterval(interval)
  }, [fetchNotifications, isCacheValid])

  const value = {
    // State
    data: state.data,
    loading: state.loading,
    error: state.error,
    lastUpdated: state.lastUpdated,
    
    // Generic fetcher
    fetchData,
    
    // Specific fetchers
    fetchProjects,
    fetchUsers,
    fetchTasks,
    fetchDashboard,
    fetchNotifications,
    fetchVendors,
    fetchInventory,
    fetchReports,
    fetchBAST,
    fetchPostCommercial,
    fetchMaintenance,
    
    // Cache management
    invalidateCache,
    invalidateAllCache,
    updateCacheItem,
    addCacheItem,
    removeCacheItem,
    
    // Utilities
    isCacheValid,
    prefetchData
  }

  return (
    <DataCacheContext.Provider value={value}>
      {children}
    </DataCacheContext.Provider>
  )
}

// Hook for using the cache
export const useDataCache = () => {
  const context = useContext(DataCacheContext)
  if (!context) {
    throw new Error('useDataCache must be used within a DataCacheProvider')
  }
  return context
}

// Custom hooks for specific data types
export const useProjects = (options = {}) => {
  const { fetchProjects, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchProjects(options)
  }, [fetchProjects, options.forceRefresh])
  
  return {
    projects: data.projects || [],
    loading: loading.projects,
    error: error.projects,
    refetch: () => fetchProjects({ forceRefresh: true })
  }
}

export const useUsers = (options = {}) => {
  const { fetchUsers, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchUsers(options)
  }, [fetchUsers, options.forceRefresh])
  
  return {
    users: data.users || [],
    loading: loading.users,
    error: error.users,
    refetch: () => fetchUsers({ forceRefresh: true })
  }
}

export const useTasks = (options = {}) => {
  const { fetchTasks, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchTasks(options)
  }, [fetchTasks, options.forceRefresh])
  
  return {
    tasks: data.tasks?.tasks || [],
    pagination: data.tasks?.pagination || {},
    loading: loading.tasks,
    error: error.tasks,
    refetch: () => fetchTasks({ forceRefresh: true })
  }
}

export const useDashboard = (options = {}) => {
  const { fetchDashboard, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchDashboard(options)
  }, [fetchDashboard, options.forceRefresh])
  
  return {
    dashboardData: data.dashboard,
    loading: loading.dashboard,
    error: error.dashboard,
    refetch: () => fetchDashboard({ forceRefresh: true })
  }
}

export const useNotifications = (options = {}) => {
  const { fetchNotifications, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchNotifications(options)
  }, [fetchNotifications, options.forceRefresh])
  
  return {
    notifications: data.notifications || [],
    loading: loading.notifications,
    error: error.notifications,
    refetch: () => fetchNotifications({ forceRefresh: true })
  }
}

export const useVendors = (options = {}) => {
  const { fetchVendors, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchVendors(options)
  }, [fetchVendors, options.forceRefresh])
  
  return {
    vendors: data.vendors || [],
    loading: loading.vendors,
    error: error.vendors,
    refetch: () => fetchVendors({ forceRefresh: true })
  }
}

export const useInventory = (options = {}) => {
  const { fetchInventory, data, loading, error } = useDataCache()
  
  useEffect(() => {
    fetchInventory(options)
  }, [fetchInventory, options.forceRefresh])
  
  return {
    materials: data.inventory || [],
    loading: loading.inventory,
    error: error.inventory,
    refetch: () => fetchInventory({ forceRefresh: true })
  }
}

export default DataCacheContext
