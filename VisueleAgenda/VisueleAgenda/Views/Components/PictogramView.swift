//
//  PictogramView.swift
//  VisueleAgenda
//
//  Herbruikbaar pictogram component
//

import SwiftUI

struct PictogramView: View {
    let pictogram: Pictogram
    var size: CGFloat = 100
    var showLabel: Bool = true
    var isCompleted: Bool = false

    var body: some View {
        VStack(spacing: 8) {
            ZStack {
                RoundedRectangle(cornerRadius: 16)
                    .fill(Color(hex: pictogram.color) ?? .white)
                    .shadow(color: .black.opacity(0.1), radius: 4, y: 2)

                if let imageData = pictogram.customImageData,
                   let uiImage = UIImage(data: imageData) {
                    // Custom foto
                    Image(uiImage: uiImage)
                        .resizable()
                        .scaledToFill()
                        .frame(width: size * 0.7, height: size * 0.7)
                        .clipShape(RoundedRectangle(cornerRadius: 12))
                } else if let imageName = pictogram.imageName {
                    // SF Symbol
                    Image(systemName: imageName)
                        .resizable()
                        .scaledToFit()
                        .frame(width: size * 0.5, height: size * 0.5)
                        .foregroundStyle(.primary)
                } else {
                    // Placeholder
                    Image(systemName: "photo")
                        .resizable()
                        .scaledToFit()
                        .frame(width: size * 0.5, height: size * 0.5)
                        .foregroundStyle(.secondary)
                }

                // Vinkje als voltooid
                if isCompleted {
                    VStack {
                        HStack {
                            Spacer()
                            Image(systemName: "checkmark.circle.fill")
                                .font(.title)
                                .foregroundStyle(.white)
                                .background(
                                    Circle()
                                        .fill(.green)
                                        .frame(width: 30, height: 30)
                                )
                                .offset(x: 8, y: -8)
                        }
                        Spacer()
                    }
                }
            }
            .frame(width: size, height: size)

            if showLabel {
                Text(pictogram.name)
                    .font(.system(size: size * 0.16, weight: .semibold))
                    .multilineTextAlignment(.center)
                    .lineLimit(2)
                    .frame(width: size)
            }
        }
        .opacity(isCompleted ? 0.6 : 1.0)
    }
}

// MARK: - Draggable Pictogram

struct DraggablePictogramView: View {
    let pictogram: Pictogram
    var size: CGFloat = 100

    var body: some View {
        PictogramView(pictogram: pictogram, size: size)
            .draggable(pictogram)
    }
}

// MARK: - Color Extension

extension Color {
    init?(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: // RGB (12-bit)
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: // RGB (24-bit)
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: // ARGB (32-bit)
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            return nil
        }

        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue:  Double(b) / 255,
            opacity: Double(a) / 255
        )
    }

    func toHex() -> String? {
        guard let components = UIColor(self).cgColor.components else { return nil }
        let r = Float(components[0])
        let g = Float(components[1])
        let b = Float(components[2])
        return String(format: "#%02lX%02lX%02lX",
                     lroundf(r * 255),
                     lroundf(g * 255),
                     lroundf(b * 255))
    }
}
