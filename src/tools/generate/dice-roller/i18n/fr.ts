import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "dice-roller",
  "name": "Lanceur de Dés en Ligne",
  "seoTitle": "Lancer des Dés (d20, 2d6, 4d8+3) en Ligne",
  "description": "Lancez des dés virtuels (2d6, d20, 4d6+2) dans votre navigateur pour jeux de rôle et voyez chaque dé, le total et la cote exacte.",
  "tagline": "Notation de jeu de rôle avec probabilité exacte du jet.",
  "knowledge": {
    "primaryConcepts": [
      "notation de dés (XdY+Z)"
    ],
    "realWorldUseCases": [
      "Lancer d20, 2d6 ou 4d6+2 pour JDR et jeux de plateau",
      "Lire la probabilité exacte d’égaler ou dépasser un score",
      "Comparer la répartition plate du 1d12 et en cloche du 2d6",
      "Lancer jusqu’à 20 séries de 100 dés en un clic"
    ],
    "commonMistakes": [
      "Penser que 2d6 et 1d12 donnent les mêmes probabilités aux extrêmes",
      "Croire qu’une série de mauvais jets appelle une compensation"
    ]
  },
  "faqs": [
    {
      "id": "dice-faq-1",
      "question": "Que signifie 4d6+2 ?",
      "answer": "Lancer quatre dés à 6 faces, les additionner puis ajouter 2 une seule fois au total (de 6 à 26). « d20 » seul désigne 1 dé à 20 faces."
    },
    {
      "id": "dice-faq-2",
      "question": "Ce lanceur est-il vraiment aléatoire ?",
      "answer": "Oui : Web Crypto API sans biais de reste, plus fiable qu’un dé physique usé, accompagné de la probabilité exacte de votre résultat."
    },
    {
      "id": "dice-faq-3",
      "question": "Quelle chance d’obtenir 15 ou plus sur 2d6+3 ?",
      "answer": "Environ 17 % (6 combinaisons sur 36), car 2d6 concentre les résultats autour de la moyenne 7."
    },
    {
      "id": "dice-faq-4",
      "question": "Pourquoi 2d6 et 1d12 diffèrent-ils autant ?",
      "answer": "Le 1d12 donne autant de chances à chaque face (1 sur 12), alors que 2d6 offre six façons d’obtenir 7 contre une seule pour 12."
    },
    {
      "id": "dice-faq-5",
      "question": "J’ai eu six petits jets : un gros jet arrive-t-il ?",
      "answer": "Non. Chaque lancer repart à zéro sans mémoire des coups précédents."
    },
    {
      "id": "dice-faq-6",
      "question": "Combien de dés peut-on lancer au maximum ?",
      "answer": "Jusqu’à 100 dés de 1000 faces sur 20 lancers. Le calcul exact de probabilité s’affiche jusqu’à 20 dés de 100 faces."
    }
  ],
  "guide": {
    "title": "Notation des dés et probabilité réelle du jet",
    "description": "Lire 4d6+2, comprendre pourquoi 2d6 et 1d12 n’ont rien de semblable et vérifier vos chances exactes."
  },
  "ui": {
    "engine": {
      "errNotationTpl": "Notation invalide. Essayez 2d6, d20 ou 4d8+3 (max {maxDice} dés de {maxSides} faces).",
      "metaPool": "Dés",
      "metaRange": "Plage",
      "rangeTpl": "{min} à {max}",
      "metaAverage": "Moyenne",
      "metaSum": "Somme",
      "noteSingleTpl": "{best} sur {label}. Un jet atteint {best} ou plus dans {share}% des cas.",
      "noteBestTpl": "Meilleur sur {rolls} : {best}. Un {label} atteint ce score ou plus dans {share}% des cas."
    }
  },
  "fields": {
    "notation": {
      "label": "Dés",
      "help": "Notation standard : d20, 3d8, 4d6+2, 2d10-1."
    },
    "rolls": {
      "label": "Nombre de jets"
    },
    "breakdown": {
      "label": "Afficher chaque dé"
    }
  }
};
