import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "coin-flipper",
  "name": "Münzwurf Online",
  "seoTitle": "Münze werfen (Kopf oder Zahl) Online",
  "description": "Wirf eine faire virtuelle Münze 1 bis 500 Mal im Browser mit Kopf/Zahl oder Ja/Nein sowie exakter Wahrscheinlichkeitsangabe zur Serie.",
  "tagline": "Fairen Münzwurf einmal oder 500 Mal lokal ausführen.",
  "knowledge": {
    "primaryConcepts": [
      "fairer Münzwurf"
    ],
    "realWorldUseCases": [
      "Schnelle Entweder-oder-Entscheidung per Kopf oder Zahl treffen",
      "Hunderte Würfe für Stochastik-Experimente im Unterricht generieren",
      "Verstehen, wie normal 8-mal Kopf in 10 Würfen statistisch ist",
      "Unverzerrte Web-Crypto-Zufallszahlen ohne Speicherung nutzen"
    ],
    "commonMistakes": [
      "Nach 4-mal Kopf glauben, nun müsse zwingend Zahl folgen",
      "Bei einem 8:2-Verhältnis auf einen manipulierten Zufallsgenerator schließen"
    ]
  },
  "faqs": [
    {
      "id": "coin-faq-1",
      "question": "Ist ein digitaler Münzwurf wirklich 50/50?",
      "answer": "Ja, sogar fairer als eine echte Münze, da er die kryptografische Zufallsquelle des Browsers ohne Präge- oder Wurfverzerrung nutzt."
    },
    {
      "id": "coin-faq-2",
      "question": "Warum kamen bei 10 Würfen 8-mal Kopf heraus?",
      "answer": "Eine mindestens so schiefe Verteilung tritt bei etwa 11 % aller 10er-Serien auf (rund jeder neunte Versuch) und ist völlig normal."
    },
    {
      "id": "coin-faq-3",
      "question": "Ist nach viermal Kopf als Nächstes Zahl wahrscheinlicher?",
      "answer": "Nein. Jeder Wurf ist unabhängig bei exakt 50 % – die gegenteilige Annahme ist der klassische Spielerfehlschluss."
    },
    {
      "id": "coin-faq-4",
      "question": "Ab wie vielen Würfen wirkt der Anteil ausgeglichen?",
      "answer": "Nach etwa tausend Würfen pendelt sich die Quote in 95 % der Fälle sichtbar zwischen 47 % und 53 % ein."
    },
    {
      "id": "coin-faq-5",
      "question": "Kann ich auch Ja/Nein statt Kopf/Zahl werfen?",
      "answer": "Ja: Du kannst auf Ja/Nein, Wahr/Falsch oder A/B umschalten und die Zählung passt sich direkt an."
    },
    {
      "id": "coin-faq-6",
      "question": "Wie viele Würfe gehen auf einmal?",
      "answer": "Bis zu 500 Münzwürfe auf Knopfdruck, geordnet zu zehn pro Zeile inklusive Statistik – komplett ohne Server-Upload."
    }
  ],
  "guide": {
    "title": "Kopf oder Zahl: Warum Serien normal sind",
    "description": "Warum eine faire Münze oft ungleichmäßig fällt, wie Web Crypto arbeitet und wann der Münzwurf hilft."
  },
  "ui": {
    "engine": {
      "pctUnder1": "unter 1",
      "pctOver99": "über 99",
      "metaFlips": "Würfe",
      "faces": {
        "heads-tails": [
          "Kopf",
          "Zahl"
        ],
        "yes-no": [
          "Ja",
          "Nein"
        ],
        "true-false": [
          "Wahr",
          "Falsch"
        ],
        "a-b": [
          "A",
          "B"
        ]
      },
      "noteEvenTpl": "{heads} {low} und {tails} {lowTails}. Ein exakter Gleichstand kommt bei {n} Würfen trotzdem nur in {pct}% der Fälle vor.",
      "noteUnevenTpl": "{heads} {low}, {tails} {lowTails}. Eine mindestens so ungleiche Verteilung tritt bei {n} Würfen in {pct}% aller Durchgänge auf."
    }
  },
  "fields": {
    "flips": {
      "label": "Anzahl der Würfe"
    },
    "faces": {
      "label": "Seiten",
      "options": {
        "heads-tails": "Kopf und Zahl",
        "yes-no": "Ja und Nein",
        "true-false": "Wahr und Falsch",
        "a-b": "A und B"
      }
    }
  }
};
