import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "remove-tabs",
  "name": "Supprimer les Tabulations",
  "seoTitle": "Convertir les tabulations en espaces en ligne",
  "description": "Remplacez chaque caractère tabulation (\\t) par un espace simple dans votre navigateur, idéal pour les cellules collées depuis Excel.",
  "tagline": "Transforme chaque tabulation en un espace simple.",
  "knowledge": {
    "primaryConcepts": [
      "suppression de tabulations"
    ],
    "realWorldUseCases": [
      "Nettoyer des lignes copiées depuis Excel ou Google Sheets",
      "Retirer les caractères \\t invisibles avant saisie formulaire",
      "Convertir des journaux tabulés en texte courant",
      "Préparer une chaîne avant fusion des doubles espaces"
    ],
    "commonMistakes": [
      "Supprimer \\t par du vide et coller deux mots ensemble",
      "Penser que l’outil expanse toujours un tab en 4 espaces de code"
    ]
  },
  "faqs": [
    {
      "id": "rt-faq-1",
      "question": "Que fait Supprimer les Tabulations ?",
      "answer": "Il remplace chaque tabulation (U+0009) par exactement un espace normal en laissant le reste intact."
    },
    {
      "id": "rt-faq-2",
      "question": "Pourquoi remplacer par un espace plutôt que supprimer ?",
      "answer": "Parce que la tabulation sépare généralement des colonnes : sans espace, \"Nom\\tÂge\" deviendrait \"NomÂge\"."
    },
    {
      "id": "rt-faq-3",
      "question": "Quand cet outil est-il utile ?",
      "answer": "Lors du collage depuis un tableur Excel/Sheets, pour nettoyer des exports TSV ou corriger un alignement instable."
    },
    {
      "id": "rt-faq-4",
      "question": "Fusionne-t-il aussi les doubles espaces générés ?",
      "answer": "Non. Chaque tabulation donne un espace ; s’il y avait déjà un espace adjacent, utilisez ensuite Espaces en trop."
    },
    {
      "id": "rt-faq-5",
      "question": "Pourquoi les tabulations posent-elles des soucis d’alignement ?",
      "answer": "Chaque logiciel affiche une largeur de tabulation différente (8, 4 ou 2 colonnes), contrairement à l’espace fixe."
    },
    {
      "id": "rt-faq-6",
      "question": "Comment nettoyer un collage Excel ?",
      "answer": "Collez simplement les cellules : chaque séparateur \\t entre colonnes devient un espace lisible."
    },
    {
      "id": "rt-faq-7",
      "question": "Une tabulation équivaut-elle à quatre espaces ?",
      "answer": "Non, U+0009 est un caractère unique extensible vers l’arrêt suivant, alors que 4 espaces ont une largeur figée."
    },
    {
      "id": "rt-faq-8",
      "question": "Pourquoi mon indentation s’est-elle resserrée ?",
      "answer": "Une tabulation large a laissé place à un seul caractère espace. Pour du code source, préférez le convertisseur intégré de votre IDE."
    },
    {
      "id": "rt-faq-9",
      "question": "Pourquoi les espaces existants n’ont-ils pas bougé ?",
      "answer": "L’outil cible exclusivement \\t afin de ne pas réorganiser involontairement le reste du document."
    }
  ],
  "guide": {
    "title": "Supprimer les tabulations dans Excel, Word et code",
    "description": "Convertir le caractère \\t (U+0009) en espace simple après un collage depuis Excel ou Google Sheets."
  },
  "ui": {
    "placeholder": "Collez du texte ou des cellules avec tabulations",
    "outputPlaceholder": "Le texte converti en espaces s’affiche ici",
    "sampleText": "Produit\tPrix\tStatut\nClavier\t49.90\tEn stock",
    "handoff": {
      "msgTpl": "Chaque tabulation est devenue un espace, laissant {n} suites de deux espaces ou plus.",
      "siblings": {
        "remove-extra-spaces": "Espaces en Trop"
      }
    }
  }
};
