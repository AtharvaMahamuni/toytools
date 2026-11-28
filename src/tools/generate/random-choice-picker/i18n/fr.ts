import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "random-choice-picker",
  "name": "Sélecteur Aléatoire de Choix",
  "seoTitle": "Tirer au Sort un Choix ou Mélanger une Liste",
  "description": "Collez vos choix un par ligne pour tirer un gagnant ou mélanger toute la liste aléatoirement sans biais dans votre navigateur.",
  "tagline": "Choisissez au hasard ou mélangez toute votre liste en local.",
  "knowledge": {
    "primaryConcepts": [
      "sélecteur aléatoire (Fisher-Yates)"
    ],
    "realWorldUseCases": [
      "Débloquer un choix du quotidien (repas, film, activité)",
      "Tirer l’ordre de passage d’une présentation ou démo",
      "Mélanger jusqu’à 2000 lignes collées depuis Excel",
      "Séparer d’un clic une liste collée sur une seule ligne avec virgules"
    ],
    "commonMistakes": [
      "Tout coller séparé par des virgules sur une unique ligne",
      "Laisser des doublons qui doublent les chances d’une option"
    ]
  },
  "faqs": [
    {
      "id": "choicepick-faq-1",
      "question": "Pourquoi toute ma liste n’a-t-elle compté que pour un choix ?",
      "answer": "Le outil lit une option par ligne. Sur une seule ligne contenant virgules ou points-virgules, il propose automatiquement de la scinder en un clic."
    },
    {
      "id": "choicepick-faq-2",
      "question": "Comment trier toute une liste dans un ordre aléatoire ?",
      "answer": "Passez en mode « Tout mélanger au hasard » : chaque option ressort exactement une fois numérotée du haut en bas."
    },
    {
      "id": "choicepick-faq-3",
      "question": "Le tirage est-il vraiment impartial ?",
      "answer": "Oui, via un mélange de Fisher-Yates alimenté par l’API Web Crypto du navigateur sans biais d’indice."
    },
    {
      "id": "choicepick-faq-4",
      "question": "Et si je relance jusqu’à aimer le tirage ?",
      "answer": "C’est que vous connaissez déjà votre envie : votre réaction au tout premier tirage révèle votre préférence."
    },
    {
      "id": "choicepick-faq-5",
      "question": "Une option répétée modifie-t-elle les chances ?",
      "answer": "Oui, elle dispose de deux parts dans le tirage. Passez par Supprimer les doublons avant si c’était accidentel."
    },
    {
      "id": "choicepick-faq-6",
      "question": "Combien d’options puis-je coller ?",
      "answer": "Jusqu’à 2000 options et 50 tirages d’un coup, uniquement en local dans votre navigateur sans sauvegarde."
    }
  ],
  "guide": {
    "title": "Trancher avec un sélecteur aléatoire",
    "description": "Tirer un gagnant ou ordonner toute une liste au hasard, éviter le piège des virgules sur une ligne et comprendre Fisher-Yates."
  },
  "ui": {
    "engine": {
      "separators": {
        "commas": "virgules",
        "semicolons": "points-virgules",
        "\"or\"": "« ou »",
        "pipes": "barres verticales"
      },
      "noteCompoundTpl": "C’est une seule option avec des {separator} à l’intérieur : il n’y a rien à départager ici.",
      "fixSplitTpl": "Séparer en {n} options",
      "errEmpty": "Ajoutez au moins une option, une par ligne.",
      "metaOptions": "Options",
      "metaOrder": "Ordre",
      "valAllShuffled": "tout mélangé",
      "metaEach": "Chaque option",
      "valRatioTpl": "1 sur {n}"
    }
  },
  "fields": {
    "options": {
      "label": "Options",
      "placeholder": "Une option par ligne",
      "help": "Une option par ligne. Lignes vides ignorées."
    },
    "mode": {
      "label": "Action",
      "options": {
        "pick": "Tirer un gagnant",
        "order": "Tout mélanger au hasard"
      }
    },
    "count": {
      "label": "Combien en tirer"
    }
  }
};
