import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "cron-expression-parser",
  "name": "Analyseur d’Expression Cron",
  "seoTitle": "Décoder Expression Cron et Prochains Lancements",
  "description": "Traduisez toute expression cron à 5 champs en langage clair, comptez la fréquence quotidienne et listez les 5 prochains lancements UTC.",
  "tagline": "Explique toute ligne crontab et liste les 5 prochaines heures UTC.",
  "knowledge": {
    "primaryConcepts": [
      "expression cron (crontab)"
    ],
    "realWorldUseCases": [
      "Vérifier une syntaxe crontab à 5 champs avant mise en production",
      "Afficher les 5 prochaines dates exactes d’exécution en UTC",
      "Comprendre le OU logique entre jour du mois et jour de semaine",
      "Tester plages, listes et pas (*/15, 1-5) localement"
    ],
    "commonMistakes": [
      "Coller un format cron à 6 champs avec secondes",
      "Ignorer que restreindre jour du mois et jour de semaine produit un OU logique"
    ]
  },
  "faqs": [
    {
      "id": "cron-expression-parser-faq-1",
      "question": "Que signifie cette expression cron ?",
      "answer": "L’outil lit les 5 champs (minute, heure, jour du mois, mois, jour de semaine) avec *, plages, listes et pas comme */15 * * * *."
    },
    {
      "id": "cron-expression-parser-faq-2",
      "question": "Quand la tâche tournera-t-elle ensuite ?",
      "answer": "La liste affiche les cinq prochains créneaux en UTC dès maintenant, ou signale s’il n’y a aucune correspondance sur quatre ans."
    },
    {
      "id": "cron-expression-parser-faq-3",
      "question": "Quels sont les cinq champs cron ?",
      "answer": "Dans l’ordre : minute (0-59), heure (0-23), jour du mois (1-31), mois (1-12) et jour de semaine (0-6, 0 et 7 pour dimanche). Les formats à 6 champs ne sont pas gérés."
    },
    {
      "id": "cron-expression-parser-faq-4",
      "question": "Comment fonctionnent les pas et plages ?",
      "answer": "1-5 couvre 1 à 5 ; */15 avance de 15 en 15 à partir du minimum (0, 15, 30, 45) ; les virgules séparent une liste (0,30)."
    },
    {
      "id": "cron-expression-parser-faq-5",
      "question": "Pourquoi s’exécute-t-elle certains jours inattendus ?",
      "answer": "Lorsque jour du mois et jour de semaine sont tous deux précisés, cron lance dès que l’un OU l’autre correspond."
    }
  ],
  "guide": {
    "title": "Comment lire une expression cron",
    "description": "Signification des 5 champs crontab, plages, pas */n et règle OU classique sur les champs jour."
  },
  "ui": {
    "emptyText": "Saisissez une expression comme */15 * * * * pour voir sa planification.",
    "engine": {
      "months": [
        "janvier",
        "février",
        "mars",
        "avril",
        "mai",
        "juin",
        "juillet",
        "août",
        "septembre",
        "octobre",
        "novembre",
        "décembre"
      ],
      "weekdays": [
        "dimanche",
        "lundi",
        "mardi",
        "mercredi",
        "jeudi",
        "vendredi",
        "samedi"
      ],
      "dateTpl": "{d} {m} {y}",
      "listSep": ", ",
      "wordAnd": "et",
      "units": {
        "day": [
          "jour",
          "jours"
        ],
        "week": [
          "semaine",
          "semaines"
        ],
        "cycle": [
          "cycle",
          "cycles"
        ]
      },
      "errEnterCalcTpl": "Saisissez {label} pour calculer.",
      "errInvalidDateTpl": "{label} n’est pas une date valide.",
      "cronFieldNames": [
        "minute",
        "heure",
        "jour du mois",
        "mois",
        "jour de la semaine"
      ],
      "errEmpty": "Saisissez une expression cron.",
      "errFieldsTpl": "Une expression cron comporte 5 champs ; celle-ci en compte {n}.",
      "errFieldTpl": "Le champ « {field} » est invalide.",
      "errEnterExpr": "Saisissez une expression cron à analyser.",
      "cronEveryMinute": "Chaque minute",
      "cronEveryMinStepTpl": "Toutes les {step} minutes",
      "cronEveryMinHourTpl": "Chaque minute entre {hh}:00 et {hh}:59",
      "cronEveryHourStepTpl": "Toutes les {step} heures à la minute {m}",
      "cronAtMinEveryHourTpl": "À la minute {m} de chaque heure",
      "cronAtTimeTpl": "À {hh}:{mm}",
      "cronAtMinsPastTpl": "Aux minutes {mins} après {hh}:00",
      "cronAtMinHourTpl": "À la minute {mins} de l’heure {hours}",
      "cronOnDowTpl": "le {list}",
      "cronOnDomTpl": "le jour {list} du mois",
      "cronInMonthTpl": "en {list}",
      "heroLabel": "Planification",
      "notePerDayTpl": "{n} fois par jour",
      "noteVaries": "Fréquence variable selon le jour",
      "cardPerDay": "Exécutions / jour",
      "valVaries": "Variable",
      "noteRestricted": "Jour de semaine ou du mois restreint",
      "noteUnrestricted": "Les jours sans restriction",
      "cardNextRun": "Prochaine exécution",
      "valNone4y": "Aucune d’ici 4 ans",
      "cardAfterThat": "Puis",
      "cardMinHours": "Minutes / heures",
      "noteDistinct": "Valeurs distinctes correspondantes",
      "insPlainTpl": "En clair : {desc}.",
      "insNextTpl": "Prochaine exécution : {time}.",
      "insNoRun": "Aucune exécution ne correspond dans les quatre prochaines années.",
      "insBothDays": "Jour du mois et jour de semaine sont fixés : la tâche tourne si l’un OU l’autre correspond.",
      "insUtc": "Toutes les heures sont indiquées en UTC.",
      "msOnceDay": "Tourne au moins une fois par jour",
      "msMoreHourly": "Tourne plus d’une fois par heure",
      "decTimezone": "Convertir une heure d’exécution vers un autre fuseau",
      "decUnix": "Convertir un horaire en timestamp Unix",
      "q1": "Quand tournera cette tâche ?",
      "q2": "Combien de fois par jour ?",
      "runsBlockTpl": "Prochaines exécutions (UTC) :\n{list}",
      "noRunsBlock": "Aucune exécution trouvée sous quatre ans.",
      "explanationTpl": "L’expression « {expr} » signifie : {desc}. {runs}",
      "asmUtc": "Heures calculées en UTC."
    }
  },
  "fields": {
    "expression": {
      "label": "Expression cron",
      "help": "Cinq champs : minute heure jour-du-mois mois jour-semaine."
    }
  }
};
