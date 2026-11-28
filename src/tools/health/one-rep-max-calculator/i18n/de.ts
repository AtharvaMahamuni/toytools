import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "1RM-Rechner (Maximalkraft)",
  "seoTitle": "1RM-Rechner - Epley, Brzycki und Prozent-Tabelle",
  "description": "Berechne dein One-Rep-Max (1RM) aus Gewicht und Wiederholungen mit Epley, Brzycki, Lombardi und O'Conner inklusive Trainingsprozenten.",
  "tagline": "Dein 1RM aus einem Arbeitssatz über vier Formeln samt Prozenttabelle.",
  "craft": {
    "solves": "Ab mehr als fünf Wiederholungen driften die vier 1RM-Formeln wegen Muskelausdauer auseinander; hier bleibt die volle Spanne sichtbar."
  },
  "guide": {
    "title": "So schätzt du dein One-Rep-Max (1RM)",
    "description": "Wie Epley und Brzycki arbeiten, warum sie über zehn Wiederholungen abweichen und wie die Prozenttabelle beim Training hilft."
  },
  "fields": {
    "unit": {
      "label": "Einheiten",
      "options": {
        "kg": "Kilogramm",
        "lb": "Pfund"
      }
    },
    "weight": {
      "label": "Bewegtes Gewicht",
      "help": "Das Gesamtgewicht auf der Hantel im gewählten Satz."
    },
    "reps": {
      "label": "Wiederholungen",
      "suffix": "Wdh.",
      "help": "Nur Sätze nahe am Muskelversagen zählen; zu leichte Sätze unterschätzen das Maximum."
    }
  },
  "ui": {
    "emptyText": "Gib Trainingsgewicht und geschaffte Wiederholungen ein, um dein One-Rep-Max zu schätzen.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "deine Einheit",
      "fieldWeight": "das Gewicht",
      "fieldReps": "die Wiederholungen",
      "errWeightZero": "Gib ein Gewicht über null ein, um das 1RM zu berechnen.",
      "errRepsRange": "Diese Wiederholungszahl liegt außerhalb des sinnvollen Bereichs (maximal 15).",
      "heroLabel": "Geschätztes 1RM",
      "noteSingleRep": "einmal bewegt - das ist direkt das Maximum",
      "noteFromSetTpl": "aus {w} {u} für {reps} Wdh.",
      "cardSpread": "Formel-Spanne",
      "spreadValTpl": "{lo} bis {hi} {u}",
      "formulaTpl": "{name}-Formel",
      "pctRowTpl": "{pct} % (ca. {reps} Wdh.)",
      "bandEndurance": "Ausdauer (65 bis 75 %)",
      "bandHypertrophy": "Hypertrophie (75 bis 85 %)",
      "bandStrength": "Maximalkraft (85 bis 100 %)",
      "insSingleRep": "Eine einzelne Wiederholung braucht keine Schätzung: das gehobene Gewicht ist bereits dein 1RM.",
      "insSummaryTpl": "{w} {u} für {reps} Wiederholungen entsprechen einem 1RM von rund {avg}. Die vier Formeln liegen zwischen {lo} und {hi} {u}.",
      "insLowReps": "Sätze mit fünf oder weniger Wiederholungen liefern die verlässlichste Schätzung.",
      "insHighRepsTpl": "Bei {reps} Wiederholungen weichen die Formeln stärker ab, da Muskelausdauer mitbestimmt. Für genauere Werte 3 bis 5 Wdh. testen.",
      "insCaution": "Das ist ein Rechenwert, keine Freigabe ohne Aufwärmen. Arbeite dich sicher mit Ablagen oder Spotter hoch.",
      "vizTitleTpl": "Trainingslasten bezogen auf {max} Maximum",
      "vizValTpl": "{load} bei 80 %",
      "vizDescTpl": "Hypertrophie-Arbeit liegt meist zwischen {lo} und {hi} {u}; reines Krafttraining darüber.",
      "vizHighlight": "üblicher Arbeitsbereich",
      "asmUnit": "Einheit",
      "valKg": "Kilogramm",
      "valLb": "Pfund",
      "asmFormulas": "Formeln",
      "asmSet": "Satzqualität",
      "valFailure": "nahe am Versagen ausgeführt",
      "q1": "Wie berechne ich mein 1RM?",
      "q2": "Welche 1RM-Formel ist am genauesten?",
      "q3": "Mit wie viel Prozent sollte ich trainieren?",
      "explanation": "Ein One-Rep-Max ist das höchste Gewicht für eine saubere Wiederholung. Epley, Brzycki, Lombardi und O'Conner rechnen submaximale Sätze hoch. Bei 3 bis 5 Wdh. liegen alle eng beisammen, bei über 10 Wdh. gehen sie auseinander."
    }
  },
  "knowledge": {
    "summary": "Schätzt dein One-Rep-Max aus einem submaximalen Satz mit vier Formeln und berechnet sofort alle Arbeitsgewichte.",
    "useCases": [
      "Aus dem letzten Topsatz direkt Trainingsgewichte für Prozentpläne ableiten.",
      "Kraftentwicklung verfolgen, ohne ständig Maximalversuche zu riskieren.",
      "Einstiegsgewichte für Grundübungen nach einer Pause wählen."
    ],
    "mistakes": [
      "Mit einem locker abgebrochenen Satz statt nahe am Versagen rechnen.",
      "Hohe Wiederholungszahlen über 10-12 Wdh. für 1RM-Prognosen nutzen.",
      "Ohne schrittweise Aufwärmsätze direkt das geschätzte Maximum auflegen."
    ]
  },
  "faqs": [
    {
      "id": "one-rep-max-calculator-faq-1",
      "question": "Wie berechne ich mein One-Rep-Max?",
      "answer": "Nimm einen harten Satz nahe am Versagen. Epley rechnet Gewicht x (1 + Wdh./30): 100 kg x 5 ergeben rund 117 kg. Der Rechner mittelt vier etablierte Formeln."
    },
    {
      "id": "one-rep-max-calculator-faq-2",
      "question": "Welche 1RM-Formel ist am genauesten?",
      "answer": "Keine ist immer vorn. Bei 3 bis 5 Wdh. weichen sie kaum um zwei Prozent ab; bei 12 oder mehr Wdh. ist vor allem ihre Spanne aussagekräftig."
    },
    {
      "id": "one-rep-max-calculator-faq-3",
      "question": "Bei welchem Prozentwert sollte ich trainieren?",
      "answer": "Maximalkraft meist ab 85 % (1-5 Wdh.), Muskelaufbau bei 70 bis 85 % (6-12 Wdh.) und Kraftausdauer unter 70 %. Die Tabelle rechnet jeden Wert direkt um."
    },
    {
      "id": "one-rep-max-calculator-faq-4",
      "question": "Wie viele Wiederholungen eignen sich am besten?",
      "answer": "Ideal sind 3 bis 5 saubere Wiederholungen nahe am technischen Versagen, weil dort kaum extrapoliert werden muss."
    },
    {
      "id": "one-rep-max-calculator-faq-5",
      "question": "Kann ich das berechnete Maximum sofort heben?",
      "answer": "Nicht ohne Aufbau. Steigere dich über Einzelwiederholungen mit Sicherheitsablage oder Spotter und achte auf saubere Technik."
    },
    {
      "id": "one-rep-max-calculator-faq-6",
      "question": "Gilt das für jede Übung?",
      "answer": "Am besten bei großen Grundübungen wie Kniebeuge, Bankdrücken, Kreuzheben und Schulterdrücken. Bei Isolationsübungen streut das Verhältnis deutlich stärker."
    }
  ]
};
