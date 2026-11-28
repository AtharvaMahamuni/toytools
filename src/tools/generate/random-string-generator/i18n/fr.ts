import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "random-string-generator",
  "name": "Générateur de Chaînes Aléatoires",
  "seoTitle": "Générateur de Chaînes et Tokens Aléatoires",
  "description": "Générez des chaînes aléatoires, clés API et nonces avec alphabet libre et mesure d’entropie via Web Crypto dans votre navigateur.",
  "tagline": "Tokens et chaînes cryptographiques à alphabet personnalisé.",
  "knowledge": {
    "primaryConcepts": [
      "chaîne aléatoire et entropie"
    ],
    "realWorldUseCases": [
      "Générer clés API, jetons de session et nonces sécurisés",
      "Restreindre l’alphabet à l’hexadécimal ou alphanumérique",
      "Atteindre au moins 128 bits d’entropie vérifiée",
      "Créer des identifiants courts pour fichiers ou URLs"
    ],
    "commonMistakes": [
      "Générer des jetons trop courts (< 128 bits) pour des secrets",
      "Inclure des symboles rejetés par les URLs ou fichiers de config"
    ]
  },
  "faqs": [
    {
      "id": "random-string-generator-faq-1",
      "question": "Qu’est-ce qu’un générateur de chaînes aléatoires ?",
      "answer": "Un outil qui crée une suite aléatoire de caractères selon la longueur et l’alphabet voulus (clé API, jeton, nonce)."
    },
    {
      "id": "random-string-generator-faq-2",
      "question": "Différence avec le générateur de mots de passe ?",
      "answer": "Même moteur sûr, mais orienté usage machine avec alphabet libre plutôt que lisibilité humaine."
    },
    {
      "id": "random-string-generator-faq-3",
      "question": "Puis-je définir mon propre alphabet ?",
      "answer": "Oui : saisissez vos caractères autorisés dans le champ personnalisé (ex. ABCDEF0123456789) pour remplacer les cases ci-dessus."
    },
    {
      "id": "random-string-generator-faq-4",
      "question": "Une valeur est-elle envoyée en ligne ?",
      "answer": "Jamais : génération 100 % locale sans compte ni journalisation côté serveur."
    },
    {
      "id": "random-string-generator-faq-5",
      "question": "Comment s’en servir ?",
      "answer": "Choisissez la longueur et les jeux de caractères ou tapez votre jeu personnalisé ; la chaîne et son entropie apparaissent aussitôt."
    },
    {
      "id": "random-string-generator-faq-6",
      "question": "Est-ce fiable pour des clés API ou tokens ?",
      "answer": "Oui, chaque tirage passe par Web Crypto API sans biais."
    },
    {
      "id": "random-string-generator-faq-7",
      "question": "Cela marche-t-il hors ligne ?",
      "answer": "Oui, une fois la page chargée tout s’exécute localement sans réseau."
    },
    {
      "id": "random-string-generator-faq-8",
      "question": "Quelle longueur choisir pour un jeton ?",
      "answer": "Visez au moins 128 bits d’entropie, soit environ 22 caractères alphanumériques (62 symboles)."
    },
    {
      "id": "random-string-generator-faq-9",
      "question": "Qu’est-ce que l’entropie ?",
      "answer": "La difficulté à deviner le secret en bits : longueur multipliée par le logarithme base 2 de la taille d’alphabet."
    },
    {
      "id": "random-string-generator-faq-10",
      "question": "Les chaînes sont-elles vraiment aléatoires ?",
      "answer": "Elles proviennent du générateur cryptographique navigateur sans biais de modulo."
    },
    {
      "id": "random-string-generator-faq-11",
      "question": "Puis-je créer une chaîne hexadécimale ?",
      "answer": "Oui, tapez 0123456789abcdef dans le champ personnalisé."
    },
    {
      "id": "random-string-generator-faq-12",
      "question": "Puis-je exclure les symboles ?",
      "answer": "Oui, décochez Symbole pour n’obtenir que lettres et chiffres."
    },
    {
      "id": "random-string-generator-faq-13",
      "question": "Qu’est-ce qu’un nonce ?",
      "answer": "Une valeur unique servant une seule fois pour bloquer toute relecture d’une requête."
    },
    {
      "id": "random-string-generator-faq-14",
      "question": "Deux chaînes peuvent-elles être identiques ?",
      "answer": "Avec 24 caractères alphanumériques il existe plus de 10^42 combinaisons : risque nul en pratique."
    },
    {
      "id": "random-string-generator-faq-15",
      "question": "Puis-je générer un slug ou nom de fichier ?",
      "answer": "Oui, prenez minuscules et chiffres sur 8 à 12 caractères, ou passez à UUID pour une unicité normalisée."
    },
    {
      "id": "random-string-generator-faq-16",
      "question": "Pourquoi un outil a-t-il refusé ma chaîne ?",
      "answer": "Souvent à cause d’un symbole spécial ou d’un plafond de taille ; décochez les symboles ou utilisez un alphabet sur mesure."
    },
    {
      "id": "random-string-generator-faq-17",
      "question": "Quelle est la longueur maximale ?",
      "answer": "Jusqu’à 256 caractères en une seule fois."
    },
    {
      "id": "random-string-generator-faq-18",
      "question": "Est-ce un bon mot de passe ?",
      "answer": "Oui si vous le sauvegardez dans un gestionnaire de mots de passe."
    },
    {
      "id": "random-string-generator-faq-19",
      "question": "La page conserve-t-elle mes chaînes générées ?",
      "answer": "Non : seules vos cases d’options restent en local, jamais les valeurs produites."
    },
    {
      "id": "random-string-generator-faq-20",
      "question": "Quels navigateurs sont compatibles ?",
      "answer": "Tous les navigateurs modernes bureau et mobile supportant Web Crypto API."
    },
    {
      "id": "random-string-generator-faq-21",
      "question": "Peut-on copier en un clic ?",
      "answer": "Oui, le bouton Copier place aussitôt la chaîne dans votre presse-papiers."
    },
    {
      "id": "random-string-generator-faq-22",
      "question": "Quand choisir une chaîne aléatoire plutôt qu’un UUID ?",
      "answer": "Pour maîtriser exactement longueur et alphabet plutôt que le format fixe 128 bits d’un UUID."
    }
  ],
  "guide": {
    "title": "Comment générer une chaîne aléatoire",
    "description": "Usages des jetons et nonces, calcul d’entropie selon l’alphabet choisi et sécurité Web Crypto."
  },
  "ui": {
    "emptyText": "Configurez la longueur et l’alphabet pour générer.",
    "engine": {
      "errNoSet": "Activez au moins un jeu ou saisissez un alphabet personnalisé.",
      "metaEntropy": "Entropie",
      "metaLength": "Longueur",
      "metaPool": "Alphabet",
      "bitsTpl": "{bits} bits",
      "charsTpl": "{n} car.",
      "strength": {
        "veryWeak": "Très faible",
        "weak": "Faible",
        "fair": "Moyenne",
        "strong": "Forte",
        "veryStrong": "Très forte"
      }
    }
  },
  "fields": {
    "length": {
      "label": "Longueur",
      "help": "Nombre de caractères."
    },
    "uppercase": {
      "label": "Majuscules (A-Z)",
      "group": "Jeux de caractères"
    },
    "lowercase": {
      "label": "Minuscules (a-z)",
      "group": "Jeux de caractères"
    },
    "numbers": {
      "label": "Chiffres (0-9)",
      "group": "Jeux de caractères"
    },
    "symbols": {
      "label": "Symboles (!@#$)",
      "group": "Jeux de caractères"
    },
    "custom": {
      "label": "Alphabet personnalisé (prioritaire)",
      "placeholder": "ex. ABCDEF0123456789"
    }
  }
};
