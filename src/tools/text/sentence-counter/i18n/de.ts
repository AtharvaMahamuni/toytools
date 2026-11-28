import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "sentence-counter",
  "name": "Satzzähler",
  "seoTitle": "Sätze zählen Online Kostenlos",
  "description": "Zähle Sätze, Wörter, Absätze und die durchschnittliche Satzlänge anhand von Satzzeichen sofort lokal im Browser.",
  "tagline": "Satzanzahl und durchschnittliche Satzlänge direkt prüfen.",
  "knowledge": {
    "primaryConcepts": [
      "Satzzähler"
    ],
    "realWorldUseCases": [
      "Lesbarkeit und Satzlänge in Webtexten und Blogartikeln prüfen",
      "Kennzahlen für Lesbarkeitsformeln wie Flesch ermitteln",
      "Überlange Schachtelsätze in Fachartikeln früh erkennen",
      "Manuskripte privat und komplett offline analysieren"
    ],
    "commonMistakes": [
      "Abkürzungen mit Punkt (z. B., Dr.) als vollwertige Satzenden mitzählen",
      "Satzzahl mit Absatzzahl gleichsetzen"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "Wie arbeitet ein Satzzähler?",
      "answer": "Er erkennt Satzgrenzen an Punkt, Ausrufe- und Fragezeichen gefolgt von Leerraum oder Textende und berechnet zudem die mittlere Wortzahl pro Satz."
    },
    {
      "id": "sc-faq-2",
      "question": "Was wird als Satz gezählt?",
      "answer": "Jede Wortfolge bis zu einem abschließenden Satzzeichen (. ! ?). Doppelzeichen wie \"?!\" werden als ein einzelnes Ende gezählt."
    },
    {
      "id": "sc-faq-3",
      "question": "Wie wirken sich Abkürzungen aus?",
      "answer": "Abkürzungen wie \"Dr.\" oder \"u. a.\" vor kleingeschriebenen Wörtern können mitgezählt werden; bei vielen Abkürzungen empfiehlt sich ein kurzer Gegencheck."
    },
    {
      "id": "sc-faq-4",
      "question": "Welche durchschnittliche Satzlänge ist gut?",
      "answer": "Im Web gelten 12 bis 18 Wörter als gut lesbar, in allgemeiner Prosa 15 bis 20 und im Fachtext 20 bis 25. Abwechslung schlägt starre Werte."
    },
    {
      "id": "sc-faq-5",
      "question": "Wie viele Sätze gehören in einen Absatz?",
      "answer": "Online meist 3 bis 5 Sätze; inhaltlich beginnt ein neuer Absatz, sobald ein neuer Gedanke anfängt."
    },
    {
      "id": "sc-faq-6",
      "question": "Hilft der Satzzähler bei Lesbarkeitsanalysen?",
      "answer": "Ja, durchschnittliche Satzlänge ist ein wesentlicher Eingabewert gängiger Lesbarkeitsindizes wie Flesch-Kincaid."
    },
    {
      "id": "sc-faq-7",
      "question": "Werden Daten an einen Server gesendet?",
      "answer": "Nein, alle Auswertungen laufen direkt per JavaScript in deinem Browser."
    },
    {
      "id": "sc-faq-8",
      "question": "Bleiben lange Manuskripte vertraulich?",
      "answer": "Ja: Entwürfe, Kapitel und Briefe verlassen niemals die lokale Sitzung auf deinem Gerät."
    },
    {
      "id": "sc-faq-9",
      "question": "Steckt KI hinter der Zählung?",
      "answer": "Nein, es wird rein deterministisch anhand von Interpunktion ohne jedes Sprachmodell gezählt."
    }
  ],
  "guide": {
    "title": "Satzzähler: Wie Sätze erkannt werden",
    "description": "Satzgrenzen nach Satzzeichen erklärt, typische Satzlängen nach Textsorte und Einfluss von Abkürzungen."
  },
  "ui": {
    "emptyMessage": "Text einfügen oder tippen, um Sätze zu zählen.",
    "sampleText": "Der schnelle Fuchs sprang über den Zaun. Ein kühler Wind wehte durch den Garten. Hörst du die Vögel? Bald wird es dunkel.",
    "statSentences": "Sätze",
    "statWords": "Wörter",
    "statParagraphs": "Absätze",
    "statAvgSentence": "Ø Satzlänge",
    "engine": {
      "sentenceAbbrevOneTpl": "{n} Abkürzung könnte fälschlich als Satzende gezählt werden",
      "sentenceAbbrevManyTpl": "{n} Abkürzungen könnten fälschlich als Satzenden gezählt werden"
    }
  }
};
