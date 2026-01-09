import { useState, useEffect } from 'react'
import { pictogramStorage } from '../services/storage'
import { defaultPictograms, getCategories } from '../services/defaultPictograms'

export const usePictograms = () => {
  const [pictograms, setPictograms] = useState([])
  const [loading, setLoading] = useState(true)

  // Load pictograms on mount
  useEffect(() => {
    const stored = pictogramStorage.getAll()
    if (stored.length === 0) {
      // First time - load defaults
      pictogramStorage.save(defaultPictograms)
      setPictograms(defaultPictograms)
    } else {
      setPictograms(stored)
    }
    setLoading(false)
  }, [])

  const addPictogram = (pictogram) => {
    const newPictogram = {
      ...pictogram,
      id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    }
    const updated = [...pictograms, newPictogram]
    setPictograms(updated)
    pictogramStorage.save(updated)
    return newPictogram
  }

  const updatePictogram = (id, updates) => {
    const updated = pictograms.map(p =>
      p.id === id ? { ...p, ...updates } : p
    )
    setPictograms(updated)
    pictogramStorage.save(updated)
  }

  const deletePictogram = (id) => {
    const updated = pictograms.filter(p => p.id !== id)
    setPictograms(updated)
    pictogramStorage.save(updated)
  }

  const resetToDefaults = () => {
    setPictograms(defaultPictograms)
    pictogramStorage.save(defaultPictograms)
  }

  const categories = getCategories(pictograms)

  const getPictogramsByCategory = (category) => {
    if (category === 'Alle') return pictograms
    return pictograms.filter(p => p.category === category)
  }

  return {
    pictograms,
    loading,
    categories,
    addPictogram,
    updatePictogram,
    deletePictogram,
    resetToDefaults,
    getPictogramsByCategory
  }
}
