import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Magermasse-Rechner (LBM)",
  "seoTitle": "Magermasse-Rechner - Boer, James und Hume im Vergleich",
  "description": "Berechne deine fettfreie Körpermasse (Lean Body Mass) nach Boer, James und Hume direkt nebeneinander mit Angabe der Streuung.",
  "tagline": "Boer, James und Hume nebeneinander samt Kilogramm-Spanne.",
  "craft": {
    "solves": "Bei höherem Körpergewicht weichen Boer und Hume um mehrere Kilogramm ab; eine einzelne Zahl ohne Formelnamen verschleiert das."
  },
  "citation": {
    "problem": "Berechnet Schätzwerte für die Magermasse aus Größe, Gewicht und Geschlecht nach Boer, James und Hume im direkten Vergleich.",
    "nonGoal": "eine Arzneidosis bestimmen, Körperfett direkt messen oder Daten an Server senden."
  },
  "guide": {
    "title": "Magermasse (Lean Body Mass) richtig schätzen",
    "description": "Wie Boer, James und Hume bei 80 kg und 180 cm auseinanderliegen, warum Körpergröße in cm Pflicht ist und weshalb der Wert keine Dosis ist."
  },
  "fields": {
    "unit": {
      "label": "Einheiten",
      "options": {
        "metric": "Metrisch (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "sex": {
      "label": "Geschlecht",
      "options": {
        "male": "Mann",
        "female": "Frau"
      }
    },
    "weight": {
      "label": "Gewicht",
      "help": "Kilogramm bei metrisch, Pfund bei imperial."
    },
    "height": {
      "label": "Größe",
      "help": "Zentimeter bei metrisch, Zoll insgesamt bei imperial. Keine Meter."
    }
  },
  "ui": {
    "emptyText": "Gib Größe, Gewicht und Geschlecht ein, um die Magermasse nach Boer, James und Hume zu vergleichen.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "dein Einheitensystem",
      "fieldSex": "das Geschlecht für die Formeln",
      "fieldWeight": "dein Gewicht",
      "fieldHeight": "deine Größe",
      "errHeightCmTpl": "Die Größe muss mindestens {min} cm betragen. Keine Meter - bitte in Zentimetern angeben (z. B. 180).",
      "errHeightInTpl": "Die Größe muss mindestens {min} in betragen. Bitte Gesamtzoll angeben.",
      "heroLabel": "Magermasse (LBM)",
      "heroNote": "Boer-Formel",
      "cardJames": "James-Formel",
      "cardHume": "Hume-Formel",
      "cardSpread": "Formel-Spanne",
      "noteRawGap": "Rohabstand vor Begrenzung",
      "noteMaxMin": "Maximum minus Minimum",
      "cardImpliedFat": "Abgeleitetes Fett (Boer)",
      "insCompareTpl": "Boer ergibt {boer}, James {james} und Hume {hume}. Die Spanne liegt bei {spread}.",
      "insFatTpl": "Daraus ergibt sich nach Boer ein rechnerischer Fettanteil von {fat} %. Das ist keine Körperfettmessung.",
      "insCaution": "Diese Gleichungen schätzen Magermasse nur statistisch aus Größe, Gewicht und Geschlecht. Sie dienen nicht der Medikamentendosierung.",
      "insClampedTpl": "{names} lag außerhalb des Körpergewichts, sodass die Anzeige begrenzt wurde. Die Spanne von {spread} zeigt den Rohunterschied.",
      "wordAnd": "und",
      "decBodyFat": "Körperfettanteil per Maßband schätzen",
      "decIdealWeight": "Idealgewicht aus Größe und Geschlecht prüfen",
      "decBmi": "BMI für gleiche Größe und Gewicht berechnen",
      "asmUnits": "Einheiten",
      "valMetric": "metrisch (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmSex": "Geschlecht",
      "valMale": "männlich",
      "valFemale": "weiblich",
      "asmFormulas": "Formeln",
      "asmHero": "Hauptwert",
      "valHero": "Boer als klinischer Standard",
      "q1": "Was bedeutet Magermasse (LBM)?",
      "q2": "Warum weichen die drei Formeln voneinander ab?",
      "q3": "Ist das eine Dosierungsempfehlung?",
      "explanation": "Magermasse ist das Körpergewicht abzüglich Körperfett. Boer (1984), James (1976) und Hume (1966) schätzen sie anhand von Größe, Gewicht und Geschlecht. Alle drei bleiben sichtbar, da sie besonders bei höherem Gewicht deutlich abweichen. Keine dieser Schätzungen ersetzt eine Messung oder klinische Dosierung."
    }
  },
  "knowledge": {
    "summary": "Schätzt fettfreie Masse nach Boer 1984, James 1976 und Hume 1966 nebeneinander samt Abweichung.",
    "useCases": [
      "Schätzwerte von Boer, James und Hume vor dem Notieren vergleichen.",
      "Den fettfreien Anteil am Gesamtgewicht grob einordnen.",
      "Den Kilogramm-Unterschied zwischen verschiedenen Formeln prüfen."
    ],
    "mistakes": [
      "Größe in Metern (1,8) statt Zentimetern (180) eingeben.",
      "Eine Formel ungeprüft als klinische Dosierungsbasis übernehmen.",
      "Nur eine unbeschriftete Zahl ablesen."
    ]
  },
  "faqs": [
    {
      "id": "lean-body-mass-calculator-faq-1",
      "question": "Was ist Magermasse (Lean Body Mass)?",
      "answer": "Das gesamte Körpergewicht ohne Speicherfett: Muskeln, Knochen, Organe und Wasser. Bei 80 kg und 180 cm ergibt die Boer-Formel beim Mann rund 61,4 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-2",
      "question": "Wie unterscheiden sich Boer, James und Hume?",
      "answer": "Durch ihre mathematische Regression auf unterschiedlichen Stichproben. Boer (1984) rechnet linear, James (1976) mit dem Gewicht-zu-Größe-Quadrat und Hume (1966) ebenfalls linear mit anderen Koeffizienten."
    },
    {
      "id": "lean-body-mass-calculator-faq-3",
      "question": "Warum stimmen die Formeln nicht überein?",
      "answer": "Jede Gleichung stammt aus einer anderen Untersuchungsgruppe. Bei 80 kg und 180 cm liegen 4,9 kg dazwischen, bei 120 kg und 170 cm rund 7,5 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-4",
      "question": "Wie berechnet man LBM aus dem Körperfettanteil?",
      "answer": "Per LBM = Gewicht x (1 - Fettanteil). Bei 80 kg und 20 % Fett sind es 64 kg. Da hier kein Fett gemessen wird, schätzen die Formeln allein aus Größe und Gewicht."
    },
    {
      "id": "lean-body-mass-calculator-faq-5",
      "question": "Welche Formel sollte man nutzen?",
      "answer": "Boer gilt oft als klinischer Standard, während James und Hume daneben sichtbar bleiben, damit der Schätzspielraum klar bleibt."
    },
    {
      "id": "lean-body-mass-calculator-faq-6",
      "question": "Ist der Wert für Medikamentendosen geeignet?",
      "answer": "Nein. Bei höherem Gewicht differieren die Gleichungen um über 7 kg. Medizinische Dosierungen gehören ausschließlich in ärztliche Hände."
    },
    {
      "id": "lean-body-mass-calculator-faq-7",
      "question": "Warum sinkt James bei sehr hohem Gewicht?",
      "answer": "James zieht einen quadratischen Gewicht-Größe-Term ab, sodass die Kurve bei sehr hohem BMI wieder fällt. Dort sind Boer und Hume verlässlicher."
    }
  ]
};
