import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Échapper / Déséchapper JSON",
  "seoTitle": "Échapper et Déséchapper Chaîne JSON en Ligne",
  "description": "Échappez du texte pour l'insérer dans une chaîne JSON valide ou déséchappez une chaîne JSON vers du texte brut dans votre navigateur.",
  "tagline": "Échapper un texte pour JSON ou déséchapper vers texte brut.",
  "craft": {
    "solves": "Coller du texte multi-ligne introduit des retours réels qui enfreignent la grammaire stricte des chaînes JSON."
  },
  "guide": {
    "title": "Comment échapper une chaîne JSON sans erreur",
    "description": "Quels caractères doivent être échappés en JSON RFC 8259, signification des séquences backslash et écueils classiques."
  },
  "ui": {
    "forwardLabel": "Échapper →",
    "inverseLabel": "Déséchapper ←",
    "outputLabel": "Sortie",
    "outputPlaceholder": "Le résultat apparaît ici…",
    "modeAriaLabel": "Sens de conversion",
    "inputAriaLabel": "Entrée",
    "outputAriaLabel": "Résultat converti",
    "swapLabel": "Inverser",
    "swapAriaLabel": "Inverser entrée et sortie",
    "displayName": "Chaîne JSON",
    "placeholder": "Saisissez un texte à échapper ou collez une chaîne JSON échappée.",
    "insight": "Une chaîne JSON interdit guillemets droits, antislashs et retours à la ligne bruts. L'échappement les remplace par \\\" \\\\ \\n \\t selon la RFC 8259.",
    "technical": [
      {
        "term": "Échappés",
        "detail": "\" \\ et contrôles U+0000..U+001F (plus U+2028/U+2029)"
      },
      {
        "term": "Séquences",
        "detail": "\\\" \\\\ \\/ \\b \\f \\n \\r \\t et \\uXXXX"
      },
      {
        "term": "Guillemets",
        "detail": "Sortie sans guillemets externes ; acceptés en entrée inverse"
      },
      {
        "term": "Norme",
        "detail": "Grammaire chaîne RFC 8259"
      }
    ],
    "engine": {
      "detEscaped": "Chaîne JSON échappée",
      "detText": "Texte",
      "errInvalidJsonStr": "Corps de chaîne JSON invalide (guillemet non échappé, caractère de contrôle ou \\u invalide).",
      "metaCharsIn": "Caractères entrée",
      "metaEscapedLen": "Long. échappée",
      "metaCharsOut": "Caractères sortie",
      "metaEscapes": "Séquences d'échappement",
      "metaBytes": "Octets UTF-8",
      "recNewlines": "Échapper les retours ligne en \\n",
      "recSingleQuotes": "Convertir guillemets simples en doubles"
    }
  },
  "knowledge": {
    "summary": "Échappe le texte pour les littéraux JSON et restaure les séquences antislash vers du texte lisible en local.",
    "useCases": [
      "Insérer un texte multi-ligne dans une clé de configuration JSON.",
      "Embarquer un document JSON complet comme chaîne dans un autre JSON.",
      "Préparer extraits de code ou logs pour une requête API.",
      "Relire facilement une chaîne échappée extraite de journaux."
    ],
    "mistakes": [
      "Échapper deux fois de suite et doubler tous les antislashs.",
      "Coller des retours à la ligne bruts dans une valeur entre guillemets."
    ]
  },
  "faqs": [
    {
      "id": "je-faq-1",
      "question": "Que veut dire échapper une chaîne JSON ?",
      "answer": "Remplacer guillemets doubles, antislashs et retours à la ligne par \\\", \\\\ et \\n pour ne pas casser la syntaxe JSON."
    },
    {
      "id": "je-faq-2",
      "question": "Quels caractères JSON impose-t-il d'échapper ?",
      "answer": "Uniquement trois groupes : le guillemet double, l'antislash et les caractères de contrôle U+0000 à U+001F. Accents et émojis sont valides tels quels."
    },
    {
      "id": "je-faq-3",
      "question": "La sortie inclut-elle les guillemets autour ?",
      "answer": "Non, seulement le contenu intérieur à coller dans vos guillemets existants. Le déséchappement accepte avec ou sans."
    },
    {
      "id": "je-faq-4",
      "question": "Pourquoi mon JSON échoue-t-il après collage ?",
      "answer": "Presque toujours à cause d'un guillemet non échappé ou d'un saut de ligne brut dans la chaîne."
    },
    {
      "id": "je-faq-5",
      "question": "Différence entre JSON escape et URL encode ?",
      "answer": "JSON utilise l'antislash pour les littéraux JSON ; l'URL utilise %20 pour les paramètres web."
    },
    {
      "id": "je-faq-6",
      "question": "Comment déséchapper une chaîne JSON ?",
      "answer": "Collez-la en mode déséchappement : \\n redevient un saut de ligne réel et \\\" un guillemet."
    },
    {
      "id": "je-faq-7",
      "question": "Puis-je échapper tout un document JSON ?",
      "answer": "Oui, fréquent pour imbriquer un JSON dans un champ texte ; surveillez simplement le cumul d'antislashs."
    },
    {
      "id": "je-faq-8",
      "question": "Mes textes partent-ils sur un serveur ?",
      "answer": "Non, tout s'exécute localement dans votre navigateur."
    }
  ]
};
