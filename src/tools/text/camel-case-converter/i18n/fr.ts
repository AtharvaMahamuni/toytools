import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "camel-case-converter",
  "name": "Convertisseur camelCase",
  "seoTitle": "Convertisseur camelCase en ligne",
  "description": "Convertissez vos phrases et listes en identifiants camelCase pour variables JavaScript, Java et clés JSON directement dans le navigateur.",
  "tagline": "Identifiants camelCase propres et rapides en local.",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "Nommer des variables et fonctions JavaScript, TypeScript ou Java",
      "Créer des clés d’objets JSON à partir de libellés humains",
      "Transformer des en-têtes de tableau en noms de champs",
      "Convertir toute une liste de propriétés d’un seul coup"
    ],
    "commonMistakes": [
      "Mettre une majuscule au début (ce qui donne du PascalCase)",
      "Laisser des lettres accentuées si l’outil attend de l’ASCII pur"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "Qu’est-ce que le camelCase ?",
      "answer": "Le camelCase colle les mots sans séparateur avec la première lettre en minuscule et une majuscule sur chaque mot suivant : \"user profile image\" devient \"userProfileImage\"."
    },
    {
      "id": "cml-faq-2",
      "question": "Différence entre camelCase et PascalCase ?",
      "answer": "En camelCase la toute première lettre est minuscule (\"myValue\"), alors qu’en PascalCase chaque mot prend une majuscule (\"MyValue\")."
    },
    {
      "id": "cml-faq-3",
      "question": "Comment les mots sont-ils découpés ?",
      "answer": "Espaces, tirets, underscores, ponctuation et transitions camelCase existantes servent de coupures : \"first-name\" et \"First Name\" donnent \"firstName\"."
    },
    {
      "id": "cml-faq-4",
      "question": "Que fait l’outil avec plusieurs lignes ?",
      "answer": "Chaque ligne est convertie indépendamment pour produire une liste complète d’identifiants en conservant les sauts vides."
    },
    {
      "id": "cml-faq-5",
      "question": "Où utilise-t-on le camelCase ?",
      "answer": "Pour les variables, méthodes et propriétés JSON en JavaScript, TypeScript, Java, Kotlin et Swift (Python et SQL privilégient snake_case)."
    },
    {
      "id": "cml-faq-6",
      "question": "Comment créer une clé JSON depuis une phrase ?",
      "answer": "Collez les libellés ligne par ligne et copiez la sortie : \"date of birth\" devient \"dateOfBirth\"."
    },
    {
      "id": "cml-faq-7",
      "question": "Faut-il écrire userId ou userID ?",
      "answer": "Les guides Google TypeScript et Java recommandent userId, htmlParser et apiUrl. C’est la règle appliquée automatiquement ici."
    },
    {
      "id": "cml-faq-8",
      "question": "Pourquoi les chiffres découpent-ils le mot ?",
      "answer": "Les chiffres restent liés au mot précédent, mais une majuscule après chiffre ouvre un mot (\"top 10 list\" -> \"top10List\"). Évitez de commencer un identifiant JS par un chiffre."
    },
    {
      "id": "cml-faq-9",
      "question": "Pourquoi HTML devient-il Html ?",
      "answer": "Chaque segment passe en minuscules puis reçoit une majuscule initiale (\"parse HTML\" -> \"parseHtml\"). Ajoutez un espace pour découper un sigle collé."
    }
  ],
  "guide": {
    "title": "Convertir du texte en camelCase",
    "description": "Définition du camelCase, différence avec PascalCase et règles de formatage pour code et API JSON."
  },
  "ui": {
    "placeholder": "Collez des phrases ou libellés, un par ligne",
    "outputPlaceholder": "Le résultat en camelCase s’affiche ici",
    "sampleText": "nom complet client\ncode_postal_facture\nDate De Création",
    "handoff": {
      "msg": "Les lettres accentuées restent intactes, alors que certains langages exigent de l’ASCII pur.",
      "siblings": {
        "remove-accents": "Supprimer les accents"
      }
    }
  }
};
