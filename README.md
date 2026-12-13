# Die Fußwerkstatt

## Starten zum Testen (Windows oder Mac)
1. Node.js installieren (nodejs.org)
2. Im Projektordner: `npm install` und dann `npm start`

## Fertige Programme bauen
- Windows (.exe): auf einem Windows-PC `npm install` und `npm run dist` → Datei liegt in `dist/`
- Mac (.dmg): auf einem Mac `npm install` und `npm run dist` → Datei liegt in `dist/`
- Ohne eigenen Mac/PC: Projekt auf GitHub hochladen. Die Datei `.github/workflows/build.yml` baut automatisch beides; die Dateien findest du danach unter "Actions" → Artifacts.

Hinweis Mac: Die .dmg ist nicht signiert. Beim ersten Start Rechtsklick → "Öffnen". Windows zeigt evtl. eine SmartScreen-Warnung ("Trotzdem ausführen").
Steuerung: WASD, Shift, Maus, E im Shop, F11 Vollbild. Spielstand wird automatisch gespeichert.
