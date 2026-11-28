import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "random-name-picker",
  "name": "Tirage au Sort de Noms",
  "seoTitle": "Tirer des Noms au Sort en Ligne Sans Doublon",
  "description": "Tirez un ou plusieurs noms au hasard sans remise dans votre navigateur et détectez automatiquement les doublons qui faussent le tirage.",
  "tagline": "Tirage au sort de noms équitable et sans répétition en local.",
  "knowledge": {
    "primaryConcepts": [
      "tirage de noms sans remise"
    ],
    "realWorldUseCases": [
      "Interroger un élève ou répartir les tours de parole en équipe",
      "Tirer plusieurs gagnants de concours sans jamais tirer le même deux fois",
      "Repérer les doublons cachés par casse ou espaces",
      "Garder des listes de classes ou participants 100 % hors serveur"
    ],
    "commonMistakes": [
      "Laisser un même nom saisi deux fois avec casse différente",
      "Coller des noms séparés par virgules sur une seule ligne"
    ]
  },
  "faqs": [
    {
      "id": "namepick-faq-1",
      "question": "Comment tirer un nom au sort dans une liste ?",
      "answer": "Collez un nom par ligne et lancez : lignes blanches et espaces en bordure sont nettoyés automatiquement."
    },
    {
      "id": "namepick-faq-2",
      "question": "Puis-je tirer plusieurs noms sans répétition ?",
      "answer": "Oui : augmentez le nombre à tirer en laissant cochée l’option sans remise, sinon chaque nom retourne dans le chapeau."
    },
    {
      "id": "namepick-faq-3",
      "question": "Les doublons modifient-ils les probabilités ?",
      "answer": "Oui : une entrée en double double les chances de cette personne. L’outil détecte les doublons (casse/espaces ignorés) et les retire en un clic."
    },
    {
      "id": "namepick-faq-4",
      "question": "Ma liste de noms est-elle envoyée en ligne ?",
      "answer": "Non : toutes les données (élèves, équipes, participants) restent strictement dans votre navigateur sans sauvegarde serveur."
    },
    {
      "id": "namepick-faq-5",
      "question": "Pourquoi le même nom sort-il plusieurs fois de suite ?",
      "answer": "Soit il figure en double (un avertissement s’affiche), soit c’est le hasard de tirages séparés ; tirez plusieurs noms en une fois sans remise."
    },
    {
      "id": "namepick-faq-6",
      "question": "Pourquoi ma liste avec virgules a compté pour une seule entrée ?",
      "answer": "Parce que de nombreux annuaires écrivent « Nom, Prénom » avec virgule : remplacez les virgules par des sauts de ligne si besoin."
    },
    {
      "id": "namepick-faq-7",
      "question": "Combien de noms peut-on coller au maximum ?",
      "answer": "Jusqu’à 2000 noms et jusqu’à 100 gagnants par tirage, plafonnés automatiquement à la taille de la liste si l’option unique est active."
    }
  ],
  "guide": {
    "title": "Tirer des noms équitablement depuis une liste",
    "description": "Tirages sans remise, détection des doublons masqués et gestion des formats « Nom, Prénom »."
  },
  "ui": {
    "engine": {
      "errEmpty": "Ajoutez au moins un nom, un par ligne.",
      "metaNames": "Noms",
      "metaPicked": "Tirés",
      "metaEach": "Chaque nom",
      "valRatioTpl": "1 sur {n}",
      "metaCapped": "Plafonné",
      "valHoldsTpl": "la liste contient {n}",
      "noteDupSingleTpl": "{name} figure {count} fois sur la liste : {name} a donc {count} chances sur {total} contre 1 pour les autres.",
      "noteDupManyOneTpl": "{name} figure {count} fois et {others} autre nom est répété : {name} a {count} chances sur {total}.",
      "noteDupManyOtherTpl": "{name} figure {count} fois et {others} autres noms sont répétés : {name} a {count} chances sur {total}.",
      "fixDupOne": "Retirer 1 doublon",
      "fixDupManyTpl": "Retirer {n} doublons"
    }
  },
  "fields": {
    "names": {
      "label": "Noms",
      "placeholder": "Un nom par ligne",
      "help": "Collez une liste : un nom par ligne, lignes vides ignorées."
    },
    "count": {
      "label": "Combien en tirer"
    },
    "unique": {
      "label": "Ne jamais tirer deux fois la même ligne",
      "help": "Décoché, chaque nom retourne dans le chapeau après tirage."
    }
  }
};
