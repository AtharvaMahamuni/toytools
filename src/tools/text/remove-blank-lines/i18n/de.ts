import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "remove-blank-lines",
  "name": "Leerzeilen entfernen",
  "seoTitle": "Leerzeilen online löschen ohne Upload",
  "description": "Entferne leere Zeilen sowie Zeilen nur mit Leerzeichen im Browser, während alle inhaltlichen Zeilen erhalten bleiben.",
  "tagline": "Leere Zeilen löschen bei Erhalt aller Textzeilen.",
  "knowledge": {
    "primaryConcepts": [
      "Leerzeilen entfernen"
    ],
    "realWorldUseCases": [
      "Listen mit verstreuten Leerzeilen sofort verdichten",
      "CSV-Exporte und Logs vor dem Datenbankimport bereinigen",
      "Versteckte Zeilen mit bloßen Leerzeichen oder Tabs entfernen",
      "Konfigurationslisten übersichtlich kürzen"
    ],
    "commonMistakes": [
      "Annehmen, dass alle Zeilen zu einem Fließtext verbunden werden",
      "Markdown-Dateien bereinigen und dabei Absatztrenner verlieren"
    ]
  },
  "faqs": [
    {
      "id": "rbl-faq-1",
      "question": "Was gilt als Leerzeile?",
      "answer": "Jede völlig leere Zeile sowie jede Zeile, die nur Leerzeichen oder Tabulatoren enthält. Inhaltliche Zeilen bleiben unverändert."
    },
    {
      "id": "rbl-faq-2",
      "question": "Wann ist das Entfernen von Leerzeilen hilfreich?",
      "answer": "Beim Verdichten kopierter Listen, Code-Bereinigung oder Vorbereiten von Importdaten, bei denen Leerzeilen Fehler werfen."
    },
    {
      "id": "rbl-faq-3",
      "question": "Entfernt das Tool auch doppelte Zeilen oder Leerzeichen?",
      "answer": "Nein, nur ganze Leerzeilen. Dafür gibt es Extra-Leerzeichen und Duplikate entfernen."
    },
    {
      "id": "rbl-faq-4",
      "question": "Werden verbleibende Zeilen zusammengefügt?",
      "answer": "Nein, jede Zeile mit Text behält ihren eigenen Zeilenumbruch exakt wie zuvor."
    },
    {
      "id": "rbl-faq-5",
      "question": "Warum werden Zeilen mit einem einzelnen Leerzeichen gelöscht?",
      "answer": "Jede Zeile wird beim Prüfen getrimmt, sodass unsichtbare Leerzeichen-Zeilen zuverlässig als leer erkannt und entfernt werden."
    },
    {
      "id": "rbl-faq-6",
      "question": "Zerstört das Markdown- oder HTML-Quellcode?",
      "answer": "In reinem Markdown trennen Leerzeilen Absätze; dort würden zwei Absätze optisch zusammenrutschen. Nutze es für Listen und Daten."
    },
    {
      "id": "rbl-faq-7",
      "question": "Warum sind beabsichtigte Abstände verschwunden?",
      "answer": "Das Tool entfernt ausnahmslos jede leere Zeile; arbeite bei gegliederten Config-Dateien ggf. abschnittsweise."
    }
  ],
  "guide": {
    "title": "Leerzeilen entfernen & Whitespace normalisieren",
    "description": "So löschst du Leerzeilen inklusive versteckter Leerzeichen und wann Whitespace-Normalisierung hilft."
  },
  "ui": {
    "placeholder": "Liste oder Text mit Leerzeilen hier einfügen",
    "outputPlaceholder": "Bereinigte Liste erscheint hier",
    "sampleText": "Eintrag eins\n\n   \nEintrag zwei\n\t\nEintrag drei",
    "handoff": {
      "msgTpl": "Keine Leerzeilen vorhanden: Alle {n} Zeilen enthalten sichtbaren Text.",
      "siblings": {
        "remove-line-breaks": "Zeilenumbrüche entfernen"
      }
    }
  }
};
