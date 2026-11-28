import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "camel-case-converter",
  "name": "camelCase Konverter",
  "seoTitle": "Text in camelCase umwandeln Online",
  "description": "Wandle Phrasen und Listen im Browser in camelCase-Bezeichner für JavaScript-Variablen, Java-Methoden und JSON-Schlüssel um.",
  "tagline": "camelCase für Variablen und JSON direkt lokal umwandeln.",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "Variablen- und Funktionsnamen in JavaScript, TypeScript oder Java erstellen",
      "JSON-Property-Schlüssel aus verständlichen Bezeichnungen ableiten",
      "Tabellenspalten für Code-Modelle umbenennen",
      "Batch-Umwandlung ganzer Namenslisten Zeile für Zeile"
    ],
    "commonMistakes": [
      "Ersten Buchstaben großschreiben (das ist PascalCase, nicht camelCase)",
      "Umlaute oder Akzente belassen, wenn striktes ASCII erforderlich ist"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "Was ist camelCase?",
      "answer": "camelCase verbindet Wörter ohne Leerzeichen: Das erste Wort bleibt kleingeschrieben, jedes weitere beginnt groß, z. B. \"userProfileImage\". Standard in JavaScript, TypeScript und Java."
    },
    {
      "id": "cml-faq-2",
      "question": "Worin liegt der Unterschied zu PascalCase?",
      "answer": "camelCase startet klein (\"myValue\"), PascalCase startet bei jedem Wort groß (\"MyValue\"). Variablen nutzen camelCase, Klassen PascalCase."
    },
    {
      "id": "cml-faq-3",
      "question": "Wie trennt der Konverter Wörter?",
      "answer": "Leerzeichen, Bindestriche, Unterstriche und Sonderzeichen sowie bestehende camelCase-Sprünge gelten als Trenner: \"first_name\" und \"First Name\" ergeben \"firstName\"."
    },
    {
      "id": "cml-faq-4",
      "question": "Was passiert bei mehreren Zeilen?",
      "answer": "Jede Zeile wird einzeln umgewandelt, sodass ganze Listen als camelCase-Bezeichner ausgegeben werden. Leerzeilen bleiben bestehen."
    },
    {
      "id": "cml-faq-5",
      "question": "Wo wird camelCase eingesetzt?",
      "answer": "Vor allem für Variablen, Funktionen und JSON-Keys in JavaScript, TypeScript, Java, Kotlin und Swift, während Python und SQL snake_case nutzen."
    },
    {
      "id": "cml-faq-6",
      "question": "Wie mache ich aus Text einen JSON-Key?",
      "answer": "Bezeichnung eingeben und Ergebnis kopieren: Aus \"date of birth\" wird \"dateOfBirth\" als sofort gültiger JSON-Schlüssel."
    },
    {
      "id": "cml-faq-7",
      "question": "Schreibt man userId oder userID?",
      "answer": "Moderne Styleguides (Google Java/TypeScript) behandeln Abkürzungen wie Wörter: userId, htmlParser, apiUrl. Genau diese Regel wendet das Tool an."
    },
    {
      "id": "cml-faq-8",
      "question": "Warum trennen Ziffern Wörter?",
      "answer": "Ziffern bleiben am vorherigen Wort (\"top 10 list\" wird zu \"top10List\"). Bezeichner mit führender Ziffer sind in JS ungültig und sollten umbenannt werden."
    },
    {
      "id": "cml-faq-9",
      "question": "Warum wird HTML zu Html?",
      "answer": "Jedes Wort wird kleingeschrieben und nur am Anfang großgesetzt (\"parse HTML\" -> \"parseHtml\"). Bei XMLHttpRequest hilft ein Leerzeichen vor Http."
    }
  ],
  "guide": {
    "title": "Text in camelCase umwandeln",
    "description": "Aufbau von camelCase, Unterschied zu PascalCase, Umgang mit Akronymen und JSON-Bezeichnern."
  },
  "ui": {
    "placeholder": "Begriffe oder Listen zeilenweise einfügen",
    "outputPlaceholder": "camelCase-Ergebnis erscheint hier",
    "sampleText": "benutzer vorname\nlieferadresse_plz\nMaximale Anzahl",
    "handoff": {
      "msg": "Umlaute bleiben erhalten; viele Compiler und URLs erwarten reines ASCII ohne Akzente.",
      "siblings": {
        "remove-accents": "Akzente entfernen"
      }
    }
  }
};
