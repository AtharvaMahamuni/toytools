import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "snake-case-converter",
  "name": "Convertisseur snake_case",
  "seoTitle": "Convertisseur snake_case en ligne Python & SQL",
  "description": "Convertissez vos textes et en-têtes en snake_case avec underscores dans votre navigateur pour Python, bases SQL et variables .env.",
  "tagline": "Identifiants snake_case locaux pour Python et SQL.",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Nommer des variables et fonctions en Python, Rust ou Ruby",
      "Transformer des colonnes Excel en champs SQL propres",
      "Préparer des constantes SCREAMING_SNAKE_CASE pour fichiers .env",
      "Convertir des payloads camelCase vers du code backend Python"
    ],
    "commonMistakes": [
      "Laisser des lettres accentuées dans des colonnes SQL strictement ASCII",
      "Alterner camelCase et snake_case dans le même fichier"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "Qu’est-ce que le snake_case ?",
      "answer": "Tout est écrit en minuscules avec des underscores entre les mots : \"user profile image\" devient \"user_profile_image\". C’est la norme en Python et SQL."
    },
    {
      "id": "snk-faq-2",
      "question": "Pourquoi Python et SQL préfèrent-ils le snake_case ?",
      "answer": "Il offre une lecture immédiate des noms longs et évite toute ambiguïté sur la casse en SQL."
    },
    {
      "id": "snk-faq-3",
      "question": "Qu’est-ce que SCREAMING_SNAKE_CASE ?",
      "answer": "Du snake_case entièrement en majuscules (MAX_RETRY_COUNT) pour les constantes et variables d’environnement."
    },
    {
      "id": "snk-faq-4",
      "question": "Comment gère-t-il tirets et camelCase ?",
      "answer": "Espaces, tirets et transitions majuscules séparent chaque mot : \"firstName\" et \"First Name\" donnent tous deux \"first_name\"."
    },
    {
      "id": "snk-faq-5",
      "question": "Comment convertir des en-têtes en colonnes SQL ?",
      "answer": "Collez un nom par ligne : \"Order Date\" devient \"order_date\" et \"Price (USD)\" devient \"price_usd\"."
    },
    {
      "id": "snk-faq-6",
      "question": "snake_case ou camelCase ?",
      "answer": "snake_case pour Python, Ruby, Rust et SQL ; camelCase pour JavaScript, TypeScript et Java selon les conventions standard."
    },
    {
      "id": "snk-faq-7",
      "question": "Pourquoi un chiffre est-il parfois isolé par un underscore ?",
      "answer": "Un chiffre après espace ou tiret (\"utf-8\") devient un segment séparé (\"utf_8\") alors que \"base64\" reste soudé."
    },
    {
      "id": "snk-faq-8",
      "question": "Comment créer un nom de variable .env ?",
      "answer": "Convertissez d’abord ici en snake_case puis passez en majuscules : les shells POSIX refusent les tirets."
    }
  ],
  "guide": {
    "title": "Convertir du texte en snake_case",
    "description": "Usages du snake_case en Python, SQL et .env, et différences face au camelCase."
  },
  "ui": {
    "placeholder": "Collez des libellés ou colonnes, un par ligne",
    "outputPlaceholder": "Le résultat en snake_case apparaît ici",
    "sampleText": "Date De Commande\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "Les accents sont conservés, ce que certaines bases SQL ou environnements ASCII n’acceptent pas.",
      "siblings": {
        "remove-accents": "Supprimer les accents"
      }
    }
  }
};
