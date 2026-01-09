//
//  YearView.swift
//  VisueleAgenda
//
//  Jaaroverzicht met alle maanden
//

import SwiftUI

struct YearView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let date: Date

    private var year: Int {
        Calendar.current.component(.year, from: date)
    }

    private var months: [Date] {
        var monthDates: [Date] = []
        let calendar = Calendar.current

        for month in 1...12 {
            if let monthDate = calendar.date(from: DateComponents(year: year, month: month, day: 1)) {
                monthDates.append(monthDate)
            }
        }

        return monthDates
    }

    var body: some View {
        ScrollView {
            LazyVGrid(columns: [
                GridItem(.flexible()),
                GridItem(.flexible()),
                GridItem(.flexible())
            ], spacing: 20) {
                ForEach(months, id: \.self) { month in
                    MiniMonthView(month: month)
                }
            }
            .padding()
        }
    }
}

struct MiniMonthView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager

    let month: Date

    private var monthName: String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "nl_NL")
        formatter.dateFormat = "MMMM"
        return formatter.string(from: month).capitalized
    }

    private var monthItems: [ScheduleItem] {
        scheduleManager.items(for: month)
    }

    private var totalItems: Int {
        monthItems.count
    }

    private var completedItems: Int {
        monthItems.filter { $0.isCompleted }.count
    }

    private var topPictograms: [Pictogram] {
        // Groepeer pictogrammen en tel ze
        let pictogramCounts = Dictionary(grouping: monthItems) { $0.pictogram }
            .mapValues { $0.count }
            .sorted { $0.value > $1.value }

        return pictogramCounts.prefix(6).map { $0.key }
    }

    var body: some View {
        VStack(spacing: 12) {
            // Maand header
            Text(monthName)
                .font(.headline)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 8)
                .background(Color.blue.opacity(0.2))
                .clipShape(RoundedRectangle(cornerRadius: 8))

            // Stats
            HStack {
                VStack {
                    Text("\(totalItems)")
                        .font(.title2.bold())
                    Text("Activiteiten")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }

                Divider()
                    .frame(height: 40)

                VStack {
                    Text("\(completedItems)")
                        .font(.title2.bold())
                        .foregroundStyle(.green)
                    Text("Voltooid")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
            }
            .padding(.vertical, 8)

            // Top pictogrammen
            if !topPictograms.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Meest gebruikt:")
                        .font(.caption.bold())
                        .foregroundStyle(.secondary)

                    LazyVGrid(columns: [
                        GridItem(.flexible()),
                        GridItem(.flexible()),
                        GridItem(.flexible())
                    ], spacing: 8) {
                        ForEach(topPictograms) { pictogram in
                            PictogramView(pictogram: pictogram, size: 60, showLabel: false)
                        }
                    }
                }
            } else {
                Text("Geen activiteiten")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .padding(.vertical, 20)
            }
        }
        .padding()
        .background(Color(.systemBackground))
        .clipShape(RoundedRectangle(cornerRadius: 12))
        .shadow(color: .black.opacity(0.1), radius: 4, y: 2)
    }
}
