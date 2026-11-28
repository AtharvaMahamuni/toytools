import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Générateur de Hash SHA-1",
  "seoTitle": "Générateur de Hash SHA-1 en Ligne - 40 Hex",
  "description": "Générez un condensat SHA-1 de 40 caractères hexadécimaux directement dans votre navigateur sans envoyer aucun texte.",
  "tagline": "Générer instantanément une empreinte SHA-1 sur 160 bits.",
  "craft": {
    "solves": "Vérifier 40 caractères hexadécimaux à l'oeil entraîne des erreurs, ou masque l'emploi d'un autre algorithme."
  },
  "citation": {
    "problem": "Calcule une empreinte SHA-1 localement sans téléverser le texte.",
    "nonGoal": "inverser un hachage ou solliciter un modèle d'IA."
  },
  "guide": {
    "title": "Qu'est-ce que SHA-1 et pourquoi est-il obsolète ?",
    "description": "Fonctionnement du hachage SHA-1 160 bits, impact de l'attaque SHAttered en 2017 et migration vers SHA-256."
  },
  "ui": {
    "displayName": "SHA-1",
    "inputAriaLabel": "Texte à hacher en SHA-1",
    "comparePlaceholder": "Collez un condensat SHA-1 de 40 caractères à comparer",
    "historyTitle": "Historique récent",
    "insight": "SHA-1 produit 160 bits (40 caractères hex). Il est déprécié en sécurité depuis les collisions pratiques démontrées ; privilégiez SHA-256.",
    "technical": [
      {
        "term": "Famille",
        "detail": "SHA-1 (FIPS 180-4)"
      },
      {
        "term": "Sortie",
        "detail": "160 bits, 40 caractères hexadécimaux"
      },
      {
        "term": "Direction",
        "detail": "Sens unique : irréversible"
      },
      {
        "term": "Sécurité",
        "detail": "Déprécié : attaques par collision réalisables"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcule un condensat SHA-1 sur 40 caractères dans le navigateur. Déprécié en cryptographie depuis 2017.",
    "useCases": [
      "Inspecter d'anciens identifiants d'objets Git.",
      "Tester HMAC-SHA1 utilisé dans des jetons TOTP RFC 6238.",
      "Contrôler des sommes héritées sans enjeu de sécurité."
    ],
    "mistakes": [
      "Signer des certificats ou logiciels neufs avec SHA-1.",
      "Hacher des mots de passe directement avec SHA-1."
    ]
  },
  "faqs": [
    {
      "id": "sha1-faq-1",
      "question": "Qu'est-ce que SHA-1 ?",
      "answer": "Une fonction de hachage 160 bits (40 hex) publiée en 1995 et dépréciée depuis la collision pratique SHAttered en 2017."
    },
    {
      "id": "sha1-faq-2",
      "question": "À quoi ressemble un hash SHA-1 ?",
      "answer": "Toujours 40 chiffres hexadécimaux minuscules, ex. `aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d` pour \"hello\"."
    },
    {
      "id": "sha1-faq-3",
      "question": "SHA-1 est-il encore sûr ?",
      "answer": "Non pour la sécurité : navigateurs et normes imposent SHA-256 ou supérieur."
    },
    {
      "id": "sha1-faq-4",
      "question": "Qu'est-ce que l'attaque SHAttered ?",
      "answer": "En 2017, CWI et Google ont fabriqué deux fichiers PDF distincts ayant exactement le même SHA-1."
    },
    {
      "id": "sha1-faq-5",
      "question": "Que utiliser à la place de SHA-1 ?",
      "answer": "SHA-256 pour l'intégrité (ou HMAC-SHA256), et Argon2, bcrypt ou scrypt pour les mots de passe."
    },
    {
      "id": "sha1-faq-6",
      "question": "Git utilise-t-il SHA-1 ?",
      "answer": "Historiquement oui avec détection de collision intégrée, tout en migrant vers SHA-256."
    },
    {
      "id": "sha1-faq-7",
      "question": "Peut-on inverser un hash SHA-1 ?",
      "answer": "Non, c'est une fonction à sens unique ; seules des entrées courtes connues figurent en tables."
    },
    {
      "id": "sha1-faq-8",
      "question": "Différence entre SHA-1 et SHA-256 ?",
      "answer": "SHA-1 sort 160 bits (40 hex) vulnérables aux collisions ; SHA-256 sort 256 bits (64 hex) sûrs."
    },
    {
      "id": "sha1-faq-9",
      "question": "HMAC-SHA1 reste-t-il acceptable ?",
      "answer": "Grâce à la clé secrète il résiste mieux (ex. TOTP), mais tout nouveau système doit préférer HMAC-SHA256."
    },
    {
      "id": "sha1-faq-10",
      "question": "Puis-je calculer SHA-1 hors ligne ?",
      "answer": "Oui, via Web Crypto API directement sur votre appareil."
    },
    {
      "id": "sha1-faq-11",
      "question": "Ce générateur fait-il appel à l'IA ?",
      "answer": "Non, uniquement l'algorithme standard déterministe."
    }
  ]
};
