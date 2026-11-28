import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "trim-text",
  "name": "Rogner les Espaces",
  "seoTitle": "Supprimer les espaces en début et fin de ligne",
  "description": "Supprimez espaces et tabulations au début et à la fin de chaque ligne dans votre navigateur sans toucher aux espacements internes.",
  "tagline": "Nettoie les marges de chaque ligne localement.",
  "knowledge": {
    "primaryConcepts": [
      "rognage d’espaces (trim)"
    ],
    "realWorldUseCases": [
      "Retirer l’indentation d’un bloc de code copié",
      "Éliminer les espaces de fin invisibles avant import CSV ou Excel",
      "Nettoyer des codes promo ou identifiants copiés avec marge",
      "Éviter les erreurs de correspondance stricte dans les formules"
    ],
    "commonMistakes": [
      "Attendre que les doubles espaces au milieu des mots soient fusionnés",
      "Penser que les lignes vides seront supprimées"
    ]
  },
  "faqs": [
    {
      "id": "trm-faq-1",
      "question": "Que fait Rogner les Espaces ?",
      "answer": "Il retire les espaces et tabulations au début et à la fin de chaque ligne tout en laissant intact l’espacement interne entre les mots."
    },
    {
      "id": "trm-faq-2",
      "question": "Pourquoi les espaces finaux posent-ils problème ?",
      "answer": "Invisibles à l’œil nu, ils cassent les comparaisons exactes, décalent les imports tableur et déclenchent des alertes de linter."
    },
    {
      "id": "trm-faq-3",
      "question": "Réduit-il aussi les doubles espaces au milieu ?",
      "answer": "Non : il ne traite que les bords. Pour compacter l’intérieur d’une ligne, utilisez Supprimer les espaces en trop."
    },
    {
      "id": "trm-faq-4",
      "question": "Supprime-t-il les lignes vides ?",
      "answer": "Une ligne qui ne contenait que des espaces devient vide mais reste présente. Passez ensuite par Supprimer les lignes vides."
    },
    {
      "id": "trm-faq-5",
      "question": "Comment retirer l’indentation d’un extrait de code ?",
      "answer": "Collez le code : chaque ligne perd ses espaces de gauche en une seule passe tout en conservant le code."
    },
    {
      "id": "trm-faq-6",
      "question": "Différence avec SUPPRESPACE d’Excel ?",
      "answer": "SUPPRESPACE d’Excel réduit aussi les doubles espaces centraux ; ici seuls les bords de ligne sont rognés."
    },
    {
      "id": "trm-faq-7",
      "question": "Travaille-t-il ligne par ligne ou sur tout le bloc ?",
      "answer": "Ligne par ligne indépendamment, contrairement à un simple appel JavaScript String.trim() global."
    },
    {
      "id": "trm-faq-8",
      "question": "Pourquoi reste-t-il des espaces entre certains mots ?",
      "answer": "Pour préserver volontairement l’alignement interne ou des colonnes tabulées lorsque seuls les bords gênent."
    },
    {
      "id": "trm-faq-9",
      "question": "Pourquoi les lignes blanches restent-elles en place ?",
      "answer": "Le rognage ne modifie jamais le nombre de sauts de ligne ; supprimez-les dans l’outil dédié si besoin."
    }
  ],
  "guide": {
    "title": "Supprimer les espaces en début et fin de ligne",
    "description": "Nettoyer les marges de lignes sans altérer l’intérieur des phrases, et comparaison avec Excel SUPPRESPACE."
  },
  "ui": {
    "placeholder": "Collez des lignes avec indentation ou espaces superflus",
    "outputPlaceholder": "Les lignes rognées apparaissent ici",
    "sampleText": "   première ligne   \n\t  deuxième ligne  \t\n   total  =  42   ",
    "handoff": {
      "msgTpl": "Les bords sont propres, mais {n} espaces doubles restent à l’intérieur des lignes.",
      "siblings": {
        "remove-extra-spaces": "Espaces en Trop"
      }
    }
  }
};
