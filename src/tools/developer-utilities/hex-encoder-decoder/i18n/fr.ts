import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Encodeur et Décodeur Hex",
  "seoTitle": "Encodeur Décodeur Hexadécimal en Ligne",
  "description": "Encodez du texte UTF-8 en hexadécimal et décodez l'hexadécimal en texte dans votre navigateur, sans aucun envoi serveur.",
  "tagline": "Encoder du texte en hexadécimal et décoder l'hex en texte.",
  "craft": {
    "solves": "Les chaînes hex copiées depuis des traces ou du code incluent souvent virgules, deux-points ou 0x provoquant des échecs."
  },
  "guide": {
    "title": "Guide complet de l'encodage hexadécimal",
    "description": "Comment fonctionne la représentation base 16 des octets, ses usages face à Base64 et les erreurs classiques à éviter."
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
    "displayName": "Hex",
    "placeholder": "Saisissez un texte à encoder ou collez des octets hex à décoder.",
    "insight": "L'hexadécimal affiche chaque octet UTF-8 par deux chiffres base 16 (00-ff), très lisible pour le débogage.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 16, deux chiffres hex par octet (00-ff)"
      },
      {
        "term": "Encodage texte",
        "detail": "Texte encodé en UTF-8 avant conversion"
      },
      {
        "term": "Décodage",
        "detail": "Tolérant : ignore espaces et préfixes 0x, insensible à la casse"
      },
      {
        "term": "Sortie",
        "detail": "Paires minuscules séparées par espaces"
      }
    ],
    "engine": {
      "detHex": "Hex",
      "detText": "Texte",
      "errBadCharTpl": "Caractère hex invalide \"{ch}\" vers la position {pos} : seuls 0-9 et a-f sont permis.",
      "errEvenDigits": "L'hexadécimal exige un nombre pair de chiffres car chaque octet vaut deux chiffres.",
      "byteOneTpl": "{n} octet",
      "byteManyTpl": "{n} octets",
      "metaBytes": "Octets",
      "metaDigits": "Chiffres hex",
      "metaTextBytes": "Octets texte",
      "recDelimiters": "Retirer virgules ou deux-points",
      "recStrip0x": "Retirer les préfixes 0x"
    }
  },
  "knowledge": {
    "summary": "Encode du texte UTF-8 en paires hexadécimales et décode les chaînes hex en texte localement.",
    "useCases": [
      "Inspecter les octets bruts d'une chaîne lors du débogage.",
      "Lire et préparer des dumps hexadécimaux.",
      "Décrypter les codes couleur hex CSS.",
      "Analyser des trames réseau ou journaux protocolaires.",
      "Vérifier la représentation hexadécimale des hachages."
    ],
    "mistakes": [
      "Oublier que l'hexadécimal double la longueur par rapport aux octets.",
      "Laisser des préfixes 0x ou séparateurs dans un décodeur strict.",
      "Confondre encodage hexadécimal et chiffrement."
    ]
  },
  "faqs": [
    {
      "id": "hed-faq-1",
      "question": "Qu'est-ce que l'encodage hexadécimal ?",
      "answer": "Il transforme chaque octet (0-255) en deux caractères parmi 0-9 et A-F. Par exemple \"A\" (code 65) devient \"41\"."
    },
    {
      "id": "hed-faq-2",
      "question": "Comment convertir du texte en hex ?",
      "answer": "Collez votre texte et sélectionnez l'encodage vers Hex : chaque octet UTF-8 apparaît aussitôt par paires comme \"48 65 6c 6c 6f\"."
    },
    {
      "id": "hed-faq-3",
      "question": "Comment décoder de l'hexadécimal en texte ?",
      "answer": "Collez les paires hex et basculez sur décoder. Chaque paire redevient un octet UTF-8."
    },
    {
      "id": "hed-faq-4",
      "question": "Pourquoi deux chiffres hex par octet ?",
      "answer": "Un chiffre base 16 ne couvre que 16 valeurs ; deux chiffres couvrent les 256 valeurs d'un octet (00 à FF)."
    },
    {
      "id": "hed-faq-5",
      "question": "Quels caractères sont valides en hex ?",
      "answer": "Uniquement 0-9 et A-F (ou a-f) en nombre pair. Les espaces, deux-points ou 0x sont de simples séparateurs."
    },
    {
      "id": "hed-faq-6",
      "question": "Quelle différence entre hex et Base64 ?",
      "answer": "Hex double la taille mais se lit octet par octet ; Base64 n'ajoute que 33 % et convient mieux au transfert dans JSON ou HTML."
    },
    {
      "id": "hed-faq-7",
      "question": "Pourquoi \"A\" s'encode en 41 ?",
      "answer": "Parce que 65 en base 10 vaut 4 x 16 + 1, soit \"41\" en base 16."
    },
    {
      "id": "hed-faq-8",
      "question": "Que donne la valeur hex 41 une fois décodée ?",
      "answer": "Elle donne \"A\" (et hex 61 donne \"a\"). \"41 42 43\" donne \"ABC\"."
    },
    {
      "id": "hed-faq-9",
      "question": "L'hex fonctionne-t-il avec accents et émojis ?",
      "answer": "Oui, via UTF-8 ; un émoji utilise jusqu'à 4 octets, soit 8 chiffres hex."
    },
    {
      "id": "hed-faq-10",
      "question": "L'encodage hex protège-t-il des données ?",
      "answer": "Non. N'importe qui peut le décoder immédiatement sans clé secrète."
    },
    {
      "id": "hed-faq-11",
      "question": "Mes textes sont-ils envoyés en ligne ?",
      "answer": "Non, tout reste strictement exécuté dans votre navigateur."
    }
  ]
};
