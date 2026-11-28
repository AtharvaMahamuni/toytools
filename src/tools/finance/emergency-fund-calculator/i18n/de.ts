import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "emergency-fund-calculator",
  "name": "Notgroschen Rechner",
  "seoTitle": "Notgroschen berechnen nach Monatsausgaben",
  "description": "Berechne deinen optimalen Notgroschen anhand fester Monatsausgaben und prüfe deinen aktuellen Sparfortschritt privat im Browser.",
  "tagline": "Finanzpuffer nach echten Monatsausgaben berechnen.",
  "knowledge": {
    "primaryConcepts": [
      "Notgroschen (Liquiditätsreserve)"
    ],
    "realWorldUseCases": [
      "Rücklage von 3 bis 6 Monatsausgaben planen",
      "Größeren Puffer für Selbstständige (9 bis 12 Monate) bemessen",
      "Sparfortschritt bis zur vollständigen Reserve prüfen",
      "Sichere Liquiditätsbasis vor dem Investieren aufbauen"
    ],
    "commonMistakes": [
      "Das Bruttoeinkommen statt der notwendigen Ausgaben ansetzen",
      "Den Notgroschen in schwankende Aktien anlegen"
    ]
  },
  "faqs": [
    {
      "id": "ef-faq-1",
      "question": "Wie hoch sollte mein Notgroschen sein?",
      "answer": "Meist werden drei bis sechs Monatsausgaben empfohlen. Multipliziere deine Fixkosten mit den gewünschten Monaten; bei variablem Einkommen lieber mehr."
    },
    {
      "id": "ef-faq-2",
      "question": "Kann ich auch 8 Monate als Ziel wählen?",
      "answer": "Ja, jeder Zeitraum zwischen 1 und 24 Monaten ist möglich, je nach individueller Sicherheit und familiärer Verantwortung."
    },
    {
      "id": "ef-faq-3",
      "question": "Rechnet man mit Einkommen oder Ausgaben?",
      "answer": "Mit den notwendigen Ausgaben (Miete, Lebensmittel, Energie, Versicherungen), da der Puffer im Ernstfall laufende Rechnungen deckt."
    },
    {
      "id": "ef-faq-4",
      "question": "Werden meine Beträge gespeichert oder hochgeladen?",
      "answer": "Nein. Sämtliche Eingaben bleiben privat auf deinem Endgerät im Browser."
    },
    {
      "id": "ef-faq-5",
      "question": "Wie viele Monate sind sinnvoll?",
      "answer": "Drei Monate bei sicherer Festanstellung, sechs im Durchschnitt und neun bis zwölf Monate bei Selbstständigen oder Alleinverdienern."
    },
    {
      "id": "ef-faq-6",
      "question": "Wo sollte der Notgroschen liegen?",
      "answer": "Täglich verfügbar und schwankungsfrei, etwa auf einem Tagesgeldkonto mit gesetzlicher Einlagensicherung."
    },
    {
      "id": "ef-faq-7",
      "question": "Welche Ausgaben zählen dazu?",
      "answer": "Wohnen, Nebenkosten, Grundnahrungsmittel, Mobilität, Versicherungen und Pflichtraten – Freizeitluxus kannst du außen vor lassen."
    },
    {
      "id": "ef-faq-8",
      "question": "Wie baue ich die Reserve am besten auf?",
      "answer": "Automatisiere einen monatlichen Dauerauftrag; der Sparziel-Rechner zeigt dir dafür die passende Monatsrate."
    },
    {
      "id": "ef-faq-9",
      "question": "Soll man den Notgroschen anlegen?",
      "answer": "Nein, Kapitalerhalt und sofortige Verfügbarkeit haben Vorrang. Erst Überschüsse darüber hinaus gehören in langfristige Anlagen."
    }
  ],
  "guide": {
    "title": "Wie hoch sollte dein Notgroschen sein?",
    "description": "So berechnest du deine Reserve aus Monatsausgaben, findest das passende Konto und startest danach den Vermögensaufbau."
  },
  "ui": {
    "scenarios": {
      "Student": "Student",
      "Family": "Familie",
      "Freelancer": "Selbstständig"
    },
    "engine": {
      "fieldExpenses": "deine monatlichen Ausgaben",
      "fieldMonths": "die Anzahl der Monate",
      "fieldSaved": "deine aktuellen Ersparnisse",
      "heroLabel": "Empfohlener Notgroschen",
      "heroNoteTpl": "{months} Monatsausgaben",
      "cardProgress": "Fortschritt",
      "cardRemaining": "Noch anzusparen",
      "cardSaved": "Bisher gespart",
      "partSaved": "Gespart",
      "partRemaining": "Offen",
      "insComplete": "Dein Notgroschen ist komplett gedeckt – ein starkes finanzielles Sicherheitsnetz.",
      "insProgressTpl": "Du hast {pct} erreicht; es fehlen noch {remaining}.",
      "insGuideline": "Üblich sind drei bis sechs Monatsausgaben, bei schwankendem Einkommen entsprechend mehr.",
      "msComplete": "Notgroschen komplett",
      "msHalf": "Halbzeit erreicht",
      "asmExpenses": "Monatsausgaben",
      "asmCover": "Ziel-Reichweite",
      "coverTpl": "{months} Monate",
      "decSavingsGoal": "Monatliche Sparrate zum Schließen der Lücke planen",
      "decCompound": "Überschüsse anschließend mit Zinseszins anlegen",
      "q1": "Wie viel muss ich monatlich sparen?",
      "q2": "Wo bewahre ich den Notgroschen sicher auf?",
      "vizTitle": "Fortschritt beim Notgroschen",
      "explanationMetTpl": "Bei {expenses} Ausgaben im Monat liegt das Ziel für {months} Monate bei {recommended}. Dieser Betrag ist bereits erreicht.",
      "explanationTpl": "Bei {expenses} Ausgaben pro Monat beträgt die Reserve für {months} Monate {recommended}. Mit {saved} Erspartem fehlen noch {remaining}."
    }
  },
  "fields": {
    "expenses": {
      "label": "Monatliche Fixausgaben"
    },
    "months": {
      "label": "Monate Reichweite"
    },
    "saved": {
      "label": "Bereits angespart"
    }
  }
};
