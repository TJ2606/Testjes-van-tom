import React from 'react'
import { startOfYear, addMonths, format } from 'date-fns'
import { nl } from 'date-fns/locale'
import Pictogram from '../components/Pictogram'
import './YearView.css'

const YearView = ({ date, schedule }) => {
  const yearStart = startOfYear(date)
  const months = Array.from({ length: 12 }, (_, i) => addMonths(yearStart, i))

  return (
    <div className="year-view">
      <div className="year-view__grid">
        {months.map((month) => (
          <MonthCard key={month.toISOString()} month={month} schedule={schedule} />
        ))}
      </div>
    </div>
  )
}

const MonthCard = ({ month, schedule }) => {
  const monthItems = schedule.getItemsForMonth(month)
  const completedItems = monthItems.filter(item => item.isCompleted)

  // Count pictograms
  const pictogramCounts = monthItems.reduce((acc, item) => {
    const id = item.pictogram.id
    acc[id] = acc[id] || { pictogram: item.pictogram, count: 0 }
    acc[id].count++
    return acc
  }, {})

  const topPictograms = Object.values(pictogramCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)

  return (
    <div className="year-view__month fade-in">
      <div className="year-view__month-header">
        <h3>{format(month, 'MMMM', { locale: nl })}</h3>
      </div>

      <div className="year-view__month-stats">
        <div className="year-view__stat">
          <div className="year-view__stat-value">{monthItems.length}</div>
          <div className="year-view__stat-label">Activiteiten</div>
        </div>

        <div className="year-view__stat year-view__stat--success">
          <div className="year-view__stat-value">{completedItems.length}</div>
          <div className="year-view__stat-label">Voltooid</div>
        </div>
      </div>

      {topPictograms.length > 0 ? (
        <>
          <div className="year-view__section-title">Meest gebruikt:</div>
          <div className="year-view__pictograms">
            {topPictograms.map(({ pictogram, count }) => (
              <div key={pictogram.id} className="year-view__pictogram-item">
                <Pictogram pictogram={pictogram} size={60} showLabel={false} />
                <div className="year-view__pictogram-count">{count}×</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="year-view__empty">Geen activiteiten</div>
      )}
    </div>
  )
}

export default YearView
