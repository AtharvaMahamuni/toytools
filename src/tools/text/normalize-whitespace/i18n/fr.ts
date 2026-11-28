import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "normalize-whitespace",
  "name": "Normaliser les Espaces",
  "seoTitle": "Normaliser espaces et sauts de ligne en ligne",
  "description": "Remplacez tout mélange d’espaces, tabulations et sauts de ligne par un espace unique dans votre navigateur sans envoi serveur.",
  "tagline": "Uniformise espaces, tabs et sauts sur une ligne.",
  "knowledge": {
    "primaryConcepts": [
      "normalisation d’espacement"
    ],
    "realWorldUseCases": [
      "Mettre une adresse multiligne dans une seule cellule CSV",
      "Nettoyer espaces insécables et tabulations avant indexation",
      "Uniformiser des chaînes copiées depuis le web ou des formulaires",
      "Préparer un paramètre URL ou requête sur une seule ligne"
    ],
    "commonMistakes": [
      "L’utiliser tout en voulant préserver les paragraphes",
      "Y coller un tableau tabulé entier en pensant garder les colonnes"
    ]
  },
  "faqs": [
    {
      "id": "nw-faq-1",
      "question": "Que fait la normalisation des espaces ?",
      "answer": "Elle remplace toute séquence d’espaces, tabulations et retours à la ligne par un seul espace puis rogne les extrémités."
    },
    {
      "id": "nw-faq-2",
      "question": "Différence avec Supprimer les espaces en trop ?",
      "answer": "L’outil espaces en trop garde vos sauts de ligne ; la normalisation aplatit tout en une ligne unique."
    },
    {
      "id": "nw-faq-3",
      "question": "Quand l’utiliser ?",
      "answer": "Pour convertir un texte collé sur plusieurs lignes en valeur propre pour un champ CSV, champ de recherche ou base de données."
    },
    {
      "id": "nw-faq-4",
      "question": "Est-ce que cela conserve mes paragraphes ?",
      "answer": "Non. Tout devient une seule ligne ; passez par Rogner ou Espaces en trop pour conserver la structure."
    },
    {
      "id": "nw-faq-5",
      "question": "Qu’est-ce que normaliser les blancs ?",
      "answer": "Ramener toute combinaison irrégulière d’espaces, tabs ou sauts de ligne à un espacement unique et prévisible."
    },
    {
      "id": "nw-faq-6",
      "question": "Quels caractères sont concernés ?",
      "answer": "Espaces simples, tabulations, retours chariot et espaces Unicode comme l’espace insécable (NBSP)."
    },
    {
      "id": "nw-faq-7",
      "question": "Comment uniformiser avant un script d’analyse ?",
      "answer": "Passez la chaîne ici pour ne laisser que des espaces simples entre jetons, mais évitez d’y passer un tableau entier."
    },
    {
      "id": "nw-faq-8",
      "question": "Différence avec un simple trim ?",
      "answer": "Le trim n’efface que les bords extérieurs, tandis que la normalisation traite aussi tous les blancs intérieurs."
    },
    {
      "id": "nw-faq-9",
      "question": "Est-ce sûr pour des données privées ?",
      "answer": "Oui, tout s’exécute localement en JavaScript sans quitter votre appareil."
    },
    {
      "id": "nw-faq-10",
      "question": "Que devient une adresse sur plusieurs lignes ?",
      "answer": "Elle se rassemble proprement sur une ligne unique prête pour un champ d’adresse ou un export CSV."
    }
  ],
  "ui": {
    "placeholder": "Collez du texte désordonné avec tabs ou sauts de ligne",
    "outputPlaceholder": "La ligne unique normalisée apparaît ici",
    "sampleText": "  12   Rue de Rivoli  \n\t Paris\n\n  75001   ",
    "handoff": {
      "msgTpl": "Cela a également converti {n} sauts de ligne en espaces.",
      "siblings": {
        "remove-extra-spaces": "Espaces en Trop"
      }
    }
  }
};
