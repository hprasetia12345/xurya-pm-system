import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Folder, Plus, Search, Filter, Calendar, DollarSign, MapPin, ArrowLeft, Eye, Edit, Trash2,
  Zap, Battery, Building, Users, ChevronDown, ChevronRight, Download, RefreshCw,
  AlertCircle, CheckCircle, Clock, TrendingUp, BarChart3, ArrowUp, ArrowDown
} from 'lucide-react'
import InteractiveMilestoneTracker from '../components/InteractiveMilestoneTracker'
import axios from 'axios'

const Projects = () => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({})
  const [selectedProject, setSelectedProject] = useState(null)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'detail'
  const [projectPhases, setProjectPhases] = useState([])
  const [sortBy, setSortBy] = useState('project_name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [refreshing, setRefreshing] = useState(false)

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300) // 300ms debounce

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Memoized filtered projects for instant client-side filtering
  const filteredProjects = useMemo(() => {
    let filtered = projects

    // Client-side search filtering
    if (debouncedSearchTerm) {
      const searchLower = debouncedSearchTerm.toLowerCase()
      filtered = filtered.filter(project => 
        project.project_name?.toLowerCase().includes(searchLower) ||
        project.customer?.toLowerCase().includes(searchLower) ||
        project.location?.toLowerCase().includes(searchLower) ||
        project.phase?.toLowerCase().includes(searchLower)
      )
    }

    // Status filtering
    if (statusFilter) {
      filtered = filtered.filter(project => project.status === statusFilter)
    }

    // Sorting
    filtered.sort((a, b) => {
      let aValue = a[sortBy] || ''
      let bValue = b[sortBy] || ''
      
      if (sortBy === 'capacity_kw') {
        aValue = parseFloat(aValue) || 0
        bValue = parseFloat(bValue) || 0
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    return filtered
  }, [projects, debouncedSearchTerm, statusFilter, sortBy, sortOrder])

  useEffect(() => {
    fetchProjects()
  }, [page]) // Only fetch when page changes, not on search

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/data/projects?page=${page}`)
      setProjects(response.data.data.projects || [])
      setPagination(response.data.data.pagination || {})
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchProjects()
    setRefreshing(false)
  }

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('asc')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200'
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'delayed': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getPhaseColor = (phase) => {
    const phaseColors = {
      'Sales Lead': 'bg-purple-100 text-purple-800',
      'Sales Pitch': 'bg-indigo-100 text-indigo-800',
      'Feasibility Study': 'bg-blue-100 text-blue-800',
      'Negotiation': 'bg-orange-100 text-orange-800',
      'Due Diligence': 'bg-red-100 text-red-800',
      'DED': 'bg-yellow-100 text-yellow-800',
      'Construction': 'bg-green-100 text-green-800',
      'Commercial': 'bg-teal-100 text-teal-800'
    }
    return phaseColors[phase] || 'bg-gray-100 text-gray-800'
  }

  const handleDeleteProject = async (projectId) => {
    if (!confirm('Are you sure you want to delete this project?')) {
      return
    }

    try {
      await axios.delete(`/data/projects/${projectId}`)
      fetchProjects()
    } catch (error) {
      console.error('Error deleting project:', error)
    }
  }

  const handleViewProject = async (project) => {
    try {
      setLoading(true)
      
      // Fetch project phases
      const phasesResponse = await axios.get(`/project-phases/projects/${project.id}/phases`)
      if (phasesResponse.data.success) {
        setProjectPhases(phasesResponse.data.data)
      }
      
      setSelectedProject(project)
      setViewMode('detail')
    } catch (error) {
      console.error('Error fetching project details:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBackToList = () => {
    setSelectedProject(null)
    setViewMode('list')
    setProjectPhases([])
  }

  const handlePhaseUpdate = (newPhase) => {
    setSelectedProject(prev => ({ ...prev, phase: newPhase }))
    fetchProjects() // Refresh the list
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    setPage(1)
  }

  const handleStatusFilter = (e) => {
    setStatusFilter(e.target.value)
    setPage(1)
  }

  if (loading && viewMode === 'list') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    )
  }

  // Project Detail View
  if (viewMode === 'detail' && selectedProject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleBackToList}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Projects</span>
            </button>
            
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {selectedProject.project_name}
                  </h1>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {selectedProject.location}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      {selectedProject.capacity_kw} kW
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {selectedProject.customer}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Milestone Tracker */}
          <InteractiveMilestoneTracker 
            projectId={selectedProject.id}
            currentPhase={selectedProject.phase || 'sales_lead'}
            onPhaseUpdate={handlePhaseUpdate}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Modern Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <Zap className="h-8 w-8 text-orange-500" />
                <h1 className="text-3xl font-bold text-gray-900">Database Proyek</h1>
              </div>
              <p className="text-gray-600">Kelola proyek energi surya Anda dengan efisien</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-yellow-600 flex items-center space-x-2 transition-all">
                <Plus className="w-5 h-5" />
                <span>Proyek Baru</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modern Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari nama proyek, customer, lokasi, atau fase..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                />
              </div>
            </div>
            <div className="lg:w-48">
              <select
                value={statusFilter}
                onChange={handleStatusFilter}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              >
                <option value="">Semua Status</option>
                <option value="active">Aktif</option>
                <option value="completed">Selesai</option>
                <option value="pending">Pending</option>
                <option value="delayed">Tertunda</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interactive Projects Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Daftar Proyek</h2>
              <div className="text-sm text-gray-600">
                Menampilkan {filteredProjects.length} proyek
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('project_name')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Nama Proyek</span>
                        {sortBy === 'project_name' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('customer')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Customer</span>
                        {sortBy === 'customer' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('location')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Lokasi</span>
                        {sortBy === 'location' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('capacity_kw')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Kapasitas (kWp)</span>
                        {sortBy === 'capacity_kw' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('phase')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Fase Aktif</span>
                        {sortBy === 'phase' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">
                      <button 
                        onClick={() => handleSort('status')}
                        className="flex items-center space-x-1 hover:text-orange-600 transition-colors"
                      >
                        <span>Status</span>
                        {sortBy === 'status' && (
                          sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
                        )}
                      </button>
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-900">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProjects.map((project, index) => (
                    <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
                            <Zap className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{project.project_name}</div>
                            <div className="text-xs text-gray-500">ID: {project.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{project.customer}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900">{project.location}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Battery className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900">{project.capacity_kw || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-lg ${getPhaseColor(project.phase)}`}>
                          {project.phase || 'N/A'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-lg border ${getStatusColor(project.status)}`}>
                          {project.status || 'N/A'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center space-x-2">
                          <button 
                            onClick={() => handleViewProject(project)}
                            className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredProjects.length === 0 && !loading && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Folder className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada proyek ditemukan</h3>
                <p className="text-gray-600">Coba ubah filter atau kata kunci pencarian</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects
