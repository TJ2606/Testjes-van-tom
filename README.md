# Visuele Agenda - iPad App voor Kinderen met Autisme

Een iPad-native app speciaal ontwikkeld voor kinderen met non-verbaal autisme om hun dag, week, maand en jaar visueel weer te geven met aanpasbare pictogrammen.

## 📱 Functies

### Meerdere Weergave Modi
- **Dag weergave**: Gedetailleerde tijdlijn met pictogrammen voor dagelijkse activiteiten
- **Week weergave**: Overzicht van alle activiteiten per dag van de week
- **Maand weergave**: Kalender overzicht met pictogrammen per dag
- **Jaar weergave**: Statistieken en meest gebruikte pictogrammen per maand

### Pictogram Beheer
- **Standaard bibliotheek**: 15+ kant-en-klare pictogrammen voor dagelijkse activiteiten
- **Eigen foto's**: Importeer je eigen foto's als pictogrammen
- **Categoriën**: Organiseer pictogrammen in categorieën (Eten, Activiteiten, Dagelijkse Routine, etc.)
- **Kleuren**: Pas achtergrondkleuren aan voor betere herkenning
- **SF Symbols**: Gebruik Apple's SF Symbols of eigen afbeeldingen

### Planning Functies
- **Drag & drop**: Sleep pictogrammen naar de agenda
- **Tijd planning**: Voeg optioneel tijden en duur toe aan activiteiten
- **Notities**: Voeg extra informatie toe aan activiteiten
- **Voltooien**: Markeer activiteiten als voltooid met een simpele tik
- **Dupliceren**: Kopieer een hele week naar een andere week

### Data Beheer
- **Automatisch opslaan**: Al je gegevens worden automatisch opgeslagen
- **Geen internet nodig**: Alles werkt offline
- **Privacy**: Je gegevens blijven op het apparaat

## 🏗️ Project Structuur

```
VisueleAgenda/
├── VisueleAgenda/
│   ├── VisueleAgendaApp.swift          # App entry point
│   ├── Models/
│   │   ├── Pictogram.swift             # Pictogram data model
│   │   └── ScheduleItem.swift          # Agenda item model
│   ├── ViewModels/
│   │   ├── ScheduleManager.swift       # Agenda beheer
│   │   └── PictogramLibrary.swift      # Pictogram bibliotheek
│   ├── Views/
│   │   ├── ContentView.swift           # Hoofd navigatie
│   │   ├── DayView.swift               # Dag weergave
│   │   ├── WeekView.swift              # Week weergave
│   │   ├── MonthView.swift             # Maand weergave
│   │   ├── YearView.swift              # Jaar weergave
│   │   ├── PictogramLibraryView.swift  # Pictogram beheer
│   │   ├── AddEditPictogramView.swift  # Pictogram formulier
│   │   ├── AddScheduleItemView.swift   # Activiteit toevoegen
│   │   ├── SettingsView.swift          # Instellingen
│   │   └── Components/
│   │       └── PictogramView.swift     # Herbruikbaar component
│   └── Info.plist                      # App configuratie
└── README.md
```

## 🚀 Installatie

### Vereisten
- Xcode 15.0 of nieuwer
- iOS 17.0 of nieuwer
- iPad (geoptimaliseerd voor iPad, maar werkt ook op iPhone)

### Stappen
1. Open Xcode
2. Kies "Create a new Xcode project"
3. Selecteer "App" onder iOS
4. Configuratie:
   - **Product Name**: VisueleAgenda
   - **Team**: Jouw Apple Developer Team
   - **Organization Identifier**: com.jouwnaam
   - **Interface**: SwiftUI
   - **Language**: Swift
   - **Storage**: None
5. Plaats alle bestanden uit deze repository in het project
6. Zorg ervoor dat alle Swift bestanden zijn toegevoegd aan de target
7. Build en run op je iPad

## 💡 Gebruik

### Een Pictogram Toevoegen
1. Tik op "Pictogrammen" in de sidebar
2. Tik op het + icoon
3. Vul de naam in
4. Kies tussen systeem symbool of eigen foto
5. Selecteer een categorie en kleur
6. Tik op "Toevoegen"

### Een Activiteit Plannen
1. Selecteer de gewenste dag in de dagweergave
2. Sleep een pictogram van de sidebar naar het midden
3. Of: tik op de + knop om details in te vullen
4. Voeg optioneel een tijd en duur toe
5. Voeg eventueel notities toe

### Activiteit Voltooien
- Tik gewoon op een pictogram in de tijdlijn
- Een groen vinkje verschijnt
- Tik nogmaals om ongedaan te maken

## 🎨 Aanpassingen

### Standaard Pictogrammen
De app bevat 15 standaard pictogrammen:
- **Eten**: Ontbijt, Lunch, Avondeten
- **Dagelijkse Routine**: Slapen, Douchen, Tanden poetsen, Aankleden
- **Activiteiten**: School, Spelen, Therapie, Buiten spelen, TV kijken, Muziek
- **Transport**: Auto rijden
- **Sociaal**: Bezoek

### Eigen Pictogrammen Maken
1. Gebruik de "Thuis bij Muis" pictogrammen of andere bronnen
2. Sla afbeeldingen op in je iPad fotobibliotheek
3. Importeer ze via de app
4. Of: gebruik SF Symbols voor snelle pictogrammen

## 🔧 Technische Details

### Technologieën
- **SwiftUI**: Moderne UI framework
- **Combine**: Reactive programming
- **UserDefaults**: Lokale data opslag
- **PhotosUI**: Foto import
- **SF Symbols**: Systeem iconen

### Data Persistentie
- Schedule items en pictogrammen worden opgeslagen in UserDefaults
- Foto's worden opgeslagen als JPEG data
- Automatisch laden bij app start

### iPad Optimalisatie
- Split view navigatie voor grote schermen
- Landscape en portrait support
- Drag & drop support
- Grid layouts geoptimaliseerd voor tablets

## 📝 Toekomstige Verbeteringen

Mogelijke uitbreidingen:
- [ ] iCloud sync tussen apparaten
- [ ] Geluiden bij pictogrammen
- [ ] Timers en notificaties
- [ ] Print functie voor fysieke agenda
- [ ] Export/import van schema's
- [ ] Meerdere profielen (voor meerdere kinderen)
- [ ] Dark mode
- [ ] Toegankelijkheid verbeteringen (VoiceOver, Dynamic Type)

## 👨‍👩‍👧 Voor Ouders

Deze app is gebouwd met liefde voor ouders van kinderen met autisme. De focus ligt op:
- **Eenvoud**: Grote, duidelijke pictogrammen
- **Flexibiliteit**: Pas alles aan naar jouw situatie
- **Visuele communicatie**: Maak het dagritme voorspelbaar en begrijpelijk
- **Zelfstandigheid**: Help je kind meer grip te krijgen op de dag

### Tips voor Gebruik
1. Begin klein met een paar pictogrammen per dag
2. Gebruik herkenbare foto's van je eigen kind
3. Maak foto's van specifieke locaties (school, therapie, etc.)
4. Gebruik consistente kleuren per categorie
5. Laat je kind betrekken bij het "afvinken" van activiteiten

## 📄 Licentie

Dit project is ontwikkeld als hulpmiddel voor families met kinderen met autisme.

## 🙏 Dankwoord

Geïnspireerd door bestaande tools zoals "Thuis bij Muis" en de behoeften van families met kinderen met autisme.
