import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON vers JSON Schema",
  "seoTitle": "Générateur JSON Schema depuis un Exemple JSON",
  "description": "Générez une ébauche de JSON Schema à partir des types d'un exemple JSON. Ne marque aucun champ requis et reste dans votre navigateur.",
  "tagline": "Types extraits de l'exemple, sans deviner de champs requis.",
  "craft": {
    "solves": "JSON.parse indique une position difficile à compter lorsqu'une virgule traînante ou un guillemet typographique casse l'analyse."
  },
  "citation": {
    "problem": "Génère une ébauche de schéma depuis un exemple JSON localement sans téléversement.",
    "nonGoal": "décider qu'un champ est requis ou envoyer les données à une IA."
  },
  "guide": {
    "title": "Ce qu'un exemple JSON révèle pour un schéma",
    "description": "Ébaucher un JSON Schema à partir d'un exemple sans inférer required ni formats sémantiques, entièrement dans le navigateur."
  },
  "ui": {
    "displayName": "JSON vers JSON Schema",
    "inputLabel": "Entrée JSON",
    "placeholder": "Collez un exemple JSON ici",
    "moreAboutHeading": "Fonctionnement de JSON vers JSON Schema",
    "insight": "Le schéma consigne les types JSON vus dans l'exemple. Une chaîne reste string : l'outil ne suppose ni nom, ni e-mail, ni champ requis.",
    "technical": [
      {
        "term": "Entrée",
        "detail": "Une valeur JSON"
      },
      {
        "term": "Types",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "Non inféré",
        "detail": "required, format, enum ou additionalProperties"
      },
      {
        "term": "Tableau vide",
        "detail": "type array, sans schéma items"
      }
    ]
  },
  "knowledge": {
    "summary": "Génère un JSON Schema d'après les types d'un exemple sans champs requis inventés ni formats devinés.",
    "useCases": [
      "Ébaucher rapidement un schéma depuis une réponse d'API.",
      "Visualiser la structure d'un JSON minifié avant validation.",
      "Confirmer les types exacts d'un objet exemple."
    ],
    "mistakes": [
      "Prendre cette ébauche pour un contrat définitif.",
      "Attendre un format email ou nom propre depuis une simple chaîne.",
      "Croire qu'une clé présente devient required."
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "Qu'infère JSON vers JSON Schema ?",
      "answer": "Les types présents : texte en string, entier en integer, décimal en number, booléen en boolean. Un tableau vide reste sans schéma items."
    },
    {
      "id": "jts-faq-2",
      "question": "Un champ \"name\" sera-t-il typé comme nom de personne ?",
      "answer": "Non. \"Atharva\" indique seulement le type string, sans format, enum ni description."
    },
    {
      "id": "jts-faq-3",
      "question": "Les champs sont-ils marqués requis ?",
      "answer": "Non. Un seul exemple ne prouve pas qu'une propriété est toujours obligatoire."
    },
    {
      "id": "jts-faq-4",
      "question": "Mon JSON est-il envoyé à un serveur ou une IA ?",
      "answer": "Non. Tout est construit localement dans votre navigateur sans modèle d'IA."
    }
  ]
};
