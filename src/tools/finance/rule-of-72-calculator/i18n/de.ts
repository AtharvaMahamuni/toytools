import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "rule-of-72-calculator",
  "name": "72er-Regel Rechner",
  "seoTitle": "72er-Regel Verdopplungszeit berechnen Online",
  "description": "Berechne mit der 72er-Regel im Browser, in wie vielen Jahren sich dein Kapital verdoppelt, direkt neben dem exakten logarithmischen Wert.",
  "tagline": "Verdopplungszeit per 72 / Zinssatz sofort abschätzen.",
  "knowledge": {
    "primaryConcepts": [
      "72er-Regel (Verdopplungszeit)"
    ],
    "realWorldUseCases": [
      "Schnell im Kopf schätzen, wann sich Erspartes bei 8 % verdoppelt",
      "Nötige Rendite für eine Verdopplung in 10 Jahren rückwärts bestimmen",
      "Halbierungszeit der Kaufkraft durch Inflation einschätzen",
      "Näherung mit dem exakten Logarithmuswert vergleichen"
    ],
    "commonMistakes": [
      "Durch 0,08 statt durch 8 teilen",
      "Den Wert bei extremen Zinssätzen über 15 % für exakt halten"
    ]
  },
  "faqs": [
    {
      "id": "r72-faq-1",
      "question": "Was besagt die 72er-Regel?",
      "answer": "Eine Faustformel für die Verdopplungszeit einer Anlage: 72 geteilt durch den jährlichen Zinssatz in Prozent (bei 8 % etwa 9 Jahre)."
    },
    {
      "id": "r72-faq-2",
      "question": "Wie genau ist die 72er-Regel?",
      "answer": "Zwischen 6 % und 10 % sehr nah an der Realität. Darüber und darunter weicht sie etwas von der exakten Formel ln(2)/ln(1+r) ab."
    },
    {
      "id": "r72-faq-3",
      "question": "Warum funktioniert genau die Zahl 72?",
      "answer": "Sie nähert ln(2) an und lässt sich im Kopf bequem durch 2, 3, 4, 6, 8, 9 und 12 teilen."
    },
    {
      "id": "r72-faq-4",
      "question": "Welchen Zinssatz braucht man für Verdopplung in 10 Jahren?",
      "answer": "Umstellen: 72 / 10 = 7,2 % pro Jahr. Für 5 Jahre wären ca. 14,4 % jährlich nötig."
    },
    {
      "id": "r72-faq-5",
      "question": "Funktioniert die Regel auch für Inflation?",
      "answer": "Ja rückwärts: Bei 3 % Inflation halbiert sich die Kaufkraft nach rund 72 / 3 = 24 Jahren."
    },
    {
      "id": "r72-faq-6",
      "question": "Ist die 72er-Regel dasselbe wie Zinseszins?",
      "answer": "Nein, sie ist nur ein schneller Sonderfall daraus für die Verdopplung ohne laufende Sparraten."
    },
    {
      "id": "r72-faq-7",
      "question": "Welchen Zinssatz sollte ich annehmen?",
      "answer": "Langfristige breite Aktienindizes lagen historisch oft um 7–10 % nominal vor Inflation; kalkuliere sicherheitshalber konservativ."
    }
  ],
  "guide": {
    "title": "Was ist die 72er-Regel?",
    "description": "Faustformel für die Verdopplungszeit von Kapital, Genauigkeit im Vergleich zur exakten Formel und Inflationswirkung."
  },
  "ui": {
    "engine": {
      "fieldRate": "einen Zinssatz",
      "errRateZero": "Gib einen Zinssatz über null ein, um die Verdopplungszeit zu schätzen.",
      "heroLabel": "Verdopplungszeit",
      "heroNoteTpl": "bei {rate} pro Jahr",
      "cardExact": "Exakte Verdopplungszeit",
      "cardQuad": "Vervierfachungszeit",
      "insRuleTpl": "Bei {rate} verdoppelt sich Geld laut 72er-Regel rund alle {years}.",
      "insClose": "Bei diesem Zinssatz liegt die 72er-Regel sehr nah am exakten Ergebnis.",
      "insFar": "Die 72er-Regel ist eine Näherung; bei sehr hohen oder niedrigen Sätzen weicht der exakte Wert stärker ab.",
      "asmRate": "Wachstumsrate",
      "asmCompound": "Verzinsung",
      "asmAnnual": "jährlich",
      "msWithin10": "Verdoppelt innerhalb von 10 Jahren",
      "decCompound": "Reales Kapitalwachstum exakt berechnen",
      "decInflation": "Gegen die Inflation bei gleicher Rate prüfen",
      "q1": "Wie stark wächst ein konkreter Startbetrag?",
      "q2": "Schlägt diese Rendite die Inflation?",
      "explanationTpl": "Die 72er-Regel teilt 72 durch den jährlichen Zinssatz. Typische Werte: {rows}."
    }
  },
  "fields": {
    "rate": {
      "label": "Jährlicher Zinssatz / Rendite"
    }
  }
};
