import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "coin-flipper",
  "name": "Pile ou Face en Ligne",
  "seoTitle": "Lancer une Pièce (Pile ou Face) en Ligne",
  "description": "Lancez une pièce virtuelle équitable 1 à 500 fois dans votre navigateur avec Pile/Face ou Oui/Non et la probabilité réelle de la série.",
  "tagline": "Lancer de pièce équitable, 1 ou 500 fois en local.",
  "knowledge": {
    "primaryConcepts": [
      "lancer de pièce équitable"
    ],
    "realWorldUseCases": [
      "Trancher rapidement avec Pile ou Face ou Oui ou Non",
      "Simuler 500 lancers pour démontrer la loi des grands nombres",
      "Vérifier la fréquence réelle d’un tirage déséquilibré sur 10 essais",
      "Tirer au sort sans biais matériel via Web Crypto"
    ],
    "commonMistakes": [
      "Croire qu’après quatre piles d’affilée, face a plus de chances de sortir",
      "Penser que 8 piles sur 10 signifient un tirage truqué"
    ]
  },
  "faqs": [
    {
      "id": "coin-faq-1",
      "question": "Un lancer numérique est-il vraiment à 50/50 ?",
      "answer": "Oui, encore plus neutre qu’une pièce réelle car il utilise Web Crypto sans défaut d’équilibrage ni habitude du pouce."
    },
    {
      "id": "coin-faq-2",
      "question": "Pourquoi ai-je obtenu huit piles sur dix ?",
      "answer": "Un écart aussi fort ou pire arrive dans environ 11 % des séries de 10 (1 fois sur 9). Les petits échantillons produisent naturellement des séries irrégulières."
    },
    {
      "id": "coin-faq-3",
      "question": "Après quatre piles, face est-il plus probable ?",
      "answer": "Non : la pièce n’a aucune mémoire et chaque nouveau lancer reste exactement à 50/50."
    },
    {
      "id": "coin-faq-4",
      "question": "Combien de lancers pour voir l’équilibre 50/50 ?",
      "answer": "Autour d’un millier pour que le pourcentage se stabilise généralement entre 47 % et 53 %."
    },
    {
      "id": "coin-faq-5",
      "question": "Puis-je lancer Oui/Non au lieu de Pile/Face ?",
      "answer": "Oui, choisissez Pile/Face, Oui/Non, Vrai/Faux ou A/B selon votre décision."
    },
    {
      "id": "coin-faq-6",
      "question": "Combien de lancers puis-je faire à la fois ?",
      "answer": "Jusqu’à 500 lancers d’un coup avec total cumulé, entièrement dans votre navigateur sans envoi de données."
    }
  ],
  "guide": {
    "title": "Pile ou face et pourquoi une série est normale",
    "description": "Comprendre la probabilité réelle de 8 piles sur 10, l’erreur du parieur et le tirage cryptographique sans biais."
  },
  "ui": {
    "engine": {
      "pctUnder1": "moins de 1",
      "pctOver99": "plus de 99",
      "metaFlips": "Lancers",
      "faces": {
        "heads-tails": [
          "Pile",
          "Face"
        ],
        "yes-no": [
          "Oui",
          "Non"
        ],
        "true-false": [
          "Vrai",
          "Faux"
        ],
        "a-b": [
          "A",
          "B"
        ]
      },
      "noteEvenTpl": "{heads} {low} et {tails} {lowTails}. Une égalité parfaite sur {n} lancers ne survient que {pct}% du temps.",
      "noteUnevenTpl": "{heads} {low}, {tails} {lowTails}. Un partage aussi déséquilibré survient dans {pct}% des séries de {n} lancers."
    }
  },
  "fields": {
    "flips": {
      "label": "Nombre de lancers"
    },
    "faces": {
      "label": "Faces",
      "options": {
        "heads-tails": "Pile et Face",
        "yes-no": "Oui et Non",
        "true-false": "Vrai et Faux",
        "a-b": "A et B"
      }
    }
  }
};
