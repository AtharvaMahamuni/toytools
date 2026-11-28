import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "VO2max-Rechner",
  "seoTitle": "VO2max-Rechner - Cooper-Test und Ruhepuls-Schätzung",
  "description": "Schätze deine maximale Sauerstoffaufnahme (VO2max) per 12-Minuten-Cooper-Test oder Ruhepuls nach Uth und behalte beide Werte sauber getrennt.",
  "tagline": "Cooper-Test-Strecke oder Ruhepuls klar getrennt in ml/kg/min.",
  "craft": {
    "solves": "Cooper-Laufstrecke und Ruhepuls-Formel weichen oft um 5 ml/kg/min oder mehr ab; eine gemeinsame Zahl verschleiert die Herkunft."
  },
  "citation": {
    "problem": "Berechnet eine VO2max-Schätzung aus einer 12-Minuten-Laufstrecke oder aus Alter und Ruhepuls.",
    "nonGoal": "Fitness medizinisch diagnostizieren, Spiroergometrie ersetzen oder ein Fitnessalter berechnen."
  },
  "guide": {
    "title": "VO2max ohne Labor schätzen - Cooper und Uth",
    "description": "Wie der 12-Minuten-Cooper-Test bei 2,4 km und die Uth-Ruhepuls-Schätzung funktionieren und warum beide Werte getrennt bleiben."
  },
  "fields": {
    "unit": {
      "label": "Streckeneinheit",
      "options": {
        "km": "Kilometer",
        "mi": "Meilen"
      }
    },
    "distance": {
      "label": "12-Minuten-Distanz",
      "help": "Zurückgelegte Strecke in 12 Minuten. Leer lassen für reine Pulsschätzung."
    },
    "age": {
      "label": "Alter",
      "help": "Jahre. Nur in Kombination mit Ruhepuls verwendet."
    },
    "resting": {
      "label": "Ruhepuls",
      "help": "Schläge pro Minute in Ruhe. Keine Streckenangabe."
    }
  },
  "ui": {
    "emptyText": "Gib eine 12-Minuten-Laufdistanz oder Alter und Ruhepuls ein.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "eine Streckeneinheit",
      "fieldDistance": "Distanz",
      "fieldAge": "Alter",
      "fieldResting": "Ruhepuls",
      "errAgeMin": "Das Alter muss mindestens 10 Jahre betragen oder leer bleiben.",
      "errRestMin": "Der Ruhepuls muss mindestens 30 S/min betragen oder leer bleiben.",
      "errMetresKm": "Die Angabe erwartet Kilometer (z. B. 2,4 km), keine Meter wie 2400.",
      "errMetresMi": "Die Angabe erwartet Meilen (z. B. 1,5 mi), keine Yards oder Meter.",
      "errRecordKm": "Diese Strecke übersteigt Weltrekordtempo über 12 Minuten. Ein Cooper-Test liegt meist nahe 2,4 km.",
      "errRecordMi": "Diese Strecke übersteigt Weltrekordtempo über 12 Minuten. Ein Cooper-Test liegt meist nahe 1,5 Meilen.",
      "errShortKm": "Die Eingabe erfolgt in Kilometern. Werte wie 0,5 km sind für einen 12-Minuten-Test zu kurz.",
      "errShortMi": "Die Eingabe erfolgt in Meilen. Werte wie 0,3 mi sind für einen 12-Minuten-Test zu kurz.",
      "errMissing": "Gib eine 12-Minuten-Distanz oder Alter und Ruhepuls ein.",
      "heroLabel": "VO2max",
      "noteCooper": "Cooper 12-Minuten-Test",
      "noteUth": "Uth Ruhepuls",
      "cardPulseEst": "Ruhepuls-Schätzung",
      "notePulseTanaka": "Uth mit Tanaka-Maximalpuls",
      "cardHrMax": "Geschätzter Maximalpuls",
      "noteTanaka": "Tanaka: 208 minus 0,7 x Alter",
      "insCooperTpl": "{d} {u} in zwölf Minuten ergeben nach Cooper {vo2}.",
      "insPulseTpl": "Ein Ruhepuls von {rest} S/min mit {age} Jahren ergibt nach Uth {vo2} (Tanaka-Max {hrMax}).",
      "insCaution": "Dies sind Feldschätzungen. Sie ersetzen keine Leistungsdiagnostik und berechnen kein Fitnessalter.",
      "asmUnit": "Streckeneinheit",
      "valKm": "Kilometer",
      "valMi": "Meilen",
      "valCooper": "12-Minuten-Strecke, 1968",
      "asmPulse": "Ruhepuls",
      "valPulse": "Uth 2004 mit Tanaka 2001",
      "decHr": "Pulszonen anhand deines Alters festlegen",
      "decPace": "Laufstrecke und Zeit in Pace umrechnen",
      "q1": "Was bedeutet VO2max?",
      "q2": "Wie schätzt der Cooper-Test die VO2max?",
      "q3": "Berechnet der Rechner ein Fitnessalter?",
      "explanation": "VO2max misst die maximale Sauerstoffaufnahme unter Belastung in ml/kg/min. Cooper (1968) nutzt die Meter in 12 Minuten; Uth (2004) kombiniert Ruhepuls mit Tanaka-Maximalpuls. Sind beide vorhanden, bleiben beide Methoden sichtbar getrennt."
    }
  },
  "knowledge": {
    "summary": "Schätzt VO2max per 12-Minuten-Cooper-Test oder Uth-Ruhepuls-Methode und hält beide Ergebnisse sauber getrennt.",
    "useCases": [
      "Einen 2,4-km-Cooper-Test direkt in ml/kg/min auswerten.",
      "Laufresultat gegen eine Ruhepuls-Schätzung bei 60 S/min abgleichen.",
      "Eine Methode leer lassen, um nur den anderen Schätzwert isoliert zu prüfen."
    ],
    "mistakes": [
      "Meter (2400) in das Kilometerfeld (2,4) eintragen.",
      "Cooper-Wert und Ruhepuls-Wert als identische Messung betrachten.",
      "Aus einem VO2max-Feldtest ein angebliches Fitnessalter erwarten."
    ]
  },
  "faqs": [
    {
      "id": "vo2-max-calculator-faq-1",
      "question": "Was ist VO2max?",
      "answer": "Die maximale Sauerstoffaufnahmerate bei voller Ausbelastung in ml/kg/min. Ein Atemgastest misst sie direkt; diese Seite liefert zwei etablierte Feldschätzungen."
    },
    {
      "id": "vo2-max-calculator-faq-2",
      "question": "Wie funktioniert der Cooper-Test?",
      "answer": "Nach Cooper (JAMA 1968) gilt (Meter in 12 Minuten - 504,9) / 44,73. 2,4 km ergeben exakt 42,4 ml/kg/min."
    },
    {
      "id": "vo2-max-calculator-faq-3",
      "question": "Wie schätzt der Ruhepuls VO2max?",
      "answer": "Uth et al. (2004) rechnen 15,3 x (Maximalpuls / Ruhepuls) mit Tanaka-Maximalpuls (208 - 0,7 x Alter). Mit 30 Jahren und 60 S/min ergibt das etwa 47,7."
    },
    {
      "id": "vo2-max-calculator-faq-4",
      "question": "Warum unterscheiden sich Cooper- und Ruhepuls-Wert?",
      "answer": "Weil völlig verschiedene Größen gemessen werden: echte Laufleistung gegen Herzfrequenz in Ruhe. Unterschiede von 5 ml/kg/min oder mehr sind normal."
    },
    {
      "id": "vo2-max-calculator-faq-5",
      "question": "Berechnet dieses Tool ein Fitnessalter?",
      "answer": "Nein. Es liefert keine Fitnessalter-Schlagworte und ersetzt keinen Labortest."
    },
    {
      "id": "vo2-max-calculator-faq-6",
      "question": "Welche Laufdistanz wird erwartet?",
      "answer": "Übliche Werte für 12 Minuten liegen bei 0,8 bis 6 km (z. B. 2,4 km oder 1,5 Meilen). Angaben in Metern wie 2400 werden abgelehnt."
    }
  ]
};
