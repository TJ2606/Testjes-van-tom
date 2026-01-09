//
//  SettingsView.swift
//  VisueleAgenda
//
//  Instellingen weergave
//

import SwiftUI

struct SettingsView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @Environment(\.dismiss) var dismiss

    @State private var showingResetAlert = false
    @State private var showingClearScheduleAlert = false

    var body: some View {
        NavigationView {
            Form {
                Section("Algemeen") {
                    HStack {
                        Text("App naam")
                        Spacer()
                        Text("Visuele Agenda")
                            .foregroundStyle(.secondary)
                    }

                    HStack {
                        Text("Versie")
                        Spacer()
                        Text("1.0")
                            .foregroundStyle(.secondary)
                    }
                }

                Section("Statistieken") {
                    HStack {
                        Text("Totaal aantal pictogrammen")
                        Spacer()
                        Text("\(pictogramLibrary.pictograms.count)")
                            .foregroundStyle(.secondary)
                    }

                    HStack {
                        Text("Totaal aantal activiteiten")
                        Spacer()
                        Text("\(scheduleManager.scheduleItems.count)")
                            .foregroundStyle(.secondary)
                    }

                    HStack {
                        Text("Voltooide activiteiten")
                        Spacer()
                        Text("\(completedCount)")
                            .foregroundStyle(.green)
                    }
                }

                Section("Gegevens beheer") {
                    Button(role: .destructive) {
                        showingClearScheduleAlert = true
                    } label: {
                        Label("Agenda leegmaken", systemImage: "calendar.badge.minus")
                    }

                    Button(role: .destructive) {
                        showingResetAlert = true
                    } label: {
                        Label("Reset naar standaard pictogrammen", systemImage: "arrow.counterclockwise")
                    }
                }

                Section("Over") {
                    Text("Visuele Agenda is speciaal ontworpen voor kinderen met autisme en communicatie-uitdagingen. De app helpt om dagelijkse routines en activiteiten visueel weer te geven met aanpasbare pictogrammen.")
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            .navigationTitle("Instellingen")
            .navigationBarTitleDisplayMode(.large)
            .toolbar {
                ToolbarItem(placement: .primaryAction) {
                    Button("Klaar") {
                        dismiss()
                    }
                }
            }
            .alert("Agenda leegmaken?", isPresented: $showingClearScheduleAlert) {
                Button("Annuleren", role: .cancel) { }
                Button("Leegmaken", role: .destructive) {
                    scheduleManager.deleteAllItems()
                }
            } message: {
                Text("Weet je zeker dat je alle activiteiten uit de agenda wilt verwijderen?")
            }
            .alert("Pictogrammen resetten?", isPresented: $showingResetAlert) {
                Button("Annuleren", role: .cancel) { }
                Button("Reset", role: .destructive) {
                    pictogramLibrary.resetToDefaults()
                }
            } message: {
                Text("Dit verwijdert al je aangepaste pictogrammen en herstelt de standaard set.")
            }
        }
    }

    private var completedCount: Int {
        scheduleManager.scheduleItems.filter { $0.isCompleted }.count
    }
}
