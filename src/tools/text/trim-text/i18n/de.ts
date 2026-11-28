import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "trim-text",
  "name": "Leerzeichen trimmen",
  "seoTitle": "Zeilenränder & Leerzeichen trimmen Online",
  "description": "Entferne führende und abschließende Leerzeichen sowie Tabs an jedem Zeilenanfang und -ende im Browser ohne Text im Inneren zu verändern.",
  "tagline": "Führende und angehängte Leerzeichen je Zeile entfernen.",
  "knowledge": {
    "primaryConcepts": [
      "Leerzeichen trimmen"
    ],
    "realWorldUseCases": [
      "Einrückungen aus kopierten Code-Snippets linksbündig entfernen",
      "Unsichtbare Leerzeichen am Ende vor CSV-/Excel-Importen löschen",
      "Gutscheincodes oder Schlüssel von führenden Tabs befreien",
      "Fehler durch verstecktes Trailing-Whitespace beim Abgleich vermeiden"
    ],
    "commonMistakes": [
      "Erwarten, dass doppelte Leerzeichen mitten in der Zeile schrumpfen",
      "Annehmen, dass leere Zeilen komplett gelöscht werden"
    ]
  },
  "faqs": [
    {
      "id": "trm-faq-1",
      "question": "Was macht Leerzeichen trimmen?",
      "answer": "Es löscht Leerzeichen und Tabs ausschließlich am Anfang und Ende jeder Zeile, während Wörter und Abstände dazwischen unberührt bleiben."
    },
    {
      "id": "trm-faq-2",
      "question": "Warum sind nachgestellte Leerzeichen problematisch?",
      "answer": "Man sieht sie kaum, doch sie lassen exakte Suchtreffer scheitern, verzerren CSV-Spalten und lösen Code-Linter-Warnungen aus."
    },
    {
      "id": "trm-faq-3",
      "question": "Werden doppelte Leerzeichen im Satz reduziert?",
      "answer": "Nein, nur die Zeilenränder werden bereinigt. Für doppelte Leerzeichen zwischen Wörtern nutze Extra-Leerzeichen entfernen."
    },
    {
      "id": "trm-faq-4",
      "question": "Löscht das Tool Leerzeilen?",
      "answer": "Zeilen nur aus Leerzeichen werden zwar leer, bleiben aber als Zeile erhalten. Für deren Entfernung hilft Leerzeilen löschen."
    },
    {
      "id": "trm-faq-5",
      "question": "Wie entferne ich Einrückungen aus Code?",
      "answer": "Einfach einfügen: Jede Zeile wird einzeln von vorn bis linksbündig beschnitten."
    },
    {
      "id": "trm-faq-6",
      "question": "Unterschied zu Excel GLÄTTEN (TRIM)?",
      "answer": "Excel GLÄTTEN reduziert auch doppelte Leerzeichen mitten im Text; dieses Tool beschneidet streng nur die Ränder pro Zeile."
    },
    {
      "id": "trm-faq-7",
      "question": "Wird pro Zeile oder auf den ganzen Block getrimmt?",
      "answer": "Jede einzelne Zeile wird separat getrimmt, nicht nur Blockanfang und -ende wie bei einfachem String.trim()."
    },
    {
      "id": "trm-faq-8",
      "question": "Warum bleiben Abstände zwischen Wörtern erhalten?",
      "answer": "Weil Tabellen oder formatierte Spalten sonst ihre Abstände verlören. Doppelte Lücken bereinigst du gezielt im nächsten Schritt."
    },
    {
      "id": "trm-faq-9",
      "question": "Warum sind Leerzeilen noch da?",
      "answer": "Trimmen löscht nie Zeilenumbrüche. Kombiniere es anschließend mit Leerzeilen entfernen."
    }
  ],
  "guide": {
    "title": "Leerzeichen am Zeilenanfang und -ende trimmen",
    "description": "Wie Zeilen-Trimming arbeitet, Unterschied zu Excel GLÄTTEN und Behebung von unsichtbarem Whitespace."
  },
  "ui": {
    "placeholder": "Zeilen mit führenden oder angehängten Leerzeichen einfügen",
    "outputPlaceholder": "Getrimmte Zeilen erscheinen hier",
    "sampleText": "   erste Zeile   \n\t  zweite Zeile  \t\n   summe  =  42   ",
    "handoff": {
      "msgTpl": "Die Zeilenränder sind sauber, aber in den Zeilen verbleiben {n} mehrfache Leerzeichen-Lücken.",
      "siblings": {
        "remove-extra-spaces": "Extra-Leerzeichen entfernen"
      }
    }
  }
};
