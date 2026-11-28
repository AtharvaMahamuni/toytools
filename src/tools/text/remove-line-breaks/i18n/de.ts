import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "remove-line-breaks",
  "name": "Zeilenumbrüche entfernen",
  "seoTitle": "Zeilenumbrüche aus Text entfernen Online",
  "description": "Entferne harte Zeilenumbrüche aus PDFs oder E-Mails und füge getrennte Zeilen im Browser sauber mit Einzel-Leerzeichen zusammen.",
  "tagline": "Abgebrochene PDF-Zeilen zu Fließtext verbinden.",
  "knowledge": {
    "primaryConcepts": [
      "Zeilenumbrüche entfernen"
    ],
    "realWorldUseCases": [
      "Aus PDF-Dokumenten kopierte Sätze nahtlos zusammenfügen",
      "Alte E-Mail-Zitate mit festen Zeilenumbrüchen reparieren",
      "Mehrzeilige Notizen für Übersetzungs- oder KI-Prompts glätten",
      "Harte LF/CRLF-Umbrüche schnell in sauberen Text wandeln"
    ],
    "commonMistakes": [
      "Verwechseln mit Leerzeilen entfernen (das getrennte Zeilen beibehält)",
      "Mehrere Absätze auf einmal einfügen und unerwartete Verschmelzung sehen"
    ]
  },
  "faqs": [
    {
      "id": "remove-line-breaks-faq-1",
      "question": "Was macht Zeilenumbrüche entfernen?",
      "answer": "Ersetzt harte Zeilenwechsel durch exakt ein Leerzeichen und trimmt Anfang/Ende, sodass umgebrochene Sätze wieder sauber durchlaufen."
    },
    {
      "id": "remove-line-breaks-faq-2",
      "question": "Entstehen doppelte Leerzeichen an Bruchstellen?",
      "answer": "Nein. Jeder Zeilenumbruch samt angrenzender Leerzeichen oder Tabs schrumpft auf genau ein einzelnes Leerzeichen."
    },
    {
      "id": "remove-line-breaks-faq-3",
      "question": "Unterschied zu Leerzeilen entfernen?",
      "answer": "Dieses Tool verbindet alle Zeilen zu einem Fließtext; Leerzeilen entfernen löscht nur komplett leere Zeilen und hält alles übrige getrennt."
    },
    {
      "id": "remove-line-breaks-faq-4",
      "question": "Warum bricht kopierter Text überhaupt um?",
      "answer": "PDFs, E-Mail-Programme und Editoren fügen oft am rechten Rand feste LF- oder CRLF-Umbrüche ein."
    },
    {
      "id": "remove-line-breaks-faq-5",
      "question": "Löscht es nur leere Zeilen?",
      "answer": "Nein, absolut jede Zeile wird aneinandergereiht. Wenn Listenzeilen getrennt bleiben sollen, nutze Leerzeilen entfernen."
    },
    {
      "id": "remove-line-breaks-faq-6",
      "question": "Können Wörter ohne Leerzeichen verkleben?",
      "answer": "Hier nicht: Jeder Umbruch wird gezielt durch ein Leerzeichen ersetzt (\"brown\\ncat\" -> \"brown cat\")."
    },
    {
      "id": "remove-line-breaks-faq-7",
      "question": "Warum verschwanden meine Absatztrennungen?",
      "answer": "Das Tool erkennt technisch nicht, ob ein Umbruch ein PDF-Rand oder ein Absatz war. Kopiere bei langen Texten absatzweise."
    },
    {
      "id": "remove-line-breaks-faq-8",
      "question": "Woher kommen seltsame Bindestriche aus PDFs?",
      "answer": "PDF-Silbentrennung am Zeilenende (\"Informa-\\ntion\") belässt den Trennstrich, sodass \"- \" nach dem Zusammenfügen stehen bleibt."
    }
  ],
  "guide": {
    "title": "Zeilenumbrüche aus kopiertem Text entfernen",
    "description": "Umbrüche (LF/CRLF) aus PDFs und E-Mails sauber mit Leerzeichen verbinden und Abgrenzung zu Leerzeilen."
  },
  "ui": {
    "placeholder": "Umgebrochenen Text aus PDF oder E-Mail einfügen",
    "outputPlaceholder": "Zusammenhängender Text erscheint hier",
    "sampleText": "Dieser Satz wurde in einem\nPDF-Dokument hart am\nZeilenende umgebrochen.",
    "handoff": {
      "msgTpl": "Die {n} Absätze wurden zu einem einzigen Block zusammengefügt.",
      "siblings": {
        "remove-blank-lines": "Leerzeilen entfernen"
      }
    }
  }
};
