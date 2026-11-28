import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "sentence-case-converter",
  "name": "Convertisseur Casse de Phrase",
  "seoTitle": "Convertir en Casse de Phrase en ligne",
  "description": "Corrigez les blocs tout en majuscules en appliquant une majuscule au seul début de chaque phrase, 100 % dans votre navigateur.",
  "tagline": "Majuscule en début de phrase sans quitter la page.",
  "knowledge": {
    "primaryConcepts": [
      "casse de phrase"
    ],
    "realWorldUseCases": [
      "Corriger un paragraphe saisi en VERROUILLAGE MAJUSCULE",
      "Uniformiser des libellés d’interface utilisateur et boutons",
      "Adoucir des titres anglais trop chargés en majuscules",
      "Préparer un brouillon avant relecture des noms propres"
    ],
    "commonMistakes": [
      "Penser que les noms propres restent en majuscule automatiquement",
      "Coller des titres sans ponctuation finale (seule la 1re lettre monte)"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "Qu’est-ce que la casse de phrase ?",
      "answer": "Elle passe tout le texte en minuscules puis met une majuscule uniquement au début de chaque phrase : \"bonjour. ça va.\" devient \"Bonjour. Ça va.\"."
    },
    {
      "id": "sc-faq-2",
      "question": "Comment l’outil repère-t-il les phrases ?",
      "answer": "Il capitalise le tout premier caractère et toute lettre suivant un point, point d’exclamation ou point d’interrogation suivi d’espace."
    },
    {
      "id": "sc-faq-3",
      "question": "Pourquoi l’adopter pour les textes d’interface ?",
      "answer": "Elle se lit plus naturellement, facilite le repérage visuel et vieillit mieux en traduction que la casse de titre anglaise."
    },
    {
      "id": "sc-faq-4",
      "question": "Quelle différence avec tout mettre en minuscules ?",
      "answer": "Les minuscules aplatissent tout (\"urgent.\"), alors que la casse de phrase rétablit la ponctuation lisible (\"Urgent.\")."
    },
    {
      "id": "sc-faq-5",
      "question": "Faut-il rétablir les noms propres ensuite ?",
      "answer": "Oui : l’algorithme ne possède pas de dictionnaire de personnes ou marques. Considérez sa sortie comme un premier nettoyage rapide."
    },
    {
      "id": "sc-faq-6",
      "question": "Pourquoi une marque a-t-elle perdu sa majuscule ?",
      "answer": "L’outil abaisse d’abord toute la chaîne avant d’élever le premier mot des phrases. Rétablissez ensuite noms propres et sigles."
    },
    {
      "id": "sc-faq-7",
      "question": "Pourquoi un mot après \"Dr.\" ou \"etc.\" prend-il une majuscule ?",
      "answer": "Tout point suivi d’espace est vu comme fin de phrase. Corrigez les abréviations courantes après conversion."
    },
    {
      "id": "sc-faq-8",
      "question": "Est-ce préférable au Title Case pour un paragraphe ?",
      "answer": "Sans hésitation oui pour le corps de texte, les boutons et les sous-titres."
    }
  ],
  "guide": {
    "title": "Passer un texte en casse de phrase",
    "description": "Fonctionnement de la casse de phrase pour interfaces et rédaction, et limite face aux noms propres."
  },
  "ui": {
    "placeholder": "Collez un texte en MAJUSCULES ou mal formaté",
    "outputPlaceholder": "Le texte corrigé par phrase apparaît ici",
    "sampleText": "ATTENTION : LE COLIS EST PARTI. VÉRIFIEZ VOS MAILS ! merci beaucoup.",
    "handoff": {
      "msg": "Aucune ponctuation finale (. ! ?) détectée : seule la toute première lettre a pris une majuscule.",
      "siblings": {
        "title-case-converter": "Casse de Titre"
      }
    }
  }
};
