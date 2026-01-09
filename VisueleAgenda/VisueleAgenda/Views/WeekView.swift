//
//  WeekView.swift
//  VisueleAgenda
//
//  Weekweergave met overzicht per dag
//

import SwiftUI

struct WeekView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let date: Date

    private var weekDays: [Date] {
        guard let weekInterval = Calendar.current.dateInterval(of: .weekOfYear, for: date) else {
            return []
        }

        var days: [Date] = []
        var currentDate = weekInterval.start

        for _ in 0..<7 {
            days.append(currentDate)
            currentDate = Calendar.current.date(byAdding: .day, value: 1, to: currentDate) ?? currentDate
        }

        return days
    }

    var body: some View {
        ScrollView {
            LazyVGrid(columns: [
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible())
            ], spacing: 16) {
                ForEach(weekDays, id: \.self) { day in
                    DayColumn(date: day)
                }
            }
            .padding()
        }
    }
}

struct DayColumn: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let date: Date

    private var dayItems: [ScheduleItem] {
        scheduleManager.items(for: date)
    }

    private var isToday: Bool {
        Calendar.current.isDateInToday(date)
    }

    var body: some View {
        VStack(spacing: 12) {
            // Dag header
            VStack(spacing: 4) {
                Text(dayName)
                    .font(.headline)
                    .foregroundStyle(isToday ? .white : .primary)

                Text("\(dayNumber)")
                    .font(.title2.bold())
                    .foregroundStyle(isToday ? .white : .primary)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 12)
            .background(isToday ? Color.blue : Color(.secondarySystemBackground))
            .clipShape(RoundedRectangle(cornerRadius: 12))

            // Pictogrammen voor die dag
            VStack(spacing: 12) {
                if dayItems.isEmpty {
                    Text("Geen activiteiten")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                        .padding(.vertical, 20)
                } else {
                    ForEach(dayItems) { item in
                        PictogramView(
                            pictogram: item.pictogram,
                            size: 80,
                            showLabel: false,
                            isCompleted: item.isCompleted
                        )
                        .onTapGesture {
                            scheduleManager.toggleCompletion(item)
                        }
                    }
                }
            }
            .frame(maxWidth: .infinity)
            .padding()
            .background(Color(.systemBackground))
            .clipShape(RoundedRectangle(cornerRadius: 12))

            Spacer()
        }
    }

    private var dayName: String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "nl_NL")
        formatter.dateFormat = "EEE"
        return formatter.string(from: date).capitalized
    }

    private var dayNumber: Int {
        Calendar.current.component(.day, from: date)
    }
}
