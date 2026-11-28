import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "random-choice-picker",
  "name": "Zufallsauswahl Generator",
  "seoTitle": "Zufällige Auswahl treffen oder Liste mischen Online",
  "description": "Füge Optionen zeilenweise ein, lass per Zufall einen Gewinner ziehen oder mische die gesamte Liste fair im Browser via Web Crypto.",
  "tagline": "Zufällige Wahl ziehen oder komplette Liste fair mischen.",
  "knowledge": {
    "primaryConcepts": [
      "Zufallsauswahl-Generator"
    ],
    "realWorldUseCases": [
      "Alltagsentscheidungen (Essen, Film, Reihenfolge) sofort auslosen",
      "Vortrags- oder Demo-Reihenfolgen ohne Wiederholung würfeln",
      "Bis zu 2000 Optionen direkt aus Excel-Spalten ziehen",
      "Versehentlich kommagetrennte Einzeiler mit einem Klick aufteilen"
    ],
    "commonMistakes": [
      "Alle Optionen mit Komma in eine einzige Zeile schreiben",
      "Doppelte Einträge übersehen und dadurch deren Chance verdoppeln"
    ]
  },
  "faqs": [
    {
      "id": "choicepick-faq-1",
      "question": "Warum zählte meine ganze Liste als nur eine Option?",
      "answer": "Das Tool liest eine Option pro Zeile. Komma- oder Semikolon-Einzeiler erkennt es jedoch und bietet per Klick die Aufteilung in Einzelzeilen an."
    },
    {
      "id": "choicepick-faq-2",
      "question": "Wie bringe ich alle Punkte in eine zufällige Reihenfolge?",
      "answer": "Schalte den Modus auf „Alle zufällig anordnen“ um – jeder Eintrag erscheint genau einmal durchnummeriert."
    },
    {
      "id": "choicepick-faq-3",
      "question": "Ist die Auswahl wirklich zufällig?",
      "answer": "Ja: Sie nutzt einen unverzerrten Fisher-Yates-Shuffle auf Basis der kryptografischen Web Crypto API des Browsers."
    },
    {
      "id": "choicepick-faq-4",
      "question": "Was, wenn ich neu würfle, bis mir das Ergebnis gefällt?",
      "answer": "Dann weißt du bereits, was du eigentlich willst – schon die erste Reaktion zeigt oft deine echte Präferenz."
    },
    {
      "id": "choicepick-faq-5",
      "question": "Verändern doppelte Einträge die Gewinnchancen?",
      "answer": "Ja: Ein doppelt aufgeführter Punkt hat die doppelte Chance. Bereinige versehentliche Doppelgänger vorher über Duplikate entfernen."
    },
    {
      "id": "choicepick-faq-6",
      "question": "Wie viele Optionen lassen sich einfügen?",
      "answer": "Bis zu 2000 Optionen und bis zu 50 Ziehungen auf einmal. Alles bleibt lokal im Browser und wird nicht gespeichert."
    }
  ],
  "guide": {
    "title": "Entscheidungen mit dem Zufallswähler lösen",
    "description": "Eine Option wählen oder komplette Listen per Fisher-Yates mischen, Komma-Fallen vermeiden und gezielt entscheiden."
  },
  "ui": {
    "engine": {
      "separators": {
        "commas": "Kommas",
        "semicolons": "Semikolons",
        "\"or\"": "„oder“",
        "pipes": "Senkrechtstrichen"
      },
      "noteCompoundTpl": "Das ist eine einzige Option mit {separator} darin, sodass es nichts auszuwählen gibt.",
      "fixSplitTpl": "In {n} Optionen aufteilen",
      "errEmpty": "Füge mindestens eine Option ein (eine pro Zeile).",
      "metaOptions": "Optionen",
      "metaOrder": "Reihenfolge",
      "valAllShuffled": "alle gemischt",
      "metaEach": "Jede Option",
      "valRatioTpl": "1 zu {n}"
    }
  },
  "fields": {
    "options": {
      "label": "Optionen",
      "placeholder": "Eine Option pro Zeile",
      "help": "Eine Option je Zeile. Leere Zeilen werden ignoriert."
    },
    "mode": {
      "label": "Aktion",
      "options": {
        "pick": "Gewinner ziehen",
        "order": "Alle zufällig anordnen"
      }
    },
    "count": {
      "label": "Wie viele ziehen"
    }
  }
};
