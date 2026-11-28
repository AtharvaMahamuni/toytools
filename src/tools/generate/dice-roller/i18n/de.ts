import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "dice-roller",
  "name": "Würfel Simulator Online",
  "seoTitle": "Würfel werfen (d20, 2d6, 4d8+3) Online",
  "description": "Würfle mit RPG- und Brettspiel-Notation (d20, 2d6, 4d6+2) im Browser und sieh jeden Einzelwürfel, Summe sowie die exakte Chance.",
  "tagline": "Würfel-Notation mit exakter Wahrscheinlichkeit je Wurf.",
  "knowledge": {
    "primaryConcepts": [
      "Würfel-Notation (XdY+Z)"
    ],
    "realWorldUseCases": [
      "Pen-&-Paper-Würfe wie d20, 4d6+2 oder 3d8 würfeln",
      "Exakte Wahrscheinlichkeit eines erzielten oder höheren Ergebnisses ablesen",
      "Flache Verteilung (1d12) vs. Glockenkurve (2d6) vergleichen",
      "Bis zu 20 getrennte Würfe mit bis zu 100 Würfeln ausführen"
    ],
    "commonMistakes": [
      "Glauben, 2d6 und 1d12 hätten identische Chancen auf Höchstwerte",
      "Nach einer Pechsträhne einen baldigen hohen Wurf erwarten"
    ]
  },
  "faqs": [
    {
      "id": "dice-faq-1",
      "question": "Was bedeutet 4d6+2?",
      "answer": "Vier sechsseitige Würfel werfen, addieren und einmal +2 auf die Gesamtsumme rechnen (Bereich 6–26). „d20“ allein steht für einen 20-seitigen Würfel."
    },
    {
      "id": "dice-faq-2",
      "question": "Ist ein Online-Würfel wirklich zufällig?",
      "answer": "Er nutzt die kryptografische Web Crypto API ohne Modulo-Bias und zeigt zur Kontrolle die exakte mathematische Wahrscheinlichkeit an."
    },
    {
      "id": "dice-faq-3",
      "question": "Wie hoch ist die Chance auf 15+ bei 2d6+3?",
      "answer": "Etwa 17 % (6 von 36 möglichen Ergebnissen), da sich die Summe zweier Sechsseiter um die Mitte bei 7 ballt."
    },
    {
      "id": "dice-faq-4",
      "question": "Warum verhalten sich 2d6 und 1d12 so unterschiedlich?",
      "answer": "1d12 gibt jeder Zahl von 1 bis 12 exakt 1/12 Chance; bei 2d6 gibt es sechs Wege zur 7, aber nur einen zur 12."
    },
    {
      "id": "dice-faq-5",
      "question": "Ich habe sechsmal niedrig gewürfelt – kommt gleich ein hoher?",
      "answer": "Nein. Würfel haben kein Gedächtnis; jeder neue Wurf folgt derselben unveränderten Verteilung."
    },
    {
      "id": "dice-faq-6",
      "question": "Wie viele Würfel lassen sich maximal werfen?",
      "answer": "Bis zu 100 Würfel mit je 1000 Seiten in 20 Durchgängen. Exakte Chancen berechnet der Pool bis 20 Würfel × 100 Seiten."
    }
  ],
  "guide": {
    "title": "Würfel-Notation & was ein Wurf wert war",
    "description": "Notation wie 4d6+2 verstehen, warum 2d6 ganz anders streut als 1d12 und exakte Zielchancen ablesen."
  },
  "ui": {
    "engine": {
      "errNotationTpl": "Ungültige Würfel-Notation. Teste 2d6, d20 oder 4d8+3 (max. {maxDice} Würfel à {maxSides} Seiten).",
      "metaPool": "Pool",
      "metaRange": "Bereich",
      "rangeTpl": "{min} bis {max}",
      "metaAverage": "Mittelwert",
      "metaSum": "Gesamtsumme",
      "noteSingleTpl": "{best} mit {label}. Ein Wurf erreicht {best} oder mehr in {share}% der Fälle.",
      "noteBestTpl": "Bester von {rolls}: {best}. Ein einzelner {label} schafft das oder mehr zu {share}%."
    }
  },
  "fields": {
    "notation": {
      "label": "Würfel-Notation",
      "help": "Standard: d20, 3d8, 4d6+2, 2d10-1."
    },
    "rolls": {
      "label": "Anzahl der Würfe"
    },
    "breakdown": {
      "label": "Einzelwürfel anzeigen"
    }
  }
};
