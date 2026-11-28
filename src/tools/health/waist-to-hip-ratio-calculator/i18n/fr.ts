import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur Ratio Taille-Hanches",
  "seoTitle": "Ratio Taille-Hanches (RTH / WHR) - Seuils OMS 2008",
  "description": "Calculez votre ratio taille-hanches (RTH) selon les seuils OMS 2008 hommes et femmes. Ne calcule pas le ratio taille sur stature.",
  "tagline": "Tour de taille sur tour de hanches avec le seuil OMS selon le sexe.",
  "craft": {
    "solves": "Saisir la taille en pouces et les hanches en centimètres produit quand même un quotient absurde ; garder la même unité évite l'erreur."
  },
  "citation": {
    "problem": "Divise le tour de taille par le tour de hanches et situe le résultat face aux seuils OMS 2008.",
    "nonGoal": "poser un diagnostic clinique, mesurer la masse grasse ou calculer le ratio taille-stature."
  },
  "guide": {
    "title": "Interpréter le ratio taille-hanches (RTH)",
    "description": "Les seuils OMS 2008 de 0,90 et 0,85, pourquoi ne pas confondre avec la stature et éviter les unités mélangées."
  },
  "fields": {
    "unit": {
      "label": "Unités",
      "options": {
        "metric": "Métrique (cm)",
        "imperial": "Impérial (in)"
      }
    },
    "sex": {
      "label": "Sexe",
      "options": {
        "male": "Homme",
        "female": "Femme"
      }
    },
    "waist": {
      "label": "Tour de taille",
      "help": "Centimètres en métrique, pouces en impérial. Au point le plus étroit, hors nombril."
    },
    "hip": {
      "label": "Tour de hanches",
      "help": "Au point le plus large des hanches, dans la même unité."
    }
  },
  "ui": {
    "emptyText": "Indiquez le tour de taille et le tour de hanches.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "votre système d'unités",
      "fieldSex": "le sexe pour le seuil",
      "fieldWaist": "le tour de taille",
      "fieldHip": "le tour de hanches",
      "errWaistMinTpl": "Le tour de taille doit être d'au moins {min} {u}.",
      "errHipMinTpl": "Le tour de hanches doit être d'au moins {min} {u}.",
      "bandHighTpl": "Égal ou supérieur à {cut}",
      "bandLowTpl": "Inférieur à {cut}",
      "heroLabel": "Ratio taille-hanches",
      "valMen": "hommes",
      "valWomen": "femmes",
      "decBmi": "Vérifier l'IMC pour le même gabarit",
      "decBodyFat": "Estimer la masse grasse avec un mètre",
      "decLeanMass": "Comparer les formules de masse maigre",
      "cardBand": "Seuil OMS 2008",
      "noteMen": "Hommes, 0,90",
      "noteWomen": "Femmes, 0,85",
      "insSummaryTpl": "Taille {waist} {u} divisée par hanches {hip} {u} vaut {ratio}. Le seuil élevé OMS pour {sex} est {cut}.",
      "insCaution": "Ceci est un seuil de repérage OMS 2008, non un diagnostic médical ni une mesure de graisse corporelle.",
      "asmUnits": "Unités",
      "valCm": "centimètres",
      "valIn": "pouces",
      "asmSex": "Sexe",
      "valMale": "homme",
      "valFemale": "femme",
      "asmCut": "Seuil",
      "valCutTpl": "OMS 2008, {cut} pour {sex}",
      "q1": "Qu'est-ce que le ratio taille-hanches ?",
      "q2": "Quels seuils sont jugés élevés ?",
      "q3": "Cela calcule-t-il le ratio taille sur stature ?",
      "explanation": "Le ratio taille-hanches divise la circonférence de taille par celle des hanches dans la même unité. Selon l'OMS (2008), 0,90 ou plus chez l'homme et 0,85 ou plus chez la femme indiquent un risque accru. Ce n'est pas un diagnostic médical."
    }
  },
  "knowledge": {
    "summary": "Divise le tour de taille par le tour de hanches, compare aux seuils OMS 2008 et prévient les mélanges d'unités.",
    "useCases": [
      "Situé votre ratio par rapport aux seuils OMS 0,90 (homme) et 0,85 (femme).",
      "Vérifier un rapport de 0,80 sous le seuil masculin de 0,90.",
      "Repérer immédiatement une discordance pouces contre centimètres."
    ],
    "mistakes": [
      "Mélanger pouces et centimètres entre taille et hanches.",
      "Prendre un seuil de dépistage pour un diagnostic médical.",
      "Attendre ici un indice rapporté à la stature."
    ]
  },
  "faqs": [
    {
      "id": "waist-to-hip-ratio-calculator-faq-1",
      "question": "Qu'est-ce que le ratio taille-hanches ?",
      "answer": "C'est le tour de taille divisé par le tour de hanches. Par exemple 80 cm / 100 cm donnent 0,80, sans unité si les deux mesures partagent la même."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-2",
      "question": "Quels ratios sont élevés pour hommes et femmes ?",
      "answer": "La consultation OMS 2008 fixe le seuil nettement accru à 0,90 ou plus chez l'homme et 0,85 ou plus chez la femme. 0,80 reste en dessous."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-3",
      "question": "Calcule-t-il le ratio taille-stature ?",
      "answer": "Non. La taille debout n'est pas demandée et n'entre pas dans ce calcul."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-4",
      "question": "Que se passe-t-il si une mesure est en pouces et l'autre en cm ?",
      "answer": "Diviser 32 par 102 donne 0,31, chiffre aberrant. Gardez strictement la même unité des deux côtés."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-5",
      "question": "Un ratio élevé diagnostique-t-il une obésité ?",
      "answer": "Non. C'est un indicateur statistique simple qui ne remplace jamais un avis médical."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-6",
      "question": "Où placer le mètre ruban ?",
      "answer": "À la partie la plus étroite de la taille et à la partie la plus large des hanches, avec la même unité."
    }
  ]
};
