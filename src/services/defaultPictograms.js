// Standaard pictogrammen met emoji's als fallback

export const defaultPictograms = [
  {
    id: 'default-1',
    name: 'Ontbijt',
    emoji: '🍳',
    category: 'Eten',
    color: '#FFE5B4'
  },
  {
    id: 'default-2',
    name: 'Lunch',
    emoji: '🥪',
    category: 'Eten',
    color: '#FFE5B4'
  },
  {
    id: 'default-3',
    name: 'Avondeten',
    emoji: '🍽️',
    category: 'Eten',
    color: '#FFE5B4'
  },
  {
    id: 'default-4',
    name: 'Snack',
    emoji: '🍎',
    category: 'Eten',
    color: '#FFE5B4'
  },
  {
    id: 'default-5',
    name: 'School',
    emoji: '📚',
    category: 'Activiteiten',
    color: '#B4D7FF'
  },
  {
    id: 'default-6',
    name: 'Huiswerk',
    emoji: '✏️',
    category: 'Activiteiten',
    color: '#B4D7FF'
  },
  {
    id: 'default-7',
    name: 'Spelen',
    emoji: '🎮',
    category: 'Activiteiten',
    color: '#FFB4E5'
  },
  {
    id: 'default-8',
    name: 'Buiten spelen',
    emoji: '⚽',
    category: 'Activiteiten',
    color: '#C4FFB4'
  },
  {
    id: 'default-9',
    name: 'TV kijken',
    emoji: '📺',
    category: 'Activiteiten',
    color: '#FFB4E5'
  },
  {
    id: 'default-10',
    name: 'Muziek',
    emoji: '🎵',
    category: 'Activiteiten',
    color: '#FFB4E5'
  },
  {
    id: 'default-11',
    name: 'Slapen',
    emoji: '😴',
    category: 'Dagelijkse Routine',
    color: '#E5D4FF'
  },
  {
    id: 'default-12',
    name: 'Douchen',
    emoji: '🚿',
    category: 'Dagelijkse Routine',
    color: '#B4FFE5'
  },
  {
    id: 'default-13',
    name: 'Tanden poetsen',
    emoji: '🪥',
    category: 'Dagelijkse Routine',
    color: '#B4FFE5'
  },
  {
    id: 'default-14',
    name: 'Aankleden',
    emoji: '👕',
    category: 'Dagelijkse Routine',
    color: '#B4FFE5'
  },
  {
    id: 'default-15',
    name: 'Therapie',
    emoji: '🏥',
    category: 'Zorg',
    color: '#FFD4B4'
  },
  {
    id: 'default-16',
    name: 'Dokter',
    emoji: '👨‍⚕️',
    category: 'Zorg',
    color: '#FFD4B4'
  },
  {
    id: 'default-17',
    name: 'Auto rijden',
    emoji: '🚗',
    category: 'Transport',
    color: '#D4E5FF'
  },
  {
    id: 'default-18',
    name: 'Bus',
    emoji: '🚌',
    category: 'Transport',
    color: '#D4E5FF'
  },
  {
    id: 'default-19',
    name: 'Familie bezoek',
    emoji: '👨‍👩‍👧',
    category: 'Sociaal',
    color: '#FFE5D4'
  },
  {
    id: 'default-20',
    name: 'Vriendjes',
    emoji: '👫',
    category: 'Sociaal',
    color: '#FFE5D4'
  }
]

export const getCategories = (pictograms) => {
  const categories = new Set(pictograms.map(p => p.category))
  return ['Alle', ...Array.from(categories).sort()]
}
