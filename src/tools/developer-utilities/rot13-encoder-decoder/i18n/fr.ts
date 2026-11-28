import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Encodeur et Décodeur ROT13",
  "seoTitle": "Encodeur Décodeur ROT13 en Ligne - Chiffre de César",
  "description": "Encodez ou décodez un texte ROT13 (rotation de 13 lettres) instantanément dans votre navigateur. Simple obfuscation, non chiffré.",
  "tagline": "ROT13 en un seul passage dans les deux sens.",
  "craft": {
    "solves": "Beaucoup cherchent un décodeur ROT13 séparé sans voir que ROT13 est symétrique et s'inverse lui-même."
  },
  "guide": {
    "title": "Qu'est-ce que ROT13 et comment ça marche",
    "description": "ROT13 décale les lettres de 13 rangs et sert son propre inverse. Utile pour les spoilers, jamais pour la sécurité."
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
    "displayName": "ROT13",
    "placeholder": "Saisissez ou collez un texte ; ROT13 opère à l'identique dans les deux sens.",
    "craftNote": "ROT13 est symétrique : appliquer le décalage deux fois restitue exactement le texte initial.",
    "insight": "ROT13 décale chaque lettre latine de 13 places (A devient N et N devient A). Appliqué deux fois, il restaure le texte ; parfait pour masquer des spoilers.",
    "technical": [
      {
        "term": "Chiffrement",
        "detail": "Décalage de César de 13 sur A-Z et a-z"
      },
      {
        "term": "Auto-inverse",
        "detail": "encode(encode(x)) = x en un bouton"
      },
      {
        "term": "Intacts",
        "detail": "Chiffres, ponctuation, espaces et accents"
      },
      {
        "term": "Sécurité",
        "detail": "Aucune : simple obfuscation réversible"
      }
    ],
    "engine": {
      "detText": "Texte",
      "metaRotated": "Lettres pivotées",
      "metaUnchanged": "Caractères inchangés",
      "metaLength": "Longueur",
      "metaBytes": "Octets UTF-8"
    }
  },
  "knowledge": {
    "summary": "Pivote les lettres latines de 13 positions pour encoder ou décoder en un passage directement dans le navigateur.",
    "useCases": [
      "Déchiffrer un spoiler ou indice de forum.",
      "Masquer des indices de géocaching ou devinettes.",
      "Dissimuler une réponse juste sous la question d'un quiz.",
      "Illustrer les chiffres par substitution en programmation."
    ],
    "mistakes": [
      "Employer ROT13 pour protéger un mot de passe ou secret.",
      "Croire que chiffres et caractères accentués sont aussi transformés."
    ]
  },
  "faqs": [
    {
      "id": "rot13-faq-1",
      "question": "Qu'est-ce que ROT13 ?",
      "answer": "Une substitution qui décale chaque lettre latine de 13 positions (A devient N). La casse reste conservée et le reste ne bouge pas."
    },
    {
      "id": "rot13-faq-2",
      "question": "Pourquoi encodage et décodage sont-ils identiques ?",
      "answer": "Comme l'alphabet compte 26 lettres et 13 en est la moitié, deux rotations font 26 et ramènent au départ."
    },
    {
      "id": "rot13-faq-3",
      "question": "ROT13 est-il un vrai chiffrement ?",
      "answer": "Non. Sans clé secrète, tout le monde peut inverser la rotation aussitôt. Il ne sert qu'aux spoilers."
    },
    {
      "id": "rot13-faq-4",
      "question": "Mon texte part-il sur un serveur ?",
      "answer": "Non. Toute la rotation tourne localement dans votre navigateur."
    },
    {
      "id": "rot13-faq-5",
      "question": "À quoi sert concrètement ROT13 ?",
      "answer": "À cacher des spoilers, réponses de quiz, indices d'énigmes ou punchlines face à une lecture accidentelle."
    },
    {
      "id": "rot13-faq-6",
      "question": "Qu'advient-il des chiffres et accents ?",
      "answer": "Ils traversent inchangés ; seuls les 26 caractères latins sans accent A-Z et a-z tournent."
    },
    {
      "id": "rot13-faq-7",
      "question": "Quel lien avec le chiffre de César ?",
      "answer": "C'est le cas particulier de César à décalage 13, le seul auto-inverse sur 26 lettres."
    }
  ]
};
