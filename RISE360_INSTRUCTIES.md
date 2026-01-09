# ⚡ Elektrische Circuit Simulator - Rise360 Embedding Instructies

## 📋 Overzicht

Deze interactieve elektrische circuit simulator is speciaal ontwikkeld voor e-learning monteurs training. De simulator maakt het mogelijk om te experimenteren met elektrische componenten en de werking van elektriciteit te leren begrijpen.

## 🎯 Functionaliteit

### Beschikbare Componenten
- 🔋 **Batterij (9V)** - Voedingsbron voor het circuit
- ⚡ **Weerstand (100Ω)** - Beperkt de stroomsterkte
- 💡 **Lamp** - Lichtbron die oplicht bij voldoende stroom
- 🔘 **Schakelaar** - Onderbreekt of sluit het circuit
- 🔴 **LED** - Light Emitting Diode met visuele feedback

### Interactieve Mogelijkheden
- **Drag & Drop**: Sleep componenten vanuit het palette naar het canvas
- **Verbindingen maken**: Klik op blauwe terminals om draden te leggen
- **Schakelaars bedienen**: Klik op schakelaars om ze aan/uit te zetten
- **Real-time feedback**: Zie direct of het circuit compleet is en lampen gaan branden
- **Circuit analyse**: Bekijk spanning, weerstand en stroomsterkte
- **Componenten verwijderen**: Selecteer en verwijder componenten

## 🚀 Rise360 Embedding - Methode 1: Direct Upload (Aanbevolen)

### Stap 1: Bouw de applicatie
```bash
npm run build
```

### Stap 2: Upload naar hosting
1. Upload de **volledige `dist/` folder** naar een webserver of CDN
2. Zorg dat alle bestanden toegankelijk zijn via HTTPS
3. Noteer de URL van het `index.html` bestand

### Stap 3: Embed in Rise360
1. Open je Rise360 cursus
2. Voeg een **"Embed"** block toe
3. Kies voor **"Website"** of **"iframe"**
4. Plak de URL naar je `index.html` bestand
5. Stel de gewenste afmetingen in:
   - **Aanbevolen breedte**: 100% of minimaal 1200px
   - **Aanbevolen hoogte**: 800px of hoger

### Voorbeeld iframe code:
```html
<iframe
  src="https://jouw-domein.com/circuit-simulator/index.html"
  width="100%"
  height="800px"
  frameborder="0"
  allowfullscreen
  style="border: none; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);"
></iframe>
```

## 🌐 Rise360 Embedding - Methode 2: Articulate Review

### Stap 1: Publiceer naar Articulate Review
1. Zip de `dist/` folder
2. Upload naar Articulate Review
3. Deel de link met je team

### Stap 2: Embed in Rise360
1. Gebruik de "Web Object" optie in Rise360
2. Link naar de Articulate Review URL
3. Pas de display settings aan

## 📦 Alternatief: Lokaal Testen

Voor lokale development:

```bash
# Installeer dependencies
npm install

# Start development server
npm run dev

# Open browser op http://localhost:3000
```

## 🎨 Customization Opties

### Componenten Aanpassen
Bewerk `/src/views/CircuitSimulator.jsx`:
- **Voltage aanpassen**: Wijzig `voltage: 9` in de `DEFAULT_COMPONENTS` object
- **Weerstand aanpassen**: Wijzig `resistance` waardes
- **Kleuren aanpassen**: Pas de draw functies aan

### Styling Aanpassen
Bewerk `/src/views/CircuitSimulator.css`:
- Verander kleuren, fonts, en layout
- Pas gradient backgrounds aan
- Wijzig button styles

## 📱 Responsive Design

De simulator is responsive en werkt op:
- 💻 Desktop (optimaal)
- 📱 Tablet (goed)
- 📱 Mobiel (basis functionaliteit)

**Aanbeveling**: Voor de beste gebruikerservaring gebruik je de simulator op desktop of tablet.

## ⚠️ Technische Vereisten Rise360

### Browser Compatibiliteit
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### CORS Configuratie
Als je de applicatie host op je eigen server, zorg voor correcte CORS headers:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

### Content Security Policy
Voor Rise360 compatibility, voeg toe aan je server headers:

```
Content-Security-Policy: frame-ancestors 'self' https://*.rise.com https://*.articulate.com
```

## 🔧 Troubleshooting

### Probleem: Simulator laadt niet in Rise360
**Oplossing**:
- Controleer of alle assets correct zijn geüpload
- Verificeer dat HTTPS wordt gebruikt
- Check browser console voor errors

### Probleem: Canvas is leeg
**Oplossing**:
- Zorg dat JavaScript enabled is
- Controleer iframe dimensies (minimaal 800x600)

### Probleem: Drag & drop werkt niet
**Oplossing**:
- Controleer of touch events worden ondersteund
- Test in een andere browser
- Verify dat iframe geen pointer-events: none heeft

## 📚 Educatieve Toepassingen

### Leerdoelen voor Monteurs
1. **Basis elektriciteit**: Begrip van spanning, stroom en weerstand
2. **Ohm's Wet**: I = V / R toepassen in praktijk
3. **Serie circuits**: Componenten in serie verbinden
4. **Schakelaars**: Effect van onderbreken circuit
5. **Stroomsterkte**: Relatie tussen weerstand en stroom

### Oefeningen
1. Bouw een basis circuit met batterij en lamp
2. Voeg een schakelaar toe om de lamp te bedienen
3. Experimenteer met verschillende weerstanden
4. Maak een circuit met LED en passende weerstand
5. Test wat er gebeurt bij kortsluiting (geen weerstand)

## 🆘 Support & Contact

Voor vragen of problemen:
- Check de [GitHub repository](https://github.com/jouw-repo)
- Raadpleeg de [Rise360 documentatie](https://articulate.com/support/rise-360)
- Contact je IT afdeling voor hosting vragen

## 📝 Licentie

Deze simulator is ontwikkeld voor educatieve doeleinden.

---

**Veel succes met je e-learning cursus! ⚡📚**
