//
//  MonthView.swift
//  VisueleAgenda
//
//  Maandweergave met kalender overzicht
//

import SwiftUI

struct MonthView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let date: Date

    private var monthDays: [Date] {
        guard let monthInterval = Calendar.current.dateInterval(of: .month, for: date) else {
            return []
        }

        var days: [Date] = []
        var currentDate = monthInterval.start

        // Start vanaf de eerste maandag voor/van de maand
        let weekday = Calendar.current.component(.weekday, from: currentDate)
        let offset = (weekday == 1) ? 6 : weekday - 2  // Maandag = 0
        currentDate = Calendar.current.date(byAdding: .day, value: -offset, to: currentDate) ?? currentDate

        // Genereer 42 dagen (6 weken)
        for _ in 0..<42 {
            days.append(currentDate)
            currentDate = Calendar.current.date(byAdding: .day, value: 1, to: currentDate) ?? currentDate
        }

        return days
    }

    var body: some View {
        VStack(spacing: 0) {
            // Dag headers
            HStack(spacing: 0) {
                ForEach(["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"], id: \.self) { day in
                    Text(day)
                        .font(.headline)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 8)
                }
            }
            .background(Color(.secondarySystemBackground))

            // Kalender grid
            ScrollView {
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 2), count: 7), spacing: 2) {
                    ForEach(monthDays, id: \.self) { day in
                        MonthDayCell(date: day, currentMonth: date)
                    }
                }
            }
        }
        .background(Color(.systemGroupedBackground))
    }
}

struct MonthDayCell: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let date: Date
    let currentMonth: Date

    private var dayItems: [ScheduleItem] {
        scheduleManager.items(for: date)
    }

    private var isToday: Bool {
        Calendar.current.isDateInToday(date)
    }

    private var isCurrentMonth: Bool {
        Calendar.current.isDate(date, equalTo: currentMonth, toGranularity: .month)
    }

    private var dayNumber: Int {
        Calendar.current.component(.day, from: date)
    }

    var body: some View {
        VStack(spacing: 8) {
            // Dag nummer
            Text("\(dayNumber)")
                .font(.headline)
                .foregroundStyle(isToday ? .white : (isCurrentMonth ? .primary : .secondary))
                .frame(width: 30, height: 30)
                .background(isToday ? Color.blue : Color.clear)
                .clipShape(Circle())

            // Pictogrammen (max 3)
            VStack(spacing: 4) {
                ForEach(dayItems.prefix(3)) { item in
                    PictogramView(
                        pictogram: item.pictogram,
                        size: 40,
                        showLabel: false,
                        isCompleted: item.isCompleted
                    )
                }

                if dayItems.count > 3 {
                    Text("+\(dayItems.count - 3)")
                        .font(.caption2.bold())
                        .foregroundStyle(.secondary)
                }
            }

            Spacer()
        }
        .frame(maxWidth: .infinity, minHeight: 120)
        .padding(8)
        .background(isCurrentMonth ? Color(.systemBackground) : Color(.systemBackground).opacity(0.5))
        .opacity(isCurrentMonth ? 1.0 : 0.5)
    }
}
