import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "rule-of-72-calculator",
  "name": "Calculateur Règle des 72",
  "seoTitle": "Calculateur de la Règle de 72 en Ligne",
  "description": "Estimez le nombre d’années pour doubler un capital via la règle des 72 et comparez immédiatement avec la formule logarithmique exacte.",
  "tagline": "Temps de doublement estimé par 72 divisé par le taux.",
  "knowledge": {
    "primaryConcepts": [
      "règle de 72"
    ],
    "realWorldUseCases": [
      "Évaluer de tête quand un placement à 8 % doublera",
      "Trouver le taux requis pour doubler un capital en 10 ans",
      "Chiffrer en combien d’années l’inflation divise par deux le pouvoir d’achat",
      "Comparer l’estimation rapide à la formule exacte"
    ],
    "commonMistakes": [
      "Diviser par 0,08 au lieu de 8 pour un taux de 8 %",
      "Croire l’approximation exacte à 2 % ou 30 %"
    ]
  },
  "faqs": [
    {
      "id": "r72-faq-1",
      "question": "Qu’est-ce que la règle des 72 ?",
      "answer": "Une méthode de calcul mental pour estimer en combien d’années un placement double : divisez 72 par le taux annuel en pourcent (à 8 %, 72/8 = 9 ans)."
    },
    {
      "id": "r72-faq-2",
      "question": "Quelle est sa précision ?",
      "answer": "Très fidèle entre 6 % et 10 %. Aux taux très bas ou élevés, la formule exacte ln(2) / ln(1 + r) s’en écarte un peu, affichée ici en parallèle."
    },
    {
      "id": "r72-faq-3",
      "question": "Pourquoi 72 fonctionne-t-il ?",
      "answer": "Ce nombre approche ln(2) tout en se divisant facilement par 2, 3, 4, 6, 8, 9 et 12."
    },
    {
      "id": "r72-faq-4",
      "question": "Quel rendement pour doubler en 10 ans ?",
      "answer": "Inversez le calcul : 72 / 10 = 7,2 % par an (et environ 14,4 % pour doubler en 5 ans)."
    },
    {
      "id": "r72-faq-5",
      "question": "La règle s’applique-t-elle à l’inflation ?",
      "answer": "Oui à l’envers : avec 3 % d’inflation annuelle, les prix doublent et le pouvoir d’achat chute de moitié en 72 / 3 = 24 ans."
    },
    {
      "id": "r72-faq-6",
      "question": "Est-ce la même chose que les intérêts composés ?",
      "answer": "Non, ce n’est qu’un raccourci issu des intérêts composés qui estime uniquement le temps de doublement sans versements réguliers."
    },
    {
      "id": "r72-faq-7",
      "question": "Quel taux de croissance retenir ?",
      "answer": "Selon l’actif : les marchés actions larges ont tourné historiquement autour de 7–10 % nominaux, moins sur livret. Soyez prudent."
    }
  ],
  "guide": {
    "title": "Qu’est-ce que la règle de 72 ?",
    "description": "Calculer rapidement le doublement d’un placement, comparer avec la formule exacte et estimer l’impact de l’inflation."
  },
  "ui": {
    "engine": {
      "fieldRate": "un taux de croissance",
      "errRateZero": "Saisissez un taux supérieur à zéro pour estimer la durée.",
      "heroLabel": "Temps pour doubler",
      "heroNoteTpl": "à {rate} par an",
      "cardExact": "Durée exacte de doublement",
      "cardQuad": "Temps pour quadrupler",
      "insRuleTpl": "À {rate}, votre capital double environ tous les {years} selon la règle des 72.",
      "insClose": "La règle des 72 est très proche du calcul exact à ce taux.",
      "insFar": "La règle de 72 reste une approximation : aux taux extrêmes, la durée exacte s’en écarte.",
      "asmRate": "Taux annuel",
      "asmCompound": "Capitalisation",
      "asmAnnual": "annuelle",
      "msWithin10": "Double en moins de 10 ans",
      "decCompound": "Projeter la croissance exacte d’une somme",
      "decInflation": "Comparer avec l’effet de l’inflation",
      "q1": "Combien vaudra une somme précise au bout du compte ?",
      "q2": "Ce rendement bat-il l’inflation ?",
      "explanationTpl": "La règle divise 72 par le taux pour estimer le doublement. Exemples courants : {rows}."
    }
  },
  "fields": {
    "rate": {
      "label": "Taux de croissance annuel"
    }
  }
};
