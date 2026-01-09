import React, { useState } from 'react'
import Pictogram from '../components/Pictogram'
import './PictogramLibrary.css'

const PictogramLibrary = ({ pictograms, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('Alle')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  const filteredPictograms = pictograms
    .getPictogramsByCategory(selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="pictogram-library" onClick={(e) => e.stopPropagation()}>
        <div className="pictogram-library__header">
          <h2>Pictogram Bibliotheek</h2>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>

        <div className="pictogram-library__toolbar">
          <input
            type="text"
            placeholder="Zoek pictogrammen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pictogram-library__search"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="pictogram-library__category"
          >
            {pictograms.categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button
            className="btn btn--primary"
            onClick={() => setShowAddForm(true)}
          >
            + Nieuw Pictogram
          </button>
        </div>

        <div className="pictogram-library__grid">
          {filteredPictograms.map((pictogram) => (
            <PictogramCard
              key={pictogram.id}
              pictogram={pictogram}
              onEdit={() => {}}
              onDelete={() => {
                if (confirm(`Weet je zeker dat je "${pictogram.name}" wilt verwijderen?`)) {
                  pictograms.deletePictogram(pictogram.id)
                }
              }}
            />
          ))}
        </div>

        {showAddForm && (
          <AddPictogramForm
            pictograms={pictograms}
            onClose={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  )
}

const PictogramCard = ({ pictogram, onEdit, onDelete }) => {
  return (
    <div className="pictogram-card">
      <Pictogram pictogram={pictogram} size={100} />
      <div className="pictogram-card__actions">
        <button
          className="pictogram-card__btn pictogram-card__btn--delete"
          onClick={onDelete}
          title="Verwijderen"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

const AddPictogramForm = ({ pictograms, onClose }) => {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('⭐')
  const [category, setCategory] = useState('Algemeen')
  const [color, setColor] = useState('#FFE5B4')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  const existingCategories = pictograms.categories.filter(c => c !== 'Alle')
  const [newCategory, setNewCategory] = useState('')
  const [isNewCategory, setIsNewCategory] = useState(false)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const finalCategory = isNewCategory ? newCategory : category

    const newPictogram = {
      name: name.trim(),
      emoji: imagePreview ? null : emoji,
      imageUrl: imagePreview || null,
      category: finalCategory,
      color
    }

    pictograms.addPictogram(newPictogram)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>Nieuw Pictogram</h2>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal__form">
          <div className="form-group">
            <label>Naam *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="bijv. Zwemmen"
              required
            />
          </div>

          <div className="form-group">
            <label>Afbeelding</label>
            <div className="form-image-options">
              {!imagePreview ? (
                <>
                  <input
                    type="text"
                    value={emoji}
                    onChange={(e) => setEmoji(e.target.value)}
                    placeholder="Emoji (bijv. 🏊)"
                    maxLength={2}
                    style={{ fontSize: '2rem', textAlign: 'center' }}
                  />
                  <span style={{ margin: '0 1rem' }}>of</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </>
              ) : (
                <div className="form-image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => {
                      setImageFile(null)
                      setImagePreview(null)
                    }}
                  >
                    Verwijderen
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Categorie</label>
            {!isNewCategory ? (
              <>
                <select
                  value={category}
                  onChange={(e) => {
                    if (e.target.value === '__new__') {
                      setIsNewCategory(true)
                    } else {
                      setCategory(e.target.value)
                    }
                  }}
                >
                  {existingCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="__new__">+ Nieuwe categorie...</option>
                </select>
              </>
            ) : (
              <>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Nieuwe categorie naam"
                  required
                />
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => setIsNewCategory(false)}
                  style={{ marginTop: '0.5rem' }}
                >
                  Annuleren
                </button>
              </>
            )}
          </div>

          <div className="form-group">
            <label>Achtergrond kleur</label>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="#FFE5B4"
                style={{ flex: 1 }}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Voorbeeld</label>
            <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
              <Pictogram
                pictogram={{
                  id: 'preview',
                  name: name || 'Voorbeeld',
                  emoji: imagePreview ? null : emoji,
                  imageUrl: imagePreview,
                  category: isNewCategory ? newCategory : category,
                  color
                }}
                size={120}
              />
            </div>
          </div>

          <div className="modal__actions">
            <button type="button" onClick={onClose} className="btn btn--secondary">
              Annuleren
            </button>
            <button type="submit" className="btn btn--primary" disabled={!name.trim()}>
              Toevoegen
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PictogramLibrary
