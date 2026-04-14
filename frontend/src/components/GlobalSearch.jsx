import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Building,
  Users,
  MapPin,
  Zap,
  X,
  ArrowRight,
  Clock,
  TrendingUp
} from 'lucide-react'
import axios from 'axios'

const GlobalSearch = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [recentSearches, setRecentSearches] = useState([])
  const searchRef = useRef(null)
  const navigate = useNavigate()

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length >= 2) {
        performSearch(searchTerm)
      } else {
        setResults([])
        setShowResults(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  const performSearch = async (query) => {
    setLoading(true)
    try {
      const response = await axios.get(`/search/global?q=${encodeURIComponent(query)}`)
      setResults(response.data.data || [])
      setShowResults(true)
    } catch (error) {
      console.error('Error performing search:', error)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    if (e.target.value.length >= 2) {
      setShowResults(true)
    }
  }

  const handleResultClick = (result) => {
    // Save to recent searches
    const newRecentSearches = [
      { query: searchTerm, timestamp: new Date().toISOString() },
      ...recentSearches.filter(item => item.query !== searchTerm)
    ].slice(0, 5)
    
    setRecentSearches(newRecentSearches)
    localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches))

    // Navigate to appropriate page
    switch (result.type) {
      case 'project':
        navigate(`/projects/${result.id}`)
        break
      case 'customer':
        navigate(`/projects?customer=${encodeURIComponent(result.name)}`)
        break
      case 'user':
        navigate(`/team?user=${encodeURIComponent(result.name)}`)
        break
      default:
        navigate(`/projects`)
    }

    // Reset search
    setSearchTerm('')
    setShowResults(false)
  }

  const handleRecentSearchClick = (searchItem) => {
    setSearchTerm(searchItem.query)
    performSearch(searchItem.query)
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  const getResultIcon = (type) => {
    switch (type) {
      case 'project': return Building
      case 'customer': return Users
      case 'user': return Users
      default: return Search
    }
  }

  const getResultColor = (type) => {
    switch (type) {
      case 'project': return 'text-blue-600 bg-blue-100'
      case 'customer': return 'text-green-600 bg-green-100'
      case 'user': return 'text-purple-600 bg-purple-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getResultTypeLabel = (type) => {
    switch (type) {
      case 'project': return 'Project'
      case 'customer': return 'Customer'
      case 'user': return 'PIC'
      default: return 'Result'
    }
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          onFocus={() => searchTerm.length >= 2 && setShowResults(true)}
          placeholder="Search projects, customers, or PIC..."
          className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg bg-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('')
              setResults([])
              setShowResults(false)
            }}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-hidden">
          {/* Loading State */}
          {loading && (
            <div className="p-4 text-center">
              <div className="inline-flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500 mr-2"></div>
                <span className="text-sm text-gray-600">Searching...</span>
              </div>
            </div>
          )}

          {/* Search Results */}
          {!loading && results.length > 0 && (
            <div className="py-2">
              <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                Results ({results.length})
              </div>
              {results.map((result, index) => {
                const Icon = getResultIcon(result.type)
                const colorClass = getResultColor(result.type)
                
                return (
                  <button
                    key={index}
                    onClick={() => handleResultClick(result)}
                    className="w-full px-4 py-3 hover:bg-gray-50 transition-colors flex items-center space-x-3 text-left"
                  >
                    <div className={`p-2 rounded-lg ${colorClass}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {result.name}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {getResultTypeLabel(result.type)}
                        </span>
                      </div>
                      {result.subtitle && (
                        <p className="text-sm text-gray-500 truncate">{result.subtitle}</p>
                      )}
                      {result.metadata && (
                        <div className="flex items-center space-x-4 mt-1">
                          {result.location && (
                            <span className="text-xs text-gray-400 flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {result.location}
                            </span>
                          )}
                          {result.capacity && (
                            <span className="text-xs text-gray-400 flex items-center">
                              <Zap className="w-3 h-3 mr-1" />
                              {result.capacity} kWp
                            </span>
                          )}
                          {result.status && (
                            <span className="text-xs text-gray-400 flex items-center">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              {result.status}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </button>
                )
              })}
            </div>
          )}

          {/* No Results */}
          {!loading && searchTerm.length >= 2 && results.length === 0 && (
            <div className="p-4 text-center">
              <Search className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">No results found for "{searchTerm}"</p>
            </div>
          )}

          {/* Recent Searches */}
          {!loading && searchTerm.length < 2 && recentSearches.length > 0 && (
            <div className="py-2 border-t border-gray-200">
              <div className="px-4 py-2 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recent Searches
                </span>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs text-gray-400 hover:text-gray-600"
                >
                  Clear
                </button>
              </div>
              {recentSearches.map((searchItem, index) => (
                <button
                  key={index}
                  onClick={() => handleRecentSearchClick(searchItem)}
                  className="w-full px-4 py-2 hover:bg-gray-50 transition-colors flex items-center space-x-3 text-left"
                >
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">{searchItem.query}</span>
                  <span className="text-xs text-gray-400 ml-auto">
                    {new Date(searchItem.timestamp).toLocaleDateString()}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Search Tips */}
          {!loading && searchTerm.length < 2 && recentSearches.length === 0 && (
            <div className="p-4 text-center">
              <Search className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">Start typing to search</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>Try searching for:</p>
                <div className="flex flex-wrap gap-2 justify-center mt-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-gray-600">Project names</span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-gray-600">Customers</span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-gray-600">PIC names</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch
