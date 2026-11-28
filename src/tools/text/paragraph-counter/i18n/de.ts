import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "paragraph-counter",
  "name": "Absatzzähler",
  "seoTitle": "Absätze zählen Online Kostenlos",
  "description": "Zähle Absätze, Sätze, Wörter und Zeilen durch Leerzeilen getrennt sofort lokal im Browser, ideal für Essays, Webtexte und Korrekturen.",
  "tagline": "Absätze anhand von Leerzeilen lokal zählen.",
  "knowledge": {
    "primaryConcepts": [
      "Absatzzähler"
    ],
    "realWorldUseCases": [
      "Absatzanzahl bei Aufsätzen oder Redaktionsvorgaben prüfen",
      "Textwände beim Schreiben für mobile Bildschirme vermeiden",
      "Nach Copy-Paste aus Word prüfen, ob Absatzumbrüche erhalten blieben",
      "Satz- und Wortdichte pro Absatz überwachen"
    ],
    "commonMistakes": [
      "Einen einfachen Zeilenumbruch (1x Enter) als neuen Absatz zählen",
      "Ein unsichtbares Leerzeichen in der Trennzeile übersehen"
    ]
  },
  "faqs": [
    {
      "id": "pc-faq-1",
      "question": "Wie funktioniert der Absatzzähler?",
      "answer": "Der Text wird an leeren Zeilen aufgeteilt. Jeder zusammenhängende Textblock zählt als ein Absatz; mehrfache Leerzeilen zählen als ein Trenner."
    },
    {
      "id": "pc-faq-2",
      "question": "Was gilt als Absatz?",
      "answer": "Ein Textblock, der durch mindestens eine leere Zeile vom nächsten Block getrennt ist – der Standard im Web und in reinem Text."
    },
    {
      "id": "pc-faq-3",
      "question": "Wie viele Absätze sollte ein Aufsatz haben?",
      "answer": "Klassische Kurz-Essays haben 5 Absätze; Webartikel setzen meist nach jedem Teilgedanken nach 2 bis 4 Sätzen neu an."
    },
    {
      "id": "pc-faq-4",
      "question": "Was ist die ideale Absatzlänge fürs Web?",
      "answer": "Für Bildschirme empfehlen sich 2 bis 4 Sätze bzw. unter 100 bis 150 Wörter, um Textwände zu vermeiden."
    },
    {
      "id": "pc-faq-5",
      "question": "Unterschied zwischen Absatz- und Satzzahl?",
      "answer": "Satzzahl misst abgeschlossene Sätze über Satzzeichen; die Absatzzahl zählt die strukturellen Blöcke dazwischen."
    },
    {
      "id": "pc-faq-6",
      "question": "Wofür zählt man Absätze?",
      "answer": "Für Strukturkontrollen in langen Dokumenten, Vorgaben in Prüfungen und zur Überprüfung nach Copy-Paste-Übertragungen."
    },
    {
      "id": "pc-faq-8",
      "question": "Was trennt einen Absatz genau vom nächsten?",
      "answer": "Eine völlig leere Zeile ohne jedes Zeichen. Enthält sie auch nur ein Leerzeichen oder Tab, verschmelzen beide Blöcke."
    },
    {
      "id": "pc-faq-9",
      "question": "Unterschied zwischen Absatz und Abschnitt?",
      "answer": "Ein Absatz ist ein Block zwischen Leerzeilen; ein Abschnitt bündelt mehrere Absätze unter einer Überschrift (eine eigene Überschriftszeile zählt ebenfalls als 1 Block)."
    },
    {
      "id": "pc-faq-10",
      "question": "Zählen Aufzählungspunkte als eigene Absätze?",
      "answer": "Nur wenn zwischen ihnen jeweils eine leere Zeile steht; direkt untereinanderstehende Listenpunkte bilden zusammen 1 Block."
    },
    {
      "id": "pc-faq-11",
      "question": "Warum änderte sich die Zahl nach dem Kopieren aus Word?",
      "answer": "Word-Absatzmarken werden oft als einfacher Zeilenumbruch ohne Leerzeile eingefügt. Automatischer Zeilenumbruch am Rand beeinflusst die Zählung nicht."
    },
    {
      "id": "pc-faq-7",
      "question": "Lädt das Tool meinen Text hoch?",
      "answer": "Nein, die komplette Analyse läuft lokal in deinem Browser ohne Anmeldung oder Serverkontakt."
    }
  ],
  "guide": {
    "title": "Absatzzähler: Wie Absätze erkannt werden",
    "description": "Wie Leerzeilen Absätze trennen, sinnvolle Absatzlängen im Web und typische Zählfehler nach Word-Import."
  },
  "ui": {
    "emptyMessage": "Text einfügen oder tippen, um Absätze zu zählen.",
    "sampleText": "Der flinke Fuchs sprang am alten Bauernhaus vorbei. Ein leichter Wind raschelte in der großen Eiche.\n\nVögel riefen aus versteckten Zweigen über dem sonnigen Pfad. Unten floss ein schmaler Bach.\n\nDer Fuchs hielt inne und blickte auf die goldenen Hügel in der Abendsonne.",
    "statParagraphs": "Absätze",
    "statSentences": "Sätze",
    "statWords": "Wörter",
    "statLines": "Zeilen",
    "engine": {
      "paraSingleOneTpl": "{n} einfacher Zeilenumbruch trennt keinen Absatz, daher zählt dies als 1 Absatz",
      "paraSingleManyTpl": "{n} einfache Zeilenumbrüche trennen keine Absätze, daher zählt dies als 1 Absatz"
    }
  }
};
