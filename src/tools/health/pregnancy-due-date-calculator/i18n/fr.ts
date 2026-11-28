import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "pregnancy-due-date-calculator",
  "name": "Calculateur Date d’Accouchement",
  "seoTitle": "Calculer Date d’Accouchement et Semaines en Ligne",
  "description": "Estimez la date prévue d’accouchement (règle de Naegele), votre nombre de semaines de grossesse et les trimestres localement.",
  "tagline": "Date d’accouchement, semaines et trimestres en toute discrétion.",
  "knowledge": {
    "primaryConcepts": [
      "date d’accouchement (Naegele)"
    ],
    "realWorldUseCases": [
      "Calculer le terme prévu selon la règle de Naegele ajustée au cycle",
      "Suivre exactement ses semaines et jours de grossesse (SA)",
      "Repérer les débuts des 2e et 3e trimestres",
      "Calculer ces repères privés 100 % sur l’appareil"
    ],
    "commonMistakes": [
      "Déplacer les semaines d’aménorrhée quand le cycle est plus long",
      "Préférer une règle calendaire à la datation échographique"
    ]
  },
  "faqs": [
    {
      "id": "pregnancy-due-date-calculator-faq-1",
      "question": "De combien de semaines suis-je enceinte ?",
      "answer": "Comptez les jours écoulés depuis le premier jour des dernières règles jusqu’à la date voulue puis divisez par 7. Ce compte reste fixé aux règles."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-2",
      "question": "Qu’est-ce que la règle de Naegele ?",
      "answer": "Ajouter 280 jours (40 semaines d’aménorrhée) au premier jour des dernières règles sur un cycle de 28 jours, en respectant les années bissextiles."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-3",
      "question": "Que change un cycle différent de 28 jours ?",
      "answer": "Chaque jour au-dessus de 28 ajoute un jour au terme prévu ; chaque jour en dessous en retire un, sans changer le compte des semaines."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-4",
      "question": "Quand commencent les trimestres ?",
      "answer": "Le deuxième débute à 98 jours (14 SA) et le troisième à 196 jours (28 SA) après les dernières règles."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-5",
      "question": "Quelle est la date estimée de conception ?",
      "answer": "Calculée comme la durée du cycle moins 14 jours après les dernières règles (jour 14 sur cycle de 28 jours)."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-6",
      "question": "Puis-je saisir une date déjà après le terme ?",
      "answer": "Oui, l’outil indique les jours dépassés et le total de semaines d’aménorrhée (tant que les règles ne sont pas postérieures)."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-7",
      "question": "Cela remplace-t-il un suivi prénatal ?",
      "answer": "Non. En cas d’écart avec une échographie de datation, fiez-vous toujours à l’échographie et à votre sage-femme ou médecin."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-8",
      "question": "Mes informations personnelles sont-elles envoyées ?",
      "answer": "Jamais : le calcul se fait intégralement en local dans votre navigateur."
    }
  ],
  "guide": {
    "title": "Comment les dernières règles fixent le terme",
    "description": "Règle de Naegele expliquée, semaines de grossesse (SA), trimestres et ajustement selon la durée du cycle."
  },
  "ui": {
    "emptyText": "Saisissez le premier jour des dernières règles.",
    "resultNote": "Estimation calendaire uniquement. Parlez de la datation avec votre sage-femme ou médecin.",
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
      "fieldLmp": "le premier jour des dernières règles",
      "fieldAsOf": "la date de référence",
      "fieldCycle": "la durée du cycle",
      "errLmpAfterRef": "La date des dernières règles dépasse la date de calcul.",
      "errOver44Weeks": "Plus de 44 semaines séparent ces dates ; vérifiez l’année ou saisissez des règles récentes.",
      "errEnterLabelTpl": "Saisissez {label}.",
      "errWholeTpl": "{label} doit être un entier.",
      "errRangeTpl": "{label} doit être compris entre {min} et {max}.",
      "dirLater": "plus tard",
      "dirEarlier": "plus tôt",
      "cycleShiftTpl": "Un cycle de {cycle} jours décale le terme de {days} {dir} par rapport à 28 jours.",
      "triFirst": "Premier",
      "triFirstLow": "premier",
      "triSecond": "Deuxième",
      "triSecondLow": "deuxième",
      "triThird": "Troisième",
      "triThirdLow": "troisième",
      "heroLabel": "Date prévue d’accouchement",
      "cardGestAge": "Semaines de grossesse",
      "cardTrimester": "Trimestre",
      "triValueTpl": "{name}. Le 2e commence le {second}, le 3e le {third}.",
      "triNoteTpl": "2e trimestre dès le {second} ; 3e dès le {third}.",
      "cardUntilDue": "Jours avant le terme",
      "cardPastDue": "Jours après le terme",
      "cardDue": "Terme",
      "valToday": "Aujourd’hui",
      "cardConception": "Conception estimée",
      "noteConception": "Durée du cycle moins 14 jours après les règles.",
      "insDueTpl": "Le terme est à {days} jours du {lmp}. Les semaines continuent de se compter depuis ce premier jour.",
      "asmLmp": "Dernières règles",
      "asmCycle": "Durée du cycle",
      "asmCounted": "Date de calcul",
      "asmRule": "Règle appliquée",
      "ruleValTpl": "{days} jours après les règles",
      "msSecondTpl": "2e trimestre {date}",
      "msThirdTpl": "3e trimestre {date}",
      "msDueTpl": "Terme {date}",
      "decDiff": "Compter les jours entre deux dates",
      "decAge": "Calculer l’âge exact après naissance",
      "explanationTpl": "Terme prévu le {due} ({dueDays} jours après {lmp}). Au {ref} : {gest} ({trimester} trimestre). 2e trimestre le {second}, 3e le {third}. Conception estimée le {conception}. Calcul calendaire ne remplaçant pas une échographie."
    }
  },
  "fields": {
    "lmp": {
      "label": "Premier jour des dernières règles"
    },
    "cycle": {
      "label": "Durée du cycle (jours)",
      "help": "28 jours par défaut. Un cycle plus long décale le terme prévu."
    },
    "asOf": {
      "label": "Semaines de grossesse au",
      "help": "Laisser vide pour aujourd’hui."
    }
  }
};
