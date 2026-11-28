import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "sentence-case-converter",
  "name": "Satzanfang Konverter",
  "seoTitle": "Text in Satzschreibweise umwandeln Online",
  "description": "Wandle Texte im Browser in Satzanfang-Großschreibung um: Nur das erste Wort nach Satzzeichen beginnt groß. Ideal bei Feststelltaste.",
  "tagline": "Erster Buchstabe pro Satz groß. Lokal im Browser.",
  "knowledge": {
    "primaryConcepts": [
      "Satzschreibweise"
    ],
    "realWorldUseCases": [
      "Aus Versehen komplett großgeschriebene Texte sofort lesbar machen",
      "Natürliche Button- und UI-Beschriftungen vereinheitlichen",
      "Englische Copy vom überladenen Title Case befreien",
      "Rohtexte schnell vor dem manuellen Korrektorat glätten"
    ],
    "commonMistakes": [
      "Erwarten, dass Eigennamen oder Substantive automatisch erkannt werden",
      "Fehlende Satzzeichen am Ende führen zu nur einem Großbuchstaben"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "Was ist Satzschreibweise?",
      "answer": "Dabei wird ausschließlich der erste Buchstabe am Textanfang sowie nach Punkt, Ausrufe- und Fragezeichen großgesetzt: \"hallo. welt.\" wird zu \"Hallo. Welt.\"."
    },
    {
      "id": "sc-faq-2",
      "question": "Wie erkennt das Tool den Satzanfang?",
      "answer": "Es schreibt den allerersten Buchstaben sowie den ersten Buchstaben nach \". \", \"! \" oder \"? \" groß."
    },
    {
      "id": "sc-faq-3",
      "question": "Warum nutzen Design-Teams das für UI-Texte?",
      "answer": "Besonders bei englischer UI wirkt Satzschreibweise ruhiger, scannt schneller und lässt sich besser übersetzen als Title Case."
    },
    {
      "id": "sc-faq-4",
      "question": "Ist das dasselbe wie Kleinschreibung?",
      "answer": "Nein. Kleinschreibung lässt alles klein (\"achtung.\"), während Satzschreibweise jeden Satzbeginn korrekt groß startet (\"Achtung.\")."
    },
    {
      "id": "sc-faq-5",
      "question": "Müssen Eigennamen trotzdem groß bleiben?",
      "answer": "In korrekter Rechtschreibung ja; da der Konverter ohne Wörterbuch arbeitet, passe Namen oder deutsche Substantive anschließend kurz manuell an."
    },
    {
      "id": "sc-faq-6",
      "question": "Warum wurde ein Markenname kleingeschrieben?",
      "answer": "Das Tool senkt mechanisch zuerst alle Zeichen ab und hebt dann Satzanfänge an. Für wiederkehrende Namen hilft Suchen & Ersetzen."
    },
    {
      "id": "sc-faq-7",
      "question": "Warum folgt nach Abkürzungen wie \"z. B.\" ein Großbuchstabe?",
      "answer": "Jeder Punkt mit folgendem Leerzeichen wirkt wie ein Satzende. Korrigiere solche Abkürzungen nach dem Einfügen kurz von Hand."
    },
    {
      "id": "sc-faq-8",
      "question": "Wann Satzschreibweise statt Title Case?",
      "answer": "Für Fließtext, Buttons und Untertitel stets die ruhigere Wahl; Title Case eignet sich nur für kurze englische Überschriften."
    }
  ],
  "guide": {
    "title": "Text in Satzschreibweise umwandeln",
    "description": "Wann Satzschreibweise hilft, Unterschied zu Kleinschreibung und Umgang mit Eigennamen & Abkürzungen."
  },
  "ui": {
    "placeholder": "Durchgehend großgeschriebenen Text hier einfügen",
    "outputPlaceholder": "Text mit großem Satzanfang erscheint hier",
    "sampleText": "ACHTUNG: DIE LIEFERUNG IST DA. BITTE POSTFACH PRÜFEN! danke.",
    "handoff": {
      "msg": "Keine Satzzeichen (. ! ?) gefunden, daher wurde nur der allererste Buchstabe großgesetzt.",
      "siblings": {
        "title-case-converter": "Titel-Schreibweise"
      }
    }
  }
};
