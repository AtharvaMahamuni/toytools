import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur de VO2 Max",
  "seoTitle": "Calculateur de VO2 Max - Test de Cooper et Pouls",
  "description": "Estimez votre VO2 max via le test de Cooper sur 12 minutes ou le pouls au repos (Uth), tout en gardant les deux méthodes clairement distinctes.",
  "tagline": "Distance de Cooper ou pouls au repos gardés séparés en ml/kg/min.",
  "craft": {
    "solves": "Le test de Cooper et l'équation d'Uth divergent souvent de 5 ml/kg/min ou plus ; un chiffre unique cache quelle méthode l'a produit."
  },
  "citation": {
    "problem": "Sert à estimer la VO2 max d'après une course de 12 minutes ou d'après l'âge et le pouls au repos.",
    "nonGoal": "diagnostiquer la santé, remplacer un test d'effort ni calculer un âge de forme."
  },
  "guide": {
    "title": "Comment estimer sa VO2 max sur le terrain",
    "description": "Le test de Cooper sur 2,4 km face à l'estimation d'Uth par pouls au repos, et pourquoi les deux résultats restent distincts."
  },
  "fields": {
    "unit": {
      "label": "Unité de distance",
      "options": {
        "km": "Kilomètres",
        "mi": "Miles"
      }
    },
    "distance": {
      "label": "Distance en 12 min",
      "help": "Distance parcourue en 12 minutes. Laissez vide pour n'utiliser que le pouls."
    },
    "age": {
      "label": "Âge",
      "help": "Années. Utilisé uniquement avec le pouls au repos."
    },
    "resting": {
      "label": "Pouls au repos",
      "help": "Battements par minute au calme."
    }
  },
  "ui": {
    "emptyText": "Saisissez une distance sur douze minutes ou bien votre âge et votre pouls au repos.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "une unité de distance",
      "fieldDistance": "distance",
      "fieldAge": "âge",
      "fieldResting": "pouls au repos",
      "errAgeMin": "L'âge doit être d'au moins 10 ans, ou laissez-le vide.",
      "errRestMin": "Le pouls au repos doit être d'au moins 30 bpm, ou laissez-le vide.",
      "errMetresKm": "La distance est en kilomètres (ex. 2,4 km), pas en mètres comme 2400.",
      "errMetresMi": "La distance est en miles (ex. 1,5 mi), pas en yards ni en mètres.",
      "errRecordKm": "Cette distance dépasse le record du monde sur 12 minutes. Un Cooper tourne souvent autour de 2,4 km.",
      "errRecordMi": "Cette distance dépasse le record du monde sur 12 minutes. Un Cooper tourne autour de 1,5 mile.",
      "errShortKm": "Le champ est en kilomètres ; 0,5 km est trop court pour un test de douze minutes.",
      "errShortMi": "Le champ est en miles ; 0,3 mi est trop court pour un test de douze minutes.",
      "errMissing": "Saisissez une distance sur douze minutes ou un âge et un pouls au repos.",
      "heroLabel": "VO2 max",
      "noteCooper": "Test de Cooper (12 min)",
      "noteUth": "Uth pouls au repos",
      "cardPulseEst": "Estimation par pouls au repos",
      "notePulseTanaka": "Uth avec FC max Tanaka",
      "cardHrMax": "FC maximale estimée",
      "noteTanaka": "Tanaka : 208 moins 0,7 x âge",
      "insCooperTpl": "{d} {u} en douze minutes donnent selon Cooper {vo2}.",
      "insPulseTpl": "Un pouls au repos de {rest} bpm à {age} ans donne selon Uth {vo2} (FC max Tanaka {hrMax}).",
      "insCaution": "Ce sont des estimations de terrain qui ne remplacent ni un test respiratoire ni ne donnent d'âge fitness.",
      "asmUnit": "Unité de distance",
      "valKm": "kilomètres",
      "valMi": "miles",
      "valCooper": "distance sur douze minutes, 1968",
      "asmPulse": "Pouls au repos",
      "valPulse": "Uth 2004 avec Tanaka 2001",
      "decHr": "Définir vos zones cardiaques selon l'âge",
      "decPace": "Convertir distance et temps en allure",
      "q1": "Qu'est-ce que la VO2 max ?",
      "q2": "Comment le test de Cooper estime-t-il la VO2 max ?",
      "q3": "Cela calcule-t-il l'âge fitness ?",
      "explanation": "La VO2 max représente la consommation maximale d'oxygène en ml/kg/min. Cooper (1968) part des mètres parcourus en 12 minutes ; Uth (2004) divise la FC max de Tanaka par le pouls au repos et multiplie par 15,3. Les deux méthodes restent toujours séparées."
    }
  },
  "knowledge": {
    "summary": "Estime la VO2 max par le test de Cooper de 12 minutes ou le pouls au repos (Uth), en gardant chaque chiffre identifié.",
    "useCases": [
      "Interpréter un test de Cooper de 2,4 km en ml/kg/min.",
      "Comparer ce test de course avec une estimation basée sur 60 bpm au repos.",
      "Laisser une méthode vide pour ne lire que l'autre résultat."
    ],
    "mistakes": [
      "Taper la distance en mètres (2400) dans un champ en kilomètres.",
      "Confondre l'estimation de Cooper et celle d'Uth comme une seule mesure.",
      "Attendre un âge de forme fictif à la place de ml/kg/min."
    ]
  },
  "faqs": [
    {
      "id": "vo2-max-calculator-faq-1",
      "question": "Qu'est-ce que la VO2 max ?",
      "answer": "C'est le débit maximal d'oxygène consommé à l'effort intense, exprimé en ml/kg/min. Elle se mesure en laboratoire avec un masque ; ici elle est estimée sur le terrain."
    },
    {
      "id": "vo2-max-calculator-faq-2",
      "question": "Comment le test de Cooper estime-t-il la VO2 max ?",
      "answer": "Cooper (1968) utilise la formule (mètres parcourus en 12 min - 504,9) / 44,73. Par exemple 2,4 km donnent 42,4 ml/kg/min."
    },
    {
      "id": "vo2-max-calculator-faq-3",
      "question": "Comment le pouls au repos estime-t-il la VO2 max ?",
      "answer": "Uth (2004) applique 15,3 x (FC max Tanaka / FC repos). À 30 ans avec 60 bpm, on obtient environ 47,7."
    },
    {
      "id": "vo2-max-calculator-faq-4",
      "question": "Quelle différence entre Cooper et le calcul par pouls ?",
      "answer": "L'un repose sur une course maximale de 12 minutes, l'autre uniquement sur l'âge et la fréquence cardiaque au repos. Un écart de 5 points ou plus est fréquent."
    },
    {
      "id": "vo2-max-calculator-faq-5",
      "question": "L'outil calcule-t-il l'âge de forme ?",
      "answer": "Non. La page ne calcule aucun âge fitness et ne remplace pas un test médical."
    },
    {
      "id": "vo2-max-calculator-faq-6",
      "question": "Quelles distances sont acceptées pour Cooper ?",
      "answer": "Saisissez la distance en kilomètres (entre 0,8 et 6 km, ex. 2,4) ou en miles (ex. 1,5). Les valeurs en mètres comme 2400 sont refusées."
    }
  ]
};
