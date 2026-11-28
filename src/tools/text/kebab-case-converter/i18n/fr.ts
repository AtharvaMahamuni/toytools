import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "kebab-case-converter",
  "name": "Convertisseur kebab-case",
  "seoTitle": "Convertisseur kebab-case en ligne CSS & URL",
  "description": "Transformez tout texte en kebab-case (minuscules et tirets) pour classes CSS, attributs HTML, fichiers et URLs dans votre navigateur.",
  "tagline": "Mots en minuscules reliés par des tirets.",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "Générer des classes CSS et attributs data-* HTML normalisés",
      "Nommer des fichiers, dossiers et options en ligne de commande",
      "Nettoyer d’anciens identifiants camelCase ou snake_case en tirets",
      "Corriger les doubles tirets dans des chaînes mal formatées"
    ],
    "commonMistakes": [
      "Tenter d’utiliser kebab-case pour des variables JS ou Python",
      "Confondre avec Slugify qui retire aussi les accents"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "Qu’est-ce que le kebab-case ?",
      "answer": "C’est une casse tout en minuscules reliant chaque mot par un tiret simple : \"User Profile Image\" donne \"user-profile-image\"."
    },
    {
      "id": "kbb-faq-2",
      "question": "Pourquoi l’utiliser pour les URLs ?",
      "answer": "Les moteurs de recherche lisent le tiret comme séparateur de mots et les minuscules évitent les doublons d’URL."
    },
    {
      "id": "kbb-faq-3",
      "question": "Peut-on l’utiliser dans des variables de code ?",
      "answer": "Non dans la majorité des langages car le tiret équivaut à une soustraction. Préférez camelCase ou snake_case."
    },
    {
      "id": "kbb-faq-4",
      "question": "Comment gère-t-il ponctuation et majuscules ?",
      "answer": "Espaces, underscores et sauts camelCase deviennent des coupures propres ligne par ligne sans ponctuation résiduelle."
    },
    {
      "id": "kbb-faq-5",
      "question": "Différence avec le générateur de slug ?",
      "answer": "kebab-case conserve les accents (\"Café Menu\" -> \"café-menu\") alors qu’un slugifier SEO plie tout en ASCII pur."
    },
    {
      "id": "kbb-faq-6",
      "question": "Convient-il aux sélecteurs CSS ?",
      "answer": "Oui : \"Primary Button Large\" donne \"primary-button-large\". Vérifiez simplement qu’une classe ne démarre pas par un chiffre."
    },
    {
      "id": "kbb-faq-7",
      "question": "Pourquoi reste-t-il des lettres accentuées ?",
      "answer": "CSS, attributs HTML et systèmes de fichiers modernes acceptent l’Unicode. Retirez les accents séparément si vous voulez de l’ASCII pur."
    },
    {
      "id": "kbb-faq-8",
      "question": "Peut-il produire des tirets consécutifs ?",
      "answer": "Jamais : toute suite de séparateurs ou symboles est fusionnée en un tiret unique."
    }
  ],
  "guide": {
    "title": "Convertir du texte en kebab-case",
    "description": "Tout savoir sur le kebab-case en CSS, HTML et noms de fichiers, et ses limites en programmation."
  },
  "ui": {
    "placeholder": "Collez vos termes ou classes CSS, un par ligne",
    "outputPlaceholder": "Le résultat en kebab-case apparaît ici",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "Les lettres accentuées sont conservées, alors que les identifiants ou URLs ASCII les refusent souvent.",
      "siblings": {
        "remove-accents": "Supprimer les accents"
      }
    }
  }
};
