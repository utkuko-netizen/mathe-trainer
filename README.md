# Mathe Trainer – Web-App mit C++ / WebAssembly

Dieses Projekt verwendet C++ für die Rechenlogik und HTML, CSS sowie JavaScript für die Oberfläche.

## Enthaltene Funktionen

- Addition, Subtraktion, Multiplikation und Division
- Ergebnisbereiche bis 10, 100 und 1.000
- Kleines Einmaleins (Faktoren von 1 bis 10)
- Großes Einmaleins (Faktoren von 1 bis 100)
- 10 Aufgaben pro Runde
- Zufällige Aufgaben
- Punkte, Rückmeldung und Abschlussauswertung
- Responsive Darstellung für PC, Tablet und Smartphone

## Wichtig: C++ für den Browser kompilieren

Ein normaler C++-Compiler erzeugt eine Desktop- oder Konsolenanwendung. Damit der Browser den C++-Code ausführen kann, wird Emscripten benötigt. Emscripten übersetzt C++ nach WebAssembly.

1. Emscripten SDK installieren: https://emscripten.org/docs/getting_started/downloads.html
2. Das Emscripten-Terminal öffnen bzw. die Emscripten-Umgebung aktivieren.
3. In den Projektordner wechseln.
4. `build-wasm.bat` ausführen.

Alternativ diesen Befehl im Emscripten-Terminal ausführen:

```bash
em++ calculator.cpp -O2 --bind -s MODULARIZE=1 -s EXPORT_NAME=createMatheTrainerModule -s ENVIRONMENT=web -o calculator.js
```

Danach liegen `calculator.js` und `calculator.wasm` im Projektordner. Beide Dateien werden von `index.html` und `script.js` verwendet.

## Lokal testen

Die Seite sollte über einen lokalen Webserver geöffnet werden, nicht per Doppelklick auf `index.html`.

Zum Beispiel mit Python:

```bash
python -m http.server 8000
```

Dann im Browser öffnen:

```text
http://localhost:8000
```

## Online veröffentlichen

Nach erfolgreichem Build den gesamten Projektordner inklusive `calculator.js` und `calculator.wasm` bei einem statischen Webhoster veröffentlichen, zum Beispiel Netlify oder GitHub Pages.

## Hinweise zur Aufgabenlogik

- Bei Addition und Multiplikation wird darauf geachtet, dass das Ergebnis im gewählten Bereich bleibt.
- Bei Subtraktion entstehen keine negativen Ergebnisse.
- Division erzeugt Aufgaben ohne Rest.
- Das kleine Einmaleins verwendet Faktoren von 1 bis 10.
- Das große Einmaleins verwendet Faktoren von 1 bis 100.

Die Aufgabenlogik befindet sich in `calculator.cpp`. Die Weboberfläche und die Bedienung befinden sich in `index.html`, `style.css` und `script.js`.
