//
//  ScheduleItem.swift
//  VisueleAgenda
//
//  Model voor agenda items
//

import Foundation

struct ScheduleItem: Identifiable, Codable, Equatable {
    let id: UUID
    var pictogram: Pictogram
    var date: Date
    var time: Date?  // Optionele tijd (voor dag planning)
    var duration: TimeInterval?  // In minuten
    var isCompleted: Bool
    var notes: String

    init(id: UUID = UUID(), pictogram: Pictogram, date: Date, time: Date? = nil, duration: TimeInterval? = nil, isCompleted: Bool = false, notes: String = "") {
        self.id = id
        self.pictogram = pictogram
        self.date = date
        self.time = time
        self.duration = duration
        self.isCompleted = isCompleted
        self.notes = notes
    }

    // Datum zonder tijd voor dag vergelijking
    var dayDate: Date {
        Calendar.current.startOfDay(for: date)
    }

    // Formatted tijd string
    var timeString: String {
        guard let time = time else { return "" }
        let formatter = DateFormatter()
        formatter.timeStyle = .short
        return formatter.string(from: time)
    }
}
