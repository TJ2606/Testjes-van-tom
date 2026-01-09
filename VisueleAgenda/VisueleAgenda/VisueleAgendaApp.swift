//
//  VisueleAgendaApp.swift
//  VisueleAgenda
//
//  iPad app voor visuele planning met pictogrammen
//

import SwiftUI

@main
struct VisueleAgendaApp: App {
    @StateObject private var scheduleManager = ScheduleManager()
    @StateObject private var pictogramLibrary = PictogramLibrary()

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(scheduleManager)
                .environmentObject(pictogramLibrary)
        }
    }
}
