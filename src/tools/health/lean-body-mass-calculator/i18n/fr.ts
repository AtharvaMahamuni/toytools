import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur de Masse Maigre",
  "seoTitle": "Calculateur de Masse Maigre - Boer, James et Hume",
  "description": "Estimez votre masse corporelle maigre avec les formules de Boer, James et Hume côte à côte, ainsi que l'écart en kilos.",
  "tagline": "Boer, James et Hume côte à côte avec l'écart en kilos.",
  "craft": {
    "solves": "Pour les gabarits plus lourds, Boer et Hume divergent de plusieurs kilos, et un chiffre unique masque la formule utilisée."
  },
  "citation": {
    "problem": "Compare les estimations de masse maigre de Boer, James et Hume à partir de la taille, du poids et du sexe.",
    "nonGoal": "calculer une dose médicamenteuse, mesurer la masse grasse ni envoyer de données."
  },
  "guide": {
    "title": "Comment estimer sa masse corporelle maigre",
    "description": "Ce qu'est la masse maigre, comment diffèrent Boer, James et Hume à 80 kg pour 180 cm, et pourquoi ce chiffre n'est pas un dosage."
  },
  "fields": {
    "unit": {
      "label": "Unités",
      "options": {
        "metric": "Métrique (kg, cm)",
        "imperial": "Impérial (lb, in)"
      }
    },
    "sex": {
      "label": "Sexe",
      "options": {
        "male": "Homme",
        "female": "Femme"
      }
    },
    "weight": {
      "label": "Poids",
      "help": "Kilogrammes en métrique, livres en impérial."
    },
    "height": {
      "label": "Taille",
      "help": "Centimètres en métrique, pouces totaux en impérial. Pas de mètres."
    }
  },
  "ui": {
    "emptyText": "Indiquez taille, poids et sexe pour comparer les estimations de masse maigre de Boer, James et Hume.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "votre système d'unités",
      "fieldSex": "le sexe pour les formules",
      "fieldWeight": "votre poids",
      "fieldHeight": "votre taille",
      "errHeightCmTpl": "La taille doit être d'au moins {min} cm. Pas en mètres : saisissez des centimètres (ex. 180).",
      "errHeightInTpl": "La taille doit être d'au moins {min} in. Saisissez les pouces totaux.",
      "heroLabel": "Masse corporelle maigre",
      "heroNote": "Formule de Boer",
      "cardJames": "Formule de James",
      "cardHume": "Formule de Hume",
      "cardSpread": "Écart entre formules",
      "noteRawGap": "écart brut avant borne",
      "noteMaxMin": "maximum moins minimum",
      "cardImpliedFat": "Masse grasse implicite (Boer)",
      "insCompareTpl": "Boer donne {boer}, James {james} et Hume {hume}. L'écart est de {spread}.",
      "insFatTpl": "La masse grasse implicite selon Boer vaut {fat} % du poids total. Ce n'est pas une mesure directe.",
      "insCaution": "Ces formules estiment la masse maigre statistiquement. Elles ne constituent ni une mesure clinique ni une posologie.",
      "insClampedTpl": "{names} dépassait le poids total et a été borné. L'écart de {spread} reflète la différence brute.",
      "wordAnd": "et",
      "decBodyFat": "Estimer la masse grasse avec un mètre ruban",
      "decIdealWeight": "Voir le poids idéal selon taille et sexe",
      "decBmi": "Calculer l'IMC pour ce gabarit",
      "asmUnits": "Unités",
      "valMetric": "métrique (kg, cm)",
      "valImperial": "impérial (lb, in)",
      "asmSex": "Sexe",
      "valMale": "homme",
      "valFemale": "femme",
      "asmFormulas": "Formules",
      "asmHero": "Principal",
      "valHero": "Boer, référence clinique courante",
      "q1": "Qu'est-ce que la masse maigre ?",
      "q2": "Pourquoi les trois formules divergent-elles ?",
      "q3": "Est-ce une dose médicale ?",
      "explanation": "La masse maigre correspond au poids du corps sans la graisse. Boer (1984), James (1976) et Hume (1966) l'estiment selon taille, poids et sexe. Leur affichage simultané montre clairement l'écart entre modèles. Ce n'est ni une mesure directe ni un dosage médical."
    }
  },
  "knowledge": {
    "summary": "Estime la masse corporelle maigre avec Boer 1984, James 1976 et Hume 1966 côte à côte et leur écart.",
    "useCases": [
      "Comparer Boer, James et Hume avant de retenir une valeur de masse maigre.",
      "Estimer la part non grasse du poids affiché sur la balance.",
      "Évaluer l'écart en kilos entre équations sur un gabarit donné."
    ],
    "mistakes": [
      "Saisir la taille en mètres (1,8) au lieu des centimètres (180).",
      "Recopier une seule estimation comme posologie médicale.",
      "Lire un résultat isolé sans identifier sa formule."
    ]
  },
  "faqs": [
    {
      "id": "lean-body-mass-calculator-faq-1",
      "question": "Qu'est-ce que la masse maigre ?",
      "answer": "C'est le poids total moins la masse grasse : muscles, os, organes et eau. Pour un homme de 80 kg et 180 cm, la formule de Boer estime 61,4 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-2",
      "question": "Quelle différence entre Boer, James et Hume ?",
      "answer": "Uniquement l'ajustement mathématique. Boer (1984) est linéaire et sert d'indicateur principal ; James (1976) utilise le carré du rapport poids/taille en cm ; Hume (1966) donne 57,8 kg pour ce même profil."
    },
    {
      "id": "lean-body-mass-calculator-faq-3",
      "question": "Pourquoi les trois formules divergent-elles ?",
      "answer": "Elles ont été calibrées sur des cohortes différentes. À 80 kg et 180 cm l'écart est de 4,9 kg ; à 120 kg et 170 cm il atteint 7,5 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-4",
      "question": "Comment calculer la masse maigre depuis le taux de gras ?",
      "answer": "Via Masse maigre = poids x (1 - taux de gras). À 80 kg et 20 %, cela fait 64 kg. Ici, l'outil estime sans mesure directe de graisse."
    },
    {
      "id": "lean-body-mass-calculator-faq-5",
      "question": "Quelle formule utiliser ?",
      "answer": "Boer est généralement choisie par défaut en clinique, tout en gardant James et Hume affichées à côté pour apprécier l'incertitude."
    },
    {
      "id": "lean-body-mass-calculator-faq-6",
      "question": "Peut-on s'en servir pour doser un médicament ?",
      "answer": "Non. Chez les personnes plus lourdes, l'écart dépasse 7 kg. Seul un clinicien peut déterminer une posologie."
    },
    {
      "id": "lean-body-mass-calculator-faq-7",
      "question": "Pourquoi James chute-t-elle à très fort poids ?",
      "answer": "James soustrait un terme au carré du poids sur la taille, ce qui fait baisser sa courbe à IMC très élevé. Lisez alors plutôt Boer et Hume."
    }
  ]
};
