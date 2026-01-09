//
//  AddEditPictogramView.swift
//  VisueleAgenda
//
//  Formulier voor toevoegen/bewerken van pictogrammen
//

import SwiftUI
import PhotosUI

struct AddEditPictogramView: View {
    @EnvironmentObject var pictogramLibrary: PictogramLibrary
    @Environment(\.dismiss) var dismiss

    var pictogram: Pictogram?

    @State private var name: String = ""
    @State private var category: String = "Algemeen"
    @State private var color: Color = .white
    @State private var useCustomImage: Bool = false
    @State private var selectedSystemImage: String = "star.fill"
    @State private var selectedPhotoItem: PhotosPickerItem?
    @State private var customImage: UIImage?

    var isEditing: Bool {
        pictogram != nil
    }

    var body: some View {
        NavigationView {
            Form {
                Section("Basis Informatie") {
                    TextField("Naam", text: $name)
                        .font(.body)

                    Picker("Categorie", selection: $category) {
                        ForEach(pictogramLibrary.categories.filter { $0 != "Alle" }, id: \.self) { cat in
                            Text(cat).tag(cat)
                        }
                        Text("Nieuwe categorie...").tag("Nieuw")
                    }

                    ColorPicker("Achtergrond kleur", selection: $color)
                }

                Section("Afbeelding") {
                    Picker("Afbeelding type", selection: $useCustomImage) {
                        Text("Systeem symbool").tag(false)
                        Text("Eigen foto").tag(true)
                    }
                    .pickerStyle(.segmented)

                    if useCustomImage {
                        PhotosPicker(selection: $selectedPhotoItem, matching: .images) {
                            HStack {
                                if let customImage {
                                    Image(uiImage: customImage)
                                        .resizable()
                                        .scaledToFit()
                                        .frame(height: 100)
                                } else {
                                    Label("Selecteer foto", systemImage: "photo.on.rectangle")
                                }
                            }
                        }
                        .onChange(of: selectedPhotoItem) { _, newItem in
                            Task {
                                if let data = try? await newItem?.loadTransferable(type: Data.self),
                                   let image = UIImage(data: data) {
                                    customImage = image
                                }
                            }
                        }
                    } else {
                        SystemImagePicker(selectedImage: $selectedSystemImage)
                    }
                }

                Section("Voorbeeld") {
                    HStack {
                        Spacer()
                        PictogramView(
                            pictogram: previewPictogram,
                            size: 120
                        )
                        Spacer()
                    }
                    .padding()
                }
            }
            .navigationTitle(isEditing ? "Pictogram bewerken" : "Nieuw pictogram")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Annuleren") {
                        dismiss()
                    }
                }

                ToolbarItem(placement: .primaryAction) {
                    Button(isEditing ? "Opslaan" : "Toevoegen") {
                        savePictogram()
                    }
                    .disabled(name.isEmpty)
                }
            }
            .onAppear {
                if let pictogram {
                    loadPictogram(pictogram)
                }
            }
        }
    }

    private var previewPictogram: Pictogram {
        Pictogram(
            name: name.isEmpty ? "Voorbeeld" : name,
            imageName: useCustomImage ? nil : selectedSystemImage,
            customImageData: customImage?.jpegData(compressionQuality: 0.8),
            category: category,
            color: color.toHex() ?? "#FFFFFF"
        )
    }

    private func loadPictogram(_ pictogram: Pictogram) {
        name = pictogram.name
        category = pictogram.category
        color = Color(hex: pictogram.color) ?? .white

        if let imageData = pictogram.customImageData {
            useCustomImage = true
            customImage = UIImage(data: imageData)
        } else {
            useCustomImage = false
            selectedSystemImage = pictogram.imageName ?? "star.fill"
        }
    }

    private func savePictogram() {
        let newPictogram = Pictogram(
            id: pictogram?.id ?? UUID(),
            name: name,
            imageName: useCustomImage ? nil : selectedSystemImage,
            customImageData: customImage?.jpegData(compressionQuality: 0.8),
            category: category,
            color: color.toHex() ?? "#FFFFFF"
        )

        if isEditing {
            pictogramLibrary.updatePictogram(newPictogram)
        } else {
            pictogramLibrary.addPictogram(newPictogram)
        }

        dismiss()
    }
}

// MARK: - System Image Picker

struct SystemImagePicker: View {
    @Binding var selectedImage: String

    private let commonImages = [
        "star.fill", "heart.fill", "house.fill", "person.fill",
        "bell.fill", "book.fill", "car.fill", "airplane",
        "bicycle", "tram.fill", "fork.knife", "cup.and.saucer.fill",
        "bed.double.fill", "shower.fill", "tv.fill", "gamecontroller.fill",
        "figure.walk", "figure.run", "figure.play", "sportscourt.fill",
        "music.note", "headphones", "paintbrush.fill", "pencil",
        "scissors", "wrench.fill", "hammer.fill", "bandage.fill",
        "cross.case.fill", "stethoscope", "pills.fill", "syringe.fill"
    ]

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 12) {
                ForEach(commonImages, id: \.self) { imageName in
                    Button {
                        selectedImage = imageName
                    } label: {
                        Image(systemName: imageName)
                            .font(.title)
                            .frame(width: 50, height: 50)
                            .background(selectedImage == imageName ? Color.blue.opacity(0.2) : Color(.secondarySystemBackground))
                            .clipShape(RoundedRectangle(cornerRadius: 8))
                    }
                }
            }
            .padding(.vertical, 8)
        }
    }
}
