import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { AuthProvider } from './contexts/AuthContext'
import { DataCacheProvider } from './contexts/DataCacheContext'
import { SmoothScrollProvider } from './components/SmoothScrollProvider'
import { ProtectedRoute, AccessDenied } from './components/ProtectedRoute'
import { AnimatedPage } from './components/AnimatedTransition'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Tasks from './pages/Tasks'
import Profile from './pages/Profile'
import PreliminaryDesign from './pages/PreliminaryDesign'
import DEDManagement from './pages/DEDManagement'
import StructuralAnalysis from './pages/StructuralAnalysis'
import PurchaseRequests from './pages/PurchaseRequests'
import VendorManagement from './pages/VendorManagement'
import Inventory from './pages/Inventory'
import Users from './pages/Users'
import Reports from './pages/Reports'
import Team from './pages/Team'
import Settings from './pages/Settings'
import BASTManagement from './pages/BASTManagement'
import PostCommercialMonitoring from './pages/PostCommercialMonitoring'
import GovernmentRelations from './pages/GovernmentRelations'
import ESandQHSE from './pages/ESandQHSE'
import EPCPortal from './pages/EPCPortal'
import VendorPortal from './pages/VendorPortal'
import ClientPortal from './pages/ClientPortal'

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02
  }
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4
}

const AnimatedRoute = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
  >
    {children}
  </motion.div>
)

function App() {
  const location = useLocation()
  
  return (
    <AuthProvider>
      <DataCacheProvider>
        <SmoothScrollProvider>
          <div className="min-h-screen bg-gray-50">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                {/* Public routes */}
                <Route path="/" element={
                  <AnimatedRoute>
                    <Landing />
                  </AnimatedRoute>
                } />
                <Route path="/login" element={
                  <AnimatedRoute>
                    <Login />
                  </AnimatedRoute>
                } />
                <Route path="/register" element={
                  <AnimatedRoute>
                    <Register />
                  </AnimatedRoute>
                } />
                
                {/* Protected routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Dashboard />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/projects" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Projects />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/projects/:id" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <ProjectDetail />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/tasks" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Tasks />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Profile />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/preliminary-design" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <PreliminaryDesign />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/ded-management" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <DEDManagement />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/structural-analysis" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <StructuralAnalysis />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/purchase-requests" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <PurchaseRequests />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/vendor-management" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <VendorManagement />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/inventory" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Inventory />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/users" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Users />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/reports" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Reports />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/team" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Team />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/settings" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <Settings />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/pm/bast" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <BASTManagement />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/post-commercial" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <PostCommercialMonitoring />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/government-relations" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <GovernmentRelations />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/es-qhse" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <ESandQHSE />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/epc-portal" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <EPCPortal />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/vendor-portal" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <VendorPortal />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/client-portal" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <ClientPortal />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                {/* Legacy Routes (for backward compatibility) */}
                <Route path="/vendors" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <VendorManagement />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/orders" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <PurchaseRequests />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/design" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <PreliminaryDesign />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                <Route path="/analysis" element={
                  <ProtectedRoute>
                    <AnimatedRoute>
                      <StructuralAnalysis />
                    </AnimatedRoute>
                  </ProtectedRoute>
                } />
                
                {/* Access Denied */}
                <Route path="/access-denied" element={
                  <AnimatedRoute>
                    <AccessDenied />
                  </AnimatedRoute>
                } />
                
                {/* Fallback */}
                <Route path="*" element={
                  <AnimatedRoute>
                    <Navigate to="/" replace />
                  </AnimatedRoute>
                } />
              </Routes>
            </AnimatePresence>
          </div>
        </SmoothScrollProvider>
      </DataCacheProvider>
    </AuthProvider>
  )
}

export default App
