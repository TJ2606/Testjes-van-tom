import React from 'react'
import { format, addDays, addWeeks, addMonths, addYears, startOfWeek, endOfWeek } from 'date-fns'
import { nl } from 'date-fns/locale'
import './Header.css'

const Header = ({ currentView, selectedDate, onDateChange }) => {
  const navigatePrev = () => {
    switch (currentView) {
      case 'day':
        onDateChange(addDays(selectedDate, -1))
        break
      case 'week':
        onDateChange(addWeeks(selectedDate, -1))
        break
      case 'month':
        onDateChange(addMonths(selectedDate, -1))
        break
      case 'year':
        onDateChange(addYears(selectedDate, -1))
        break
    }
  }

  const navigateNext = () => {
    switch (currentView) {
      case 'day':
        onDateChange(addDays(selectedDate, 1))
        break
      case 'week':
        onDateChange(addWeeks(selectedDate, 1))
        break
      case 'month':
        onDateChange(addMonths(selectedDate, 1))
        break
      case 'year':
        onDateChange(addYears(selectedDate, 1))
        break
    }
  }

  const goToToday = () => {
    onDateChange(new Date())
  }

  const getDateString = () => {
    switch (currentView) {
      case 'day':
        return format(selectedDate, 'EEEE d MMMM yyyy', { locale: nl })
      case 'week': {
        const start = startOfWeek(selectedDate, { weekStartsOn: 1 })
        const end = endOfWeek(selectedDate, { weekStartsOn: 1 })
        return `${format(start, 'd MMM', { locale: nl })} - ${format(end, 'd MMM yyyy', { locale: nl })}`
      }
      case 'month':
        return format(selectedDate, 'MMMM yyyy', { locale: nl })
      case 'year':
        return format(selectedDate, 'yyyy', { locale: nl })
      default:
        return ''
    }
  }

  return (
    <header className="header">
      <div className="header__container">
        <button className="header__nav-btn" onClick={navigatePrev} title="Vorige">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="header__date">
          <h2 className="header__date-text">{getDateString()}</h2>
          <span className="header__view-label">{currentView === 'day' ? 'Dag' : currentView === 'week' ? 'Week' : currentView === 'month' ? 'Maand' : 'Jaar'}</span>
        </div>

        <button className="header__nav-btn" onClick={navigateNext} title="Volgende">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button className="header__today-btn" onClick={goToToday}>
          Vandaag
        </button>
      </div>
    </header>
  )
}

export default Header
