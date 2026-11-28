import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur de 1RM",
  "seoTitle": "Calculateur de 1RM - Charge Maximale et Pourcentages",
  "description": "Estimez votre maximum sur une répétition (1RM) selon Epley, Brzycki, Lombardi et O'Conner avec tableau complet de pourcentages d'entraînement.",
  "tagline": "Votre 1RM estimé sur quatre formules et ses charges en pourcentage.",
  "craft": {
    "solves": "Au-delà de cinq répétitions, les quatre formules divergent car l'endurance musculaire prime ; l'écart reste donc visible."
  },
  "guide": {
    "title": "Comment estimer votre 1RM en musculation",
    "description": "Différences entre Epley et Brzycki, pourquoi l'estimation dérive au-dessus de dix reps et comment utiliser les pourcentages."
  },
  "fields": {
    "unit": {
      "label": "Unités",
      "options": {
        "kg": "Kilogrammes",
        "lb": "Livres"
      }
    },
    "weight": {
      "label": "Poids soulevé",
      "help": "La charge totale utilisée sur la série complétée."
    },
    "reps": {
      "label": "Répétitions",
      "suffix": "reps",
      "help": "Comptez une série proche de l'échec ; une série trop facile sous-estime le 1RM."
    }
  },
  "ui": {
    "emptyText": "Entrez le poids soulevé et le nombre de répétitions effectuées pour estimer votre 1RM.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "votre unité",
      "fieldWeight": "le poids soulevé",
      "fieldReps": "le nombre de répétitions",
      "errWeightZero": "Saisissez un poids supérieur à zéro pour estimer votre 1RM.",
      "errRepsRange": "Ce nombre de répétitions dépasse la plage fiable. Essayez 15 répétitions ou moins.",
      "heroLabel": "1RM estimé",
      "noteSingleRep": "soulevé une fois : c'est le maximum réel",
      "noteFromSetTpl": "d'après {w} {u} pour {reps} reps",
      "cardSpread": "Écart entre formules",
      "spreadValTpl": "{lo} à {hi} {u}",
      "formulaTpl": "Formule {name}",
      "pctRowTpl": "{pct} % (env. {reps} reps)",
      "bandEndurance": "Endurance (65 à 75 %)",
      "bandHypertrophy": "Hypertrophie (75 à 85 %)",
      "bandStrength": "Force (85 à 100 %)",
      "insSingleRep": "Une répétition unique ne nécessite aucun calcul : la charge levée est votre 1RM.",
      "insSummaryTpl": "{w} {u} sur {reps} répétitions situe votre 1RM vers {avg}. Les quatre formules vont de {lo} à {hi} {u}.",
      "insLowReps": "Les séries de cinq répétitions ou moins fournissent l'estimation la plus fiable.",
      "insHighRepsTpl": "À {reps} répétitions, les formules s'écartent car l'endurance pèse davantage. Privilégiez 3 à 5 répétitions.",
      "insCaution": "C'est une estimation théorique. Montez progressivement avec barres de sécurité ou pareur.",
      "vizTitleTpl": "Charges d'entraînement pour un max à {max}",
      "vizValTpl": "{load} à 80 %",
      "vizDescTpl": "L'hypertrophie se travaille souvent entre {lo} et {hi} {u} ; la force pure au-dessus.",
      "vizHighlight": "plage de travail courante",
      "asmUnit": "Unité",
      "valKg": "kilogrammes",
      "valLb": "livres",
      "asmFormulas": "Formules",
      "asmSet": "Intensité de série",
      "valFailure": "menée proche de l'échec",
      "q1": "Comment calculer mon 1RM ?",
      "q2": "Quelle formule est la plus juste ?",
      "q3": "À quel pourcentage m'entraîner ?",
      "explanation": "Le 1RM correspond à la charge maximale pour une répétition propre. Epley, Brzycki, Lombardi et O'Conner extrapolent à partir d'une série dure. Elles convergent entre 3 et 5 reps et divergent passé 10 reps."
    }
  },
  "knowledge": {
    "summary": "Estime le maximum sur une répétition depuis une série submaximale via quatre formules et fournit le tableau des pourcentages.",
    "useCases": [
      "Traduire sa dernière grosse série en charges cibles pour un programme en pourcentages.",
      "Suivre ses progrès en force sans multiplier les tentatives maximales risquées.",
      "Calibrer les charges après une reprise sur squat, développé couché ou soulevé de terre."
    ],
    "mistakes": [
      "Estimer sur une série arrêtée trop loin de l'échec musculaire.",
      "Utiliser des séries longues de 12-15 répétitions peu représentatives.",
      "Tenter le 1RM estimé directement sans échauffement progressif."
    ]
  },
  "faqs": [
    {
      "id": "one-rep-max-calculator-faq-1",
      "question": "Comment calculer mon 1RM ?",
      "answer": "Prenez une série dure proche de l'échec. Epley multiplie le poids par (1 + reps/30) : 100 kg x 5 donnent environ 117 kg. Nous faisons la moyenne de quatre formules reconnues."
    },
    {
      "id": "one-rep-max-calculator-faq-2",
      "question": "Quelle formule de 1RM est la plus précise ?",
      "answer": "Entre 3 et 5 répétitions elles diffèrent de moins de 2 %. Au-delà de 12 reps, l'écart dépasse souvent 10 % et seule la fourchette compte."
    },
    {
      "id": "one-rep-max-calculator-faq-3",
      "question": "À quel pourcentage du maximum s'entraîner ?",
      "answer": "Force pure à partir de 85 % (1-5 reps), hypertrophie entre 70 et 85 % (6-12 reps), endurance sous 70 %. Le tableau donne chaque poids directement."
    },
    {
      "id": "one-rep-max-calculator-faq-4",
      "question": "Combien de répétitions choisir pour l'estimation ?",
      "answer": "Idéalement 3 à 5 répétitions proches de l'échec : l'extrapolation reste faible et sûre."
    },
    {
      "id": "one-rep-max-calculator-faq-5",
      "question": "Puis-je tenter le max estimé tout de suite ?",
      "answer": "Non sans préparation. Montez en singles progressifs avec sécurités ou partenaire, et arrêtez si la technique se dégrade."
    },
    {
      "id": "one-rep-max-calculator-faq-6",
      "question": "Cela marche-t-il pour tous les exercices ?",
      "answer": "Surtout sur les mouvements polyarticulaires de base (squat, développé couché, soulevé de terre). Sur les mouvements d'isolation, la courbe est plus bruitée."
    }
  ]
};
