import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSmoothScroll } from './SmoothScrollProvider'
import {
  ArrowUp,
  Menu,
  X,
  Bell,
  User,
  ChevronDown,
  LogOut,
  Zap
} from 'lucide-react'

const StickyHeader = ({ 
  onToggleSidebar, 
  isSidebarCollapsed, 
  user, 
  logout,
  showBackToTop = true,
  scrollThreshold = 100 
}) => {
  const [showHeader, setShowHeader] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollToTop } = useSmoothScroll()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Hide/show header based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
        setShowHeader(false)
      } else {
        setShowHeader(true)
      }
      
      // Show back to top button
      setShowBackToTop(currentScrollY > 300)
      
      // Add scrolled state for styling
      setIsScrolled(currentScrollY > 50)
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY, scrollThreshold])

  const handleLogout = () => {
    logout()
    setShowProfileMenu(false)
  }

  const headerVariants = {
    hidden: {
      y: '-100%',
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  }

  const backToTopVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      rotate: -180,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  }

  return (
    <>
      {/* Sticky Header */}
      <AnimatePresence>
        {showHeader && (
          <motion.header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
              isScrolled 
                ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
                : 'bg-white shadow-sm border-b border-gray-200'
            }`}
            variants={headerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                {/* Left side - Logo and Menu Toggle */}
                <div className="flex items-center space-x-4">
                  {/* Mobile menu button */}
                  <button
                    onClick={onToggleSidebar}
                    className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                  >
                    <Menu className="w-5 h-5" />
                  </button>

                  {/* Logo */}
                  <div className="flex items-center space-x-3">
                    <motion.div
                      className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Zap className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="hidden sm:block">
                      <h1 className="text-lg font-bold text-gray-900">Xurya PM</h1>
                      <p className="text-xs text-gray-500">Energy Management</p>
                    </div>
                  </div>
                </div>

                {/* Center - Global Search (hidden on mobile) */}
                <div className="hidden md:block flex-1 max-w-lg mx-8">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search projects, tasks, or team members..."
                      className="w-full px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Right side - Notifications and Profile */}
                <div className="flex items-center space-x-4">
                  {/* Notifications (placeholder for NotificationCenter) */}
                  <motion.button
                    className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Bell className="w-5 h-5" />
                    <motion.span
                      className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [1, 0.7, 1]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                    />
                  </motion.button>

                  {/* Profile Menu */}
                  <div className="relative">
                    <motion.button
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div className="hidden sm:block text-left">
                        <p className="text-sm font-medium text-gray-900">
                          {user?.first_name} {user?.last_name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {user?.role?.replace('_', ' ').toUpperCase()}
                        </p>
                      </div>
                      <motion.div
                        animate={{ rotate: showProfileMenu ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </motion.div>
                    </motion.button>

                    {/* Profile Dropdown */}
                    <AnimatePresence>
                      {showProfileMenu && (
                        <>
                          {/* Backdrop */}
                          <motion.div
                            className="fixed inset-0 z-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowProfileMenu(false)}
                          />

                          {/* Dropdown Menu */}
                          <motion.div
                            className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-20"
                            initial={{ opacity: 0, scale: 0.8, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: -10 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="p-4 border-b border-gray-200">
                              <p className="text-sm font-medium text-gray-900">
                                {user?.first_name} {user?.last_name}
                              </p>
                              <p className="text-xs text-gray-500">{user?.email}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                {user?.department?.replace('_', ' ').toUpperCase()}
                              </p>
                            </div>
                            
                            <div className="p-2">
                              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                                Profile Settings
                              </button>
                              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                                Notification Preferences
                              </button>
                              <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                                Help & Support
                              </button>
                            </div>
                            
                            <div className="p-2 border-t border-gray-200">
                              <button
                                onClick={handleLogout}
                                className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                              >
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                              </button>
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-30 p-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
            variants={backToTopVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            whileHover={{ scale: 1.1, rotate: 360 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Header Spacer */}
      <div className="h-16" />
    </>
  )
}

export default StickyHeader
