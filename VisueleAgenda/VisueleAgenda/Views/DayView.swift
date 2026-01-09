//
//  DayView.swift
//  VisueleAgenda
//
//  Dagweergave met tijdlijn van pictogrammen
//

import SwiftUI

struct DayView: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    @EnvironmentObject var pictogramLibrary: PictogramLibrary

    let date: Date

    @State private var showingAddItem = false
    @State private var draggedPictogram: Pictogram?

    var dayItems: [ScheduleItem] {
        scheduleManager.items(for: date)
    }

    var body: some View {
        GeometryReader { geometry in
            HStack(spacing: 0) {
                // Hoofdtijdlijn met activiteiten
                ScrollView {
                    VStack(spacing: 20) {
                        if dayItems.isEmpty {
                            emptyStateView
                        } else {
                            ForEach(dayItems) { item in
                                ScheduleItemCard(item: item, width: geometry.size.width * 0.65)
                            }
                        }
                    }
                    .padding()
                }
                .frame(width: geometry.size.width * 0.7)
                .background(Color(.systemBackground))

                // Sidebar met pictogram bibliotheek
                PictogramSidebar()
                    .frame(width: geometry.size.width * 0.3)
            }
        }
        .sheet(isPresented: $showingAddItem) {
            AddScheduleItemView(date: date)
        }
    }

    private var emptyStateView: some View {
        VStack(spacing: 20) {
            Image(systemName: "calendar.badge.plus")
                .font(.system(size: 80))
                .foregroundStyle(.gray.opacity(0.5))

            Text("Nog geen activiteiten gepland")
                .font(.title2)
                .foregroundStyle(.secondary)

            Text("Sleep pictogrammen hierheen of tik op + om te beginnen")
                .font(.body)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)

            Button {
                showingAddItem = true
            } label: {
                Label("Activiteit toevoegen", systemImage: "plus.circle.fill")
                    .font(.headline)
                    .padding()
                    .background(Color.blue)
                    .foregroundStyle(.white)
                    .clipShape(Capsule())
            }
        }
        .padding(40)
    }
}

// MARK: - Schedule Item Card

struct ScheduleItemCard: View {
    @EnvironmentObject var scheduleManager: ScheduleManager
    let item: ScheduleItem
    let width: CGFloat

    @State private var showingEdit = false

    var body: some View {
        HStack(spacing: 20) {
            // Tijd indicator (optioneel)
            if let time = item.time {
                VStack {
                    Text(timeString(time))
                        .font(.title3.bold())
                        .foregroundStyle(.primary)

                    if let duration = item.duration {
                        Text("\(Int(duration)) min")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                }
                .frame(width: 80)
            }

            // Pictogram
            PictogramView(
                pictogram: item.pictogram,
                size: 120,
                showLabel: true,
                isCompleted: item.isCompleted
            )
            .onTapGesture {
                scheduleManager.toggleCompletion(item)
            }

            // Notes (optioneel)
            if !item.notes.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Notities:")
                        .font(.caption.bold())
                        .foregroundStyle(.secondary)
                    Text(item.notes)
                        .font(.body)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }

            Spacer()

            // Action knoppen
            VStack(spacing: 12) {
                Button {
                    showingEdit = true
                } label: {
                    Image(systemName: "pencil.circle.fill")
                        .font(.title)
                        .foregroundStyle(.blue)
                }

                Button {
                    scheduleManager.deleteItem(item)
                } label: {
                    Image(systemName: "trash.circle.fill")
                        .font(.title)
                        .foregroundStyle(.red)
                }
            }
        }
        .padding()
        .frame(width: width)
        .background(Color(.secondarySystemBackground))
        .clipShape(RoundedRectangle(cornerRadius: 16))
        .shadow(color: .black.opacity(0.1), radius: 4, y: 2)
        .sheet(isPresented: $showingEdit) {
            EditScheduleItemView(item: item)
        }
    }

    private func timeString(_ date: Date) -> String {
        let formatter = DateFormatter()
        formatter.timeStyle = .short
        return formatter.string(from: date)
    }
}

// MARK: - Pictogram Sidebar

struct PictogramSidebar: View {
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @State private var selectedCategory = "Alle"

    var filteredPictograms: [Pictogram] {
        pictogramLibrary.pictograms(in: selectedCategory)
    }

    var body: some View {
        VStack(spacing: 0) {
            // Header
            Text("Pictogrammen")
                .font(.headline)
                .padding()
                .frame(maxWidth: .infinity)
                .background(Color.purple.opacity(0.1))

            // Category picker
            Picker("Categorie", selection: $selectedCategory) {
                ForEach(pictogramLibrary.categories, id: \.self) { category in
                    Text(category).tag(category)
                }
            }
            .pickerStyle(.menu)
            .padding(.horizontal)
            .padding(.vertical, 8)

            Divider()

            // Pictogram grid
            ScrollView {
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 100))], spacing: 20) {
                    ForEach(filteredPictograms) { pictogram in
                        DraggablePictogramView(pictogram: pictogram, size: 100)
                    }
                }
                .padding()
            }
        }
        .background(Color(.systemGroupedBackground))
    }
}
