import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculateur d'Allure de Course",
  "seoTitle": "Calculateur d'Allure de Course - Min/km et Prédictions",
  "description": "Convertissez distance et chrono en allure par kilomètre et mile, vitesse km/h et prédictions 5 km, 10 km, semi-marathon et marathon selon Riegel.",
  "tagline": "Allure au km et au mile plus prédictions 5K, 10K, semi et marathon.",
  "craft": {
    "solves": "Prédire un marathon d'après un 5 km extrapole sur huit fois la distance courue ; nous rappelons la limite réelle du modèle de Riegel."
  },
  "guide": {
    "title": "Allure de course et prédiction de chronos Riegel",
    "description": "Différence entre allure et vitesse, fonctionnement de la formule de Riegel et degré de fiabilité selon la distance."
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
      "label": "Distance",
      "help": "Distance parcourue dans l'unité sélectionnée."
    },
    "hours": {
      "label": "Heures"
    },
    "minutes": {
      "label": "Minutes"
    },
    "seconds": {
      "label": "Secondes"
    }
  },
  "ui": {
    "emptyText": "Indiquez la distance parcourue et votre chrono pour calculer allure, vitesse et temps prévus sur d'autres distances.",
    "engine": {
      "errEnterTpl": "Saisissez {label} pour calculer.",
      "errNotNumberTpl": "{label} doit être un nombre.",
      "errMinTpl": "{label} ne peut être inférieur à {min}.",
      "errMaxTpl": "{label} ne peut dépasser {max}.",
      "errPositiveTpl": "{label} doit être supérieur à zéro.",
      "errChooseTpl": "Choisissez {label}.",
      "fieldUnit": "une unité de distance",
      "fieldDistance": "la distance",
      "fieldHours": "les heures",
      "fieldMinutes": "les minutes",
      "fieldSeconds": "les secondes",
      "errDistZero": "Saisissez une distance supérieure à zéro pour calculer une allure.",
      "errTimeZero": "Indiquez votre temps en heures, minutes et secondes.",
      "raceLabels": {
        "5k": "5 km",
        "10k": "10 km",
        "half": "Semi-marathon",
        "full": "Marathon"
      },
      "heroLabel": "Allure",
      "heroNoteTpl": "{d} {u} en {dur}",
      "cardPaceMi": "Allure par mile",
      "cardPaceKm": "Allure par kilomètre",
      "cardSpeed": "Vitesse",
      "predRaceTpl": "Prévision {race}",
      "insSummaryTpl": "Parcourir {d} {u} en {dur} correspond à {perKm} /km ou {perMi} /mi à {kmh} km/h.",
      "insMarathonTpl": "Le modèle de Riegel estime un marathon vers {marathon}, en supposant un entraînement spécifique adapté.",
      "insRiegelTpl": "Le modèle applique l'exposant {exp}, d'où un ralentissement progressif sur longue distance. Fiable jusqu'à environ trois fois la distance courue.",
      "decHr": "Définir vos zones cardiaques pour ces allures",
      "decTdee": "Vérifier les calories dépensées à l'entraînement",
      "decMove": "Enregistrer votre activité du jour",
      "vizTitle": "Temps de course prévus en minutes",
      "vizDescTpl": "D'après {d} {u} en {dur}, avec le modèle d'endurance de Riegel.",
      "asmUnit": "Unité",
      "valKm": "kilomètres",
      "valMi": "miles",
      "asmModel": "Modèle de prédiction",
      "valModelTpl": "Riegel, exposant {exp}",
      "asmTerrain": "Terrain",
      "valTerrain": "plat avec allure régulière",
      "q1": "Comment calculer mon allure de course ?",
      "q2": "Quelle est une bonne allure sur 5 km ?",
      "q3": "Un 5 km prédit-il mon temps au marathon ?",
      "explanation": "L'allure mesure le temps par distance (min/km), la vitesse mesure la distance par temps (km/h). Les projections utilisent l'exposant 1,06 de Riegel en supposant un parcours plat et une préparation adaptée."
    }
  },
  "knowledge": {
    "summary": "Transforme distance et temps en allure au km et mile, vitesse et estimations sur 5 km, 10 km, semi-marathon et marathon.",
    "useCases": [
      "Déterminer son allure cible depuis un test récent sur 5 ou 10 km.",
      "Convertir la vitesse d'un tapis de course en minutes au kilomètre.",
      "Vérifier la cohérence d'un objectif marathon avec son chrono actuel sur 10 km."
    ],
    "mistakes": [
      "Extrapoler directement un marathon depuis un simple 5 km.",
      "Utiliser un chrono en descente comme base représentative du plat.",
      "Confondre l'allure d'un kilomètre rapide isolé avec un rythme de course."
    ]
  },
  "faqs": [
    {
      "id": "running-pace-calculator-faq-1",
      "question": "Comment calculer mon allure de course ?",
      "answer": "Divisez votre temps total par la distance. 5 km en 25 min donnent 5:00/km (soit 8:03/mile). L'outil calcule simultanément les deux."
    },
    {
      "id": "running-pace-calculator-faq-2",
      "question": "Quelle est la différence entre allure et vitesse ?",
      "answer": "L'allure est un temps par unité de distance (plus bas = plus vite) tandis que la vitesse est en km/h ou mph (plus haut = plus vite). 5:00/km vaut 12 km/h."
    },
    {
      "id": "running-pace-calculator-faq-3",
      "question": "Un temps sur 5 km prédit-il le marathon ?",
      "answer": "Uniquement comme borne optimiste. Riegel reste fiable jusqu'à trois fois la distance de référence ; un marathon exige une préparation spécifique de fond."
    },
    {
      "id": "running-pace-calculator-faq-4",
      "question": "Qu'est-ce qu'une bonne allure sur 5 km ?",
      "answer": "30 min (6:00/km) est un bon niveau loisir, 25 min (5:00/km) est déjà solide en club et moins de 20 min (4:00/km) reflète un très bon niveau."
    },
    {
      "id": "running-pace-calculator-faq-5",
      "question": "Pourquoi l'allure prévue ralentit-elle sur plus long ?",
      "answer": "La fatigue croît avec la durée. L'exposant 1,06 de Riegel modélise cette dérive physiologique."
    },
    {
      "id": "running-pace-calculator-faq-6",
      "question": "Le dénivelé modifie-t-il les projections ?",
      "answer": "Oui. Le calcul suppose un terrain plat et une course régulière ; un parcours descendant fausse les projections."
    }
  ]
};
