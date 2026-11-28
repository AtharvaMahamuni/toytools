import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "fr",
  "slug": "ovulation-calculator",
  "name": "Calculateur d’Ovulation",
  "seoTitle": "Calculateur d’Ovulation et Jours Fertiles en Ligne",
  "description": "Estimez votre date d’ovulation, fenêtre fertile et prochaines règles selon votre cycle et phase lutéale directement dans le navigateur.",
  "tagline": "Calculez ovulation, fenêtre fertile et prochaines règles en privé.",
  "knowledge": {
    "primaryConcepts": [
      "ovulation et phase lutéale"
    ],
    "realWorldUseCases": [
      "Estimer l’ovulation sur des cycles de 21 à 45 jours",
      "Observer l’impact d’une phase lutéale différente de 14 jours",
      "Prévoir la date de début des prochaines règles",
      "Calculer des dates de santé sans jamais quitter son appareil"
    ],
    "commonMistakes": [
      "Croire que l’ovulation tombe toujours au 14e jour du cycle",
      "Utiliser un calcul de calendrier comme moyen de contraception"
    ]
  },
  "faqs": [
    {
      "id": "ovulation-calculator-faq-1",
      "question": "Quand a lieu l’ovulation ?",
      "answer": "On soustrait la phase lutéale à la durée du cycle après le premier jour des dernières règles (ex. cycle 28 − 14 = 14 jours après)."
    },
    {
      "id": "ovulation-calculator-faq-2",
      "question": "Qu’est-ce que la fenêtre fertile ?",
      "answer": "Les cinq jours précédant l’ovulation jusqu’au jour de l’ovulation inclus, soit six jours au total."
    },
    {
      "id": "ovulation-calculator-faq-3",
      "question": "Et si ma phase lutéale ne dure pas 14 jours ?",
      "answer": "Chaque jour de moins décale l’ovulation d’un jour plus tard ; chaque jour de plus l’avance d’un jour. La date des prochaines règles ne bouge pas."
    },
    {
      "id": "ovulation-calculator-faq-4",
      "question": "Quand débutent les prochaines règles ?",
      "answer": "Exactement une durée de cycle après le début des dernières règles, indépendamment de la phase lutéale."
    },
    {
      "id": "ovulation-calculator-faq-5",
      "question": "La date d’ovulation est-elle la date de conception ?",
      "answer": "Les chances maximales s’étendent sur la fenêtre fertile ; il s’agit d’une estimation statistique de calendrier et non d’un test."
    },
    {
      "id": "ovulation-calculator-faq-6",
      "question": "Puis-je tester une date déjà passée ?",
      "answer": "Oui via le champ de référence : vous verrez le nombre de jours avant ou après la fenêtre fertile."
    },
    {
      "id": "ovulation-calculator-faq-7",
      "question": "Cela remplace-t-il un test d’ovulation ?",
      "answer": "Non. Cet outil est purement arithmétique, n’est pas un contraceptif et ne mesure aucune hormone. En cas de cycles irréguliers, consultez un médecin."
    },
    {
      "id": "ovulation-calculator-faq-8",
      "question": "Mes données menstruelles restent-elles confidentielles ?",
      "answer": "Oui. Aucun chiffre ni aucune date ne quitte votre navigateur."
    }
  ],
  "guide": {
    "title": "Comment la phase lutéale fixe l’ovulation",
    "description": "Calcul de la date d’ovulation, fenêtre fertile et prochaines règles à partir de votre cycle et de votre phase lutéale."
  },
  "ui": {
    "emptyText": "Entrez le premier jour des dernières règles.",
    "resultNote": "Estimation calendaire, pas un contraceptif. Demandez conseil à un professionnel de santé.",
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
      "fieldAsOf": "la date de calcul",
      "fieldCycle": "la durée du cycle",
      "fieldLuteal": "la phase lutéale",
      "errLmpAfterRef": "La date des dernières règles est postérieure à la date de calcul.",
      "errOverYear": "Ces dernières règles datent de plus d’un an. Saisissez les plus récentes.",
      "errEnterLabelTpl": "Saisissez {label}.",
      "errWholeTpl": "{label} doit être un entier.",
      "errRangeTpl": "{label} doit être compris entre {min} et {max}.",
      "dirLater": "plus tard",
      "dirEarlier": "plus tôt",
      "lutealShiftTpl": "Une phase lutéale de {luteal} jours décale l’ovulation de {days} {dir} par rapport à 14 jours.",
      "statusThisDate": "À cette date",
      "statusInsideWindow": "Dans la fenêtre fertile",
      "statusBeforeWindow": "Avant la fenêtre",
      "statusAfterWindow": "Après la fenêtre",
      "heroLabel": "Date d’ovulation estimée",
      "rangeTpl": "du {start} au {end}",
      "cardFertileWindow": "Fenêtre fertile",
      "noteFertile": "De 5 jours avant l’ovulation jusqu’au jour J.",
      "cardNextPeriod": "Prochaines règles",
      "noteNextRolled": "Un cycle après le début projeté. La phase lutéale ne la décale pas.",
      "noteNextDirect": "Un cycle après les dernières règles. La phase lutéale ne la décale pas.",
      "caveat": "Estimation calendaire non fiable pour éviter une grossesse ; la date réelle varie selon les cycles.",
      "insRolledTpl": "Les règles saisies dataient d’il y a {since} : projection de {rolled} en avant au {start}.",
      "insSummaryTpl": "Ovulation {offset} jours après le {start}. Fenêtre fertile du {windowStart} au {ovulation}. Prochaines règles le {next}.",
      "asmLmp": "Dernières règles",
      "asmProjected": "Début projeté",
      "asmCycle": "Durée du cycle",
      "asmLuteal": "Phase lutéale",
      "asmCounted": "Date de calcul",
      "msWindowTpl": "Fenêtre fertile {date}",
      "msOvulationTpl": "Ovulation {date}",
      "msNextTpl": "Prochaines règles {date}",
      "decDue": "Estimer la date d’accouchement depuis ces mêmes règles",
      "decDiff": "Compter les jours entre deux dates",
      "explanationTpl": "Ovulation estimée le {ovulation} ({offset} jours après {start}) avec cycle de {cycle} j et phase lutéale de {luteal} j. Fenêtre du {windowStart} au {ovulation} ; règles suivantes le {next}. {caveat}"
    }
  },
  "fields": {
    "lmp": {
      "label": "Premier jour des dernières règles"
    },
    "cycle": {
      "label": "Durée du cycle (jours)",
      "help": "Nombre de jours du début de ces règles aux suivantes."
    },
    "luteal": {
      "label": "Phase lutéale (jours)",
      "help": "14 jours en moyenne. Plus courte, elle retarde l’ovulation d’autant."
    },
    "asOf": {
      "label": "Calculer à la date du",
      "help": "Laisser vide pour utiliser aujourd’hui."
    }
  }
};
