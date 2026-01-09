# Setup Instructies - Visuele Agenda

## Snelstart voor Xcode

Omdat we geen direct toegang hebben tot Xcode om een .xcodeproj bestand aan te maken, volg deze stappen:

### Optie 1: Nieuw Project in Xcode (Aanbevolen)

1. **Open Xcode** op je Mac
2. **Kies**: File → New → Project
3. **Selecteer**: iOS → App
4. **Configureer het project**:
   ```
   Product Name: VisueleAgenda
   Team: [Jouw Apple Developer Team]
   Organization Identifier: com.[jouwnaam]
   Interface: SwiftUI
   Language: Swift
   Storage: None (we gebruiken UserDefaults)
   ```

5. **Kies een locatie** om het project op te slaan

6. **Verwijder** de standaard ContentView.swift en andere standaard bestanden

7. **Kopieer alle bestanden** uit deze repository naar het project:
   - Sleep de `VisueleAgenda/VisueleAgenda` folder naar je Xcode project
   - Zorg dat "Copy items if needed" is aangevinkt
   - Zorg dat de target is geselecteerd

8. **Vervang Info.plist** met de meegeleverde versie

9. **Build en Run** (⌘R)

### Optie 2: Xcode Project Generator Script

Als je Swift Package Manager wilt gebruiken:

```bash
cd VisueleAgenda
swift package init --type executable
```

Dan kun je de sources handmatig toevoegen.

## Project Configuratie

### Info.plist Belangrijke Keys

Zorg dat deze keys in je Info.plist staan:

```xml
<key>NSPhotoLibraryUsageDescription</key>
<string>We hebben toegang tot je fotobibliotheek nodig om eigen foto's als pictogrammen te gebruiken.</string>

<key>UISupportedInterfaceOrientations~ipad</key>
<array>
    <string>UIInterfaceOrientationPortrait</string>
    <string>UIInterfaceOrientationLandscapeLeft</string>
    <string>UIInterfaceOrientationLandscapeRight</string>
</array>
```

### Target Settings in Xcode

1. **Selecteer je target** in Xcode
2. **General tab**:
   - iOS Deployment Target: **17.0** of hoger
   - Supported Destinations: **iPad**
   - Orientation: Alle orientaties aanvinken
3. **Signing & Capabilities**:
   - Automatic signing aanvinken
   - Selecteer je team

## Bestand Structuur Controleren

Zorg dat je project deze structuur heeft:

```
VisueleAgenda/
├── VisueleAgenda.xcodeproj
├── VisueleAgenda/
│   ├── VisueleAgendaApp.swift
│   ├── Info.plist
│   ├── Models/
│   │   ├── Pictogram.swift
│   │   └── ScheduleItem.swift
│   ├── ViewModels/
│   │   ├── ScheduleManager.swift
│   │   └── PictogramLibrary.swift
│   └── Views/
│       ├── ContentView.swift
│       ├── DayView.swift
│       ├── WeekView.swift
│       ├── MonthView.swift
│       ├── YearView.swift
│       ├── PictogramLibraryView.swift
│       ├── AddEditPictogramView.swift
│       ├── AddScheduleItemView.swift
│       ├── SettingsView.swift
│       └── Components/
│           └── PictogramView.swift
└── README.md
```

## Compilatie Problemen Oplossen

### "Cannot find type 'X' in scope"

Dit betekent meestal dat een bestand niet is toegevoegd aan de target:
1. Selecteer het bestand in Xcode
2. Open File Inspector (⌘⌥1)
3. Vink je target aan onder "Target Membership"

### "Missing required module 'X'"

Controleer of alle imports correct zijn:
```swift
import SwiftUI
import Combine
import PhotosUI
```

### Build Errors

1. Clean Build Folder (⇧⌘K)
2. Clean de DerivedData folder
3. Rebuild het project (⌘B)

## Testen op iPad

### Simulator
1. Selecteer een iPad simulator in Xcode
2. Klik Run (⌘R)
3. Aanbevolen: iPad Pro 12.9" voor beste ervaring

### Fysieke iPad
1. Sluit je iPad aan via USB
2. Selecteer je iPad als target
3. De eerste keer moet je de app vertrouwen op je iPad:
   - Settings → General → Device Management
   - Vertrouw je developer certificate

## Features Testen

### 1. Pictogrammen Toevoegen
- Ga naar Pictogram Bibliotheek
- Test met zowel SF Symbols als eigen foto's
- Probeer verschillende categorieën

### 2. Agenda Plannen
- Voeg activiteiten toe aan verschillende dagen
- Test drag & drop functionaliteit
- Probeer het voltooien van activiteiten

### 3. Verschillende Views
- Test Dag, Week, Maand en Jaar views
- Navigeer tussen datums
- Controleer of data persistent blijft

### 4. Data Persistentie
- Voeg enkele items toe
- Sluit de app volledig (force quit)
- Open opnieuw en controleer of data behouden blijft

## Problemen?

### Data Reset
Als je de data wilt resetten tijdens development:
- Verwijder de app van de simulator/iPad
- Of: gebruik de "Reset naar standaard" optie in Settings

### Logs Bekijken
Console logs zijn zichtbaar in Xcode's Debug Area (⇧⌘Y)

## Performance Tips

1. Test met realistische data (50+ agenda items)
2. Test met grote foto's (10MB+) voor custom pictogrammen
3. Test scroll performance in Week/Month views
4. Test met lange notitie teksten

## Volgende Stappen

Na succesvolle build:
1. ✅ Test alle functionaliteit
2. ✅ Voeg eigen pictogrammen toe
3. ✅ Plan een voorbeeldweek
4. ✅ Test met je kind
5. ✅ Verzamel feedback en pas aan

---

Veel succes met de app! 🎉
