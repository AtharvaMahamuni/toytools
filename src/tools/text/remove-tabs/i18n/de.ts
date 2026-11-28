import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "remove-tabs",
  "name": "Tabs entfernen",
  "seoTitle": "Tabulatoren in Leerzeichen umwandeln Online",
  "description": "Ersetze jedes Tab-Zeichen (\\t) im Browser sofort durch ein Leerzeichen, ideal für aus Excel oder Google Sheets kopierte Zeilen.",
  "tagline": "Tabulatoren lokal durch saubere Leerzeichen ersetzen.",
  "knowledge": {
    "primaryConcepts": [
      "Tabs durch Leerzeichen ersetzen"
    ],
    "realWorldUseCases": [
      "Aus Excel oder Google Sheets kopierte Spalten bereinigen",
      "Unsichtbare Tabulatoren aus Web-Formularen entfernen",
      "Tab-getrennte Logs in lesbaren Text umwandeln",
      "Doppellücken anschließend gezielt glätten"
    ],
    "commonMistakes": [
      "Tabs ersatzlos löschen und Wörter verschmelzen (NameAlter)",
      "Erwarten, dass ein Tab automatisch zu 4 Leerzeichen wird"
    ]
  },
  "faqs": [
    {
      "id": "rt-faq-1",
      "question": "Was bewirkt Tabs entfernen?",
      "answer": "Ersetzt jedes Tabulatorzeichen (U+0009) exakt durch ein einzelnes Leerzeichen und lässt den übrigen Text unberührt."
    },
    {
      "id": "rt-faq-2",
      "question": "Warum ein Leerzeichen statt ersatzlos löschen?",
      "answer": "Weil Tabs meist Spalten oder Begriffe trennen: Komplettes Löschen würde \"Name\\tAlter\" zu \"NameAlter\" verkleben."
    },
    {
      "id": "rt-faq-3",
      "question": "Wann ist das Entfernen von Tabs sinnvoll?",
      "answer": "Beim Kopieren von Tabellenzellen aus Excel/Sheets, Bereinigen von Formularen oder Glätten von TSV-Auszügen."
    },
    {
      "id": "rt-faq-4",
      "question": "Werden entstehende doppelte Leerzeichen zusammengefasst?",
      "answer": "Nein. Jeder Tab wird exakt 1 Leerzeichen; etwaige Doppellücken beseitigt Extra-Leerzeichen entfernen."
    },
    {
      "id": "rt-faq-5",
      "question": "Warum führen Tabs zu Ausrichtungsproblemen?",
      "answer": "Die dargestellte Breite variiert je nach Programm (8 Spalten im Terminal, 4 im Editor, 2 in E-Mails). Leerzeichen bleiben stets gleich breit."
    },
    {
      "id": "rt-faq-6",
      "question": "Wie bereinige ich Zellen aus Excel?",
      "answer": "Zellen einfügen: Tabellenprogramme trennen Spalten per Tab, sodass die Ausgabe sauber durch Leerzeichen getrennt erscheint."
    },
    {
      "id": "rt-faq-7",
      "question": "Entspricht ein Tab genau vier Leerzeichen?",
      "answer": "Nein, ein Tab ist ein einzelnes Steuerzeichen (U+0009) mit variabler Sprungweite, während vier Leerzeichen vier feste Zeichen sind."
    },
    {
      "id": "rt-faq-8",
      "question": "Warum verschob sich meine Einrückung?",
      "answer": "Weil ein breiter Tab-Sprung zu genau einem Leerzeichen wurde. Für Programmcode besser die Editor-Einrückungskonvertierung nutzen."
    },
    {
      "id": "rt-faq-9",
      "question": "Warum bleiben übrige Abstände unverändert?",
      "answer": "Das Tool greift bewusst nur \\t an, sodass dein bestehendes Textlayout nicht unerwartet umbricht."
    }
  ],
  "guide": {
    "title": "Tabs in Excel, Word und Code entfernen",
    "description": "Tabulatorzeichen (U+0009) sauber durch Leerzeichen ersetzen beim Einfügen aus Excel, Word und Editoren."
  },
  "ui": {
    "placeholder": "Text oder Tabellenzellen mit Tabs hier einfügen",
    "outputPlaceholder": "Text mit Leerzeichen erscheint hier",
    "sampleText": "Artikel\tPreis\tStatus\nTastatur\t49.90\tVerfügbar",
    "handoff": {
      "msgTpl": "Jeder Tab wurde zu einem Leerzeichen, sodass {n} doppelte Lücken übrig geblieben sind.",
      "siblings": {
        "remove-extra-spaces": "Extra-Leerzeichen entfernen"
      }
    }
  }
};
