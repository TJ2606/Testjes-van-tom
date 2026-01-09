import React from 'react'
import { startOfWeek, addDays, format } from 'date-fns'
import { nl } from 'date-fns/locale'
import Pictogram from '../components/Pictogram'
import './WeekView.css'

const WeekView = ({ date, schedule }) => {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 })
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  return (
    <div className="week-view">
      <div className="week-view__grid">
        {weekDays.map((day) => (
          <DayColumn key={day.toISOString()} day={day} schedule={schedule} />
        ))}
      </div>
    </div>
  )
}

const DayColumn = ({ day, schedule }) => {
  const isToday = new Date().toDateString() === day.toDateString()
  const dayItems = schedule.getItemsForDay(day)

  return (
    <div className={`week-view__day ${isToday ? 'week-view__day--today' : ''}`}>
      <div className="week-view__day-header">
        <div className="week-view__day-name">
          {format(day, 'EEE', { locale: nl })}
        </div>
        <div className="week-view__day-number">
          {format(day, 'd')}
        </div>
      </div>

      <div className="week-view__day-content">
        {dayItems.length === 0 ? (
          <div className="week-view__empty">Geen activiteiten</div>
        ) : (
          <div className="week-view__items">
            {dayItems.map((item) => (
              <div key={item.id} className="week-view__item fade-in">
                <Pictogram
                  pictogram={item.pictogram}
                  size={80}
                  showLabel={false}
                  isCompleted={item.isCompleted}
                  onClick={() => schedule.toggleCompletion(item.id)}
                />
                {item.time && (
                  <div className="week-view__item-time">
                    {new Date(item.time).toLocaleTimeString('nl-NL', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WeekView
