import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "emergency-fund-calculator",
  "name": "Calculateur Fonds d’Urgence",
  "seoTitle": "Calculer son Fonds d’Urgence en Ligne",
  "description": "Estimez votre épargne de précaution à partir de vos dépenses mensuelles essentielles et suivez votre progression dans le navigateur.",
  "tagline": "Calculez votre matelas de sécurité selon vos dépenses.",
  "knowledge": {
    "primaryConcepts": [
      "fonds d’urgence (épargne de précaution)"
    ],
    "realWorldUseCases": [
      "Dimensionner une réserve de 3 à 6 mois de charges essentielles",
      "Adapter l’objectif à 9–12 mois pour indépendants",
      "Mesurer le montant restant à épargner jusqu’au plafond",
      "Sécuriser son coussin avant d’investir en bourse"
    ],
    "commonMistakes": [
      "Calculer sur le salaire brut au lieu des dépenses vitales",
      "Placer cette épargne disponible sur des actifs risqués"
    ]
  },
  "faqs": [
    {
      "id": "ef-faq-1",
      "question": "Combien faut-il dans un fonds d’urgence ?",
      "answer": "En règle générale trois à six mois de dépenses indispensables. Multipliez vos charges mensuelles par le nombre de mois choisi ; davantage si vos revenus fluctuent."
    },
    {
      "id": "ef-faq-2",
      "question": "Puis-je viser 8 mois de dépenses ?",
      "answer": "Oui : vous pouvez ajuster librement la couverture entre 1 et 24 mois selon votre sécurité d’emploi et votre foyer."
    },
    {
      "id": "ef-faq-3",
      "question": "Faut-il partir des revenus ou des dépenses ?",
      "answer": "Des dépenses essentielles (loyer, alimentation, factures, mensualités minimales), car le fonds sert uniquement à payer vos charges vitales."
    },
    {
      "id": "ef-faq-4",
      "question": "Mes chiffres financiers restent-ils privés ?",
      "answer": "Oui. Tout se calcule localement dans votre navigateur sans aucune transmission serveur."
    },
    {
      "id": "ef-faq-5",
      "question": "Combien de mois faut-il couvrir ?",
      "answer": "Trois mois conviennent souvent aux salariés stables, six mois représentent la référence courante et neuf à douze mois rassurent les indépendants."
    },
    {
      "id": "ef-faq-6",
      "question": "Où placer ce fonds d’urgence ?",
      "answer": "Sur un support sûr et immédiatement disponible sans perte en capital, comme un livret réglementé ou un compte sur livret."
    },
    {
      "id": "ef-faq-7",
      "question": "Quelles dépenses compter exactement ?",
      "answer": "Logement, énergie, alimentation courante, transports nécessaires, assurances et échéances obligatoires en excluant les sorties superflues."
    },
    {
      "id": "ef-faq-8",
      "question": "Comment constituer ce matelas ?",
      "answer": "Automatisez un virement mensuel régulier en utilisant le calculateur d’objectif d’épargne pour chiffrer l’effort mensuel."
    },
    {
      "id": "ef-faq-9",
      "question": "Dois-je investir ce fonds en bourse ?",
      "answer": "Non : l’argent doit être intact le jour J sans risque de krach. N’investissez que l’excédent une fois le coussin rempli."
    }
  ],
  "guide": {
    "title": "Quel montant pour votre fonds d’urgence ?",
    "description": "Calculer votre épargne de précaution sur vos dépenses essentielles, où la placer et comment la compléter."
  },
  "ui": {
    "scenarios": {
      "Student": "Étudiant",
      "Family": "Famille",
      "Freelancer": "Indépendant"
    },
    "engine": {
      "fieldExpenses": "vos dépenses mensuelles",
      "fieldMonths": "un nombre de mois",
      "fieldSaved": "votre épargne actuelle",
      "heroLabel": "Fonds recommandé",
      "heroNoteTpl": "{months} mois de dépenses",
      "cardProgress": "Progression",
      "cardRemaining": "Reste à épargner",
      "cardSaved": "Déjà épargné",
      "partSaved": "Épargné",
      "partRemaining": "Restant",
      "insComplete": "Votre fonds d’urgence est complet : vous disposez d’une solide sécurité financière.",
      "insProgressTpl": "Vous êtes à {pct} de l’objectif, il reste {remaining} à mettre de côté.",
      "insGuideline": "La règle usuelle est de 3 à 6 mois de dépenses, ou plus en cas de revenus variables.",
      "msComplete": "Fonds d’urgence complet",
      "msHalf": "À mi-chemin",
      "asmExpenses": "Dépenses mensuelles",
      "asmCover": "Couverture visée",
      "coverTpl": "{months} mois",
      "decSavingsGoal": "Planifier l’épargne mensuelle pour combler l’écart",
      "decCompound": "Faire fructifier l’excédent avec les intérêts composés",
      "q1": "Combien épargner chaque mois pour finir ?",
      "q2": "Où conserver mon fonds d’urgence ?",
      "vizTitle": "Avancement du fonds d’urgence",
      "explanationMetTpl": "Avec {expenses} de dépenses mensuelles, {months} mois représentent {recommended}. Cet objectif est déjà atteint.",
      "explanationTpl": "Avec {expenses} par mois, un coussin de {months} mois atteint {recommended}. Avec {saved} épargnés, il manque {remaining}."
    }
  },
  "fields": {
    "expenses": {
      "label": "Dépenses mensuelles essentielles"
    },
    "months": {
      "label": "Mois de couverture"
    },
    "saved": {
      "label": "Épargne actuelle"
    }
  }
};
