// LocalStorage service voor data persistentie

const STORAGE_KEYS = {
  PICTOGRAMS: 'visuele_agenda_pictograms',
  SCHEDULE_ITEMS: 'visuele_agenda_schedule_items',
  SETTINGS: 'visuele_agenda_settings'
}

// Helper functions
const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error)
    return defaultValue
  }
}

const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error)
    return false
  }
}

// Pictogram storage
export const pictogramStorage = {
  getAll: () => getFromStorage(STORAGE_KEYS.PICTOGRAMS, []),
  save: (pictograms) => setToStorage(STORAGE_KEYS.PICTOGRAMS, pictograms),
  add: (pictogram) => {
    const pictograms = pictogramStorage.getAll()
    pictograms.push(pictogram)
    return pictogramStorage.save(pictograms)
  },
  update: (id, updatedPictogram) => {
    const pictograms = pictogramStorage.getAll()
    const index = pictograms.findIndex(p => p.id === id)
    if (index !== -1) {
      pictograms[index] = { ...pictograms[index], ...updatedPictogram }
      return pictogramStorage.save(pictograms)
    }
    return false
  },
  delete: (id) => {
    const pictograms = pictogramStorage.getAll()
    const filtered = pictograms.filter(p => p.id !== id)
    return pictogramStorage.save(filtered)
  }
}

// Schedule items storage
export const scheduleStorage = {
  getAll: () => getFromStorage(STORAGE_KEYS.SCHEDULE_ITEMS, []),
  save: (items) => setToStorage(STORAGE_KEYS.SCHEDULE_ITEMS, items),
  add: (item) => {
    const items = scheduleStorage.getAll()
    items.push(item)
    return scheduleStorage.save(items)
  },
  update: (id, updatedItem) => {
    const items = scheduleStorage.getAll()
    const index = items.findIndex(i => i.id === id)
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem }
      return scheduleStorage.save(items)
    }
    return false
  },
  delete: (id) => {
    const items = scheduleStorage.getAll()
    const filtered = items.filter(i => i.id !== id)
    return scheduleStorage.save(filtered)
  },
  deleteAll: () => scheduleStorage.save([])
}

// Settings storage
export const settingsStorage = {
  get: () => getFromStorage(STORAGE_KEYS.SETTINGS, {
    theme: 'light',
    language: 'nl',
    showCompletedItems: true
  }),
  save: (settings) => setToStorage(STORAGE_KEYS.SETTINGS, settings)
}

// Clear all data (for reset)
export const clearAllData = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key)
  })
}
