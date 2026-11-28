import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "remove-emoji",
  "name": "Emojis entfernen",
  "seoTitle": "Emojis aus Text entfernen Online Gratis",
  "description": "Lösche Emojis, Flaggen, Hautton-Varianten und unsichtbare ZWJ-Steuerzeichen sauber im Browser, während Text und Umlaute erhalten bleiben.",
  "tagline": "Emojis inklusive unsichtbarer Unicode-Reste sauber entfernen.",
  "knowledge": {
    "primaryConcepts": [
      "Emojis entfernen"
    ],
    "realWorldUseCases": [
      "Chat- und Social-Media-Texte für formelle Dokumente bereinigen",
      "Versteckte ZWJ- und Variationsselektor-Reste vor CSV-Import löschen",
      "Benutzerkommentare für ältere Datenbank-Encodings vorbereiten",
      "Rauschen vor Textanalyse und Wortzählung beseitigen"
    ],
    "commonMistakes": [
      "Mit einfachem ASCII-Filter versehentlich Umlaute und Akzente mitlöschen",
      "Doppelte Leerzeichen rund um entfernte Emojis übersehen"
    ]
  },
  "faqs": [
    {
      "id": "re-faq-1",
      "question": "Was genau entfernt dieses Tool?",
      "answer": "Sämtliche als Emoji gerenderten Zeichen (Gesichter, Flaggen, Hauttöne, Familien-ZWJ-Sequenzen) inklusive unsichtbarer Steuerzeichen."
    },
    {
      "id": "re-faq-2",
      "question": "Warum ist Emoji-Entfernen schwieriger als ein Zeichen zu löschen?",
      "answer": "Ein einziges sichtbares Familien-Emoji besteht oft aus sieben Codepoints; naive Filter hinterlassen unsichtbare Joiner, die CSV- und DB-Suchen stören."
    },
    {
      "id": "re-faq-3",
      "question": "Werden Textsymbole wie © oder ™ gelöscht?",
      "answer": "Nein. Gewöhnliche Satz- und Textsymbole wie ©, ™ oder einfache Pfeile bleiben unangetastet."
    },
    {
      "id": "re-faq-4",
      "question": "Werden Umlaute oder fremde Schriften beeinträchtigt?",
      "answer": "Nein. Deutsche Umlaute, Akzente und Schriften wie Japanisch oder Arabisch bleiben vollständig erhalten."
    },
    {
      "id": "re-faq-5",
      "question": "Was passiert mit Tastenkappen-Emojis wie 1️⃣?",
      "answer": "Die Ziffer bleibt erhalten, lediglich die unsichtbaren Kasten-Markierungen werden entfernt, sodass Zahlen ihren Sinn behalten."
    },
    {
      "id": "re-faq-6",
      "question": "Wozu entfernt man Emojis überhaupt?",
      "answer": "Für ältere Datenbanken, Druckdokumente, exakte Dublettensuche oder saubere NLP-/Textanalysen."
    },
    {
      "id": "re-faq-7",
      "question": "Bleiben doppelte Leerzeichen zurück?",
      "answer": "Es werden nur die Emoji-Zeichen gelöscht; umgebende Leerzeichen bleiben. Falls Lücken entstehen, einfach Extra-Leerzeichen entfernen nachschalten."
    },
    {
      "id": "re-faq-8",
      "question": "Wird mein Text hochgeladen?",
      "answer": "Nein, die Unicode-Bereinigung erfolgt ausschließlich lokal auf deinem Gerät."
    }
  ],
  "guide": {
    "title": "Emojis aus Text entfernen",
    "description": "Wie zusammengesetzte Unicode-Emojis (ZWJ, Flaggen, Hauttöne) sauber entfernt werden, ohne Umlaute zu zerstören."
  },
  "ui": {
    "placeholder": "Nachrichten, Bewertungen oder Text mit Emojis einfügen",
    "outputPlaceholder": "Bereinigter Text ohne Emojis erscheint hier",
    "sampleText": "Toller Start 🚀🎉! Kaffee ☕ für das Team 👩‍💻👨‍💻 - Version #1.",
    "handoff": {
      "msg": "Keine Emojis vorhanden: Die Sonderzeichen in diesem Text sind Buchstaben, keine Piktogramme.",
      "siblings": {
        "remove-accents": "Akzente entfernen"
      }
    }
  }
};
