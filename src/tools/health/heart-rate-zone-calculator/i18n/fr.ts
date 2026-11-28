import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur de Zones Cardiaques",
  "seoTitle": "Calculateur de Zones Cardiaques - FC Max et Karvonen",
  "description": "Estimez votre fréquence cardiaque maximale et cinq zones d'entraînement selon l'âge, avec méthode Karvonen si vous ajoutez le pouls au repos.",
  "tagline": "Votre FC max et cinq zones d'effort à partir de votre âge.",
  "craft": {
    "solves": "Une formule par âge varie d'environ dix battements, ce qui décale le haut de la zone 2 de sept battements. L'outil affiche clairement cette marge."
  },
  "guide": {
    "title": "Calculer et utiliser ses zones cardiaques",
    "description": "Ce que couvrent les cinq zones, comment comparer 220 moins âge et Tanaka, et pourquoi ajouter la FC au repos affine vos plages."
  },
  "fields": {
    "age": {
      "label": "Âge",
      "suffix": "ans"
    },
    "method": {
      "label": "Formule de FC max",
      "options": {
        "simple": "220 - âge (classique)",
        "tanaka": "208 - 0,7 x âge (Tanaka)"
      }
    },
    "resting": {
      "label": "Pouls au repos (optionnel)",
      "suffix": "bpm",
      "help": "Ajoutez-le pour personnaliser les zones via la méthode de Karvonen."
    }
  },
  "ui": {
    "emptyText": "Saisissez votre âge pour obtenir votre FC max et vos cinq zones d'entraînement. Ajoutez votre pouls au repos pour les personnaliser.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldMethod": "une formule de fréquence cardiaque maximale",
      "fieldAge": "votre âge",
      "errAgeZero": "Saisissez un âge supérieur à zéro pour estimer vos zones cardiaques.",
      "fieldResting": "votre pouls au repos",
      "errRestHigh": "Votre pouls au repos doit être nettement inférieur au maximum estimé. Vérifiez la valeur.",
      "zones": {
        "zone1": {
          "name": "Zone 1 - Très facile (échauffement)",
          "short": "Z1 Échauffement"
        },
        "zone2": {
          "name": "Zone 2 - Facile (lipides, endurance de base)",
          "short": "Z2 Base"
        },
        "zone3": {
          "name": "Zone 3 - Modérée (aérobie)",
          "short": "Z3 Aérobie"
        },
        "zone4": {
          "name": "Zone 4 - Soutenue (seuil anaérobie)",
          "short": "Z4 Soutenue"
        },
        "zone5": {
          "name": "Zone 5 - Maximale (VO2 max)",
          "short": "Z5 Max"
        }
      },
      "heroLabel": "Fréquence cardiaque maximale",
      "noteKarvonen": "zones personnalisées avec pouls au repos",
      "noteTanaka": "estimation Tanaka",
      "zoneNoteTpl": "{lo}-{hi} % d'intensité",
      "vizTitle": "Vos cinq zones d'entraînement en bpm",
      "vizDescKarvonen": "Personnalisées avec votre pouls au repos (méthode de Karvonen).",
      "vizDescPct": "Pourcentage du maximum estimé. Ajoutez votre pouls au repos pour personnaliser.",
      "insMaxTpl": "Votre maximum estimé avoisine {maxHr} bpm. Le travail d'endurance fondamentale en Zone 2 se situe vers {z2}.",
      "insKarvonen": "Avec votre pouls au repos saisi, le calcul passe à la méthode Karvonen basée sur votre réserve cardiaque.",
      "insAddRest": "Ajoutez votre pouls au repos pour passer au calcul de Karvonen plutôt qu'un pourcentage brut.",
      "insSpread": "Les formules de FC max ont une marge d'environ dix battements. Un test d'effort ou une ceinture cardio reste plus précis.",
      "decTdee": "Estimer votre dépense calorique quotidienne",
      "decMove": "Suivre votre activité quotidienne",
      "asmFormula": "Formule FC max",
      "asmZoneMethod": "Méthode des zones",
      "valKarvonen": "Karvonen (réserve cardiaque)",
      "valPctMax": "pourcentage du maximum",
      "asmResting": "Pouls au repos",
      "q1": "Quelle est ma zone de combustion des graisses ?",
      "q2": "Quelle fiabilité pour 220 moins l'âge ?",
      "q3": "Qu'est-ce que la méthode de Karvonen ?",
      "explanation": "Les zones divisent l'effort en cinq paliers d'intensité. Elles reposent sur la FC max estimée selon l'âge par 220 moins âge ou Tanaka. Si vous ajoutez votre pouls au repos, le calcul utilise la méthode de Karvonen via votre réserve cardiaque."
    }
  },
  "knowledge": {
    "summary": "Estime votre FC maximale et cinq zones d'entraînement selon l'âge, avec bascule sur Karvonen dès ajout du pouls au repos.",
    "useCases": [
      "Calibrer les sorties faciles en Zone 2 en course à pied ou à vélo.",
      "Fixer les plafonds cardiaques des séances de fractionné intense.",
      "Adapter vos zones à votre forme en ajoutant votre pouls matinal au repos."
    ],
    "mistakes": [
      "Considérer une formule selon l'âge comme exacte au battement près.",
      "Ignorer le pouls au repos et manquer la précision de Karvonen.",
      "Courir trop vite lors des séances prévues en Zone 2."
    ]
  },
  "faqs": [
    {
      "id": "heart-rate-zone-calculator-faq-1",
      "question": "Quelles sont les cinq zones cardiaques ?",
      "answer": "Ce sont des tranches de votre FC max. Zone 1 (50-60 %) sert à l'échauffement. Zone 2 (60-70 %) développe l'endurance de base. Zone 3 (70-80 %) correspond à un rythme modéré soutenu. Zone 4 (80-90 %) approche le seuil. Zone 5 (90-100 %) représente l'effort maximal bref."
    },
    {
      "id": "heart-rate-zone-calculator-faq-2",
      "question": "Quelle est ma zone de combustion des graisses ?",
      "answer": "C'est la Zone 2, entre 60 et 70 % du maximum. À cette allure aisée, la proportion d'acides gras oxydés est plus élevée, tout en permettant un volume d'entraînement confortable."
    },
    {
      "id": "heart-rate-zone-calculator-faq-3",
      "question": "La formule 220 moins l'âge est-elle fiable ?",
      "answer": "C'est un repère pratique mais approximatif, avec un écart typique de dix battements. L'équation de Tanaka (208 - 0,7 x âge) colle mieux chez les adultes. Rien ne remplace une mesure réelle avec ceinture."
    },
    {
      "id": "heart-rate-zone-calculator-faq-4",
      "question": "Qu'est-ce que la méthode de Karvonen ?",
      "answer": "Elle utilise la réserve cardiaque (FC max moins FC de repos). Prendre un pourcentage de cette réserve puis réajouter le repos personnalise les plages selon votre condition cardiovasculaire."
    },
    {
      "id": "heart-rate-zone-calculator-faq-5",
      "question": "Comment mesurer mon pouls au repos ?",
      "answer": "Prenez-le le matin au réveil avant de vous lever, au calme, sur une minute complète ou via la mesure nocturne d'une montre. Les adultes se situent souvent entre 50 et 80 bpm."
    },
    {
      "id": "heart-rate-zone-calculator-faq-6",
      "question": "Mes données restent-elles confidentielles ?",
      "answer": "Oui. Tous les calculs s'exécutent dans votre navigateur. Aucun chiffre saisi n'est envoyé ni conservé."
    }
  ]
};
