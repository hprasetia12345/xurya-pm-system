import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import NotificationSystem from './NotificationSystem'
import { 
  Home, 
  Users, 
  FolderOpen, 
  FileText, 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  Menu, 
  X, 
  Bell, 
  Search, 
  LogOut, 
  BarChart3, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Package, 
  Truck, 
  FileCheck, 
  Calculator, 
  Gavel, 
  Shield, 
  ShieldCheck, 
  User, 
  DollarSign, 
  Receipt, 
  Building, 
  Flag, 
  Construction, 
  CheckSquare, 
  ShoppingCart, 
  Wrench, 
  Briefcase, 
  Zap, 
  Award, 
  ClipboardCheck, 
  Users2, 
  PackageOpen, 
  Target, 
  Hammer, 
  HardHat, 
  ClipboardList
} from 'lucide-react'

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout, menu } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  // Role-based menu items with specific JobDesc filtering
  const roleBasedMenuItems = {
    super_admin: [
      {
        title: 'Dashboard',
        icon: Home,
        path: '/dashboard',
        badge: null
      },
      {
        title: 'Projects',
        icon: FolderOpen,
        path: '/projects',
        badge: 'NEW'
      },
      {
        title: 'Users',
        icon: Users,
        path: '/users',
        badge: null
      },
      {
        title: 'Reports',
        icon: BarChart3,
        path: '/reports',
        badge: null
      },
      {
        title: 'Settings',
        icon: Settings,
        path: '/settings',
        badge: null
      }
    ],
    project_manager: [
      {
        title: 'Dashboard',
        icon: Home,
        path: '/dashboard',
        badge: null
      },
      {
        title: 'Projects',
        icon: FolderOpen,
        path: '/projects',
        badge: 'ACTIVE'
      },
      {
        title: 'Team',
        icon: Users,
        path: '/team',
        badge: null
      },
      {
        title: 'Reports',
        icon: BarChart3,
        path: '/reports',
        badge: null
      }
    ],
    engineering_lead: [
      {
        title: 'Dashboard',
        icon: Home,
        path: '/dashboard',
        badge: null
      },
      {
        title: 'Projects',
        icon: FolderOpen,
        path: '/projects',
        badge: 'ACTIVE'
      },
      {
        title: 'Design',
        icon: FileText,
        path: '/design',
        badge: null
      },
      {
        title: 'Analysis',
        icon: Shield,
        path: '/analysis',
        badge: null
      }
    ],
    scm_manager: [
      {
        title: 'Dashboard',
        icon: Home,
        path: '/dashboard',
        badge: null
      },
      {
        title: 'Vendors',
        icon: Users2,
        path: '/vendors',
        badge: 'ACTIVE'
      },
      {
        title: 'Inventory',
        icon: Package,
        path: '/inventory',
        badge: null
      },
      {
        title: 'Orders',
        icon: ShoppingCart,
        path: '/orders',
        badge: 'NEW'
      }
    ],
    procurement_staff: [
      {
        title: 'Dashboard',
        icon: Home,
        path: '/dashboard',
        badge: null
      },
      {
        title: 'Purchase Requests',
        icon: ClipboardList,
        path: '/purchase-requests',
        badge: 'PENDING'
      },
      {
        title: 'Vendors',
        icon: Users2,
        path: '/vendors',
        badge: null
      },
      {
        title: 'Inventory',
        icon: Package,
        path: '/inventory',
        badge: null
      }
    ]
  }

  // Dynamic menu filtering based on specific user email and JobDesc
  const getFilteredMenuItems = () => {
    const baseMenuItems = roleBasedMenuItems[user?.role] || [];
    
    // Specific user filtering based on Xurya-OPS-Team-JobDesc and Org Chart
    if (user?.email === 'masviki.agam@xurya.com') {
      // Masviki Agam (Project Manager) - Project Management specific menus
      return [
        ...baseMenuItems,
        {
          title: 'EPC Tender',
          icon: Gavel,
          path: '/pm/epc-tender',
          badge: 'NEW',
          color: 'text-orange-600'
        },
        {
          title: 'BAST Management',
          icon: FileCheck,
          path: '/pm/bast',
          badge: 'ACTIVE',
          color: 'text-green-600'
        },
        {
          title: 'Cost Estimator',
          icon: Calculator,
          path: '/pm/cost-estimator',
          badge: null,
          color: 'text-blue-600'
        },
        {
          title: 'Post-Commercial',
          icon: TrendingUp,
          path: '/post-commercial',
          badge: 'NEW',
          color: 'text-purple-600'
        },
        {
          title: 'Gov Relations',
          icon: Shield,
          path: '/government-relations',
          badge: 'NEW',
          color: 'text-indigo-600'
        },
        {
          title: 'E&S and QHSE',
          icon: ShieldCheck,
          path: '/es-qhse',
          badge: 'NEW',
          color: 'text-green-600'
        }
      ];
    }
    
    if (user?.email === 'monika.adriani@xurya.com') {
      // Monika Adriani (Structural Engineer Lead) - Engineering specific menus
      return [
        ...baseMenuItems,
        {
          title: 'Preliminary Design',
          icon: FileText,
          path: '/engineering/preliminary-design',
          badge: null,
          color: 'text-blue-600'
        },
        {
          title: 'DED Management',
          icon: FileCheck,
          path: '/engineering/ded-management',
          badge: null,
          color: 'text-blue-600'
        },
        {
          title: 'Structural Analysis',
          icon: Shield,
          path: '/engineering/structural-analysis',
          badge: null,
          color: 'text-blue-600'
        }
      ];
    }
    
    // EPC Contractor - Simplified menu with only EPC Portal access
    if (user?.role === 'epc_contractor') {
      return [
        {
          title: 'Dashboard',
          icon: Home,
          path: '/dashboard',
          badge: null,
          color: 'text-gray-600'
        },
        {
          title: 'EPC Portal',
          icon: Construction,
          path: '/epc-portal',
          badge: 'ACTIVE',
          color: 'text-orange-600'
        }
      ];
    }
    
    // Vendor/Supplier - Simplified menu with only Vendor Portal access
    if (user?.role === 'vendor_supplier') {
      return [
        {
          title: 'Dashboard',
          icon: Home,
          path: '/dashboard',
          badge: null,
          color: 'text-gray-600'
        },
        {
          title: 'Vendor Portal',
          icon: Package,
          path: '/vendor-portal',
          badge: 'ACTIVE',
          color: 'text-blue-600'
        }
      ];
    }
    
    // Client/Stakeholder - Simplified menu with only Client Portal access
    if (user?.role === 'client_stakeholder') {
      return [
        {
          title: 'Dashboard',
          icon: Home,
          path: '/dashboard',
          badge: null,
          color: 'text-gray-600'
        },
        {
          title: 'Client Portal',
          icon: Building,
          path: '/client-portal',
          badge: 'ACTIVE',
          color: 'text-purple-600'
        }
      ];
    }
    
    if (user?.email === 'iqbal.januari@xurya.com') {
      // Iqbal Januari (Supply Chain Manager) - SCM specific menus
      return [
        ...baseMenuItems,
        {
          title: 'Vendor Management',
          icon: Users2,
          path: '/scm/vendor-management',
          badge: 'ACTIVE',
          color: 'text-blue-600'
        },
        {
          title: 'Purchase Requests',
          icon: ShoppingCart,
          path: '/scm/purchase-requests',
          badge: 'NEW',
          color: 'text-orange-600'
        },
        {
          title: 'Inventory',
          icon: Package,
          path: '/scm/inventory',
          badge: null,
          color: 'text-green-600'
        }
      ];
    }
    
    // Default return for other users
    return baseMenuItems;
  }

  const menuItems = getFilteredMenuItems()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${isCollapsed ? 'w-20' : 'w-64'}
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="text-lg font-bold text-gray-900">Xurya PM</h1>
                <p className="text-xs text-gray-500">Energy Management</p>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block p-1 rounded hover:bg-gray-100"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* User Info */}
        {!isCollapsed && (
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.role?.replace('_', ' ').toUpperCase()}
                  </p>
                </div>
              </div>
              <NotificationSystem />
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`
                flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors
                ${isActive(item.path)
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <item.icon className={`w-5 h-5 ${isCollapsed ? 'mx-auto' : ''}`} />
              {!isCollapsed && (
                <>
                  <span className="flex-1">{item.title}</span>
                  {item.badge && (
                    <span className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${isActive(item.path)
                        ? 'bg-white/20 text-white'
                        : 'bg-orange-100 text-orange-800'
                      }
                    `}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}

export default Sidebar
