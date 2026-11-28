import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "sentence-counter",
  "name": "Compteur de Phrases",
  "seoTitle": "Compter les Phrases en Ligne Gratuit",
  "description": "Comptez phrases, mots, paragraphes et longueur moyenne par phrase localement dans votre navigateur selon la ponctuation finale.",
  "tagline": "Mesure le nombre de phrases et la longueur moyenne.",
  "knowledge": {
    "primaryConcepts": [
      "compteur de phrases"
    ],
    "realWorldUseCases": [
      "Contrôler le rythme et la longueur moyenne des phrases sur le web",
      "Préparer les paramètres des indices de lisibilité (Flesch)",
      "Repérer les phrases trop longues dépassant 30 mots",
      "Compter sans jamais envoyer un manuscrit confidentiel en ligne"
    ],
    "commonMistakes": [
      "Laisser des abréviations avec point (Dr., etc.) gonfler le total sans vérification",
      "Confondre nombre de phrases et nombre de paragraphes"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "Comment fonctionne un compteur de phrases ?",
      "answer": "Il détecte les signes de ponctuation finale (., !, ?) suivis d’un espace ou de la fin de texte, puis calcule la moyenne de mots par phrase."
    },
    {
      "id": "sc-faq-2",
      "question": "Qu’est-ce qui est compté comme une phrase ?",
      "answer": "Toute séquence terminée par point, point d’exclamation ou d’interrogation (les paires comme ?! comptent pour un seul arrêt)."
    },
    {
      "id": "sc-faq-3",
      "question": "Comment les abréviations influent-elles sur le résultat ?",
      "answer": "Les points d’abréviation (Dr., etc.) peuvent être comptés comme fins de phrase ; relisez le total si le texte en contient beaucoup."
    },
    {
      "id": "sc-faq-4",
      "question": "Quelle est une bonne longueur moyenne de phrase ?",
      "answer": "Pour le web 12 à 18 mots, en rédaction générale 15 à 20, et en universitaire 20 à 25. L’alternance entre court et long reste l’idéal."
    },
    {
      "id": "sc-faq-5",
      "question": "Combien de phrases doit contenir un paragraphe ?",
      "answer": "Comptez en moyenne 3 à 5 phrases sur le web, ou changez de paragraphe dès qu’une nouvelle idée démarre."
    },
    {
      "id": "sc-faq-6",
      "question": "Cet indicateur sert-il à mesurer la lisibilité ?",
      "answer": "Oui, la longueur moyenne en mots sert directement aux scores classiques de lisibilité comme l’indice de Flesch."
    },
    {
      "id": "sc-faq-7",
      "question": "Mon texte est-il téléversé sur un serveur ?",
      "answer": "Non. Toute la détection est exécutée localement en JavaScript sans création de compte."
    },
    {
      "id": "sc-faq-8",
      "question": "Mes manuscrits restent-ils privés ?",
      "answer": "Oui : tout reste exclusivement dans la mémoire locale de votre onglet jusqu’à sa fermeture."
    },
    {
      "id": "sc-faq-9",
      "question": "Le compteur utilise-t-il de l’IA ?",
      "answer": "Non. Le calcul est purement déterministe à partir de la ponctuation sans appel à aucun modèle externe."
    }
  ],
  "guide": {
    "title": "Compteur de phrases : fonctionnement et longueurs",
    "description": "Détection par ponctuation finale, moyennes de mots recommandées et impact des abréviations sur le décompte."
  },
  "ui": {
    "emptyMessage": "Collez ou tapez votre texte pour compter les phrases.",
    "sampleText": "Le renard brun sauta par-dessus la haie. Une douce brise soufflait sur le jardin. Entendez-vous les oiseaux ? La soirée approchait.",
    "statSentences": "Phrases",
    "statWords": "Mots",
    "statParagraphs": "Paragraphes",
    "statAvgSentence": "Mots / phrase",
    "engine": {
      "sentenceAbbrevOneTpl": "{n} abréviation avec point risque d’être comptée comme fin de phrase",
      "sentenceAbbrevManyTpl": "{n} abréviations avec point risquent d’être comptées comme fins de phrase"
    }
  }
};
