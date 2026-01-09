//
//  Pictogram.swift
//  VisueleAgenda
//
//  Model voor pictogrammen
//

import SwiftUI
import UniformTypeIdentifiers

struct Pictogram: Identifiable, Codable, Equatable, Hashable {
    let id: UUID
    var name: String
    var imageName: String?  // Naam van systeem image of asset
    var customImageData: Data?  // Voor eigen foto's
    var category: String
    var color: String  // Hex kleurcode voor achtergrond

    init(id: UUID = UUID(), name: String, imageName: String? = nil, customImageData: Data? = nil, category: String = "Algemeen", color: String = "#FFFFFF") {
        self.id = id
        self.name = name
        self.imageName = imageName
        self.customImageData = customImageData
        self.category = category
        self.color = color
    }

    // Standaard pictogrammen
    static let voorbeelden: [Pictogram] = [
        Pictogram(name: "Ontbijt", imageName: "cup.and.saucer.fill", category: "Eten", color: "#FFE5B4"),
        Pictogram(name: "Lunch", imageName: "fork.knife", category: "Eten", color: "#FFE5B4"),
        Pictogram(name: "Avondeten", imageName: "takeoutbag.and.cup.and.straw.fill", category: "Eten", color: "#FFE5B4"),
        Pictogram(name: "School", imageName: "book.fill", category: "Activiteiten", color: "#B4D7FF"),
        Pictogram(name: "Spelen", imageName: "gamecontroller.fill", category: "Activiteiten", color: "#FFB4E5"),
        Pictogram(name: "Slapen", imageName: "bed.double.fill", category: "Dagelijkse Routine", color: "#E5D4FF"),
        Pictogram(name: "Douchen", imageName: "shower.fill", category: "Dagelijkse Routine", color: "#B4FFE5"),
        Pictogram(name: "Tanden poetsen", imageName: "mouth.fill", category: "Dagelijkse Routine", color: "#B4FFE5"),
        Pictogram(name: "Aankleden", imageName: "tshirt.fill", category: "Dagelijkse Routine", color: "#B4FFE5"),
        Pictogram(name: "Therapie", imageName: "figure.walk", category: "Activiteiten", color: "#FFD4B4"),
        Pictogram(name: "Buiten spelen", imageName: "figure.play", category: "Activiteiten", color: "#C4FFB4"),
        Pictogram(name: "TV kijken", imageName: "tv.fill", category: "Activiteiten", color: "#FFB4E5"),
        Pictogram(name: "Muziek", imageName: "music.note", category: "Activiteiten", color: "#FFB4E5"),
        Pictogram(name: "Auto rijden", imageName: "car.fill", category: "Transport", color: "#D4E5FF"),
        Pictogram(name: "Bezoek", imageName: "person.2.fill", category: "Sociaal", color: "#FFE5D4"),
    ]
}

// Transfer representatie voor drag & drop
extension Pictogram: Transferable {
    static var transferRepresentation: some TransferRepresentation {
        CodableRepresentation(contentType: .pictogram)
    }
}

extension UTType {
    static let pictogram = UTType(exportedAs: "com.visualagenda.pictogram")
}
