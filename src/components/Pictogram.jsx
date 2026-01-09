import React from 'react'
import './Pictogram.css'

const Pictogram = ({
  pictogram,
  size = 100,
  showLabel = true,
  isCompleted = false,
  onClick,
  draggable = false,
  className = ''
}) => {
  const handleDragStart = (e) => {
    if (draggable) {
      e.dataTransfer.setData('pictogram', JSON.stringify(pictogram))
      e.dataTransfer.effectAllowed = 'copy'
    }
  }

  return (
    <div
      className={`pictogram ${isCompleted ? 'pictogram--completed' : ''} ${className}`}
      style={{ width: `${size}px` }}
      onClick={onClick}
      draggable={draggable}
      onDragStart={handleDragStart}
    >
      <div
        className="pictogram__card"
        style={{
          backgroundColor: pictogram.color,
          width: `${size}px`,
          height: `${size}px`
        }}
      >
        {pictogram.imageUrl ? (
          <img
            src={pictogram.imageUrl}
            alt={pictogram.name}
            className="pictogram__image"
          />
        ) : (
          <span className="pictogram__emoji" style={{ fontSize: `${size * 0.5}px` }}>
            {pictogram.emoji}
          </span>
        )}

        {isCompleted && (
          <div className="pictogram__checkmark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {showLabel && (
        <div className="pictogram__label" style={{ width: `${size}px` }}>
          {pictogram.name}
        </div>
      )}
    </div>
  )
}

export default Pictogram
