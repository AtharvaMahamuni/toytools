import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Générateur de Checksum CRC32",
  "seoTitle": "Générateur CRC32 en Ligne - Somme de Contrôle",
  "description": "Générez une somme de contrôle CRC32 à 8 chiffres hexadécimaux directement dans votre navigateur. Détection d'erreurs, pas de sécurité.",
  "tagline": "Somme CRC32 pour détecter les erreurs fortuites.",
  "craft": {
    "solves": "Comparer une somme à l'oeil ou confondre variantes polynômiales est source d'erreur ; le comparateur vérifie instantanément."
  },
  "guide": {
    "title": "Qu'est-ce qu'une somme de contrôle CRC32 ?",
    "description": "Comment CRC32 (IEEE 802.3) repère les corruptions accidentelles dans ZIP/PNG et pourquoi il ne résiste pas aux attaques."
  },
  "ui": {
    "displayName": "CRC32",
    "inputAriaLabel": "Texte pour calculer le CRC32",
    "comparePlaceholder": "Collez un CRC32 à 8 caractères à comparer",
    "historyTitle": "Historique récent",
    "insight": "CRC32 produit un contrôle de 32 bits utilisé pour détecter des altérations accidentelles (ZIP, PNG, Ethernet). Très rapide mais trivialement falsifiable.",
    "technical": [
      {
        "term": "Algorithme",
        "detail": "CRC-32/IEEE 802.3, polynôme 0xEDB88320 (réfléchi)"
      },
      {
        "term": "Sortie",
        "detail": "32 bits en 8 chiffres hexadécimaux"
      },
      {
        "term": "Usage",
        "detail": "Détection d'erreurs (checksum), pas d'intégrité forte"
      },
      {
        "term": "Entrée",
        "detail": "Encodage UTF-8 avant calcul"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcule une somme de contrôle CRC32 à 8 chiffres hexadécimaux dans le navigateur pour repérer les altérations fortuites.",
    "useCases": [
      "Vérifier une chaîne après copie ou transfert.",
      "Contrôler un CRC32 compatible ZIP/PNG (IEEE 802.3).",
      "Créer des clés de cache rapides sans enjeu cryptographique."
    ],
    "mistakes": [
      "Employer CRC32 pour des mots de passe ou contre un attaquant.",
      "Croire que 32 bits suffisent pour éviter les collisions."
    ]
  },
  "faqs": [
    {
      "id": "crc32-faq-1",
      "question": "À quoi sert CRC32 ?",
      "answer": "À repérer les corruptions accidentelles lors d'un stockage ou transfert (ZIP, PNG, Ethernet)."
    },
    {
      "id": "crc32-faq-2",
      "question": "CRC32 est-il cryptographiquement sûr ?",
      "answer": "Non. Un attaquant peut modifier les données et adapter quatre octets pour garder le même CRC32."
    },
    {
      "id": "crc32-faq-3",
      "question": "Pourquoi la sortie fait-elle toujours huit caractères ?",
      "answer": "32 bits s'écrivent en 8 chiffres hexadécimaux de 4 bits, complétés par des zéros devant si besoin."
    },
    {
      "id": "crc32-faq-4",
      "question": "Deux entrées différentes peuvent-elles donner le même CRC32 ?",
      "answer": "Oui, l'espace de ~4,3 milliards de valeurs garantit des collisions sur de grands ensembles."
    },
    {
      "id": "crc32-faq-5",
      "question": "Pourquoi mon CRC32 diffère-t-il d'un autre outil ?",
      "answer": "Cet outil applique le polynôme IEEE 802.3 (0xEDB88320) utilisé par ZIP et PNG ; d'autres outils emploient parfois d'autres variantes."
    },
    {
      "id": "crc32-faq-7",
      "question": "Qu'est-ce qu'un contrôle de redondance cyclique ?",
      "answer": "Le reste 32 bits d'une division binaire par un polynôme fixe : le moindre bit inversé change ce reste."
    },
    {
      "id": "crc32-faq-8",
      "question": "Faut-il choisir CRC32 ou MD5 ?",
      "answer": "CRC32 pour la vitesse sur erreurs fortuites, MD5 pour 128 bits hors sécurité, et SHA-256 contre la falsification."
    },
    {
      "id": "crc32-faq-9",
      "question": "Un CRC32 concordant prouve-t-il l'authenticité ?",
      "answer": "Non, seulement l'absence probable de corruption aléatoire."
    },
    {
      "id": "crc32-faq-6",
      "question": "Le calcul tourne-t-il sur mon appareil ?",
      "answer": "Oui, localement en JavaScript dans votre navigateur."
    }
  ]
};
