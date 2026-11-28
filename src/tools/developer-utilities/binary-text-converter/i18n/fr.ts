import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Convertisseur Texte en Binaire",
  "seoTitle": "Convertisseur Texte en Binaire - Binaire en Texte",
  "description": "Convertissez du texte UTF-8 en code binaire (groupes de 8 bits 0 et 1) et décodez le binaire en texte directement dans votre navigateur.",
  "tagline": "Convertir du texte en binaire 8 bits et inversement.",
  "craft": {
    "solves": "Le binaire copié depuis du code inclut souvent des préfixes 0b ou séparateurs qui bloquent le décodage."
  },
  "guide": {
    "title": "Comment convertir du texte en binaire",
    "description": "Comprendre comment chaque caractère devient des octets UTF-8 de 8 bits et comment décoder une suite binaire."
  },
  "ui": {
    "forwardLabel": "Encoder →",
    "inverseLabel": "Décoder ←",
    "outputLabel": "Sortie",
    "outputPlaceholder": "Le résultat apparaît ici…",
    "modeAriaLabel": "Sens de conversion",
    "inputAriaLabel": "Entrée",
    "outputAriaLabel": "Résultat converti",
    "swapLabel": "Inverser",
    "swapAriaLabel": "Inverser entrée et sortie",
    "displayName": "Binaire",
    "placeholder": "Tapez du texte à encoder ou collez des 0 et 1 à décoder.",
    "insight": "Le binaire affiche chaque octet UTF-8 sous forme de huit bits (0 et 1), révélant la représentation brute exacte des caractères.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 2, huit bits par octet"
      },
      {
        "term": "Encodage",
        "detail": "Entrée encodée en UTF-8 avant conversion"
      },
      {
        "term": "Décodage",
        "detail": "Tolérant : ignore tout caractère hors 0 et 1"
      },
      {
        "term": "Sortie",
        "detail": "Groupes de 8 bits séparés par espaces"
      }
    ],
    "engine": {
      "detBinary": "Binaire",
      "detText": "Texte",
      "errBadCharTpl": "Caractère inattendu \"{ch}\" vers la position {pos} : le binaire n'utilise que 0 et 1.",
      "errMultiple8": "Le binaire exige un multiple de 8 bits car chaque octet fait exactement huit bits.",
      "byteOneTpl": "{n} octet",
      "byteManyTpl": "{n} octets",
      "metaBytes": "Octets",
      "metaBits": "Bits",
      "metaTextBytes": "Octets texte",
      "recStrip0b": "Retirer les préfixes 0b",
      "recDelimiters": "Retirer les séparateurs"
    }
  },
  "knowledge": {
    "summary": "Convertit du texte en binaire 8 bits et inversement dans le navigateur pour inspecter chaque octet UTF-8.",
    "useCases": [
      "Apprendre ou enseigner le codage binaire des caractères.",
      "Inspecter les octets exacts d'une chaîne UTF-8.",
      "Résoudre des énigmes ou défis CTF en binaire.",
      "Vérifier combien d'octets consomment accents et émojis."
    ],
    "mistakes": [
      "Coller un nombre de bits non divisible par 8.",
      "Croire qu'un caractère égale toujours un seul octet."
    ]
  },
  "faqs": [
    {
      "id": "btc-faq-1",
      "question": "Comment le texte est-il converti en binaire ?",
      "answer": "Chaque caractère est encodé en octets UTF-8 puis écrit sur huit bits. La lettre \"H\" vaut 72, soit 01001000."
    },
    {
      "id": "btc-faq-2",
      "question": "Pourquoi certains caractères donnent-ils plus de huit bits ?",
      "answer": "L'ASCII simple tient sur un octet ; les accents, symboles et émojis prennent deux à quatre octets en UTF-8."
    },
    {
      "id": "btc-faq-3",
      "question": "Comment reconvertir du binaire en texte ?",
      "answer": "Collez les 0 et 1 : l'outil regroupe les bits par paquets de huit et décode l'ensemble en texte UTF-8."
    },
    {
      "id": "btc-faq-4",
      "question": "Pourquoi une erreur mentionne-t-elle un multiple de huit ?",
      "answer": "Comme chaque octet fait 8 bits, un bit manquant ou en trop empêche de former le dernier octet complet."
    },
    {
      "id": "btc-faq-5",
      "question": "Le binaire est-il une méthode de chiffrement ?",
      "answer": "Non. C'est une simple notation réversible sans aucune confidentialité."
    },
    {
      "id": "btc-faq-6",
      "question": "La conversion s'effectue-t-elle sur mon appareil ?",
      "answer": "Oui, 100 % en local via JavaScript sans aucun envoi vers un serveur."
    }
  ]
};
