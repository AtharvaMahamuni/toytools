import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "paragraph-counter",
  "name": "Compteur de Paragraphes",
  "seoTitle": "Compter les Paragraphes en Ligne",
  "description": "Comptez paragraphes, phrases, mots et lignes séparés par lignes vides dans votre navigateur pour structurer essais et articles web.",
  "tagline": "Compte les paragraphes séparés par des lignes vides.",
  "knowledge": {
    "primaryConcepts": [
      "compteur de paragraphes"
    ],
    "realWorldUseCases": [
      "Vérifier la structure d’une dissertation ou d’un essai",
      "Éviter les pavés compacts lors de la rédaction web mobile",
      "Contrôler qu’un copier-coller Word n’a pas fusionné de blocs",
      "Suivre la longueur moyenne en mots et phrases par bloc"
    ],
    "commonMistakes": [
      "Croire qu’un retour simple (Entrée 1 fois) crée un nouveau paragraphe",
      "Laisser un espace invisible sur la ligne séparatrice"
    ]
  },
  "faqs": [
    {
      "id": "pc-faq-1",
      "question": "Comment fonctionne le compteur de paragraphes ?",
      "answer": "Il découpe le texte aux lignes entièrement vides : chaque bloc continu sans ligne blanche compte pour un paragraphe."
    },
    {
      "id": "pc-faq-2",
      "question": "Qu’est-ce qui définit un paragraphe ?",
      "answer": "Un bloc de texte séparé des blocs adjacents par au moins une ligne blanche, convention standard sur le web."
    },
    {
      "id": "pc-faq-3",
      "question": "Combien de paragraphes pour un article ou essai ?",
      "answer": "Cinq paragraphes pour un essai classique ; sur le web, privilégiez des paragraphes courts de 2 à 4 phrases par idée."
    },
    {
      "id": "pc-faq-4",
      "question": "Quelle longueur idéale pour lire sur écran ?",
      "answer": "De 2 à 4 phrases et moins de 100 à 150 mots pour éviter les murs de texte fatigants sur mobile."
    },
    {
      "id": "pc-faq-5",
      "question": "Différence entre compter paragraphes et phrases ?",
      "answer": "Le compteur de phrases suit les ponctuations finales ; celui-ci mesure les regroupements visuels et structurels."
    },
    {
      "id": "pc-faq-6",
      "question": "Pourquoi compter ses paragraphes ?",
      "answer": "Vérifier l’équilibre structurel d’un long texte, respecter une consigne ou déceler une fusion accidentelle lors d’un collage."
    },
    {
      "id": "pc-faq-8",
      "question": "Qu’est-ce qui sépare deux paragraphes exactement ?",
      "answer": "Une ligne ne contenant absolument aucun caractère. Un seul espace ou tabulation sur cette ligne fusionne les deux blocs en un seul."
    },
    {
      "id": "pc-faq-9",
      "question": "Différence entre paragraphe et section ?",
      "answer": "Une section regroupe plusieurs paragraphes sous un intertitre (un titre isolé entre deux lignes blanches comptera aussi comme 1 bloc)."
    },
    {
      "id": "pc-faq-10",
      "question": "Les puces d’une liste comptent-elles séparément ?",
      "answer": "Uniquement s’il y a une ligne vide entre chaque puce ; cinq lignes collées comptent comme 1 seul bloc."
    },
    {
      "id": "pc-faq-11",
      "question": "Pourquoi le total a-t-il changé en collant depuis Word ?",
      "answer": "Word convertit souvent ses marques de paragraphe en retours simples sans ligne blanche, regroupant plusieurs paragraphes en un seul."
    },
    {
      "id": "pc-faq-7",
      "question": "Mon texte est-il envoyé sur un serveur ?",
      "answer": "Non, toute l’analyse fonctionne localement dans votre navigateur, gratuitement et sans compte."
    }
  ],
  "guide": {
    "title": "Compteur de paragraphes : détection et normes",
    "description": "Détection par lignes vides, longueurs conseillées à l’écran et pièges du copier-coller depuis Word."
  },
  "ui": {
    "emptyMessage": "Collez ou saisissez votre texte pour compter les paragraphes.",
    "sampleText": "Le renard brun sauta près de la vieille ferme. Une brise douce agitait les feuilles du grand chêne.\n\nDes oiseaux chantaient au-dessus du sentier ensoleillé. Plus bas, un ruisseau serpentait entre les pierres.\n\nLe renard observa les collines dorées sous le soleil couchant de fin d’été.",
    "statParagraphs": "Paragraphes",
    "statSentences": "Phrases",
    "statWords": "Mots",
    "statLines": "Lignes",
    "engine": {
      "paraSingleOneTpl": "{n} saut de ligne simple ne sépare pas de paragraphe, ce bloc compte donc pour 1",
      "paraSingleManyTpl": "{n} sauts de ligne simples ne séparent pas de paragraphes, ce bloc compte donc pour 1"
    }
  }
};
