import React, { useState } from 'react'
import { usePictograms } from './hooks/usePictograms'
import { useSchedule } from './hooks/useSchedule'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DayView from './views/DayView'
import WeekView from './views/WeekView'
import MonthView from './views/MonthView'
import YearView from './views/YearView'
import PictogramLibrary from './views/PictogramLibrary'
import Settings from './views/Settings'
import './App.css'

const App = () => {
  const [currentView, setCurrentView] = useState('day')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showLibrary, setShowLibrary] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  const pictograms = usePictograms()
  const schedule = useSchedule()

  if (pictograms.loading || schedule.loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Visuele Agenda wordt geladen...</p>
      </div>
    )
  }

  const renderView = () => {
    switch (currentView) {
      case 'day':
        return <DayView date={selectedDate} pictograms={pictograms} schedule={schedule} />
      case 'week':
        return <WeekView date={selectedDate} pictograms={pictograms} schedule={schedule} />
      case 'month':
        return <MonthView date={selectedDate} pictograms={pictograms} schedule={schedule} />
      case 'year':
        return <YearView date={selectedDate} pictograms={pictograms} schedule={schedule} />
      default:
        return <DayView date={selectedDate} pictograms={pictograms} schedule={schedule} />
    }
  }

  return (
    <div className="app">
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        onShowLibrary={() => setShowLibrary(true)}
        onShowSettings={() => setShowSettings(true)}
      />

      <div className="app__main">
        <Header
          currentView={currentView}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        <main className="app__content">
          {renderView()}
        </main>
      </div>

      {showLibrary && (
        <PictogramLibrary
          pictograms={pictograms}
          onClose={() => setShowLibrary(false)}
        />
      )}

      {showSettings && (
        <Settings
          schedule={schedule}
          pictograms={pictograms}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

export default App
