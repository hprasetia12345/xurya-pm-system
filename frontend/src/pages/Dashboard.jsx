import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Users, FolderOpen, CheckCircle, Clock, AlertTriangle, TrendingUp,
  Folder, Calendar, DollarSign, Activity, Settings, Zap, Target,
  Award, Flag, ChevronRight, ArrowUp, ArrowDown, MoreVertical, Bell, FileText,
  Sun, Battery, Briefcase, AlertCircle, TrendingDown, Eye, Edit, Plus
} from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { DashboardCardsSkeleton, TableSkeleton, CardSkeleton } from '../components/LoadingSkeleton'
import { 
  AnimatedBarChart, 
  AnimatedLineChart, 
  AnimatedPieChart, 
  AnimatedAreaChart,
  KPIChartCard,
  ProjectProgressChart,
  TaskDistributionChart,
  PerformanceMetricsChart
} from '../components/EnhancedCharts'
import { AnimatedCard, AnimatedContainer, AnimatedFadeIn } from '../components/AnimatedTransition'
import EmptyState from '../components/EmptyState'
import axios from 'axios'

const Dashboard = () => {
  const { user, menu, permissions } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedTimeRange, setSelectedTimeRange] = useState('week')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch different dashboard data based on user role
      let endpoint = '/data/dashboard'
      if (user?.role === 'project_manager') {
        endpoint = '/data/dashboard/project-manager'
      } else if (user?.role === 'engineering_lead') {
        endpoint = '/data/dashboard/engineering'
      } else if (user?.role === 'scm_manager') {
        endpoint = '/data/dashboard/scm'
      } else if (user?.role === 'super_admin') {
        endpoint = '/data/dashboard/admin'
      }
      
      const response = await axios.get(endpoint)
      setDashboardData(response.data.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setError('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
        <Sidebar />
        <div className="flex-1 lg:ml-64">
          <div className="p-6">
            <DashboardCardsSkeleton />
            <div className="mt-6">
              <CardSkeleton count={2} />
            </div>
            <div className="mt-6">
              <TableSkeleton rows={5} columns={4} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const stats = dashboardData || {}

  // Sample recent projects data
  const recentProjects = [
    {
      id: 1,
      name: 'Solar Panel Installation - Jakarta',
      phase: 'Due Diligence',
      status: 'active',
      progress: 65,
      deadline: '2024-04-20',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Wind Farm Project - Surabaya',
      phase: 'Construction',
      status: 'active',
      progress: 80,
      deadline: '2024-05-15',
      priority: 'medium'
    },
    {
      id: 3,
      name: 'Battery Storage System - Bandung',
      phase: 'DED',
      status: 'active',
      progress: 45,
      deadline: '2024-03-30',
      priority: 'urgent'
    },
    {
      id: 4,
      name: 'Hybrid Power Plant - Medan',
      phase: 'Negotiation',
      status: 'active',
      progress: 30,
      deadline: '2024-04-10',
      priority: 'high'
    },
    {
      id: 5,
      name: 'Solar Rooftop - Yogyakarta',
      phase: 'Commercial',
      status: 'completed',
      progress: 100,
      deadline: '2024-03-15',
      priority: 'low'
    }
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex">
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Header with Xurya Branding */}
        <header className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg">
          <div className="px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <Sun className="h-8 w-8 text-white" />
                  <h1 className="text-3xl font-bold text-white">Xurya Dashboard</h1>
                </div>
                <p className="text-orange-100 text-lg">Welcome back, {user?.first_name} {user?.last_name}</p>
                <p className="text-orange-200 text-sm mt-1">{user?.role} - {user?.department}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white text-sm font-medium">Energy Management System</p>
                </div>
                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                  <Bell className="h-5 w-5 text-white" />
                </button>
                <button className="p-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                  <Settings className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Enhanced KPI Cards with Charts */}
          <AnimatedContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total Active Projects Card */}
            <KPIChartCard
              title="Total Active Projects"
              value={stats.projects?.active_projects || 5}
              change="+12%"
              changeType="increase"
              icon={Briefcase}
              chartData={[
                { name: 'Mon', value: 4 },
                { name: 'Tue', value: 5 },
                { name: 'Wed', value: 5 },
                { name: 'Thu', value: 6 },
                { name: 'Fri', value: 5 }
              ]}
              chartType="area"
              color="#f97316"
            />

            {/* Tasks Need Review Card */}
            <KPIChartCard
              title="Tasks Need Review"
              value={stats.tasks?.pending_review || 8}
              change="-5%"
              changeType="decrease"
              icon={AlertCircle}
              chartData={[
                { name: 'Mon', value: 10 },
                { name: 'Tue', value: 9 },
                { name: 'Wed', value: 8 },
                { name: 'Thu', value: 9 },
                { name: 'Fri', value: 8 }
              ]}
              chartType="line"
              color="#f59e0b"
            />

            {/* Milestone Near Deadline Card */}
            <KPIChartCard
              title="Milestone Deadlines"
              value="3"
              change="2 Urgent"
              changeType="increase"
              icon={Clock}
              chartData={[
                { name: 'Mon', value: 2 },
                { name: 'Tue', value: 3 },
                { name: 'Wed', value: 2 },
                { name: 'Thu', value: 4 },
                { name: 'Fri', value: 3 }
              ]}
              chartType="line"
              color="#ef4444"
            />
          </AnimatedContainer>

          {/* Enhanced Charts Section */}
          <AnimatedContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Project Progress Chart */}
            <ProjectProgressChart
              title="Project Progress by Phase"
              data={[
                { name: 'Due Diligence', progress: 85 },
                { name: 'DED', progress: 65 },
                { name: 'Negotiation', progress: 45 },
                { name: 'Commercial', progress: 75 },
                { name: 'Construction', progress: 60 }
              ]}
              height={300}
            />

            {/* Task Distribution Chart */}
            <TaskDistributionChart
              title="Task Distribution by Division"
              data={[
                { name: 'Engineering', value: 35 },
                { name: 'SCM', value: 25 },
                { name: 'PM', value: 20 },
                { name: 'Legal', value: 15 },
                { name: 'Finance', value: 5 }
              ]}
              height={300}
            />
          </AnimatedContainer>

          {/* Performance Metrics */}
          <AnimatedContainer className="mb-8">
            <PerformanceMetricsChart
              title="Performance Metrics Overview"
              data={[
                { subject: 'Efficiency', current: 85, target: 90 },
                { subject: 'Quality', current: 92, target: 95 },
                { subject: 'Timeline', current: 78, target: 85 },
                { subject: 'Budget', current: 88, target: 90 },
                { subject: 'Safety', current: 95, target: 98 }
              ]}
              height={300}
            />
          </AnimatedContainer>

          {/* Quick Access Section */}
          <AnimatedContainer className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <Zap className="h-5 w-5 mr-2 text-orange-500" />
                Quick Access - Recent Projects
              </h2>
              <button className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
                View All
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {recentProjects.map((project) => (
                <div key={project.id} className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{project.name}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(project.priority)}`}>
                          {project.priority}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-400 hover:text-orange-500 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-orange-500 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Phase: <span className="font-medium text-gray-900">{project.phase}</span></span>
                      <span className="text-gray-600">Progress: <span className="font-medium text-gray-900">{project.progress}%</span></span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full transition-all duration-300"
                        style={{width: `${project.progress}%`}}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Deadline: {project.deadline}</span>
                      <span className={`font-medium ${project.priority === 'urgent' ? 'text-red-600' : 'text-gray-600'}`}>
                        {project.priority === 'urgent' ? 'Urgent' : 'On Track'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedContainer>

          {/* Recent Projects Table */}
          <AnimatedContainer className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Projects</h2>
              <button className="text-orange-500 hover:text-orange-600 font-medium flex items-center">
                View All Projects
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
            
            {recentProjects.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Project Name</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Phase</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Progress</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Deadline</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentProjects.map((project, index) => (
                      <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-gray-900">{project.name}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">{project.phase}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-orange-500 h-2 rounded-full" 
                                style={{width: `${project.progress}%`}}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600">{project.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">{project.deadline}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            project.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                            project.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {project.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState
                type="projects"
                onCreateProject={() => console.log('Create project')}
              />
            )}
          </AnimatedContainer>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
