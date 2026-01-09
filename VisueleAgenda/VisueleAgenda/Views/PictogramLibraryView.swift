//
//  PictogramLibraryView.swift
//  VisueleAgenda
//
//  Beheer van pictogram bibliotheek
//

import SwiftUI
import PhotosUI

struct PictogramLibraryView: View {
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @Environment(\.dismiss) var dismiss

    @State private var showingAddPictogram = false
    @State private var selectedCategory = "Alle"
    @State private var searchText = ""

    var filteredPictograms: [Pictogram] {
        let categoryFiltered = pictogramLibrary.pictograms(in: selectedCategory)

        if searchText.isEmpty {
            return categoryFiltered
        } else {
            return categoryFiltered.filter {
                $0.name.localizedCaseInsensitiveContains(searchText)
            }
        }
    }

    var body: some View {
        NavigationView {
            VStack(spacing: 0) {
                // Search bar
                HStack {
                    Image(systemName: "magnifyingglass")
                        .foregroundStyle(.secondary)

                    TextField("Zoek pictogrammen...", text: $searchText)
                        .textFieldStyle(.plain)

                    if !searchText.isEmpty {
                        Button {
                            searchText = ""
                        } label: {
                            Image(systemName: "xmark.circle.fill")
                                .foregroundStyle(.secondary)
                        }
                    }
                }
                .padding()
                .background(Color(.secondarySystemBackground))

                // Category filter
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 12) {
                        ForEach(pictogramLibrary.categories, id: \.self) { category in
                            Button {
                                selectedCategory = category
                            } label: {
                                Text(category)
                                    .font(.subheadline.bold())
                                    .padding(.horizontal, 16)
                                    .padding(.vertical, 8)
                                    .background(selectedCategory == category ? Color.blue : Color(.secondarySystemBackground))
                                    .foregroundStyle(selectedCategory == category ? .white : .primary)
                                    .clipShape(Capsule())
                            }
                        }
                    }
                    .padding()
                }

                // Pictogram grid
                ScrollView {
                    LazyVGrid(columns: [
                        GridItem(.adaptive(minimum: 120))
                    ], spacing: 20) {
                        ForEach(filteredPictograms) { pictogram in
                            PictogramLibraryCard(pictogram: pictogram)
                        }
                    }
                    .padding()
                }
            }
            .navigationTitle("Pictogram Bibliotheek")
            .navigationBarTitleDisplayMode(.large)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Sluiten") {
                        dismiss()
                    }
                }

                ToolbarItem(placement: .primaryAction) {
                    Button {
                        showingAddPictogram = true
                    } label: {
                        Label("Nieuw", systemImage: "plus.circle.fill")
                    }
                }
            }
            .sheet(isPresented: $showingAddPictogram) {
                AddEditPictogramView()
            }
        }
    }
}

struct PictogramLibraryCard: View {
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    let pictogram: Pictogram

    @State private var showingEdit = false
    @State private var showingDeleteAlert = false

    var body: some View {
        VStack(spacing: 0) {
            PictogramView(pictogram: pictogram, size: 100)

            HStack(spacing: 16) {
                Button {
                    showingEdit = true
                } label: {
                    Image(systemName: "pencil.circle.fill")
                        .font(.title3)
                        .foregroundStyle(.blue)
                }

                Button {
                    showingDeleteAlert = true
                } label: {
                    Image(systemName: "trash.circle.fill")
                        .font(.title3)
                        .foregroundStyle(.red)
                }
            }
            .padding(.top, 8)
        }
        .sheet(isPresented: $showingEdit) {
            AddEditPictogramView(pictogram: pictogram)
        }
        .alert("Pictogram verwijderen?", isPresented: $showingDeleteAlert) {
            Button("Annuleren", role: .cancel) { }
            Button("Verwijderen", role: .destructive) {
                pictogramLibrary.deletePictogram(pictogram)
            }
        } message: {
            Text("Weet je zeker dat je '\(pictogram.name)' wilt verwijderen?")
        }
    }
}
