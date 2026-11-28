import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "remove-blank-lines",
  "name": "Supprimer les Lignes Vides",
  "seoTitle": "Supprimer les lignes vides en ligne",
  "description": "Supprimez instantanément les lignes vides ou contenant uniquement des espaces dans votre navigateur en gardant vos lignes intactes.",
  "tagline": "Élimine les lignes blanches ligne par ligne.",
  "knowledge": {
    "primaryConcepts": [
      "suppression de lignes vides"
    ],
    "realWorldUseCases": [
      "Compacter des listes copiées avec espacements superflus",
      "Préparer des fichiers CSV ou journaux avant import",
      "Supprimer les fausses lignes vides remplies d’espaces ou de tabulations",
      "Alléger rapidement des extraits de configuration"
    ],
    "commonMistakes": [
      "Croire que cela fusionne tout le texte sur une seule ligne",
      "L’appliquer sur du code Markdown où la ligne vide sépare les paragraphes"
    ]
  },
  "faqs": [
    {
      "id": "rbl-faq-1",
      "question": "Qu’est-ce qu’une ligne vide ?",
      "answer": "Toute ligne ne contenant aucun caractère ou uniquement des espaces et tabulations. Chaque ligne avec du texte est conservée."
    },
    {
      "id": "rbl-faq-2",
      "question": "Pourquoi supprimer les lignes vides ?",
      "answer": "Pour condenser des listes aérées, nettoyer du code et préparer des exports où des lignes vides provoquent des erreurs d’import."
    },
    {
      "id": "rbl-faq-3",
      "question": "Supprime-t-il aussi les doublons ou espaces doubles ?",
      "answer": "Non, uniquement les lignes blanches. Passez par les outils dédiés aux doublons ou aux espaces en trop pour cela."
    },
    {
      "id": "rbl-faq-4",
      "question": "Va-t-il fusionner toutes mes lignes ensemble ?",
      "answer": "Non : toutes les lignes utiles restent chacune sur leur ligne dans l’ordre d’origine."
    },
    {
      "id": "rbl-faq-5",
      "question": "Pourquoi supprime-t-il une ligne avec juste un espace ?",
      "answer": "L’outil inspecte chaque ligne après rognage pour ne pas laisser passer de lignes blanches remplies de caractères invisibles."
    },
    {
      "id": "rbl-faq-6",
      "question": "Est-ce risqué pour le Markdown ?",
      "answer": "En Markdown la ligne vide sert de séparateur structurel de paragraphe ; utilisez cet outil plutôt sur des listes et données brutes."
    },
    {
      "id": "rbl-faq-7",
      "question": "Pourquoi mes sauts volontaires ont-ils disparu ?",
      "answer": "Impossible de deviner votre mise en page : toutes les lignes vides sont traitées identiquement. Nettoyez bloc par bloc si besoin."
    }
  ],
  "guide": {
    "title": "Supprimer les lignes vides et normaliser les espaces",
    "description": "Effacer les lignes blanches tout en gardant chaque item séparé, ou tout compacter en une seule ligne."
  },
  "ui": {
    "placeholder": "Collez une liste ou texte contenant des lignes vides",
    "outputPlaceholder": "Les lignes conservées s’afficheront ici",
    "sampleText": "Élément un\n\n   \nÉlément deux\n\t\nÉlément trois",
    "handoff": {
      "msgTpl": "Aucune ligne vide à retirer : ces {n} lignes contiennent déjà du texte.",
      "siblings": {
        "remove-line-breaks": "Supprimer Sauts de Ligne"
      }
    }
  }
};
