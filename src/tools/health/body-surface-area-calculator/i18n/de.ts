import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Körperoberfläche-Rechner (KOF)",
  "seoTitle": "Körperoberfläche-Rechner (BSA) - Mosteller und Du Bois",
  "description": "Berechne die Körperoberfläche (BSA / KOF) mit Mosteller und Du Bois im Vergleich samt Abweichung. Berechnet keine Chemotherapie-Dosen.",
  "tagline": "Mosteller und Du Bois nebeneinander mit Abweichung in m².",
  "craft": {
    "solves": "Mosteller und Du Bois können um über 0,05 m² abweichen; eine unbeschriftete Zahl verbirgt die verwendete Gleichung."
  },
  "citation": {
    "problem": "Berechnet die geschätzte Körperoberfläche aus Größe und Gewicht nach Mosteller und Du Bois im Vergleich.",
    "nonGoal": "eine Chemotherapie-Dosis, einen Herzindex oder eine Kinderdosis berechnen."
  },
  "guide": {
    "title": "Körperoberfläche (BSA / KOF) richtig schätzen",
    "description": "Mosteller und Du Bois bei 175 cm und 70 kg, wann sie auseinanderlaufen und weshalb der Rechner keine Medikamentendosis ermittelt."
  },
  "fields": {
    "unit": {
      "label": "Einheiten",
      "options": {
        "metric": "Metrisch (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "height": {
      "label": "Größe",
      "help": "Zentimeter bei metrisch, Gesamtzoll bei imperial. Keine Meter."
    },
    "weight": {
      "label": "Gewicht",
      "help": "Kilogramm bei metrisch, Pfund bei imperial."
    }
  },
  "ui": {
    "emptyText": "Gib Körpergröße und Gewicht ein.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "dein Einheitensystem",
      "fieldHeight": "deine Größe",
      "fieldWeight": "dein Gewicht",
      "errHeightCmTpl": "Die Größe muss mindestens {min} cm betragen. Keine Meter - bitte Zentimeter wie 180 eingeben.",
      "errHeightInTpl": "Die Größe muss mindestens {min} in betragen. Bitte Gesamtzoll eingeben.",
      "heroLabel": "Körperoberfläche (BSA)",
      "heroNote": "Mosteller-Formel",
      "cardDubois": "Du-Bois-Formel",
      "cardSpread": "Formel-Differenz",
      "noteSpread": "Mosteller minus Du Bois",
      "decBmi": "BMI für gleiche Größe und Gewicht prüfen",
      "decLeanMass": "Magermasse-Formeln vergleichen",
      "decIdealWeight": "Idealgewicht nach Größe und Geschlecht ansehen",
      "insCompareTpl": "Mosteller liefert {mosteller} und Du Bois {dubois}. Mosteller minus Du Bois beträgt {spread}.",
      "insCaution": "Beide Formeln schätzen Oberfläche rein rechnerisch. Keine Zahl ist eine Chemotherapie-Dosis, ein Herzindex oder eine pädiatrische Dosis.",
      "asmUnits": "Einheiten",
      "valMetric": "metrisch (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmFormulas": "Formeln",
      "valFormulas": "Mosteller 1987 und Du Bois 1916",
      "asmHero": "Hauptwert",
      "q1": "Was ist die Körperoberfläche?",
      "q2": "Wie lautet die Mosteller-Formel?",
      "q3": "Berechnet der Rechner eine Chemotherapie-Dosis?",
      "explanation": "Die Körperoberfläche wird mit Mosteller (1987: Wurzel aus cm x kg / 3600) und Du Bois (1916) geschätzt. Mosteller steht als Hauptwert neben Du Bois und der Differenz, damit jede Zahl ihre Formel trägt. Es wird keine Dosis berechnet."
    }
  },
  "knowledge": {
    "summary": "Schätzt die Körperoberfläche nach Mosteller und Du Bois direkt nebeneinander inklusive Quadratmeter-Spanne.",
    "useCases": [
      "Mosteller und Du Bois vergleichen, bevor ein m²-Wert übernommen wird.",
      "175 cm und 70 kg prüfen, wo beide eng bei 1,84 m² liegen.",
      "Den Unterschied um 0,07 m² bei 160 cm und 90 kg erkennen."
    ],
    "mistakes": [
      "Größe in Metern (1,75) statt Zentimetern (175) eintragen.",
      "Einen Schätzwert direkt als Chemotherapie-Dosis behandeln.",
      "Eine Zahl ohne Angabe der zugrunde liegenden Formel ablesen."
    ]
  },
  "faqs": [
    {
      "id": "body-surface-area-calculator-faq-1",
      "question": "Was bedeutet Körperoberfläche (BSA / KOF)?",
      "answer": "Eine Schätzung der gesamten Hautfläche in Quadratmetern aus Größe und Gewicht. Bei 175 cm und 70 kg ergibt Mosteller 1,84 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-2",
      "question": "Wie funktioniert die Mosteller-Formel?",
      "answer": "Mosteller (NEJM 1987) rechnet Wurzel aus (Größe in cm x Gewicht in kg / 3600). Sie bildet den Hauptwert neben Du Bois."
    },
    {
      "id": "body-surface-area-calculator-faq-3",
      "question": "Was unterscheidet Mosteller von Du Bois?",
      "answer": "Du Bois (1916) nutzt Potenzen: 0,007184 x cm^0,725 x kg^0,425. Bei 175 cm und 70 kg liegen beide nur 0,003 m² auseinander."
    },
    {
      "id": "body-surface-area-calculator-faq-4",
      "question": "Ermittelt diese Seite eine Chemotherapie-Dosis?",
      "answer": "Nein. Es werden weder Chemotherapie-Dosen noch Herzindex oder Kinderdosen berechnet."
    },
    {
      "id": "body-surface-area-calculator-faq-5",
      "question": "Warum weichen beide Formeln manchmal ab?",
      "answer": "Sie wurden zu unterschiedlichen Zeiten an verschiedenen Kollektiven angepasst. Bei 160 cm und 90 kg beträgt der Abstand etwa 0,07 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-6",
      "question": "Was passiert bei Eingabe in Metern?",
      "answer": "Größen unter 50 cm bzw. 20 Zoll werden abgelehnt, damit keine versehentlichen Meterangaben verfälschen."
    }
  ]
};
