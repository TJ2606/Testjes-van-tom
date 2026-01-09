//
//  PictogramLibrary.swift
//  VisueleAgenda
//
//  Beheer van pictogram bibliotheek
//

import SwiftUI
import Combine

class PictogramLibrary: ObservableObject {
    @Published var pictograms: [Pictogram] = []

    private let saveKey = "VisueleAgenda_Pictograms"

    init() {
        loadPictograms()

        // Als er nog geen pictogrammen zijn, laad de voorbeelden
        if pictograms.isEmpty {
            pictograms = Pictogram.voorbeelden
            savePictograms()
        }
    }

    // MARK: - Library Operations

    func addPictogram(_ pictogram: Pictogram) {
        pictograms.append(pictogram)
        savePictograms()
    }

    func updatePictogram(_ pictogram: Pictogram) {
        if let index = pictograms.firstIndex(where: { $0.id == pictogram.id }) {
            pictograms[index] = pictogram
            savePictograms()
        }
    }

    func deletePictogram(_ pictogram: Pictogram) {
        pictograms.removeAll { $0.id == pictogram.id }
        savePictograms()
    }

    // MARK: - Filtering

    func pictograms(in category: String) -> [Pictogram] {
        if category == "Alle" {
            return pictograms
        }
        return pictograms.filter { $0.category == category }
    }

    var categories: [String] {
        let allCategories = Set(pictograms.map { $0.category })
        return ["Alle"] + allCategories.sorted()
    }

    // MARK: - Persistence

    private func savePictograms() {
        if let encoded = try? JSONEncoder().encode(pictograms) {
            UserDefaults.standard.set(encoded, forKey: saveKey)
        }
    }

    private func loadPictograms() {
        if let data = UserDefaults.standard.data(forKey: saveKey),
           let decoded = try? JSONDecoder().decode([Pictogram].self, from: data) {
            pictograms = decoded
        }
    }

    // MARK: - Image Import

    func createPictogram(name: String, image: UIImage, category: String, color: String) {
        if let imageData = image.jpegData(compressionQuality: 0.8) {
            let pictogram = Pictogram(
                name: name,
                customImageData: imageData,
                category: category,
                color: color
            )
            addPictogram(pictogram)
        }
    }

    func resetToDefaults() {
        pictograms = Pictogram.voorbeelden
        savePictograms()
    }
}
