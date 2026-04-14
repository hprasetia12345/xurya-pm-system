import { useState, useEffect, useCallback, useRef } from 'react'
import axios from 'axios'

// Auto-save hook for checklist items
export const useAutoSave = (initialData, saveEndpoint, options = {}) => {
  const {
    debounceMs = 1000, // Default debounce time
    onSave = null, // Callback after successful save
    onError = null, // Callback on error
    autoSave = true, // Enable/disable auto-save
    showSaveStatus = true // Show save status indicator
  } = options

  const [data, setData] = useState(initialData)
  const [isSaving, setIsSaving] = useState(false)
  const [lastSavedData, setLastSavedData] = useState(initialData)
  const [saveStatus, setSaveStatus] = useState('idle') // idle, saving, saved, error
  const saveTimeoutRef = useRef(null)

  // Function to save data to backend
  const saveData = useCallback(async (dataToSave) => {
    if (!autoSave) return

    setIsSaving(true)
    setSaveStatus('saving')

    try {
      const response = await axios.put(saveEndpoint, dataToSave)
      
      setLastSavedData(dataToSave)
      setSaveStatus('saved')
      
      if (onSave) {
        onSave(response.data)
      }

      // Reset status after 2 seconds
      setTimeout(() => {
        setSaveStatus('idle')
      }, 2000)

    } catch (error) {
      console.error('Auto-save failed:', error)
      setSaveStatus('error')
      
      if (onError) {
        onError(error)
      }

      // Reset status after 3 seconds
      setTimeout(() => {
        setSaveStatus('idle')
      }, 3000)
    } finally {
      setIsSaving(false)
    }
  }, [saveEndpoint, autoSave, onSave, onError])

  // Debounced save function
  const debouncedSave = useCallback((newData) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }

    saveTimeoutRef.current = setTimeout(() => {
      saveData(newData)
    }, debounceMs)
  }, [saveData, debounceMs])

  // Update data and trigger auto-save
  const updateData = useCallback((newData) => {
    setData(newData)
    
    // Only save if data has actually changed
    if (JSON.stringify(newData) !== JSON.stringify(lastSavedData)) {
      debouncedSave(newData)
    }
  }, [debouncedSave, lastSavedData])

  // Update specific field
  const updateField = useCallback((field, value) => {
    const newData = { ...data, [field]: value }
    updateData(newData)
  }, [data, updateData])

  // Update nested field (for checklist items)
  const updateNestedField = useCallback((parentField, field, value) => {
    const newData = {
      ...data,
      [parentField]: {
        ...data[parentField],
        [field]: value
      }
    }
    updateData(newData)
  }, [data, updateData])

  // Force save immediately
  const forceSave = useCallback(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    saveData(data)
  }, [saveData, data])

  // Reset to initial data
  const reset = useCallback(() => {
    setData(initialData)
    setLastSavedData(initialData)
    setSaveStatus('idle')
  }, [initialData])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [])

  return {
    data,
    setData: updateData,
    updateField,
    updateNestedField,
    forceSave,
    reset,
    isSaving,
    saveStatus,
    lastSavedData,
    hasUnsavedChanges: JSON.stringify(data) !== JSON.stringify(lastSavedData)
  }
}

// Checklist-specific auto-save hook
export const useChecklistAutoSave = (projectId, checklistType, initialChecklist) => {
  const saveEndpoint = `/projects/${projectId}/checklist/${checklistType}`
  
  const {
    data: checklist,
    updateNestedField,
    isSaving,
    saveStatus,
    hasUnsavedChanges
  } = useAutoSave(initialChecklist, saveEndpoint, {
    debounceMs: 500, // Faster save for checklist items
    autoSave: true,
    showSaveStatus: true,
    onSave: (response) => {
      console.log('Checklist saved successfully:', response.data)
    },
    onError: (error) => {
      console.error('Failed to save checklist:', error)
    }
  })

  // Toggle checklist item
  const toggleChecklistItem = useCallback((itemId, field = 'completed') => {
    const currentValue = checklist[itemId]?.[field] || false
    updateNestedField(itemId, field, !currentValue)
  }, [checklist, updateNestedField])

  // Update checklist item notes
  const updateItemNotes = useCallback((itemId, notes) => {
    updateNestedField(itemId, 'notes', notes)
  }, [updateNestedField])

  // Update checklist item checker
  const updateItemChecker = useCallback((itemId, checker) => {
    updateNestedField(itemId, 'checkedBy', checker)
    updateNestedField(itemId, 'checkedDate', new Date().toISOString())
  }, [updateNestedField])

  return {
    checklist,
    toggleChecklistItem,
    updateItemNotes,
    updateItemChecker,
    isSaving,
    saveStatus,
    hasUnsavedChanges
  }
}


export default useAutoSave
