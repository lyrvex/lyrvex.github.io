# Lyrvex Games

Kleine Browserspiele, gebaut mit Claude. Läuft auf GitHub Pages und offline als App (iPad: Teilen → „Zum Home-Bildschirm“).

## Neues Spiel hinzufügen

1. Ordner `games/<name>/` anlegen, zum Beispiel `games/mein-spiel/`.
2. Darin ablegen:
   - `index.html`: das Spiel (alle Dateien, die es braucht, relativ verlinken)
   - `cover.jpg`: Vorschaubild im Format 16:9, etwa 1280×720
3. In `games.json` einen Eintrag ergänzen:
   ```json
   {
     "slug": "mein-spiel",
     "title": "Mein Spiel",
     "jp": "",
     "genre": "Action",
     "duration": "ca. 10 Min.",
     "controls": "Touch · Tastatur",
     "added": "2026-12-24",
     "description": "Ein, zwei Sätze zum Spiel.",
     "files": ["index.html", "cover.jpg"]
   }
   ```
   Unter `files` alle Dateien des Spiels eintragen, damit sie offline gespeichert werden.
4. In `sw.js` die Zeile `const VERSION = 'lyrvex-v1';` hochzählen (lyrvex-v2, lyrvex-v3, …), damit alle Geräte neu laden.
5. Committen und pushen. Nach ein bis zwei Minuten ist das Spiel online.

Kategorien in der Seitenleiste: Horror, Action, Rätsel, Abenteuer, Geschicklichkeit, Rennen. Ein neues Genre in `games.json` erscheint automatisch.

Externe Bibliotheken (z. B. three.js) gehören nach `lib/`, nicht als CDN-Link, sonst laufen die Spiele offline nicht.
