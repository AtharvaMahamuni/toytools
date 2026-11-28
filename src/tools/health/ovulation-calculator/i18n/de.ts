import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "ovulation-calculator",
  "name": "Eisprungrechner",
  "seoTitle": "Eisprung & Fruchtbare Tage berechnen Online",
  "description": "Berechne Eisprung, fruchtbares Fenster und nächste Periode anhand der letzten Blutung, Zyklus- und Lutealphase privat im Browser.",
  "tagline": "Eisprung, fruchtbare Tage und Periode lokal abschätzen.",
  "knowledge": {
    "primaryConcepts": [
      "Eisprung & Lutealphase"
    ],
    "realWorldUseCases": [
      "Eisprung bei 21 bis 45 Tagen Zykluslänge abschätzen",
      "Einfluss einer kürzeren oder längeren Lutealphase prüfen",
      "Nächsten Periodenbeginn auf Basis des Zyklus planen",
      "Zyklusdaten strikt lokal ohne Account oder Server berechnen"
    ],
    "commonMistakes": [
      "Immer den 14. Zyklustag anzunehmen unabhängig von Luteal- und Zykluslänge",
      "Den Kalenderrechner als sichere Verhütungsmethode anzusehen"
    ]
  },
  "faqs": [
    {
      "id": "ovulation-calculator-faq-1",
      "question": "Wann findet mein Eisprung statt?",
      "answer": "Zykluslänge minus Lutealphase (meist 14 Tage) ab dem ersten Tag der letzten Periode. Das fruchtbare Fenster umfasst die fünf Tage davor inklusive Eisprungtag."
    },
    {
      "id": "ovulation-calculator-faq-2",
      "question": "Was ist das fruchtbare Fenster?",
      "answer": "Die fünf Tage vor dem Eisprung bis einschließlich des Eisprungtages (sechs Tage gesamt)."
    },
    {
      "id": "ovulation-calculator-faq-3",
      "question": "Was gilt, wenn die Lutealphase von 14 Tagen abweicht?",
      "answer": "Jeder Tag weniger verschiebt den Eisprung einen Tag nach hinten; jeder Tag länger einen nach vorn. Die nächste Periode verschiebt sich dadurch nicht."
    },
    {
      "id": "ovulation-calculator-faq-4",
      "question": "Wann startet die nächste Periode?",
      "answer": "Genau eine Zykluslänge nach dem ersten Tag der letzten Periode – unabhängig von der Luteallänge."
    },
    {
      "id": "ovulation-calculator-faq-5",
      "question": "Ist das Eisprungdatum auch der Zeugungstag?",
      "answer": "Die wahrscheinlichsten Tage liegen im gesamten fruchtbaren Fenster; dies ist eine reine Kalender-Schätzung."
    },
    {
      "id": "ovulation-calculator-faq-6",
      "question": "Kann ich ein Datum nach dem Fenster prüfen?",
      "answer": "Ja, über „Stichtag“ siehst du den Abstand in Tagen zum Fenster, sofern das Datum nicht vor der letzten Periode liegt."
    },
    {
      "id": "ovulation-calculator-faq-7",
      "question": "Ersetzt der Rechner einen Ovulationstest?",
      "answer": "Nein. Er dient nur zur Kalenderorientierung, ist keine Verhütung und misst keine Hormone; bei unregelmäßigen Zyklen verlasse dich auf Tests oder ärztlichen Rat."
    },
    {
      "id": "ovulation-calculator-faq-8",
      "question": "Bleiben meine Zyklusdaten privat?",
      "answer": "Ja. Alle Eingaben und Berechnungen bleiben ausschließlich lokal im Arbeitsspeicher deines Browsers."
    }
  ],
  "guide": {
    "title": "Wie die Lutealphase den Eisprung bestimmt",
    "description": "Wie Zykluslänge und Lutealphase Eisprung, fruchtbares Fenster und nächste Periode exakt verschieben."
  },
  "ui": {
    "emptyText": "Gib den ersten Tag der letzten Periode ein.",
    "resultNote": "Kalenderschätzung, keine Verhütung. Zykluszeiten schwanken; kläre Fragen ärztlich ab.",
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
      "fieldLuteal": "die Lutealphase",
      "errLmpAfterRef": "Die letzte Periode liegt nach dem gewählten Bezugsdatum.",
      "errOverYear": "Die eingegebene Blutung liegt über ein Jahr zurück. Bitte gib die jüngste Periode ein.",
      "errEnterLabelTpl": "Bitte {label} eingeben.",
      "errWholeTpl": "{label} muss eine ganze Zahl sein.",
      "errRangeTpl": "{label} muss zwischen {min} und {max} liegen.",
      "dirLater": "später",
      "dirEarlier": "früher",
      "lutealShiftTpl": "Eine Lutealphase von {luteal} Tagen verschiebt den Eisprung {days} {dir} als bei 14 Tagen.",
      "statusThisDate": "Am gewählten Tag",
      "statusInsideWindow": "Im fruchtbaren Fenster",
      "statusBeforeWindow": "Vor dem Fenster",
      "statusAfterWindow": "Nach dem Fenster",
      "heroLabel": "Geschätzter Eisprung",
      "rangeTpl": "{start} bis {end}",
      "cardFertileWindow": "Fruchtbares Fenster",
      "noteFertile": "Fünf Tage vor dem Eisprung bis zum Eisprungtag.",
      "cardNextPeriod": "Nächste Periode",
      "noteNextRolled": "Eine Zykluslänge nach dem fortgeschriebenen Start.",
      "noteNextDirect": "Eine Zykluslänge nach der letzten Periode.",
      "caveat": "Kalender-Schätzung und keine Verhütung; der tatsächliche Eisprung kann von Zyklus zu Zyklus abweichen.",
      "insRolledTpl": "Die Angabe lag {since} zurück, daher wurde um {rolled} auf den Start {start} fortgeschrieben.",
      "insSummaryTpl": "Eisprung liegt {offset} Tage nach {start}. Fruchtbares Fenster: {windowStart} bis {ovulation}. Nächste Periode: {next}.",
      "asmLmp": "Letzte Periode",
      "asmProjected": "Fortgeschriebener Start",
      "asmCycle": "Zykluslänge",
      "asmLuteal": "Lutealphase",
      "asmCounted": "Stichtag",
      "msWindowTpl": "Fruchtbares Fenster ab {date}",
      "msOvulationTpl": "Eisprung {date}",
      "msNextTpl": "Nächste Periode {date}",
      "decDue": "Entbindungstermin anhand derselben Periode schätzen",
      "decDiff": "Tage zwischen zwei Daten zählen",
      "explanationTpl": "Eisprung am {ovulation} ({offset} Tage nach {start}) bei {cycle} Tagen Zyklus und {luteal} Tagen Lutealphase. Fenster: {windowStart} bis {ovulation}; nächste Blutung {next}. {caveat}"
    }
  },
  "fields": {
    "lmp": {
      "label": "Erster Tag der letzten Periode"
    },
    "cycle": {
      "label": "Zykluslänge (Tage)",
      "help": "Tage vom Beginn einer Blutung bis zur nächsten."
    },
    "luteal": {
      "label": "Lutealphase (Tage)",
      "help": "Üblich sind 14 Tage. Eine kürzere Phase verschiebt den Eisprung nach hinten."
    },
    "asOf": {
      "label": "Berechnen am",
      "help": "Leer lassen für heute."
    }
  }
};
