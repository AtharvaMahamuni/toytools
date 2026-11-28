import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Convertisseur Punycode",
  "seoTitle": "Convertisseur Punycode - Domaines IDN Unicode et xn--",
  "description": "Convertissez les noms de domaine internationalisés (IDN) entre Unicode et Punycode (xn--) localement dans votre navigateur.",
  "tagline": "Convertir un domaine entre Unicode et Punycode xn--.",
  "craft": {
    "solves": "Les labels DNS copiés sans le préfixe xn-- échouent au décodage ; l'outil propose de le préfixer en un clic."
  },
  "guide": {
    "title": "Qu'est-ce que le Punycode (IDN & xn--)",
    "description": "Comment Punycode adapte les accents au DNS strictement ASCII et révèle les faux domaines ressemblants."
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
    "displayName": "Punycode",
    "placeholder": "Entrez un domaine Unicode (ex. münchen.de) ou en xn--.",
    "insight": "Punycode permet aux noms de domaine internationalisés (IDN) de circuler dans le DNS ASCII : münchen.de devient xn--mnchen-3ya.de via le préfixe xn--.",
    "technical": [
      {
        "term": "Standard",
        "detail": "RFC 3492 (Bootstring) utilisé par IDNA"
      },
      {
        "term": "Préfixe",
        "detail": "Chaque label encodé débute par \"xn--\""
      },
      {
        "term": "Portée",
        "detail": "Par label entre points ; les labels ASCII restent inchangés"
      },
      {
        "term": "Note",
        "detail": "Punycode brut sans normalisation IDNA complète"
      }
    ],
    "engine": {
      "detAscii": "ASCII",
      "errBadPunycodeTpl": "Label Punycode invalide près de « {bad} ».",
      "recAddPrefix": "Ajouter le préfixe xn-- et décoder"
    }
  },
  "knowledge": {
    "summary": "Convertit chaque label de domaine entre Unicode et Punycode (xn--) pour vérifier IDN et liens douteux.",
    "useCases": [
      "Inspecter un nom de domaine accentué avant dépôt.",
      "Révéler le véritable nom Unicode d'un lien xn--.",
      "Repérer les domaines imitateurs par homographes.",
      "Déboguer DNS, messagerie ou certificats TLS avec IDN."
    ],
    "mistakes": [
      "Tenter d'encoder toute l'URL au lieu du seul nom d'hôte.",
      "Confondre Punycode avec un mécanisme de sécurité."
    ]
  },
  "faqs": [
    {
      "id": "puny-faq-1",
      "question": "Qu'est-ce que le Punycode ?",
      "answer": "Un encodage RFC 3492 traduisant l'Unicode avec les seules lettres ASCII, chiffres et tirets permis par le DNS. münchen.de s'écrit xn--mnchen-3ya.de."
    },
    {
      "id": "puny-faq-2",
      "question": "Que veut dire le préfixe \"xn--\" ?",
      "answer": "C'est le préfixe ACE indiquant qu'un label de domaine est encodé en Punycode."
    },
    {
      "id": "puny-faq-3",
      "question": "Pourquoi seule une partie du domaine a été convertie ?",
      "answer": "Punycode traite indépendamment chaque segment séparé par un point ; les segments déjà ASCII comme \".com\" ou \".de\" ne changent pas."
    },
    {
      "id": "puny-faq-4",
      "question": "Quelle différence avec l'encodage URL ?",
      "answer": "Punycode encode le nom de domaine (hôte), alors que l'encodage pourcent (%) protège le chemin et la requête."
    },
    {
      "id": "puny-faq-5",
      "question": "Punycode sert-il à imiter un site légitime ?",
      "answer": "Des attaquants exploitent des lettres visuellement proches d'autres alphabets ; décoder un domaine xn-- ici révèle la supercherie."
    },
    {
      "id": "puny-faq-6",
      "question": "Applique-t-il toute la normalisation IDNA ?",
      "answer": "Il exécute le Punycode RFC 3492 pur par label, sans mise en minuscules ni normalisation complète de bureau d'enregistrement."
    },
    {
      "id": "puny-faq-7",
      "question": "Différence entre Punycode et UTF-8 ?",
      "answer": "UTF-8 encode tout texte et chemin d'URL en octets ; Punycode adapte un seul label d'hôte au jeu restreint du DNS."
    },
    {
      "id": "puny-faq-8",
      "question": "Punycode est-il du chiffrement ?",
      "answer": "Non. C'est une transformation totalement réversible et publique."
    },
    {
      "id": "puny-faq-9",
      "question": "Pourquoi ma chaîne xn-- ne se décode-t-elle pas ?",
      "answer": "Elle est tronquée ou comporte un caractère non valide après \"xn--\" selon RFC 3492."
    }
  ]
};
