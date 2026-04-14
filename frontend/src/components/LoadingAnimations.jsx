import React from 'react'
import { motion } from 'framer-motion'
import { 
  Loader2, 
  RefreshCw, 
  Zap, 
  Activity,
  Circle,
  Square,
  Triangle
} from 'lucide-react'

// Pulse Loading Animation
export const PulseLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8'
  }

  const colorClasses = {
    orange: 'text-orange-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    red: 'text-red-500',
    purple: 'text-purple-500'
  }

  return (
    <div className="flex items-center justify-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full`}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [1, 0.5, 1]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Spinning Loader
export const SpinningLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8'
  }

  const colorClasses = {
    orange: 'text-orange-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    red: 'text-red-500',
    purple: 'text-purple-500'
  }

  return (
    <motion.div
      className={`${sizeClasses[size]} ${colorClasses[color]}`}
      animate={{
        rotate: 360
      }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }}
    >
      <Loader2 className="w-full h-full" />
    </motion.div>
  )
}

// Bounce Loader
export const BounceLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-2 h-2',
    medium: 'w-3 h-3',
    large: 'w-4 h-4'
  }

  const colorClasses = {
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  }

  return (
    <div className="flex items-center space-x-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full`}
          animate={{
            y: [0, -10, 0]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Wave Loader
export const WaveLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-1 h-8',
    medium: 'w-2 h-12',
    large: 'w-3 h-16'
  }

  const colorClasses = {
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  }

  return (
    <div className="flex items-center space-x-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full`}
          animate={{
            scaleY: [1, 0.5, 1]
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Dots Loader
export const DotsLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-1 h-1',
    medium: 'w-2 h-2',
    large: 'w-3 h-3'
  }

  const colorClasses = {
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  }

  return (
    <div className="flex items-center space-x-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full`}
          animate={{
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.2,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Grid Loader
export const GridLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-2 h-2',
    medium: 'w-3 h-3',
    large: 'w-4 h-4'
  }

  const colorClasses = {
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  }

  return (
    <div className="grid grid-cols-3 gap-1">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <motion.div
          key={i}
          className={`${sizeClasses[size]} ${colorClasses[color]} rounded`}
          animate={{
            scale: [1, 0.8, 1],
            opacity: [1, 0.5, 1]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

// Heartbeat Loader
export const HeartbeatLoader = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8'
  }

  const colorClasses = {
    orange: 'text-orange-500',
    blue: 'text-blue-500',
    green: 'text-green-500',
    red: 'text-red-500',
    purple: 'text-purple-500'
  }

  return (
    <motion.div
      className={`${sizeClasses[size]} ${colorClasses[color]}`}
      animate={{
        scale: [1, 1.2, 1, 1.2, 1]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      <Activity className="w-full h-full" />
    </motion.div>
  )
}

// Xurya Brand Loader
export const XuryaLoader = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`${sizeClasses[size]} bg-gradient-to-br from-orange-400 to-yellow-400 rounded-lg flex items-center justify-center`}
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <Zap className="w-3/4 h-3/4 text-white" />
      </motion.div>
    </div>
  )
}

// Skeleton Components
export const SkeletonCard = ({ className = '' }) => (
  <motion.div
    className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 ${className}`}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <motion.div
          className="w-10 h-10 bg-gray-200 rounded-full"
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <div className="flex-1 space-y-2">
          <motion.div
            className="h-4 bg-gray-200 rounded w-3/4"
            animate={{
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="h-3 bg-gray-200 rounded w-1/2"
            animate={{
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.2
            }}
          />
        </div>
      </div>
      <div className="space-y-2">
        <motion.div
          className="h-3 bg-gray-200 rounded"
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4
          }}
        />
        <motion.div
          className="h-3 bg-gray-200 rounded w-5/6"
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.6
          }}
        />
      </div>
    </div>
  </motion.div>
)

export const SkeletonTable = ({ rows = 5, columns = 4 }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <div className="p-4 border-b border-gray-200">
      <div className="grid grid-cols-4 gap-4">
        {[...Array(columns)].map((_, i) => (
          <motion.div
            key={i}
            className="h-4 bg-gray-200 rounded"
            animate={{
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.1
            }}
          />
        ))}
      </div>
    </div>
    <div className="divide-y divide-gray-200">
      {[...Array(rows)].map((_, rowIndex) => (
        <div key={rowIndex} className="p-4">
          <div className="grid grid-cols-4 gap-4">
            {[...Array(columns)].map((_, colIndex) => (
              <motion.div
                key={colIndex}
                className="h-3 bg-gray-200 rounded"
                animate={{
                  opacity: [0.3, 0.8, 0.3]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (rowIndex * columns + colIndex) * 0.1
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
)

export const SkeletonChart = ({ height = 300 }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <motion.div
      className="h-4 bg-gray-200 rounded w-1/3 mb-4"
      animate={{
        opacity: [0.3, 0.8, 0.3]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    />
    <div className={`h-${height} flex items-end justify-between space-x-2`}>
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 bg-gray-200 rounded-t"
          style={{ height: `${Math.random() * 60 + 20}%` }}
          animate={{
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.1
          }}
        />
      ))}
    </div>
  </div>
)

export const SkeletonDashboard = () => (
  <div className="space-y-6">
    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[...Array(3)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
    
    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <SkeletonChart />
      <SkeletonChart />
    </div>
    
    {/* Table */}
    <SkeletonTable rows={5} columns={4} />
  </div>
)

// Loading Screen Component
export const LoadingScreen = ({ message = 'Loading...', showLogo = true }) => (
  <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
    <div className="text-center">
      {showLogo && (
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-2xl flex items-center justify-center mx-auto mb-6"
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <Zap className="w-8 h-8 text-white" />
        </motion.div>
      )}
      
      <XuryaLoader size="large" />
      
      <motion.p
        className="mt-4 text-gray-600 font-medium"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        {message}
      </motion.p>
    </div>
  </div>
)

// Page Loader Component
export const PageLoader = ({ children, isLoading, fallback = null }) => {
  if (isLoading) {
    return fallback || <LoadingScreen />
  }
  
  return <>{children}</>
}

// Button Loader
export const ButtonLoader = ({ loading, children, disabled = false, ...props }) => (
  <button
    {...props}
    disabled={loading || disabled}
    className={`relative inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed ${props.className}`}
  >
    {loading && (
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <SpinningLoader size="small" />
      </motion.div>
    )}
    
    <motion.span
      animate={{
        opacity: loading ? 0 : 1,
        scale: loading ? 0.8 : 1
      }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.span>
  </button>
)

export default {
  PulseLoader,
  SpinningLoader,
  BounceLoader,
  WaveLoader,
  DotsLoader,
  GridLoader,
  HeartbeatLoader,
  XuryaLoader,
  SkeletonCard,
  SkeletonTable,
  SkeletonChart,
  SkeletonDashboard,
  LoadingScreen,
  PageLoader,
  ButtonLoader
}
