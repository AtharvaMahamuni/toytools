import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Zahlen in Wörtern (Englisch)",
  "seoTitle": "Zahlen in englische Wörter umwandeln Online",
  "description": "Wandle Zahlen in ausgeschriebene englische Wörter und Wörter zurück in Ziffern um (Short Scale bis Billiarden), inklusive Formatbereinigung.",
  "tagline": "Zahlen auf Englisch ausschreiben oder Wörter in Ziffern wandeln.",
  "craft": {
    "solves": "Beträge aus Tabellen oder Rechnungen enthalten Währungszeichen und Tausendertrennzeichen; wir bereinigen sie per Klick."
  },
  "guide": {
    "title": "Englische Zahlen in Wörtern - Short Scale",
    "description": "Wo im Englischen Bindestriche sitzen, warum \"and\" entfällt, wie Nachkommastellen gelesen werden und Short vs. Long Scale."
  },
  "ui": {
    "forwardLabel": "In Wörter →",
    "inverseLabel": "In Ziffern ←",
    "outputLabel": "Ergebnis",
    "outputPlaceholder": "Hier erscheint das Ergebnis…",
    "modeAriaLabel": "Umwandlungsrichtung",
    "inputAriaLabel": "Eingabe",
    "outputAriaLabel": "Umgewandelte Ausgabe",
    "swapLabel": "Tauschen",
    "swapAriaLabel": "Eingabe und Ausgabe tauschen",
    "displayName": "Zahl in Wörtern",
    "placeholder": "Zahl eingeben (z. B. 4213.75) oder englische Zahlwörter tippen.",
    "insight": [
      "Folgt der englischen Short Scale (1 Billion = 1 Milliarde). Im Deutschen gilt dagegen die Long Scale (1 Billion = 10^12).",
      "Bindestriche stehen im Englischen nur bei Zehner-Einer-Verbindungen wie twenty-one, niemals bei four-thousand.",
      "Nachkommastellen werden einzeln Ziffer für Ziffer nach \"point\" gelesen (four point seven five)."
    ],
    "technical": [
      {
        "term": "Skala",
        "detail": "Short Scale bis 999.999.999.999.999"
      },
      {
        "term": "Bindestrich",
        "detail": "Nur Zehner-Einer: twenty-one, nicht four-thousand"
      },
      {
        "term": "\"and\"",
        "detail": "Bei Ausgabe ausgelassen (US-Stil); bei Eingabe akzeptiert"
      },
      {
        "term": "Dezimal",
        "detail": "Ziffernweise nach \"point\" gesprochen"
      },
      {
        "term": "Negativ",
        "detail": "Mit \"negative\"; beim Lesen auch \"minus\" erlaubt"
      }
    ],
    "engine": {
      "detNumber": "Zahl",
      "detWords": "Wörter",
      "errFormatting": "Enthält Formatierungszeichen. Nur Ziffern und ein Dezimalpunkt.",
      "errDigitsOnly": "Bitte nur Ziffern für eine Zahl eingeben.",
      "errTooLarge": "Zu groß für exakte Ausgabe (Obergrenze 999.999.999.999.999).",
      "errBadWords": "Konnte nicht als Zahl interpretiert werden.",
      "metaGrouped": "Gruppiert",
      "metaWords": "Wörter",
      "metaCharacters": "Zeichen",
      "recUseTpl": "{val} verwenden"
    }
  },
  "knowledge": {
    "summary": "Schreibt Zahlen als englische Zahlwörter (Short Scale) aus und wandelt englische Zahlwörter zurück in Ziffern.",
    "useCases": [
      "Beträge für englische Schecks und Verträge korrekt ausschreiben.",
      "Vertragszahlen neben Ziffern fehlerfrei gegenprüfen.",
      "Kopierte Rechnungsbeträge samt Währungszeichen automatisch bereinigen.",
      "Große Zahlen zwischen englischer Short Scale und deutscher Long Scale abgleichen."
    ],
    "mistakes": [
      "Bindestrich bei four-thousand statt nur bei twenty-one setzen.",
      "Englische Billion (10^9) mit deutscher Billion (10^12) verwechseln.",
      "Währungssymbole oder Kommas ohne Bereinigung übergeben."
    ]
  },
  "faqs": [
    {
      "id": "numwords-faq-1",
      "question": "Wo sitzt im Englischen der Bindestrich in Zahlen?",
      "answer": "Ausschließlich zwischen Zehner und Einer (twenty-one, ninety-nine). Hunderter und Tausender stehen ohne Bindestrich."
    },
    {
      "id": "numwords-faq-2",
      "question": "Schreibt man \"one hundred and five\" oder \"one hundred five\"?",
      "answer": "US-Englisch lässt \"and\" weg (Scheck- und Vertragsstandard), britisches Englisch nutzt es. Die Eingabe versteht beide Formen."
    },
    {
      "id": "numwords-faq-3",
      "question": "Wie schreibt man einen Scheckbetrag auf Englisch?",
      "answer": "Ganzen Teil ausschreiben und Cents als Bruch anfügen: 4213.75 wird \"Four thousand two hundred thirteen and 75/100\"."
    },
    {
      "id": "numwords-faq-4",
      "question": "Warum liest man 4.75 als \"four point seven five\"?",
      "answer": "Ziffernweises Lesen nach dem Punkt verhindert Mehrdeutigkeit ab drei Nachkommastellen."
    },
    {
      "id": "numwords-faq-5",
      "question": "Was bedeutet Short Scale?",
      "answer": "Jeder neue englische Schritt verzehntausend- bzw. vertausendfacht: million (10^6), billion (10^9 = dt. Milliarde), trillion (10^12 = dt. Billion)."
    },
    {
      "id": "numwords-faq-6",
      "question": "Was geschah mit Dollarzeichen und Tausenderkommas?",
      "answer": "Das Tool erkennt Währungssymbole und Trennzeichen und bietet an, per Klick sauber auf 4213.75 zu reduzieren."
    }
  ]
};
