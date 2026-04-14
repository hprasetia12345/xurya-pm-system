import React, { createContext, useContext, useEffect, useRef } from 'react'

const SmoothScrollContext = createContext()

export const useSmoothScroll = () => {
  const context = useContext(SmoothScrollContext)
  if (!context) {
    throw new Error('useSmoothScroll must be used within a SmoothScrollProvider')
  }
  return context
}

export const SmoothScrollProvider = ({ children }) => {
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    // Add smooth scroll behavior to document
    document.documentElement.style.scrollBehavior = 'smooth'
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto'
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const scrollTo = (targetId, options = {}) => {
    const element = document.getElementById(targetId)
    if (element) {
      const offset = options.offset || -80 // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition + offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const scrollToElement = (element, options = {}) => {
    if (!element) return

    const offset = options.offset || -80 // Account for sticky header
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
    const offsetPosition = elementPosition + offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }

  const value = {
    scrollToTop,
    scrollTo,
    scrollToElement,
    scrollContainerRef
  }

  return (
    <SmoothScrollContext.Provider value={value}>
      <div ref={scrollContainerRef} className="scroll-container">
        {children}
      </div>
    </SmoothScrollContext.Provider>
  )
}

export default SmoothScrollProvider
