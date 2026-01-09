//
//  AddScheduleItemView.swift
//  VisueleAgenda
//
//  Formulier voor toevoegen van agenda items
//

import SwiftUI

struct AddScheduleItemView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @Environment(\.dismiss) var dismiss

    let date: Date

    @State private var selectedPictogram: Pictogram?
    @State private var selectedDate: Date
    @State private var includeTime: Bool = false
    @State private var selectedTime: Date = Date()
    @State private var duration: Double = 30
    @State private var notes: String = ""

    init(date: Date) {
        self.date = date
        _selectedDate = State(initialValue: date)
    }

    var body: some View {
        NavigationView {
            Form {
                Section("Selecteer Pictogram") {
                    if let pictogram = selectedPictogram {
                        HStack {
                            PictogramView(pictogram: pictogram, size: 80)
                            Spacer()
                            Button("Wijzig") {
                                selectedPictogram = nil
                            }
                        }
                    } else {
                        PictogramSelector(selectedPictogram: $selectedPictogram)
                    }
                }

                Section("Datum en Tijd") {
                    DatePicker("Datum", selection: $selectedDate, displayedComponents: .date)

                    Toggle("Tijd toevoegen", isOn: $includeTime)

                    if includeTime {
                        DatePicker("Tijd", selection: $selectedTime, displayedComponents: .hourAndMinute)

                        HStack {
                            Text("Duur")
                            Spacer()
                            Text("\(Int(duration)) minuten")
                                .foregroundStyle(.secondary)
                        }

                        Slider(value: $duration, in: 5...180, step: 5)
                    }
                }

                Section("Notities (optioneel)") {
                    TextEditor(text: $notes)
                        .frame(minHeight: 100)
                }
            }
            .navigationTitle("Activiteit toevoegen")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Annuleren") {
                        dismiss()
                    }
                }

                ToolbarItem(placement: .primaryAction) {
                    Button("Toevoegen") {
                        addItem()
                    }
                    .disabled(selectedPictogram == nil)
                }
            }
        }
    }

    private func addItem() {
        guard let pictogram = selectedPictogram else { return }

        let item = ScheduleItem(
            pictogram: pictogram,
            date: selectedDate,
            time: includeTime ? selectedTime : nil,
            duration: includeTime ? duration * 60 : nil,
            notes: notes
        )

        scheduleManager.addItem(item)
        dismiss()
    }
}

// MARK: - Edit Schedule Item View

struct EditScheduleItemView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    @Environment(\.dismiss) var dismiss

    let item: ScheduleItem

    @State private var selectedDate: Date
    @State private var includeTime: Bool
    @State private var selectedTime: Date
    @State private var duration: Double
    @State private var notes: String

    init(item: ScheduleItem) {
        self.item = item
        _selectedDate = State(initialValue: item.date)
        _includeTime = State(initialValue: item.time != nil)
        _selectedTime = State(initialValue: item.time ?? Date())
        _duration = State(initialValue: (item.duration ?? 1800) / 60)
        _notes = State(initialValue: item.notes)
    }

    var body: some View {
        NavigationView {
            Form {
                Section("Pictogram") {
                    HStack {
                        Spacer()
                        PictogramView(pictogram: item.pictogram, size: 80)
                        Spacer()
                    }
                }

                Section("Datum en Tijd") {
                    DatePicker("Datum", selection: $selectedDate, displayedComponents: .date)

                    Toggle("Tijd toevoegen", isOn: $includeTime)

                    if includeTime {
                        DatePicker("Tijd", selection: $selectedTime, displayedComponents: .hourAndMinute)

                        HStack {
                            Text("Duur")
                            Spacer()
                            Text("\(Int(duration)) minuten")
                                .foregroundStyle(.secondary)
                        }

                        Slider(value: $duration, in: 5...180, step: 5)
                    }
                }

                Section("Notities") {
                    TextEditor(text: $notes)
                        .frame(minHeight: 100)
                }
            }
            .navigationTitle("Activiteit bewerken")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Annuleren") {
                        dismiss()
                    }
                }

                ToolbarItem(placement: .primaryAction) {
                    Button("Opslaan") {
                        saveChanges()
                    }
                }
            }
        }
    }

    private func saveChanges() {
        var updatedItem = item
        updatedItem.date = selectedDate
        updatedItem.time = includeTime ? selectedTime : nil
        updatedItem.duration = includeTime ? duration * 60 : nil
        updatedItem.notes = notes

        scheduleManager.updateItem(updatedItem)
        dismiss()
    }
}

// MARK: - Pictogram Selector

struct PictogramSelector: View {
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @Binding var selectedPictogram: Pictogram?

    @State private var selectedCategory = "Alle"

    var filteredPictograms: [Pictogram] {
        pictogramLibrary.pictograms(in: selectedCategory)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Picker("Categorie", selection: $selectedCategory) {
                ForEach(pictogramLibrary.categories, id: \.self) { category in
                    Text(category).tag(category)
                }
            }
            .pickerStyle(.menu)

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 12) {
                    ForEach(filteredPictograms) { pictogram in
                        Button {
                            selectedPictogram = pictogram
                        } label: {
                            PictogramView(pictogram: pictogram, size: 80)
                        }
                    }
                }
            }
        }
    }
}
