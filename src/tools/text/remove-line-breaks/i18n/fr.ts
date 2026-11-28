import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "remove-line-breaks",
  "name": "Supprimer les Sauts de Ligne",
  "seoTitle": "Supprimer les sauts de ligne en ligne",
  "description": "Supprimez les retours à la ligne d’un texte copié de PDF ou email pour le reformer en un paragraphe propre avec un espace simple.",
  "tagline": "Reconstitue les paragraphes coupés d’un PDF.",
  "knowledge": {
    "primaryConcepts": [
      "suppression des retours à la ligne"
    ],
    "realWorldUseCases": [
      "Recoller des phrases coupées à chaque ligne dans un PDF",
      "Nettoyer des e-mails enveloppés à 72 colonnes",
      "Préparer un texte continu avant traduction automatique",
      "Éliminer les retours LF et CRLF superflus en un clic"
    ],
    "commonMistakes": [
      "Croire qu’il ne supprime que les lignes vides (outil dédié)",
      "Coller cinq paragraphes et s’étonner qu’ils fusionnent"
    ]
  },
  "faqs": [
    {
      "id": "remove-line-breaks-faq-1",
      "question": "Que fait Supprimer les Sauts de Ligne ?",
      "answer": "Il remplace chaque retour à la ligne par un espace simple tout en rognant les bords pour recréer un paragraphe fluide."
    },
    {
      "id": "remove-line-breaks-faq-2",
      "question": "Laisse-t-il de doubles espaces aux coupures ?",
      "answer": "Jamais : toute suite de retours et d’espaces autour se réduit à un unique espace propre."
    },
    {
      "id": "remove-line-breaks-faq-3",
      "question": "Différence avec Supprimer les Lignes Vides ?",
      "answer": "Supprimer les sauts réunit tout en un bloc continu ; Supprimer les lignes vides ne retire que les rangées blanches en gardant la liste intacte."
    },
    {
      "id": "remove-line-breaks-faq-4",
      "question": "Pourquoi un copier-coller PDF casse-t-il les lignes ?",
      "answer": "De nombreux PDF et clients mail insèrent un retour dur (LF/CRLF) en fin de chaque ligne visuelle affichée."
    },
    {
      "id": "remove-line-breaks-faq-5",
      "question": "Ne supprime-t-il que les sauts vides ?",
      "answer": "Non : toutes les lignes sont jointes bout à bout. Utilisez Supprimer les lignes vides si vos éléments doivent rester superposés."
    },
    {
      "id": "remove-line-breaks-faq-6",
      "question": "Mes mots risquent-ils d’être collés sans espace ?",
      "answer": "Non, chaque coupure insère obligatoirement un espace (\"chat\\nnoir\" -> \"chat noir\")."
    },
    {
      "id": "remove-line-breaks-faq-7",
      "question": "Pourquoi mes séparations de paragraphes ont disparu ?",
      "answer": "L’outil ne peut pas deviner quels sauts étaient intentionnels ; nettoyez un paragraphe à la fois pour préserver la structure."
    },
    {
      "id": "remove-line-breaks-faq-8",
      "question": "Pourquoi voit-on des tirets isolés après un collage PDF ?",
      "answer": "Un mot coupé par césure en fin de ligne (\"informa-\\ntion\") devient \"informa- tion\" une fois l’espace inséré ; retirez \"- \" ensuite."
    }
  ],
  "guide": {
    "title": "Supprimer les sauts de ligne d’un texte copié",
    "description": "Reconstituer du texte coupé par un PDF ou un e-mail, comprendre LF/CRLF et éviter les faux tirets."
  },
  "ui": {
    "placeholder": "Collez du texte coupé par lignes depuis un PDF",
    "outputPlaceholder": "Le paragraphe continu s’affiche ici",
    "sampleText": "Ce texte copié depuis un\nfichier PDF contenait des\nsauts de ligne gênants.",
    "handoff": {
      "msgTpl": "Les {n} paragraphes forment désormais un seul bloc de texte.",
      "siblings": {
        "remove-blank-lines": "Supprimer Lignes Vides"
      }
    }
  }
};
