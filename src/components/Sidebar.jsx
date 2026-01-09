import React from 'react'
import './Sidebar.css'

const Sidebar = ({ currentView, onViewChange, onShowLibrary, onShowSettings }) => {
  const views = [
    { id: 'day', label: 'Dag', icon: '📅' },
    { id: 'week', label: 'Week', icon: '📆' },
    { id: 'month', label: 'Maand', icon: '🗓️' },
    { id: 'year', label: 'Jaar', icon: '📊' }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <span className="sidebar__logo-icon">✨</span>
          <h1 className="sidebar__title">Visuele Agenda</h1>
        </div>
      </div>

      <nav className="sidebar__nav">
        {views.map(view => (
          <button
            key={view.id}
            className={`sidebar__nav-item ${currentView === view.id ? 'sidebar__nav-item--active' : ''}`}
            onClick={() => onViewChange(view.id)}
          >
            <span className="sidebar__nav-icon">{view.icon}</span>
            <span className="sidebar__nav-label">{view.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__actions">
        <button className="sidebar__action-btn sidebar__action-btn--library" onClick={onShowLibrary}>
          <span>🎨</span>
          <span>Pictogrammen</span>
        </button>

        <button className="sidebar__action-btn sidebar__action-btn--settings" onClick={onShowSettings}>
          <span>⚙️</span>
          <span>Instellingen</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
