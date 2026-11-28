import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "normalize-whitespace",
  "name": "Whitespace normalisieren",
  "seoTitle": "Whitespace & Zeilenumbrüche normalisieren Online",
  "description": "Wandle jede Mischung aus Leerzeichen, Tabs und Zeilenumbrüchen im Browser in einzelne Leerzeichen auf einer Zeile um.",
  "tagline": "Leerzeichen, Tabs und Umbrüche sauber auf eine Zeile.",
  "knowledge": {
    "primaryConcepts": [
      "Whitespace-Normalisierung"
    ],
    "realWorldUseCases": [
      "Mehrzeilige Adressen in eine einzige CSV-Zelle umwandeln",
      "Geschützte Leerzeichen (NBSP) und Tabs vor Textabgleich bereinigen",
      "Eingaben aus PDFs oder Formularen auf einen gleichmäßigen String bringen",
      "Suchanfragen und Parameter sauber einzeilig vorbereiten"
    ],
    "commonMistakes": [
      "Verwendung, wenn Absatzumbrüche eigentlich erhalten bleiben sollen",
      "Einfügen ganzer Tab-Tabellen mit Erwartung auf erhaltene Spalten"
    ]
  },
  "faqs": [
    {
      "id": "nw-faq-1",
      "question": "Was macht Whitespace normalisieren?",
      "answer": "Ersetzt jede Folge aus Leerzeichen, Tabs und Zeilenumbrüchen durch genau ein normales Leerzeichen und trimmt Anfang und Ende."
    },
    {
      "id": "nw-faq-2",
      "question": "Unterschied zu Extra-Leerzeichen entfernen?",
      "answer": "Extra-Leerzeichen behält Zeilenumbrüche bei; Normalisieren zieht dagegen auch alle Umbrüche auf eine einzelne Zeile zusammen."
    },
    {
      "id": "nw-faq-3",
      "question": "Wann sollte ich es einsetzen?",
      "answer": "Wenn mehrzeiliger Text für eine CSV-Zelle, Suchleiste oder Datenbankfeld auf eine ordentliche Zeile gebracht werden muss."
    },
    {
      "id": "nw-faq-4",
      "question": "Bleiben meine Absätze erhalten?",
      "answer": "Nein, alles wird einzeilig. Für separate Absätze nutze Extra-Leerzeichen entfernen oder Trimmen."
    },
    {
      "id": "nw-faq-5",
      "question": "Was bedeutet Whitespace-Normalisierung?",
      "answer": "Alle unregelmäßigen Abstände werden auf exakt ein einheitliches Leerzeichen zwischen jedem Wort vereinheitlicht."
    },
    {
      "id": "nw-faq-6",
      "question": "Welche Zeichen werden standardisiert?",
      "answer": "Normale Leerzeichen, Tabs, Zeilenumbrüche (\n, \r) sowie geschützte Unicode-Leerzeichen aus dem Web."
    },
    {
      "id": "nw-faq-7",
      "question": "Wie bereite ich Text vor dem Parsing vor?",
      "answer": "Durch Normalisieren sieht jedes Skript ausschließlich einfache Leerzeichen zwischen Tokens. Ganze Tabellen würden ihre Spalten verlieren."
    },
    {
      "id": "nw-faq-8",
      "question": "Unterschied zwischen Normalisieren und Trimmen?",
      "answer": "Trimmen kürzt nur die äußeren Ränder, während Normalisieren auch Tabs und Lücken im Inneren zu einzelnen Leerzeichen formt."
    },
    {
      "id": "nw-faq-9",
      "question": "Ist das Einfügen sensibler Daten sicher?",
      "answer": "Ja, die Umwandlung läuft vollständig lokal im Browser per JavaScript ohne Serverübertragung."
    },
    {
      "id": "nw-faq-10",
      "question": "Was geschieht mit einer mehrzeiligen Adresse?",
      "answer": "Alle Zeilen verschmelzen sauber durch Einzel-Leerzeichen getrennt zu einer einzigen Formular-Zeile."
    }
  ],
  "ui": {
    "placeholder": "Unordentlichen Text mit Tabs und Umbrüchen einfügen",
    "outputPlaceholder": "Einzeiliges Ergebnis erscheint hier",
    "sampleText": "  Musterstraße   12  \n\t Berlin\n\n  10115   ",
    "handoff": {
      "msgTpl": "Dabei wurden auch {n} Zeilenumbrüche in Leerzeichen umgewandelt.",
      "siblings": {
        "remove-extra-spaces": "Extra-Leerzeichen entfernen"
      }
    }
  }
};
