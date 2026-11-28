import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "pregnancy-due-date-calculator",
  "name": "Geburtsterminrechner",
  "seoTitle": "Geburtstermin & SSW berechnen Online",
  "description": "Berechne deinen voraussichtlichen Entbindungstermin (ET), die aktuelle Schwangerschaftswoche (SSW) und Trimesterdaten lokal im Browser.",
  "tagline": "Entbindungstermin, SSW und Trimester privat abschätzen.",
  "knowledge": {
    "primaryConcepts": [
      "Geburtstermin (Naegele-Regel)"
    ],
    "realWorldUseCases": [
      "Errechneten Geburtstermin inklusive Zykluskorrektur bestimmen",
      "Aktuelle Schwangerschaftswoche (Wochen + Tage) auf einen Blick sehen",
      "Startdaten für das 2. und 3. Trimester planen",
      "Persönliche Schwangerschaftsdaten komplett offline auf dem Gerät halten"
    ],
    "commonMistakes": [
      "Annehmen, dass die Schwangerschaftswochen bei längerem Zyklus sinken",
      "Den Kalender-ET über den per Ultraschall datierten Termin stellen"
    ]
  },
  "faqs": [
    {
      "id": "pregnancy-due-date-calculator-faq-1",
      "question": "In welcher Schwangerschaftswoche (SSW) bin ich?",
      "answer": "Zähle alle Tage vom ersten Tag der letzten Periode bis zum gewünschten Tag und teile durch 7. Die SSW bleiben fest an der letzten Blutung verankert."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-2",
      "question": "Was besagt die Naegele-Regel?",
      "answer": "Bei 28 Tagen Zykluslänge werden exakt 280 Tage (40 Wochen) auf den ersten Tag der letzten Periode addiert, wodurch Schaltjahre exakt berücksichtigt bleiben."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-3",
      "question": "Was ändert sich bei abweichender Zykluslänge?",
      "answer": "Jeder Tag über 28 verschiebt den Geburtstermin um einen Tag nach hinten, jeder Tag darunter um einen Tag nach vorn. Die SSW verschieben sich nicht."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-4",
      "question": "Wann beginnen die Trimester?",
      "answer": "Das 2. Trimester startet genau nach 98 Tagen (14 Wochen), das 3. nach 196 Tagen (28 Wochen) ab Beginn der letzten Periode."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-5",
      "question": "Wann war voraussichtlich die Empfängnis?",
      "answer": "Geschätzt nach Zykluslänge minus 14 Tage ab letzter Periode (bei 28 Tagen also Tag 14). Ein Ultraschall gibt später genauere Auskunft."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-6",
      "question": "Kann ich ein Datum nach dem ET prüfen?",
      "answer": "Ja: Du siehst die Tage über dem Termin sowie das genaue Alter (z. B. 40 Wochen, 2 Tage)."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-7",
      "question": "Ersetzt dies die Vorsorgeuntersuchung?",
      "answer": "Nein. Reines Datumswerkzeug; falls eine Ultraschall-Datierung durch Hebamme oder Ärztin abweicht, gilt stets der medizinische Befund."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-8",
      "question": "Bleiben meine Angaben privat?",
      "answer": "Ja, sämtliche Daten verbleiben lokal in deiner Browsersitzung ohne Übertragung."
    }
  ],
  "guide": {
    "title": "Wie die letzte Periode den Geburtstermin bestimmt",
    "description": "Wie die Naegele-Regel Entbindungstermin, SSW und Trimesterstart berechnet und wann eine Zykluskorrektur greift."
  },
  "ui": {
    "emptyText": "Gib den ersten Tag der letzten Periode ein.",
    "resultNote": "Reine Datumsrechnung. Kläre die Datierung stets mit Hebamme oder Frauenärztin.",
    "engine": {
      "months": [
        "Januar",
        "Februar",
        "März",
        "April",
        "Mai",
        "Juni",
        "Juli",
        "August",
        "September",
        "Oktober",
        "November",
        "Dezember"
      ],
      "weekdays": [
        "Sonntag",
        "Montag",
        "Dienstag",
        "Mittwoch",
        "Donnerstag",
        "Freitag",
        "Samstag"
      ],
      "dateTpl": "{d}. {m} {y}",
      "listSep": ", ",
      "wordAnd": "und",
      "units": {
        "day": [
          "Tag",
          "Tage"
        ],
        "week": [
          "Woche",
          "Wochen"
        ],
        "cycle": [
          "Zyklus",
          "Zyklen"
        ]
      },
      "errEnterCalcTpl": "Gib {label} zum Berechnen ein.",
      "errInvalidDateTpl": "{label} ist kein gültiges Datum.",
      "fieldLmp": "den ersten Tag der letzten Periode",
      "fieldAsOf": "das Bezugsdatum",
      "fieldCycle": "die Zykluslänge",
      "errLmpAfterRef": "Die letzte Periode liegt nach dem gewählten Datum.",
      "errOver44Weeks": "Die angegebene Periode liegt über 44 Wochen zurück. Bitte prüfe das Jahr.",
      "errEnterLabelTpl": "Bitte {label} eingeben.",
      "errWholeTpl": "{label} muss eine ganze Zahl sein.",
      "errRangeTpl": "{label} muss zwischen {min} und {max} liegen.",
      "dirLater": "später",
      "dirEarlier": "früher",
      "cycleShiftTpl": "Ein {cycle}-Tage-Zyklus verschiebt den Entbindungstermin um {days} {dir} als bei 28 Tagen.",
      "triFirst": "Erstes",
      "triFirstLow": "erste",
      "triSecond": "Zweites",
      "triSecondLow": "zweite",
      "triThird": "Drittes",
      "triThirdLow": "dritte",
      "heroLabel": "Voraussichtlicher Geburtstermin",
      "cardGestAge": "Aktuelle SSW",
      "cardTrimester": "Trimester",
      "triValueTpl": "{name}. 2. startet {second}, 3. startet {third}.",
      "triNoteTpl": "2. Trimester ab {second}. 3. Trimester ab {third}.",
      "cardUntilDue": "Tage bis zum ET",
      "cardPastDue": "Tage über dem ET",
      "cardDue": "Entbindungstermin",
      "valToday": "Heute",
      "cardConception": "Geschätzte Empfängnis",
      "noteConception": "Zykluslänge minus 14 Tage nach letzter Periode.",
      "insDueTpl": "Der Geburtstermin liegt {days} Tage nach dem {lmp}. Die SSW zählen stets ab diesem ersten Tag.",
      "asmLmp": "Letzte Periode",
      "asmCycle": "Zykluslänge",
      "asmCounted": "Stichtag",
      "asmRule": "Berechnungsregel",
      "ruleValTpl": "{days} Tage nach letzter Periode",
      "msSecondTpl": "2. Trimester ab {date}",
      "msThirdTpl": "3. Trimester ab {date}",
      "msDueTpl": "Geburtstermin {date}",
      "decDiff": "Tage zwischen zwei Daten berechnen",
      "decAge": "Exaktes Alter ab Geburtstag ermitteln",
      "explanationTpl": "Errechneter Geburtstermin am {due} ({dueDays} Tage nach {lmp}). Am {ref}: {gest} ({trimester} Trimester). 2. Trimester ab {second}, 3. ab {third}; geschätzte Empfängnis {conception}. Reine Datumsrechnung, kein Ultraschall-Ersatz."
    }
  },
  "fields": {
    "lmp": {
      "label": "Erster Tag der letzten Periode"
    },
    "cycle": {
      "label": "Zykluslänge (Tage)",
      "help": "28 Tage gelten als Standard. Längere Zyklen verschieben den ET nach hinten."
    },
    "asOf": {
      "label": "SSW berechnen am",
      "help": "Leer lassen für heute."
    }
  }
};
