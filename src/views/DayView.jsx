import React, { useState } from 'react'
import Pictogram from '../components/Pictogram'
import './DayView.css'

const DayView = ({ date, pictograms, schedule }) => {
  const [selectedCategory, setSelectedCategory] = useState('Alle')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const dayItems = schedule.getItemsForDay(date)
  const filteredPictograms = pictograms.getPictogramsByCategory(selectedCategory)

  const handleDrop = (e) => {
    e.preventDefault()
    const pictogramData = e.dataTransfer.getData('pictogram')
    if (pictogramData) {
      const pictogram = JSON.parse(pictogramData)
      schedule.addItem({
        pictogram,
        date: date,
        time: null,
        duration: null,
        notes: ''
      })
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  const handleDeleteItem = (id) => {
    if (confirm('Weet je zeker dat je deze activiteit wilt verwijderen?')) {
      schedule.deleteItem(id)
    }
  }

  return (
    <div className="day-view">
      <div
        className="day-view__timeline"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="day-view__timeline-content">
          {dayItems.length === 0 ? (
            <div className="day-view__empty">
              <span className="day-view__empty-icon">📅</span>
              <h3>Nog geen activiteiten gepland</h3>
              <p>Sleep pictogrammen hierheen om activiteiten toe te voegen</p>
            </div>
          ) : (
            <div className="day-view__items">
              {dayItems.map((item) => (
                <div key={item.id} className="day-view__item fade-in">
                  {item.time && (
                    <div className="day-view__item-time">
                      {new Date(item.time).toLocaleTimeString('nl-NL', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                      {item.duration && (
                        <span className="day-view__item-duration">
                          {Math.round(item.duration / 60)} min
                        </span>
                      )}
                    </div>
                  )}

                  <div className="day-view__item-content">
                    <Pictogram
                      pictogram={item.pictogram}
                      size={120}
                      isCompleted={item.isCompleted}
                      onClick={() => schedule.toggleCompletion(item.id)}
                    />

                    {item.notes && (
                      <div className="day-view__item-notes">
                        <strong>Notities:</strong>
                        <p>{item.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="day-view__item-actions">
                    <button
                      className="day-view__action-btn day-view__action-btn--edit"
                      onClick={() => setEditingItem(item)}
                      title="Bewerken"
                    >
                      ✏️
                    </button>
                    <button
                      className="day-view__action-btn day-view__action-btn--delete"
                      onClick={() => handleDeleteItem(item.id)}
                      title="Verwijderen"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="day-view__sidebar">
        <div className="day-view__sidebar-header">
          <h3>Pictogrammen</h3>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="day-view__category-select"
          >
            {pictograms.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="day-view__pictogram-grid">
          {filteredPictograms.map((pictogram) => (
            <Pictogram
              key={pictogram.id}
              pictogram={pictogram}
              size={100}
              draggable={true}
            />
          ))}
        </div>
      </div>

      {editingItem && (
        <EditItemModal
          item={editingItem}
          onSave={(updates) => {
            schedule.updateItem(editingItem.id, updates)
            setEditingItem(null)
          }}
          onClose={() => setEditingItem(null)}
        />
      )}
    </div>
  )
}

// Edit Item Modal Component
const EditItemModal = ({ item, onSave, onClose }) => {
  const [time, setTime] = useState(
    item.time ? new Date(item.time).toLocaleTimeString('nl-NL', {
      hour: '2-digit',
      minute: '2-digit'
    }) : ''
  )
  const [duration, setDuration] = useState(item.duration ? Math.round(item.duration / 60) : 30)
  const [notes, setNotes] = useState(item.notes || '')
  const [hasTime, setHasTime] = useState(!!item.time)

  const handleSubmit = (e) => {
    e.preventDefault()

    let timeDate = null
    if (hasTime && time) {
      const [hours, minutes] = time.split(':')
      timeDate = new Date(item.date)
      timeDate.setHours(parseInt(hours), parseInt(minutes))
    }

    onSave({
      time: timeDate,
      duration: hasTime ? duration * 60 : null,
      notes: notes.trim()
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>Activiteit bewerken</h2>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={hasTime}
                onChange={(e) => setHasTime(e.target.checked)}
              />
              <span>Tijd toevoegen</span>
            </label>
          </div>

          {hasTime && (
            <>
              <div className="form-group">
                <label>Tijd</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Duur (minuten)</label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  step="5"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Notities (optioneel)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="3"
              placeholder="Voeg notities toe..."
            />
          </div>

          <div className="modal__actions">
            <button type="button" onClick={onClose} className="btn btn--secondary">
              Annuleren
            </button>
            <button type="submit" className="btn btn--primary">
              Opslaan
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DayView
