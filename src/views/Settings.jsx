import React from 'react'
import './Settings.css'

const Settings = ({ schedule, pictograms, onClose }) => {
  const totalItems = schedule.scheduleItems.length
  const completedItems = schedule.scheduleItems.filter(item => item.isCompleted).length
  const totalPictograms = pictograms.pictograms.length

  const handleClearSchedule = () => {
    if (confirm('Weet je zeker dat je alle activiteiten wilt verwijderen? Dit kan niet ongedaan worden gemaakt.')) {
      schedule.deleteAllItems()
      alert('Alle activiteiten zijn verwijderd.')
    }
  }

  const handleResetPictograms = () => {
    if (confirm('Weet je zeker dat je alle pictogrammen wilt resetten naar de standaard set? Dit kan niet ongedaan worden gemaakt.')) {
      pictograms.resetToDefaults()
      alert('Pictogrammen zijn gereset naar standaard.')
    }
  }

  const handleExportData = () => {
    const data = {
      pictograms: pictograms.pictograms,
      scheduleItems: schedule.scheduleItems,
      exportDate: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `visuele-agenda-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="settings" onClick={(e) => e.stopPropagation()}>
        <div className="settings__header">
          <h2>Instellingen</h2>
          <button className="modal__close" onClick={onClose}>×</button>
        </div>

        <div className="settings__content">
          <section className="settings__section">
            <h3>Algemeen</h3>
            <div className="settings__info">
              <div className="settings__info-item">
                <span className="settings__info-label">App naam</span>
                <span className="settings__info-value">Visuele Agenda</span>
              </div>
              <div className="settings__info-item">
                <span className="settings__info-label">Versie</span>
                <span className="settings__info-value">1.0.0</span>
              </div>
            </div>
          </section>

          <section className="settings__section">
            <h3>Statistieken</h3>
            <div className="settings__stats">
              <div className="settings__stat">
                <div className="settings__stat-value">{totalPictograms}</div>
                <div className="settings__stat-label">Pictogrammen</div>
              </div>
              <div className="settings__stat">
                <div className="settings__stat-value">{totalItems}</div>
                <div className="settings__stat-label">Activiteiten</div>
              </div>
              <div className="settings__stat settings__stat--success">
                <div className="settings__stat-value">{completedItems}</div>
                <div className="settings__stat-label">Voltooid</div>
              </div>
            </div>
          </section>

          <section className="settings__section">
            <h3>Gegevens Beheer</h3>
            <div className="settings__actions">
              <button
                className="btn btn--secondary"
                onClick={handleExportData}
              >
                📥 Backup maken
              </button>

              <button
                className="btn btn--warning"
                onClick={handleClearSchedule}
              >
                🗑️ Agenda leegmaken
              </button>

              <button
                className="btn btn--warning"
                onClick={handleResetPictograms}
              >
                🔄 Reset pictogrammen
              </button>
            </div>
          </section>

          <section className="settings__section">
            <h3>Over</h3>
            <div className="settings__about">
              <p>
                <strong>Visuele Agenda</strong> is speciaal ontworpen voor kinderen met autisme
                en communicatie-uitdagingen. De app helpt om dagelijkse routines en activiteiten
                visueel weer te geven met aanpasbare pictogrammen.
              </p>
              <p>
                Alle gegevens worden veilig opgeslagen in je browser en blijven op je apparaat.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Settings
