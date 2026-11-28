import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Nombres en Lettres (Anglais)",
  "seoTitle": "Convertisseur Nombres en Lettres (Anglais) Online",
  "description": "Écrivez des nombres en toutes lettres anglaises ou convertissez des mots en chiffres jusqu'aux quadrillions courts, avec nettoyage de devises.",
  "tagline": "Écrire un nombre en mots anglais ou lire les mots en chiffres.",
  "craft": {
    "solves": "Les montants collés depuis un tableur ou une facture contiennent symboles monétaires et séparateurs ; nous proposons un nettoyage en un clic."
  },
  "guide": {
    "title": "Écrire les nombres en lettres (échelle courte)",
    "description": "Où placer le trait d'union en anglais, pourquoi omettre \"and\", lecture des décimales chiffre par chiffre et échelle courte vs longue."
  },
  "ui": {
    "forwardLabel": "En lettres →",
    "inverseLabel": "En chiffres ←",
    "outputLabel": "Résultat",
    "outputPlaceholder": "Le résultat apparaît ici…",
    "modeAriaLabel": "Sens de conversion",
    "inputAriaLabel": "Entrée",
    "outputAriaLabel": "Résultat converti",
    "swapLabel": "Inverser",
    "swapAriaLabel": "Inverser entrée et sortie",
    "displayName": "Nombre en mots",
    "placeholder": "Entrez un nombre (ex. 4213.75) ou des mots anglais.",
    "insight": [
      "Suit l'échelle courte anglaise : un billion vaut un milliard (10^9), alors que l'échelle longue survit en français (1 billion = 10^12).",
      "Seules les dizaines composées portent un trait d'union en anglais (twenty-one, ninety-nine).",
      "Les décimales se lisent chiffre par chiffre après \"point\" pour éviter toute ambiguïté."
    ],
    "technical": [
      {
        "term": "Échelle",
        "detail": "Échelle courte jusqu'à 999 999 999 999 999"
      },
      {
        "term": "Traits d'union",
        "detail": "Uniquement dizaine-unité : twenty-one"
      },
      {
        "term": "\"and\"",
        "detail": "Omis en sortie (norme US) ; accepté en entrée"
      },
      {
        "term": "Décimales",
        "detail": "Lues chiffre par chiffre après \"point\""
      },
      {
        "term": "Négatifs",
        "detail": "Préfixe \"negative\" ; \"minus\" accepté en entrée"
      }
    ],
    "engine": {
      "detNumber": "Nombre",
      "detWords": "Mots",
      "errFormatting": "Contient du formatage. Chiffres et un seul point décimal uniquement.",
      "errDigitsOnly": "Saisissez un nombre en chiffres uniquement.",
      "errTooLarge": "Trop grand pour épeler exactement (plafond 999,999,999,999,999).",
      "errBadWords": "Impossible d'interpréter ce texte comme un nombre.",
      "metaGrouped": "Groupé",
      "metaWords": "Mots",
      "metaCharacters": "Caractères",
      "recUseTpl": "Utiliser {val}"
    }
  },
  "knowledge": {
    "summary": "Écrit les nombres en lettres anglaises (échelle courte) et convertit les mots en chiffres dans le navigateur.",
    "useCases": [
      "Rédiger les montants en toutes lettres pour chèques ou contrats en anglais.",
      "Vérifier les traits d'union d'un document juridique anglais.",
      "Nettoyer automatiquement devises et séparateurs de milliers collés.",
      "Éviter la confusion entre billion français (10^12) et anglais (10^9)."
    ],
    "mistakes": [
      "Mettre un trait d'union à four-thousand alors que seul twenty-one en prend un.",
      "Traduire un billion anglais (milliard) par un billion français.",
      "Coller des signes monétaires sans les nettoyer."
    ]
  },
  "faqs": [
    {
      "id": "numwords-faq-1",
      "question": "Où va le trait d'union dans un nombre anglais ?",
      "answer": "Uniquement entre dizaine et unité (twenty-one, ninety-nine), jamais sur hundred ou thousand."
    },
    {
      "id": "numwords-faq-2",
      "question": "Faut-il écrire \"one hundred and five\" ou \"one hundred five\" ?",
      "answer": "L'anglais américain supprime \"and\" (norme des chèques), le britannique le garde. En sens inverse, les deux sont compris."
    },
    {
      "id": "numwords-faq-3",
      "question": "Comment libeller un chèque en anglais ?",
      "answer": "Épelez l'entier puis notez les centimes sur 100 : 4213.75 devient \"Four thousand two hundred thirteen and 75/100\"."
    },
    {
      "id": "numwords-faq-4",
      "question": "Pourquoi lire 4.75 \"four point seven five\" ?",
      "answer": "Lire chiffre par chiffre reste non ambigu quelle que soit la longueur décimale."
    },
    {
      "id": "numwords-faq-5",
      "question": "Qu'est-ce que l'échelle courte ?",
      "answer": "Chaque palier multiplie par mille : million (10^6), billion (10^9 = milliard), trillion (10^12 = billion français)."
    },
    {
      "id": "numwords-faq-6",
      "question": "Que sont devenus mon signe $ et mes virgules ?",
      "answer": "Le détecteur repère devises et séparateurs et propose en un clic d'extraire 4213.75."
    }
  ]
};
