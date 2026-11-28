import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Taille-Hüft-Verhältnis-Rechner",
  "seoTitle": "Taille-Hüft-Verhältnis-Rechner (WHR) - WHO-Grenzwerte",
  "description": "Berechne dein Taille-Hüft-Verhältnis (WHR) und lies die geschlechtsspezifischen WHO-2008-Schwellen ab. Keine Taille-zu-Größe-Berechnung.",
  "tagline": "Taillen- durch Hüftumfang samt WHO-Richtwert nach Geschlecht.",
  "craft": {
    "solves": "Zoll bei der Taille kombiniert mit Zentimetern an der Hüfte teilt trotzdem ohne Warnung weiter und liefert scheinbar echte Zahlen."
  },
  "citation": {
    "problem": "Teilt Taillen- durch Hüftumfang und ordnet das Ergebnis gegen die WHO-2008-Schwellen ein.",
    "nonGoal": "eine Adipositas-Diagnose stellen, Körperfett messen oder das Taille-Größe-Verhältnis berechnen."
  },
  "guide": {
    "title": "Taille-Hüft-Verhältnis (WHR) richtig deuten",
    "description": "Die WHO-2008-Grenzwerte 0,90 und 0,85, warum gemischte Einheiten das Ergebnis verzerren und der Unterschied zur Körpergröße."
  },
  "fields": {
    "unit": {
      "label": "Einheiten",
      "options": {
        "metric": "Metrisch (cm)",
        "imperial": "Imperial (in)"
      }
    },
    "sex": {
      "label": "Geschlecht",
      "options": {
        "male": "Mann",
        "female": "Frau"
      }
    },
    "waist": {
      "label": "Taillenumfang",
      "help": "Zentimeter metrisch oder Zoll imperial. An der schmalsten Stelle, nicht am Bauchnabel."
    },
    "hip": {
      "label": "Hüftumfang",
      "help": "An der breitesten Stelle der Hüfte, in derselben Einheit wie die Taille."
    }
  },
  "ui": {
    "emptyText": "Gib Taillen- und Hüftumfang ein.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "dein Einheitensystem",
      "fieldSex": "das Geschlecht für den Richtwert",
      "fieldWaist": "den Taillenumfang",
      "fieldHip": "den Hüftumfang",
      "errWaistMinTpl": "Der Taillenumfang muss mindestens {min} {u} betragen.",
      "errHipMinTpl": "Der Hüftumfang muss mindestens {min} {u} betragen.",
      "bandHighTpl": "Bei oder über {cut}",
      "bandLowTpl": "Unter {cut}",
      "heroLabel": "Taille-Hüft-Verhältnis",
      "valMen": "Männer",
      "valWomen": "Frauen",
      "decBmi": "BMI für denselben Körper prüfen",
      "decBodyFat": "Körperfettanteil per Maßband schätzen",
      "decLeanMass": "Magermasse-Formeln vergleichen",
      "cardBand": "WHO 2008 Schwelle",
      "noteMen": "Männer, 0,90",
      "noteWomen": "Frauen, 0,85",
      "insSummaryTpl": "Taille {waist} {u} geteilt durch Hüfte {hip} {u} ergibt {ratio}. Der erhöhte WHO-Richtwert für {sex} liegt bei {cut}.",
      "insCaution": "Dies ist ein Screening-Richtwert der WHO 2008, keine ärztliche Diagnose und keine Körperfettmessung.",
      "asmUnits": "Einheiten",
      "valCm": "Zentimeter",
      "valIn": "Zoll",
      "asmSex": "Geschlecht",
      "valMale": "männlich",
      "valFemale": "weiblich",
      "asmCut": "Richtwert",
      "valCutTpl": "WHO 2008, {cut} für {sex}",
      "q1": "Was ist das Taille-Hüft-Verhältnis?",
      "q2": "Ab wann gilt das Verhältnis als erhöht?",
      "q3": "Berechnet der Rechner Taille zu Größe?",
      "explanation": "Das Taille-Hüft-Verhältnis teilt Taillen- durch Hüftumfang bei gleicher Einheit. Die WHO-Konsultation 2008 nennt ab 0,90 bei Männern und ab 0,85 bei Frauen ein deutlich erhöhtes Risiko. Es ist keine Diagnose."
    }
  },
  "knowledge": {
    "summary": "Teilt Taillenumfang durch Hüftumfang, prüft gegen WHO-2008-Schwellen für Männer und Frauen und warnt vor gemischten Einheiten.",
    "useCases": [
      "WHR gegen die WHO-Grenzwerte für Frauen und Männer einordnen.",
      "Einen Wert von 0,80 gegen den Männer-Richtwert 0,90 vergleichen.",
      "Einheitenfehler zwischen Zoll und Zentimetern sofort bemerken."
    ],
    "mistakes": [
      "Einen Umfang in Zoll und den anderen in Zentimetern eingeben.",
      "Den WHO-Grenzwert als medizinische Diagnose auffassen.",
      "Das Taille-zu-Körpergröße-Verhältnis erwarten."
    ]
  },
  "faqs": [
    {
      "id": "waist-to-hip-ratio-calculator-faq-1",
      "question": "Was ist das Taille-Hüft-Verhältnis (WHR)?",
      "answer": "Taillenumfang geteilt durch Hüftumfang. 80 cm Taille durch 100 cm Hüfte ergibt ein einheitenloses Verhältnis von 0,80."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-2",
      "question": "Welche Werte gelten als hoch?",
      "answer": "Die WHO-Expertenkonsultation 2008 sieht ab 0,90 bei Männern und ab 0,85 bei Frauen ein deutlich erhöhtes Risiko. 0,80 liegt unter beiden Marken."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-3",
      "question": "Wird auch Taille zu Körpergröße berechnet?",
      "answer": "Nein. Da keine Körpergröße eingegeben wird, berechnet die Seite ausschließlich das Verhältnis zur Hüfte."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-4",
      "question": "Was passiert bei gemischten Einheiten?",
      "answer": "32 Zoll als cm neben 102 cm ergibt rechnerisch 0,31 - ein klares Zeichen für ungleiche Einheiten. Beide Maße müssen dieselbe Einheit nutzen."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-5",
      "question": "Ist ein hoher Wert schon eine Diagnose?",
      "answer": "Nein. Es handelt sich lediglich um einen statistischen Orientierungswert, nicht um eine Diagnose oder Fettmessung."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-6",
      "question": "Wo wird richtig gemessen?",
      "answer": "An der schmalsten Taillenstelle (meist oberhalb des Nabels) sowie an der breitesten Hüftstelle mit identischer Maßeinheit."
    }
  ]
};
