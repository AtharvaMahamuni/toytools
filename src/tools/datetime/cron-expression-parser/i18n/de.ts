import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "cron-expression-parser",
  "name": "Cron-Ausdruck Parser",
  "seoTitle": "Cron-Ausdruck erklären & nächste Läufe prüfen",
  "description": "Übersetze 5-stellige Cron-Ausdrücke ins Klare, berechne Läufe pro Tag und zeige die nächsten 5 UTC-Ausführungen lokal im Browser.",
  "tagline": "Crontab-Zeilen verständlich machen & nächste UTC-Läufe prüfen.",
  "knowledge": {
    "primaryConcepts": [
      "Cron-Ausdruck (Crontab)"
    ],
    "realWorldUseCases": [
      "5-teilige Crontab-Regeln vor dem Server-Deployment verifizieren",
      "Die nächsten fünf Ausführungszeiten exakt in UTC ansehen",
      "ODER-Logik zwischen Monatstag und Wochentag verstehen",
      "Bereiche, Listen und Schrittweiten (*/15, 1-5) sicher testen"
    ],
    "commonMistakes": [
      "6-stellige Quartz-/Sekunden-Syntax eingeben",
      "Übersehen, dass Tag im Monat und Wochentag zusammen als ODER wirken"
    ]
  },
  "faqs": [
    {
      "id": "cron-expression-parser-faq-1",
      "question": "Was bedeutet dieser Cron-Ausdruck?",
      "answer": "Das Tool übersetzt alle 5 Felder (Minute, Stunde, Tag, Monat, Wochentag) inkl. Sterne, Listen, Bereiche und Schritte wie */15 * * * *."
    },
    {
      "id": "cron-expression-parser-faq-2",
      "question": "Wann läuft der Cronjob als Nächstes?",
      "answer": "Es werden die nächsten fünf UTC-Ausführungen ab jetzt aufgelistet. Findet sich binnen vier Jahren kein Treffer, erfolgt ein Hinweis."
    },
    {
      "id": "cron-expression-parser-faq-3",
      "question": "Was sind die fünf Cron-Felder?",
      "answer": "In fester Reihenfolge: Minute (0-59), Stunde (0-23), Tag des Monats (1-31), Monat (1-12) und Wochentag (0-6 bzw. 7 = Sonntag). Keine Sekunden-Variante."
    },
    {
      "id": "cron-expression-parser-faq-4",
      "question": "Wie funktionieren Bereiche, Listen und Schritte?",
      "answer": "1-5 erfasst jeden Wert von 1 bis 5; */15 springt in 15er-Schritten ab dem Minimum; Kommas trennen feste Werte wie 0,30."
    },
    {
      "id": "cron-expression-parser-faq-5",
      "question": "Warum läuft mein Cron an unerwarteten Tagen?",
      "answer": "Sind sowohl Tag des Monats als auch Wochentag eingeschränkt, startet klassisches Cron bereits dann, wenn EINES von beiden zutrifft (ODER)."
    }
  ],
  "guide": {
    "title": "Einen Cron-Ausdruck richtig lesen",
    "description": "Aufbau der 5 Crontab-Felder, Bedeutung von Sternen, Schritten */n sowie das ODER-Verhalten von Monats- und Wochentag."
  },
  "ui": {
    "emptyText": "Gib einen Cron-Ausdruck wie */15 * * * * ein, um Bedeutung und nächste Läufe zu sehen.",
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
      "cronFieldNames": [
        "Minute",
        "Stunde",
        "Tag des Monats",
        "Monat",
        "Wochentag"
      ],
      "errEmpty": "Bitte einen Cron-Ausdruck eingeben.",
      "errFieldsTpl": "Ein Cron-Ausdruck hat 5 Felder; hier wurden {n} gefunden.",
      "errFieldTpl": "Das Feld „{field}“ ist ungültig.",
      "errEnterExpr": "Gib einen Cron-Ausdruck zum Auswerten ein.",
      "cronEveryMinute": "Jede Minute",
      "cronEveryMinStepTpl": "Alle {step} Minuten",
      "cronEveryMinHourTpl": "Jede Minute um {hh}:00 Uhr",
      "cronEveryHourStepTpl": "Alle {step} Stunden zur Minute {m}",
      "cronAtMinEveryHourTpl": "Zur Minute {m} jeder Stunde",
      "cronAtTimeTpl": "Um {hh}:{mm}",
      "cronAtMinsPastTpl": "Zu den Minuten {mins} nach {hh}:00",
      "cronAtMinHourTpl": "Zur Minute {mins} in Stunde {hours}",
      "cronOnDowTpl": "am {list}",
      "cronOnDomTpl": "am {list}. Tag des Monats",
      "cronInMonthTpl": "im {list}",
      "heroLabel": "Zeitplan",
      "notePerDayTpl": "{n} Läufe pro Tag",
      "noteVaries": "Häufigkeit variiert je nach Tag",
      "cardPerDay": "Läufe pro Tag",
      "valVaries": "Variiert",
      "noteRestricted": "Wochentag oder Monatstag eingeschränkt",
      "noteUnrestricted": "An uneingeschränkten Tagen",
      "cardNextRun": "Nächster Lauf",
      "valNone4y": "Keiner binnen 4 Jahren",
      "cardAfterThat": "Danach",
      "cardMinHours": "Minuten / Stunden",
      "noteDistinct": "Unterschiedliche Trefferwerte",
      "insPlainTpl": "Klartext: {desc}.",
      "insNextTpl": "Nächster Lauf am {time}.",
      "insNoRun": "In den nächsten vier Jahren fällt kein passender Zeitpunkt an.",
      "insBothDays": "Tag des Monats und Wochentag sind beide gesetzt: Ausführung erfolgt bei Übereinstimmung eines der beiden.",
      "insUtc": "Alle Zeiten werden in UTC angezeigt.",
      "msOnceDay": "Läuft mindestens einmal täglich",
      "msMoreHourly": "Läuft häufiger als stündlich",
      "decTimezone": "Laufzeit in eine andere Zeitzone umrechnen",
      "decUnix": "Laufzeit in einen Unix-Zeitstempel umwandeln",
      "q1": "Wann läuft dieser Cronjob als Nächstes?",
      "q2": "Wie oft pro Tag wird er ausgeführt?",
      "runsBlockTpl": "Die nächsten Läufe (UTC):\n{list}",
      "noRunsBlock": "Keine Ausführungen innerhalb von vier Jahren gefunden.",
      "explanationTpl": "Der Ausdruck \"{expr}\" bedeutet: {desc}. {runs}",
      "asmUtc": "Alle Laufzeiten werden in UTC berechnet."
    }
  },
  "fields": {
    "expression": {
      "label": "Cron-Ausdruck",
      "help": "Fünf Felder: Minute Stunde Tag-im-Monat Monat Wochentag."
    }
  }
};
