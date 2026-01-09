//
//  ScheduleManager.swift
//  VisueleAgenda
//
//  Beheer van agenda items en opslag
//

import Foundation
import Combine

class ScheduleManager: ObservableObject {
    @Published var scheduleItems: [ScheduleItem] = []

    private let saveKey = "VisueleAgenda_ScheduleItems"

    init() {
        loadScheduleItems()
    }

    // MARK: - Schedule Operations

    func addItem(_ item: ScheduleItem) {
        scheduleItems.append(item)
        saveScheduleItems()
    }

    func updateItem(_ item: ScheduleItem) {
        if let index = scheduleItems.firstIndex(where: { $0.id == item.id }) {
            scheduleItems[index] = item
            saveScheduleItems()
        }
    }

    func deleteItem(_ item: ScheduleItem) {
        scheduleItems.removeAll { $0.id == item.id }
        saveScheduleItems()
    }

    func toggleCompletion(_ item: ScheduleItem) {
        if let index = scheduleItems.firstIndex(where: { $0.id == item.id }) {
            scheduleItems[index].isCompleted.toggle()
            saveScheduleItems()
        }
    }

    // MARK: - Filtering

    func items(for date: Date) -> [ScheduleItem] {
        let dayStart = Calendar.current.startOfDay(for: date)
        return scheduleItems
            .filter { Calendar.current.isDate($0.date, inSameDayAs: dayStart) }
            .sorted { item1, item2 in
                guard let time1 = item1.time, let time2 = item2.time else {
                    return item1.time != nil
                }
                return time1 < time2
            }
    }

    func items(for week: Date) -> [ScheduleItem] {
        guard let weekInterval = Calendar.current.dateInterval(of: .weekOfYear, for: week) else {
            return []
        }
        return scheduleItems
            .filter { weekInterval.contains($0.date) }
            .sorted { $0.date < $1.date }
    }

    func items(for month: Date) -> [ScheduleItem] {
        guard let monthInterval = Calendar.current.dateInterval(of: .month, for: month) else {
            return []
        }
        return scheduleItems
            .filter { monthInterval.contains($0.date) }
            .sorted { $0.date < $1.date }
    }

    func items(for year: Date) -> [ScheduleItem] {
        guard let yearInterval = Calendar.current.dateInterval(of: .year, for: year) else {
            return []
        }
        return scheduleItems
            .filter { yearInterval.contains($0.date) }
            .sorted { $0.date < $1.date }
    }

    // MARK: - Persistence

    private func saveScheduleItems() {
        if let encoded = try? JSONEncoder().encode(scheduleItems) {
            UserDefaults.standard.set(encoded, forKey: saveKey)
        }
    }

    private func loadScheduleItems() {
        if let data = UserDefaults.standard.data(forKey: saveKey),
           let decoded = try? JSONDecoder().decode([ScheduleItem].self, from: data) {
            scheduleItems = decoded
        }
    }

    // MARK: - Bulk Operations

    func deleteAllItems() {
        scheduleItems.removeAll()
        saveScheduleItems()
    }

    func duplicateWeek(from sourceWeek: Date, to targetWeek: Date) {
        let sourceItems = items(for: sourceWeek)

        for item in sourceItems {
            let dayOffset = Calendar.current.dateComponents([.day], from: Calendar.current.startOfDay(for: sourceWeek), to: item.date).day ?? 0

            if let newDate = Calendar.current.date(byAdding: .day, value: dayOffset, to: targetWeek) {
                var newItem = item
                newItem.id = UUID()
                newItem.date = newDate
                newItem.isCompleted = false
                addItem(newItem)
            }
        }
    }
}
