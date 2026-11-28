import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "remove-accents",
  "name": "Supprimer les Accents",
  "seoTitle": "Supprimer les accents d’un texte en ligne",
  "description": "Retirez accents, cédilles et trémas par décomposition Unicode NFD dans votre navigateur tout en conservant majuscules et ponctuation.",
  "tagline": "Supprime les signes diacritiques tout en gardant la casse.",
  "knowledge": {
    "primaryConcepts": [
      "suppression des accents (NFD)"
    ],
    "realWorldUseCases": [
      "Nettoyer des listes de noms avant un import CSV strictement ASCII",
      "Normaliser des chaînes pour moteurs de recherche ou anciens SGBD",
      "Ôter les accents d’un titre en gardant espaces et majuscules",
      "Associer à camelCase ou kebab-case pour des identifiants ASCII"
    ],
    "commonMistakes": [
      "Attendre une conversion de ß, ø ou æ",
      "Confondre avec le générateur de slug qui passe tout en minuscules avec tirets"
    ]
  },
  "faqs": [
    {
      "id": "remove-accents-faq-1",
      "question": "Que fait Supprimer les Accents ?",
      "answer": "Il retire les signes diacritiques (\"café\" -> \"cafe\", \"naïve\" -> \"naive\") en laissant majuscules, espaces et ponctuation intacts."
    },
    {
      "id": "remove-accents-faq-2",
      "question": "Comment fonctionne l’outil ?",
      "answer": "Il applique une décomposition Unicode NFD séparant la lettre de base de sa marque combinée (U+0300 à U+036F), puis supprime cette marque."
    },
    {
      "id": "remove-accents-faq-3",
      "question": "Modifie-t-il des lettres comme ß ou ø ?",
      "answer": "Non : ces lettres autonomes ne résultent pas d’une lettre de base plus un accent combinable et restent inchangées."
    },
    {
      "id": "remove-accents-faq-4",
      "question": "Dans quels cas a-t-on besoin d’ASCII pur ?",
      "answer": "Anciennes bases de données, noms de fichiers stricts, systèmes d’import hérités ou recherches sans accents."
    },
    {
      "id": "remove-accents-faq-5",
      "question": "Qu’est-ce que la normalisation Unicode NFD ?",
      "answer": "Une norme qui décompose par exemple \"é\" en \"e\" suivi d’un accent aigu combinant (U+0301)."
    },
    {
      "id": "remove-accents-faq-6",
      "question": "Comment nettoyer un export CSV avant import ?",
      "answer": "Collez les valeurs ici et copiez le résultat : virgules, guillemets et majuscules du CSV sont intégralement préservés."
    },
    {
      "id": "remove-accents-faq-7",
      "question": "Différence entre retirer les accents et slugifier ?",
      "answer": "Retirer les accents garde casse et espaces (\"Crème Brûlée!\" -> \"Creme Brulee!\"), là où Slugify produit \"creme-brulee\"."
    },
    {
      "id": "remove-accents-faq-8",
      "question": "Pourquoi ø, ß ou æ n’ont-ils pas changé ?",
      "answer": "Parce qu’ils ne se décomposent pas en caractère de base + diacritique dans la plage U+0300-U+036F."
    }
  ],
  "guide": {
    "title": "Supprimer les accents d’un texte",
    "description": "Comprendre la normalisation Unicode NFD, les exceptions comme ß/ø/æ et la différence avec Slugify."
  },
  "ui": {
    "placeholder": "Collez du texte avec accents, cédilles ou trémas",
    "outputPlaceholder": "Le texte sans accents s’affiche ici",
    "sampleText": "José García, Crème brûlée, São Paulo, naïve résumé",
    "handoff": {
      "msg": "Aucun accent décomposable trouvé : les autres caractères non-ASCII sont restés tels quels.",
      "siblings": {
        "remove-emoji": "Supprimer les Emojis"
      }
    }
  }
};
