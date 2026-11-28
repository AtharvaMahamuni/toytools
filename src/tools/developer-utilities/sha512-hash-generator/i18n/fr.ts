import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Générateur de Hash SHA-512",
  "seoTitle": "Générateur de Hash SHA-512 en Ligne - 128 Hex",
  "description": "Calculez une empreinte cryptographique SHA-512 de 512 bits (128 caractères hexadécimaux) directement dans votre navigateur sans envoi.",
  "tagline": "Générer une empreinte SHA-512 sur 512 bits localement.",
  "craft": {
    "solves": "Relire 128 caractères hexadécimaux à l'oeil provoque des erreurs fréquentes ; comparer à la valeur attendue sécurise le contrôle."
  },
  "citation": {
    "problem": "Calcule une empreinte SHA-512 sans téléverser vos textes.",
    "nonGoal": "inverser un hachage ou transmettre des données à une IA."
  },
  "guide": {
    "title": "Guide complet du hachage SHA-512",
    "description": "Fonctionnement de SHA-512 (128 hex), comparaison avec SHA-256 sur processeurs 64 bits et précautions pour les mots de passe."
  },
  "ui": {
    "displayName": "SHA-512",
    "inputAriaLabel": "Texte à hacher en SHA-512",
    "comparePlaceholder": "Collez un condensat SHA-512 de 128 caractères à comparer",
    "historyTitle": "Historique récent",
    "insight": "SHA-512 génère un condensat sûr de 512 bits (128 hex) en 80 rondes de 64 bits au sein de la famille SHA-2.",
    "technical": [
      {
        "term": "Famille",
        "detail": "SHA-2 (FIPS 180-4)"
      },
      {
        "term": "Sortie",
        "detail": "512 bits, 128 caractères hexadécimaux"
      },
      {
        "term": "Direction",
        "detail": "Sens unique : jamais réversible"
      },
      {
        "term": "Sécurité",
        "detail": "Recommandé pour intégrité et signatures"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcule un condensat SHA-512 de 128 caractères hexadécimaux localement dans le navigateur.",
    "useCases": [
      "Vérifier l'intégrité de fichiers via somme SHA-512.",
      "Contrôler des signatures HMAC-SHA512 d'API et webhooks.",
      "Assurer la cohérence de réplicas distribués."
    ],
    "mistakes": [
      "Hacher des mots de passe avec SHA-512 nu sans sel ni KDF lent.",
      "Confondre la longueur SHA-512 (128 hex) avec SHA-256 (64 hex)."
    ]
  },
  "faqs": [
    {
      "id": "sha512-faq-1",
      "question": "Qu'est-ce que SHA-512 ?",
      "answer": "Une fonction de hachage de la famille SHA-2 (NIST 2001) produisant 512 bits, soit 128 caractères hexadécimaux sans attaque pratique connue."
    },
    {
      "id": "sha512-faq-2",
      "question": "Combien de caractères compte un hash SHA-512 ?",
      "answer": "Toujours exactement 128 caractères hexadécimaux minuscules, le double de SHA-256."
    },
    {
      "id": "sha512-faq-3",
      "question": "Peut-on inverser un hash SHA-512 ?",
      "answer": "Non, c'est strictement à sens unique."
    },
    {
      "id": "sha512-faq-4",
      "question": "SHA-512 est-il meilleur que SHA-256 ?",
      "answer": "Les deux sont sûrs. SHA-512 est plus rapide sur CPU 64 bits pour de gros volumes, tandis que SHA-256 reste le standard le plus répandu."
    },
    {
      "id": "sha512-faq-5",
      "question": "Est-il adapté aux mots de passe ?",
      "answer": "Pas seul : sa rapidité expose aux attaques GPU. Utilisez Argon2, bcrypt ou scrypt."
    },
    {
      "id": "sha512-faq-6",
      "question": "Où utilise-t-on SHA-512 ?",
      "answer": "Intégrité de téléchargements, signatures HMAC-SHA512, dérivation PBKDF2-SHA512 et certificats."
    },
    {
      "id": "sha512-faq-7",
      "question": "Différence entre SHA-512 et SHA-256 ?",
      "answer": "SHA-256 utilise des mots 32 bits sur 64 rondes (64 hex) ; SHA-512 des mots 64 bits sur 80 rondes (128 hex)."
    },
    {
      "id": "sha512-faq-8",
      "question": "Le résultat est-il toujours identique pour un même texte ?",
      "answer": "Oui, SHA-512 est 100 % déterministe."
    },
    {
      "id": "sha512-faq-9",
      "question": "Comment se compare-t-il à MD5 et SHA-1 ?",
      "answer": "MD5 et SHA-1 souffrent de collisions connues ; SHA-512 reste pleinement robuste."
    },
    {
      "id": "sha512-faq-10",
      "question": "Fonctionne-t-il sans upload ?",
      "answer": "Oui, tout reste exécuté dans votre navigateur."
    },
    {
      "id": "sha512-faq-11",
      "question": "L'outil recourt-il à l'IA ?",
      "answer": "Non, uniquement le calcul mathématique déterministe officiel."
    }
  ]
};
