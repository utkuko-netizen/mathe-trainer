#include <string>
#include <random>
#include <sstream>
#include <emscripten/bind.h>

using namespace std;

namespace {
    mt19937 zufall(random_device{}());

    int modus = 1;
    int maximum = 10;
    int aufgaben = 0;
    int richtige = 0;

    int zahl1 = 0;
    int zahl2 = 0;
    int loesung = 0;
    string zeichen = "+";

    int zufallszahl(int minimum, int maximumWert) {
        uniform_int_distribution<int> verteilung(minimum, maximumWert);
        return verteilung(zufall);
    }

    string frageAlsJson() {
        ostringstream json;
        json << "{\"zahl1\":" << zahl1
             << ",\"zahl2\":" << zahl2
             << ",\"zeichen\":\"" << zeichen
             << "\",\"aufgaben\":" << aufgaben
             << ",\"richtige\":" << richtige << "}";
        return json.str();
    }
}

void startSession(int ausgewaehlterModus, int ausgewaehlterBereich) {
    modus = ausgewaehlterModus;
    maximum = ausgewaehlterBereich;
    aufgaben = 0;
    richtige = 0;
}

string neueAufgabe() {
    if (modus == 1) { // Addition
        zeichen = "+";
        do {
            zahl1 = zufallszahl(0, maximum);
            zahl2 = zufallszahl(0, maximum);
        } while (zahl1 + zahl2 > maximum);
        loesung = zahl1 + zahl2;
    }
    else if (modus == 2) { // Subtraktion
        zeichen = "-";
        zahl1 = zufallszahl(0, maximum);
        zahl2 = zufallszahl(0, zahl1);
        loesung = zahl1 - zahl2;
    }
    else if (modus == 3) { // Multiplikation
        zeichen = "×";
        do {
            zahl1 = zufallszahl(0, maximum);
            zahl2 = zufallszahl(0, maximum);
        } while (zahl1 * zahl2 > maximum);
        loesung = zahl1 * zahl2;
    }
    else if (modus == 4) { // Division ohne Rest
        zeichen = "÷";
        do {
            zahl2 = zufallszahl(1, maximum);
            loesung = zufallszahl(1, maximum);
            zahl1 = zahl2 * loesung;
        } while (zahl1 > maximum);
    }
    else if (modus == 5) { // Kleines Einmaleins
        zeichen = "×";
        zahl1 = zufallszahl(1, 10);
        zahl2 = zufallszahl(1, 10);
        loesung = zahl1 * zahl2;
    }
    else { // Großes Einmaleins
        zeichen = "×";
        zahl1 = zufallszahl(1, 100);
        zahl2 = zufallszahl(1, 100);
        loesung = zahl1 * zahl2;
    }

    return frageAlsJson();
}

string pruefeAntwort(int antwort) {
    bool korrekt = (antwort == loesung);
    aufgaben++;

    if (korrekt) {
        richtige++;
    }

    ostringstream json;
    json << "{\"korrekt\":" << (korrekt ? "true" : "false")
         << ",\"loesung\":" << loesung
         << ",\"aufgaben\":" << aufgaben
         << ",\"richtige\":" << richtige
         << ",\"falsche\":" << (aufgaben - richtige) << "}";
    return json.str();
}

string auswertung() {
    ostringstream json;
    json << "{\"aufgaben\":" << aufgaben
         << ",\"richtige\":" << richtige
         << ",\"falsche\":" << (aufgaben - richtige) << "}";
    return json.str();
}

EMSCRIPTEN_BINDINGS(mathe_trainer) {
    emscripten::function("startSession", &startSession);
    emscripten::function("neueAufgabe", &neueAufgabe);
    emscripten::function("pruefeAntwort", &pruefeAntwort);
    emscripten::function("auswertung", &auswertung);
}
