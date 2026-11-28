import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur Surface Corporelle",
  "seoTitle": "Calculateur Surface Corporelle - Mosteller et Du Bois",
  "description": "Estimez la surface corporelle (BSA / SC) avec Mosteller et Du Bois côte à côte et consultez l'écart en m². Ne calcule pas de dose de chimiothérapie.",
  "tagline": "Mosteller et Du Bois côte à côte avec l'écart en m².",
  "craft": {
    "solves": "Mosteller et Du Bois peuvent s'écarter de plus de 0,05 m², et un chiffre sans nom masque quelle formule a été retenue."
  },
  "citation": {
    "problem": "Calcule et compare la surface corporelle selon Mosteller et Du Bois à partir de taille et poids.",
    "nonGoal": "calculer une dose de chimiothérapie, un index cardiaque ou une posologie pédiatrique."
  },
  "guide": {
    "title": "Estimer la surface corporelle (BSA / SC)",
    "description": "Mosteller et Du Bois à 175 cm pour 70 kg, l'écart entre formules et pourquoi ce calcul n'établit aucune dose clinique."
  },
  "fields": {
    "unit": {
      "label": "Unités",
      "options": {
        "metric": "Métrique (kg, cm)",
        "imperial": "Impérial (lb, in)"
      }
    },
    "height": {
      "label": "Taille",
      "help": "Centimètres en métrique, pouces totaux en impérial. Pas de mètres."
    },
    "weight": {
      "label": "Poids",
      "help": "Kilogrammes en métrique, livres en impérial."
    }
  },
  "ui": {
    "emptyText": "Indiquez une taille et un poids.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "votre système d'unités",
      "fieldHeight": "votre taille",
      "fieldWeight": "votre poids",
      "errHeightCmTpl": "La taille doit être d'au moins {min} cm. Pas de mètres : indiquez des centimètres (ex. 180).",
      "errHeightInTpl": "La taille doit être d'au moins {min} in. Indiquez les pouces totaux.",
      "heroLabel": "Surface corporelle (BSA)",
      "heroNote": "Formule de Mosteller",
      "cardDubois": "Formule de Du Bois",
      "cardSpread": "Écart entre formules",
      "noteSpread": "Mosteller moins Du Bois",
      "decBmi": "Vérifier l'IMC pour la même corpulence",
      "decLeanMass": "Comparer les formules de masse maigre",
      "decIdealWeight": "Voir le poids idéal selon taille et sexe",
      "insCompareTpl": "Mosteller donne {mosteller} et Du Bois {dubois}. Mosteller moins Du Bois vaut {spread}.",
      "insCaution": "Les deux équations estiment la surface selon taille et poids. Ce ne sont ni des doses de chimiothérapie ni des index cliniques.",
      "asmUnits": "Unités",
      "valMetric": "métrique (kg, cm)",
      "valImperial": "impérial (lb, in)",
      "asmFormulas": "Formules",
      "valFormulas": "Mosteller 1987 et Du Bois 1916",
      "asmHero": "Principal",
      "q1": "Qu'est-ce que la surface corporelle ?",
      "q2": "Quelle est la formule de Mosteller ?",
      "q3": "Cela calcule-t-il une dose de chimiothérapie ?",
      "explanation": "La surface corporelle est estimée par Mosteller (1987 : racine de cm x kg / 3600) et Du Bois (1916). Mosteller reste l'indicateur principal aux côtés de Du Bois et de leur écart afin de conserver la traçabilité. Aucun dosage médical n'est effectué."
    }
  },
  "knowledge": {
    "summary": "Estime la surface corporelle avec Mosteller et Du Bois côte à côte ainsi que l'écart en mètres carrés.",
    "useCases": [
      "Comparer Mosteller et Du Bois avant de relever une surface corporelle.",
      "Observer 175 cm et 70 kg où les deux convergent près de 1,84 m².",
      "Repérer un écart de 0,07 m² sur des profils comme 160 cm et 90 kg."
    ],
    "mistakes": [
      "Taper la taille en mètres (1,75) au lieu des centimètres (175).",
      "Recopier un résultat comme posologie de chimiothérapie.",
      "Lire une valeur isolée sans identifier sa formule."
    ]
  },
  "faqs": [
    {
      "id": "body-surface-area-calculator-faq-1",
      "question": "Qu'est-ce que la surface corporelle ?",
      "answer": "C'est une estimation en m² de la surface cutanée d'après la taille et le poids. À 175 cm et 70 kg, Mosteller indique 1,84 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-2",
      "question": "Quelle est la formule de Mosteller ?",
      "answer": "Mosteller (NEJM 1987) calcule la racine carrée de (taille en cm x poids en kg / 3600). C'est le chiffre principal affiché."
    },
    {
      "id": "body-surface-area-calculator-faq-3",
      "question": "Quelle différence entre Mosteller et Du Bois ?",
      "answer": "Du Bois (1916) emploie des puissances : 0,007184 x cm^0,725 x kg^0,425. Pour 175 cm et 70 kg l'écart n'est que de 0,003 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-4",
      "question": "Ce calculateur donne-t-il une dose de chimiothérapie ?",
      "answer": "Non. Il ne calcule aucune dose oncologique, pédiatrique ni index cardiaque."
    },
    {
      "id": "body-surface-area-calculator-faq-5",
      "question": "Pourquoi les deux formules divergent-elles ?",
      "answer": "Elles ont été calibrées à des époques et sur des échantillons différents. À 160 cm et 90 kg l'écart atteint 0,07 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-6",
      "question": "Et si je saisis la taille en mètres ?",
      "answer": "Toute taille sous 50 cm (ou 20 po) est rejetée avec rappel de saisir les centimètres."
    }
  ]
};
