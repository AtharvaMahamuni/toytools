import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "remove-emoji",
  "name": "Supprimer les Emojis",
  "seoTitle": "Supprimer les emojis d’un texte en ligne",
  "description": "Retirez tous les emojis, drapeaux, variantes de peau et jonctions Unicode invisibles dans votre navigateur sans toucher aux accents.",
  "tagline": "Efface emojis et débris invisibles tout en gardant vos mots.",
  "knowledge": {
    "primaryConcepts": [
      "suppression d’emojis (Unicode)"
    ],
    "realWorldUseCases": [
      "Nettoyer des avis clients ou chats avant insertion en base SQL",
      "Préparer un texte formel destiné à l’impression ou PDF",
      "Éliminer les sélecteurs et caractères ZWJ invisibles dans les CSV",
      "Alléger le texte avant analyse lexicale ou comptage"
    ],
    "commonMistakes": [
      "Filtrer tout le non-ASCII et détruire ainsi les lettres accentuées",
      "Oublier de resserrer les doubles espaces autour d’anciens emojis"
    ]
  },
  "faqs": [
    {
      "id": "re-faq-1",
      "question": "Que supprime exactement cet outil ?",
      "answer": "Tous les emojis (visages, objets, drapeaux, variantes de peau, séquences familiales) ainsi que leurs caractères de contrôle invisibles."
    },
    {
      "id": "re-faq-2",
      "question": "Pourquoi supprimer un emoji est-il plus complexe qu’un caractère ?",
      "answer": "Un emoji composé peut contenir jusqu’à sept points de code reliés par des jonctions ZWJ invisibles qui laissent sinon des scories cachées."
    },
    {
      "id": "re-faq-3",
      "question": "Les symboles comme © ou ™ sont-ils retirés ?",
      "answer": "Non : les symboles typographiques standards restent en place sauf s’ils portent un sélecteur de variante emoji explicite."
    },
    {
      "id": "re-faq-4",
      "question": "Les lettres accentuées ou autres alphabets sont-ils touchés ?",
      "answer": "Non : accents français, cyrillique, japonais ou arabe passent intacts. Utilisez Supprimer les accents à part si besoin."
    },
    {
      "id": "re-faq-5",
      "question": "Que deviennent les emojis de touches comme 1️⃣ ?",
      "answer": "Le chiffre survit intact : seuls les marqueurs de cadre invisible sont retirés afin de ne pas perdre le nombre."
    },
    {
      "id": "re-faq-6",
      "question": "Pourquoi retirer les emojis d’un texte ?",
      "answer": "Compatibilité avec d’anciennes bases de données, documents officiels, déduplication stricte et préparation à l’analyse textuelle."
    },
    {
      "id": "re-faq-7",
      "question": "Reste-t-il des espaces doubles là où étaient les emojis ?",
      "answer": "L’outil ne retire que l’emoji lui-même ; passez par Espaces en trop si vous souhaitez fusionner d’éventuels espaces voisins."
    },
    {
      "id": "re-faq-8",
      "question": "Mon texte est-il envoyé à un serveur ?",
      "answer": "Non. Le nettoyage Unicode tourne intégralement sur votre appareil et fonctionne même hors connexion."
    }
  ],
  "guide": {
    "title": "Comment supprimer les emojis d’un texte",
    "description": "Pourquoi les emojis ZWJ et drapeaux laissent des traces invisibles et comment les retirer sans abîmer les accents."
  },
  "ui": {
    "placeholder": "Collez messages, avis ou textes contenant des emojis",
    "outputPlaceholder": "Le texte nettoyé sans emojis s’affiche ici",
    "sampleText": "Super lancement 🚀🎉 ! Un café ☕ pour l’équipe 👩‍💻👨‍💻 - édition #1.",
    "handoff": {
      "msg": "Aucun emoji ici : les caractères non-ASCII présents sont des lettres accentuées, pas des pictogrammes.",
      "siblings": {
        "remove-accents": "Supprimer les Accents"
      }
    }
  }
};
