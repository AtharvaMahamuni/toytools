import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "remove-accents",
  "name": "Akzente entfernen",
  "seoTitle": "Akzente & Diakritika aus Text entfernen Online",
  "description": "Entferne Akzentzeichen und Diakritika (é, ç, ñ, ä) per Unicode-NFD im Browser unter Erhalt von Groß-/Kleinschreibung und Leerzeichen.",
  "tagline": "Akzente per Unicode-NFD lokal auf Basisbuchstaben kürzen.",
  "knowledge": {
    "primaryConcepts": [
      "Akzente entfernen (NFD)"
    ],
    "realWorldUseCases": [
      "Namenlisten vor strengen ASCII-CSV-Importen bereinigen",
      "Suchindizes und Altsysteme mit reinem Basislatein beliefern",
      "Titel ohne Akzente unter Erhalt von Leerzeichen aufbereiten",
      "Mit camelCase oder kebab-case für ASCII-Code kombinieren"
    ],
    "commonMistakes": [
      "Annehmen, dass ß, ø oder æ automatisch umgeschrieben werden",
      "Mit Slugify verwechseln, das alles kleinschreibt und mit Bindestrich trennt"
    ]
  },
  "faqs": [
    {
      "id": "remove-accents-faq-1",
      "question": "Was macht Akzente entfernen?",
      "answer": "Es löscht diakritische Zeichen von Buchstaben (\"café\" -> \"cafe\"), während Großschreibung, Leerzeichen und Satzzeichen erhalten bleiben."
    },
    {
      "id": "remove-accents-faq-2",
      "question": "Wie funktioniert das technisch?",
      "answer": "Unicode-NFD zerlegt Zeichen in Basisbuchstaben plus kombinierende Marke (U+0300 bis U+036F) und entfernt letztere gezielt."
    },
    {
      "id": "remove-accents-faq-3",
      "question": "Ändert es ß oder polnisches ł?",
      "answer": "Nein. Eigenständige Buchstaben ohne kombinierbare Diakritika bleiben unverändert, da dies eine Transliteration und kein Akzent-Entfernen wäre."
    },
    {
      "id": "remove-accents-faq-4",
      "question": "Wann braucht man reinen ASCII-Text?",
      "answer": "Für ältere Datenbanken, strenge Dateisysteme, manche APIs oder ASCII-Suche."
    },
    {
      "id": "remove-accents-faq-5",
      "question": "Was ist Unicode-NFD-Normalisierung?",
      "answer": "Eine Standardform, die z. B. \"é\" in \"e\" + kombinierenden Akut (U+0301) aufspaltet."
    },
    {
      "id": "remove-accents-faq-6",
      "question": "Wie entferne ich Akzente vor einem CSV-Import?",
      "answer": "Spalte einfügen und Ergebnis zurückkopieren: Kommas, Anführungszeichen und Schreibung bleiben unangetastet."
    },
    {
      "id": "remove-accents-faq-7",
      "question": "Unterschied zu Transliteration oder Slugifying?",
      "answer": "Hier bleiben Großschreibung und Leerzeichen (\"Crème Brûlée!\" -> \"Creme Brulee!\"), während ein Slugifier daraus \"creme-brulee\" baut."
    },
    {
      "id": "remove-accents-faq-8",
      "question": "Warum haben sich ø, ß oder æ nicht geändert?",
      "answer": "Diese Zeichen besitzen kein separates kombinierbares Zeichen im Bereich U+0300-U+036F und werden daher nicht zerlegt."
    }
  ],
  "guide": {
    "title": "Akzente und Diakritika aus Text entfernen",
    "description": "Unicode-NFD-Zerlegung erklärt, Grenzen bei ß, ø, æ und ł sowie Unterschied zum Slugifier."
  },
  "ui": {
    "placeholder": "Text oder Namen mit Akzentzeichen einfügen",
    "outputPlaceholder": "Bereinigter Text ohne Akzente erscheint hier",
    "sampleText": "José García, Crème brûlée, São Paulo, naïve résumé",
    "handoff": {
      "msg": "Keine trennbaren Akzentzeichen gefunden; die Nicht-ASCII-Zeichen bleiben unverändert.",
      "siblings": {
        "remove-emoji": "Emojis entfernen"
      }
    }
  }
};
