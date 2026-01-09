//
//  ContentView.swift
//  VisueleAgenda
//
//  Hoofdweergave met navigatie
//

import SwiftUI

enum ViewMode: String, CaseIterable {
    case dag = "Dag"
    case week = "Week"
    case maand = "Maand"
    case jaar = "Jaar"

    var icon: String {
        switch self {
        case .dag: return "calendar.day.timeline.left"
        case .week: return "calendar"
        case .maand: return "calendar.circle"
        case .jaar: return "calendar.badge.clock"
        }
    }
}

struct ContentView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    @EnvironmentObject var pictogramLibrary: PictogramLibrary

    @State private var selectedMode: ViewMode = .dag
    @State private var selectedDate = Date()
    @State private var showingLibrary = false
    @State private var showingSettings = false

    var body: some View {
        NavigationSplitView {
            // Sidebar met navigatie
            VStack(spacing: 0) {
                // Logo/Titel
                VStack(spacing: 8) {
                    Image(systemName: "calendar.badge.checkmark")
                        .font(.system(size: 50))
                        .foregroundStyle(.blue.gradient)
                    Text("Visuele Agenda")
                        .font(.title2.bold())
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 30)
                .background(Color.blue.opacity(0.1))

                // View mode knoppen
                List(selection: $selectedMode) {
                    ForEach(ViewMode.allCases, id: \.self) { mode in
                        HStack {
                            Image(systemName: mode.icon)
                                .font(.title2)
                                .frame(width: 40)
                            Text(mode.rawValue)
                                .font(.title3)
                        }
                        .padding(.vertical, 8)
                        .tag(mode)
                    }
                }
                .listStyle(.sidebar)

                Spacer()

                // Bottom knoppen
                VStack(spacing: 12) {
                    Button {
                        showingLibrary = true
                    } label: {
                        Label("Pictogrammen", systemImage: "photo.on.rectangle.angled")
                            .font(.headline)
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .tint(.purple)

                    Button {
                        showingSettings = true
                    } label: {
                        Label("Instellingen", systemImage: "gearshape.fill")
                            .font(.headline)
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .tint(.gray)
                }
                .padding()
            }
            .navigationSplitViewColumnWidth(min: 250, ideal: 300)
        } detail: {
            // Detail view op basis van mode
            VStack(spacing: 0) {
                // Datum navigatie
                DateNavigationBar(date: $selectedDate, mode: selectedMode)

                // Content
                Group {
                    switch selectedMode {
                    case .dag:
                        DayView(date: selectedDate)
                    case .week:
                        WeekView(date: selectedDate)
                    case .maand:
                        MonthView(date: selectedDate)
                    case .jaar:
                        YearView(date: selectedDate)
                    }
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Color(.systemGroupedBackground))
        }
        .sheet(isPresented: $showingLibrary) {
            PictogramLibraryView()
        }
        .sheet(isPresented: $showingSettings) {
            SettingsView()
        }
    }
}

// MARK: - Date Navigation Bar

struct DateNavigationBar: View {
    @Binding var date: Date
    let mode: ViewMode

    var body: some View {
        HStack {
            Button {
                adjustDate(by: -1)
            } label: {
                Image(systemName: "chevron.left.circle.fill")
                    .font(.system(size: 36))
            }

            Spacer()

            VStack(spacing: 4) {
                Text(dateString)
                    .font(.title.bold())
                Text(mode.rawValue)
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
            }

            Spacer()

            Button {
                adjustDate(by: 1)
            } label: {
                Image(systemName: "chevron.right.circle.fill")
                    .font(.system(size: 36))
            }

            Button {
                date = Date()
            } label: {
                Text("Vandaag")
                    .font(.headline)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 8)
                    .background(Color.blue)
                    .foregroundStyle(.white)
                    .clipShape(Capsule())
            }
            .padding(.leading, 8)
        }
        .padding()
        .background(Color(.systemBackground))
        .shadow(color: .black.opacity(0.1), radius: 2, y: 2)
    }

    private var dateString: String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "nl_NL")

        switch mode {
        case .dag:
            formatter.dateFormat = "EEEE d MMMM yyyy"
        case .week:
            return weekString
        case .maand:
            formatter.dateFormat = "MMMM yyyy"
        case .jaar:
            formatter.dateFormat = "yyyy"
        }

        return formatter.string(from: date).capitalized
    }

    private var weekString: String {
        let calendar = Calendar.current
        guard let weekInterval = calendar.dateInterval(of: .weekOfYear, for: date) else {
            return ""
        }

        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "nl_NL")
        formatter.dateFormat = "d MMM"

        let start = formatter.string(from: weekInterval.start)
        let end = formatter.string(from: weekInterval.end)

        return "Week: \(start) - \(end)"
    }

    private func adjustDate(by value: Int) {
        let calendar = Calendar.current

        switch mode {
        case .dag:
            date = calendar.date(byAdding: .day, value: value, to: date) ?? date
        case .week:
            date = calendar.date(byAdding: .weekOfYear, value: value, to: date) ?? date
        case .maand:
            date = calendar.date(byAdding: .month, value: value, to: date) ?? date
        case .jaar:
            date = calendar.date(byAdding: .year, value: value, to: date) ?? date
        }
    }
}
