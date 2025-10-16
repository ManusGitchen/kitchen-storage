# Kitchen Storage (Nuxt 4)

Eine kleine Inventar-Bibliothek für Küchenartikel. Zeigt Items mit Anzahl und Lagerort, erlaubt das Hinzufügen neuer Items und das Reduzieren der Anzahl über einen "Benutzen"-Button.

## Features
- Nuxt 4 + TypeScript
- Pinia State Management
- SQLite (better-sqlite3) über Nitro Server Routen
- Zod Validierung
- Vitest Tests
- ESLint + Prettier
- Globale Styles (CSS) & Font Awesome Icons
- Dark Mode via `prefers-color-scheme` + manuelle Aktivierung über `body.dark`
- Mobile Optimierungen (größere Touch-Ziele, responsive Grid / Typografie)

## Schnellstart
Installiere Dependencies und starte Dev-Server:

```bash
npm install
npm run dev
```

## Persistente SQLite Aktivieren
Standardmäßig versucht die App SQLite zu nutzen. Falls das native Modul nicht gebaut werden kann, wechselt sie automatisch auf In-Memory.

1. Voraussetzungen installieren (einmalig):
	- Python 3 (im PATH)
	- Visual Studio Build Tools (C++ Build Tools / "Desktop development with C++")
2. Environment setzen (optional):
	- `KITCHEN_STORAGE_MODE=sqlite` (erzwungen) oder `memory`
	- `KITCHEN_STORAGE_DB_PATH` (eigener Speicherort)
3. Neu installieren:
```bash
rm -rf node_modules package-lock.json
npm install
```
4. Starten:
```bash
npm run dev
```

Funktioniert `better-sqlite3` nicht, erscheint eine Warnung im Server-Log und In-Memory wird genutzt.

## Datenmodell
Item: { id, name, quantity, location, unit?, createdAt, date?, type }

Datum Feld:
Typ Feld:
- Pflichtfeld, Auswahl über Select
- Aktuelle Optionen: Kompott, Marmelade, Saft, Obst, Gemüse, Salat
- Kann später erweitert werden (Änderung in `types/item.ts` und im Formular)
- Optionales zusätzliches Datum (z.B. Einkaufs- oder Ablaufdatum)
- Im Formular als HTML `<input type="date">`
- Gespeichert als ISO String in der Datenbank, im Code als `Date` Instanz
- Anzeige im ItemCard als `YYYY-MM-DD`

## API Endpoints (geplant)
- GET /api/items
- POST /api/items
- POST /api/items/:id/use
	- Dekrementiert quantity
	- Löscht Item automatisch, wenn neue quantity = 0 (Response: { id, deleted: true })

## Entwicklung
- `stores/inventory.ts` für Pinia Store
- `server/db/index.ts` für DB Verbindung & Tabellenerstellung
- `server/repositories/itemsRepo.ts` für CRUD Logik

## Tests
Siehe Ordner `test/`.

## Lizenz
MIT (optional anpassen)

### Styling

Einfache globale CSS Datei `assets/css/main.css` mit Variablen, Responsive-Anpassungen und Dark-Mode Variablen. Keine zusätzliche PostCSS Toolchain erforderlich.

### Dark Mode

Automatisch aktiv durch `@media (prefers-color-scheme: dark)`. Für einen manuellen Toggle kann per JavaScript die Klasse `dark` auf `<body>` gesetzt/entfernt werden:

```js
if (localStorage.getItem('theme') === 'dark') {
	document.body.classList.add('dark')
}

function toggleTheme() {
	const isDark = document.body.classList.toggle('dark')
	localStorage.setItem('theme', isDark ? 'dark' : 'light')
}
```

Alle Farb-Variablen werden überschrieben, Komponenten erben automatisch die dunklen Farben.

Ein Header-Button (ThemeToggle) erlaubt das manuelle Umschalten und speichert die Auswahl in `localStorage` (`theme=dark|light`). Beim Start setzt `plugins/theme.client.ts` die Klasse entsprechend.
