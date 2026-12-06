@echo off
echo Baue den C++-Mathe-Trainer fuer den Browser...
em++ calculator.cpp -O2 --bind ^
  -s MODULARIZE=1 ^
  -s EXPORT_NAME=createMatheTrainerModule ^
  -s ENVIRONMENT=web ^
  -o calculator.js
if errorlevel 1 (
  echo.
  echo FEHLER: Kompilieren fehlgeschlagen. Ist Emscripten installiert?
  pause
  exit /b 1
)
echo.
echo Fertig! calculator.js und calculator.wasm wurden erstellt.
pause
