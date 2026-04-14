import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

// Modal transition variants
const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 50
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 300
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 50,
    transition: {
      duration: 0.2
    }
  }
}

// Card animation variants
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.9
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 300
    }
  }
}

// List item animation variants
const listItemVariants = {
  hidden: {
    opacity: 0,
    x: -20
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 300
    }
  }
}

// Stagger animation for lists
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

// Fade in animation
const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.6 }
  }
}

// Slide up animation
const slideUpVariants = {
  hidden: {
    opacity: 0,
    y: 50
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 300
    }
  }
}

// Scale animation
const scaleVariants = {
  hidden: {
    opacity: 0,
    scale: 0
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 300
    }
  }
}

export const AnimatedPage = ({ children }) => {
  return (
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
}

export const AnimatedModal = ({ children, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black bg-opacity-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <motion.div
            className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const AnimatedCard = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      className={className}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
      whileHover={{
        scale: 1.02,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
      }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.div>
  )
}

export const AnimatedListItem = ({ children, index = 0 }) => {
  return (
    <motion.div
      variants={listItemVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.01,
        translateX: 5
      }}
    >
      {children}
    </motion.div>
  )
}

export const AnimatedContainer = ({ children }) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  )
}

export const AnimatedFadeIn = ({ children, delay = 0 }) => {
  return (
    <motion.div
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export const AnimatedSlideUp = ({ children, delay = 0 }) => {
  return (
    <motion.div
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export const AnimatedScale = ({ children, delay = 0 }) => {
  return (
    <motion.div
      variants={scaleVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

// Hover animation wrapper
export const AnimatedHover = ({ children, scale = 1.05, rotate = 0 }) => {
  return (
    <motion.div
      whileHover={{
        scale: scale,
        rotate: rotate,
        transition: {
          type: 'spring',
          damping: 20,
          stiffness: 300
        }
      }}
      whileTap={{
        scale: 0.95
      }}
    >
      {children}
    </motion.div>
  )
}

// Loading animation
export const AnimatedLoader = () => {
  return (
    <div className="flex items-center justify-center space-x-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-3 h-3 bg-orange-500 rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [1, 0.5, 1]
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </div>
  )
}

// Pulse animation
export const AnimatedPulse = ({ children }) => {
  return (
    <motion.div
      animate={{
        scale: [1, 1.05, 1]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  )
}

// Bounce animation
export const AnimatedBounce = ({ children }) => {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0]
      }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      {children}
    </motion.div>
  )
}

// Shake animation
export const AnimatedShake = ({ children, trigger }) => {
  return (
    <motion.div
      animate={trigger ? {
        x: [0, -10, 10, -10, 10, 0]
      } : {}}
      transition={{
        duration: 0.5
      }}
    >
      {children}
    </motion.div>
  )
}

// Typing animation
export const AnimatedTyping = ({ text, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ width: 0 }}
      animate={{ width: 'auto' }}
      transition={{
        duration: 0.8,
        ease: 'easeInOut'
      }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.3,
          delay: 0.3
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  )
}

// Progress animation
export const AnimatedProgress = ({ value, maxValue = 100, className = '' }) => {
  return (
    <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
      <motion.div
        className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${(value / maxValue) * 100}%` }}
        transition={{
          duration: 1,
          ease: 'easeInOut'
        }}
      />
    </div>
  )
}

// Number animation
export const AnimatedNumber = ({ value, duration = 1, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        initial={{ number: 0 }}
        animate={{ number: value }}
        transition={{ duration }}
        update={{ number: value }}
      >
        {Math.round(value)}
      </motion.span>
    </motion.div>
  )
}

export default {
  AnimatedPage,
  AnimatedModal,
  AnimatedCard,
  AnimatedListItem,
  AnimatedContainer,
  AnimatedFadeIn,
  AnimatedSlideUp,
  AnimatedScale,
  AnimatedHover,
  AnimatedLoader,
  AnimatedPulse,
  AnimatedBounce,
  AnimatedShake,
  AnimatedTyping,
  AnimatedProgress,
  AnimatedNumber
}
