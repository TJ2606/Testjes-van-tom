import React from 'react'
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format, isSameMonth } from 'date-fns'
import { nl } from 'date-fns/locale'
import Pictogram from '../components/Pictogram'
import './MonthView.css'

const MonthView = ({ date, schedule }) => {
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 })
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const days = []
  let day = startDate
  while (day <= endDate) {
    days.push(day)
    day = addDays(day, 1)
  }

  const weekDays = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo']

  return (
    <div className="month-view">
      <div className="month-view__calendar">
        <div className="month-view__weekdays">
          {weekDays.map((dayName) => (
            <div key={dayName} className="month-view__weekday">
              {dayName}
            </div>
          ))}
        </div>

        <div className="month-view__days">
          {days.map((day) => (
            <DayCell key={day.toISOString()} day={day} currentMonth={date} schedule={schedule} />
          ))}
        </div>
      </div>
    </div>
  )
}

const DayCell = ({ day, currentMonth, schedule }) => {
  const isToday = new Date().toDateString() === day.toDateString()
  const isCurrentMonth = isSameMonth(day, currentMonth)
  const dayItems = schedule.getItemsForDay(day)
  const displayItems = dayItems.slice(0, 3)
  const remainingCount = dayItems.length - 3

  return (
    <div className={`month-view__day ${isCurrentMonth ? '' : 'month-view__day--other-month'} ${isToday ? 'month-view__day--today' : ''}`}>
      <div className="month-view__day-number">
        {format(day, 'd')}
      </div>

      <div className="month-view__day-content">
        {displayItems.map((item) => (
          <div key={item.id} className="month-view__item fade-in">
            <Pictogram
              pictogram={item.pictogram}
              size={40}
              showLabel={false}
              isCompleted={item.isCompleted}
              onClick={() => schedule.toggleCompletion(item.id)}
            />
          </div>
        ))}

        {remainingCount > 0 && (
          <div className="month-view__more">
            +{remainingCount}
          </div>
        )}
      </div>
    </div>
  )
}

export default MonthView
