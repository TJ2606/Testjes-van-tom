# 📅 Visuele Agenda - Web App

Een **web-gebaseerde visuele agenda** speciaal ontworpen voor kinderen met non-verbaal autisme. Help je kind hun dag, week, maand en jaar te begrijpen met aanpasbare pictogrammen!

## 🌟 Waarom deze app?

Deze app is gemaakt voor ouders van kinderen met autisme die:
- Visuele ondersteuning nodig hebben voor dagelijkse routines
- Baat hebben bij voorspelbaarheid en structuur
- Pictogrammen gebruiken om te communiceren
- Eigen foto's willen gebruiken naast standaard pictogrammen

## ✨ Belangrijkste Functies

### 📊 Vier Weergave Modi
- **Dag** - Gedetailleerde tijdlijn met grote pictogrammen
- **Week** - Overzicht van alle 7 dagen
- **Maand** - Kalender met pictogrammen
- **Jaar** - Statistieken per maand

### 🎨 Pictogram Beheer
- **20 standaard pictogrammen** voor veelvoorkomende activiteiten
- **Upload eigen foto's** vanuit je apparaat
- **Emoji's** als snelle pictogrammen
- **Kleuren aanpassen** voor betere herkenning
- **Categorieën** voor overzicht

### ⚡ Handige Features
- **Drag & drop** - Sleep pictogrammen naar de agenda
- **Tijden toevoegen** - Optioneel met duur in minuten
- **Notities** - Voeg extra informatie toe
- **Voltooien** - Tik op pictogrammen om af te vinken
- **Offline** - Werkt zonder internetverbinding
- **Auto-save** - Alles wordt automatisch opgeslagen

### 💾 Data Beheer
- Data wordt opgeslagen in je **browser** (localStorage)
- **Geen account** nodig
- **Privacy** - Alles blijft op je apparaat
- **Backup functie** - Export je data als JSON bestand

## 🚀 Installatie & Gebruik

### Optie 1: Lokaal draaien op je PC

```bash
# 1. Installeer dependencies
npm install

# 2. Start development server
npm run dev

# App opent automatisch op http://localhost:3000
```

### Optie 2: Bouwen voor productie

```bash
# Bouw de app
npm run build

# Resultaat staat in 'dist/' folder
# Upload deze naar een webserver of open index.html lokaal
```

De app werkt op:
- ✅ Desktop (Windows, Mac, Linux)
- ✅ Laptop
- ✅ Tablet (iPad, Android)
- ✅ Moderne browsers (Chrome, Firefox, Safari, Edge)

## 📱 Hoe te gebruiken

### Een Pictogram Toevoegen
1. Klik op **"🎨 Pictogrammen"** in de zijbalk
2. Klik op **"+ Nieuw Pictogram"**
3. Vul naam in (bijv. "Zwemmen")
4. Kies een emoji (🏊) of upload een foto
5. Selecteer een categorie en kleur
6. Klik **"Toevoegen"**

### Een Activiteit Plannen

**Methode 1: Drag & Drop**
1. Ga naar Dag weergave
2. Sleep een pictogram van de zijbalk naar het midden
3. Klaar!

**Methode 2: Met details**
1. Sleep een pictogram
2. Klik op het ✏️ icoon
3. Voeg tijd, duur en notities toe
4. Opslaan

### Activiteit Voltooien
- Tik op een pictogram in de planning
- Een groen vinkje verschijnt ✅
- Tik nogmaals om ongedaan te maken

## 🎯 Praktische Tips

### Voor Ouders
- Start klein met 3-5 activiteiten per dag
- Gebruik **foto's van je eigen kind** voor herkenning
- Maak foto's van specifieke locaties (school, therapie)
- Gebruik **consistente kleuren** per categorie
- Laat je kind **zelf afvinken** waar mogelijk

### Categorie Ideeën
- 🍽️ **Eten** - Ontbijt, lunch, diner, snack
- 🛁 **Dagelijkse Routine** - Douchen, tanden poetsen, aankleden
- 📚 **Activiteiten** - School, huiswerk, spelen
- 🏥 **Zorg** - Therapie, dokter, medicijnen
- 🚗 **Transport** - Auto, bus, fietsen
- 👨‍👩‍👧 **Sociaal** - Familie, vriendjes, bezoek

## 🛠️ Technische Details

### Technologieën
- **React 18** - Moderne UI framework
- **Vite** - Snelle build tool
- **CSS3** - Responsive design
- **localStorage** - Client-side opslag
- **date-fns** - Datum functies

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Data Persistentie
Alles wordt opgeslagen in `localStorage`:
- Pictogrammen
- Agenda items
- Instellingen

**Belangrijk:** Data blijft behouden tot je:
- Browser cache leegt
- App expliciet reset
- Browser data verwijdert

💡 **Tip:** Maak regelmatig een backup via Instellingen!

## 📁 Project Structuur

```
visuele-agenda/
├── src/
│   ├── components/         # Herbruikbare componenten
│   │   ├── Pictogram.jsx   # Pictogram component
│   │   ├── Header.jsx      # Navigatie header
│   │   └── Sidebar.jsx     # Zijbalk menu
│   ├── views/              # Hoofd schermen
│   │   ├── DayView.jsx     # Dag planning
│   │   ├── WeekView.jsx    # Week overzicht
│   │   ├── MonthView.jsx   # Maand kalender
│   │   ├── YearView.jsx    # Jaar statistieken
│   │   ├── PictogramLibrary.jsx
│   │   └── Settings.jsx
│   ├── hooks/              # Custom React hooks
│   │   ├── usePictograms.js
│   │   └── useSchedule.js
│   ├── services/           # Data layer
│   │   ├── storage.js      # localStorage wrapper
│   │   └── defaultPictograms.js
│   ├── styles/             # Globale styles
│   │   └── global.css
│   ├── App.jsx             # Hoofd component
│   └── main.jsx            # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuratie
└── README.md               # Deze file!
```

## 🔒 Privacy & Veiligheid

- ✅ Geen account vereist
- ✅ Geen server - alles lokaal
- ✅ Geen tracking of analytics
- ✅ Geen internet nodig (na laden)
- ✅ Data blijft op je apparaat
- ✅ Open source - bekijk de code!

## 💝 Voor Ouders

Deze app is gemaakt met liefde en begrip voor de uitdagingen van ouders met kinderen met autisme.

**Succes en sterkte!** 💪

## 📄 Licentie

Open source - gebruik, pas aan en deel naar wens!

---

**Gemaakt met ❤️ voor kinderen met autisme en hun ouders**
