import { useState, useEffect } from 'react'
import { scheduleStorage } from '../services/storage'
import {
  startOfDay,
  startOfWeek,
  startOfMonth,
  startOfYear,
  endOfWeek,
  endOfMonth,
  endOfYear,
  isWithinInterval,
  isSameDay,
  parseISO
} from 'date-fns'

export const useSchedule = () => {
  const [scheduleItems, setScheduleItems] = useState([])
  const [loading, setLoading] = useState(true)

  // Load schedule items on mount
  useEffect(() => {
    const stored = scheduleStorage.getAll()
    // Parse date strings back to Date objects
    const parsed = stored.map(item => ({
      ...item,
      date: typeof item.date === 'string' ? parseISO(item.date) : new Date(item.date),
      time: item.time ? (typeof item.time === 'string' ? parseISO(item.time) : new Date(item.time)) : null
    }))
    setScheduleItems(parsed)
    setLoading(false)
  }, [])

  const saveItems = (items) => {
    setScheduleItems(items)
    scheduleStorage.save(items)
  }

  const addItem = (item) => {
    const newItem = {
      ...item,
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      isCompleted: false
    }
    const updated = [...scheduleItems, newItem]
    saveItems(updated)
    return newItem
  }

  const updateItem = (id, updates) => {
    const updated = scheduleItems.map(item =>
      item.id === id ? { ...item, ...updates } : item
    )
    saveItems(updated)
  }

  const deleteItem = (id) => {
    const updated = scheduleItems.filter(item => item.id !== id)
    saveItems(updated)
  }

  const toggleCompletion = (id) => {
    const updated = scheduleItems.map(item =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    )
    saveItems(updated)
  }

  const deleteAllItems = () => {
    setScheduleItems([])
    scheduleStorage.deleteAll()
  }

  // Filter functions
  const getItemsForDay = (date) => {
    return scheduleItems
      .filter(item => isSameDay(item.date, date))
      .sort((a, b) => {
        if (a.time && b.time) {
          return new Date(a.time) - new Date(b.time)
        }
        if (a.time) return -1
        if (b.time) return 1
        return 0
      })
  }

  const getItemsForWeek = (date) => {
    const start = startOfWeek(date, { weekStartsOn: 1 }) // Monday
    const end = endOfWeek(date, { weekStartsOn: 1 })
    return scheduleItems
      .filter(item => isWithinInterval(item.date, { start, end }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const getItemsForMonth = (date) => {
    const start = startOfMonth(date)
    const end = endOfMonth(date)
    return scheduleItems
      .filter(item => isWithinInterval(item.date, { start, end }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const getItemsForYear = (date) => {
    const start = startOfYear(date)
    const end = endOfYear(date)
    return scheduleItems
      .filter(item => isWithinInterval(item.date, { start, end }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  return {
    scheduleItems,
    loading,
    addItem,
    updateItem,
    deleteItem,
    toggleCompletion,
    deleteAllItems,
    getItemsForDay,
    getItemsForWeek,
    getItemsForMonth,
    getItemsForYear
  }
}
