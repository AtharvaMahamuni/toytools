import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON Escape / Unescape",
  "seoTitle": "JSON String Escape / Unescape Online Tool",
  "description": "Escape Texte für JSON-Strings oder wandle maskierte JSON-Zeichenketten direkt im Browser wieder zurück in Klartext.",
  "tagline": "Text für JSON-Strings maskieren oder wieder entmaskieren.",
  "craft": {
    "solves": "Mehrzeiliger Text enthält echte Zeilenumbrüche, die beim Unescape gegen die strenge JSON-String-Grammatik verstoßen."
  },
  "guide": {
    "title": "JSON-Strings richtig escapen und unescapen",
    "description": "Welche Zeichen JSON verbietet, wie Backslash-Sequenzen funktionieren und warum doppeltes Escaping auffällt."
  },
  "ui": {
    "forwardLabel": "Escapen →",
    "inverseLabel": "Unescapen ←",
    "outputLabel": "Ausgabe",
    "outputPlaceholder": "Hier erscheint das Ergebnis…",
    "modeAriaLabel": "Umwandlungsrichtung",
    "inputAriaLabel": "Eingabe",
    "outputAriaLabel": "Umgewandelte Ausgabe",
    "swapLabel": "Tauschen",
    "swapAriaLabel": "Eingabe und Ausgabe tauschen",
    "displayName": "JSON-String",
    "placeholder": "Text zum Escapen eingeben oder maskierten JSON-String zum Unescapen einfügen.",
    "insight": "JSON-Strings erlauben keine rohen Anführungszeichen, Backslashes oder Zeilenumbrüche. Escaping ersetzt sie durch Sequenzen wie \\\" \\\\ \\n nach RFC 8259.",
    "technical": [
      {
        "term": "Maskiert",
        "detail": "\" \\ und Steuerzeichen U+0000..U+001F (+ U+2028/U+2029)"
      },
      {
        "term": "Sequenzen",
        "detail": "\\\" \\\\ \\/ \\b \\f \\n \\r \\t sowie \\uXXXX"
      },
      {
        "term": "Anführungszeichen",
        "detail": "Ohne äußere Quotes in Ausgabe; Unescape akzeptiert beides"
      },
      {
        "term": "Standard",
        "detail": "RFC 8259 String-Grammatik"
      }
    ],
    "engine": {
      "detEscaped": "Maskierter JSON-String",
      "detText": "Text",
      "errInvalidJsonStr": "Kein gültiger JSON-String-Inhalt (unmaskiertes Quote, Steuerzeichen oder falsche \\u-Folge).",
      "metaCharsIn": "Eingabezeichen",
      "metaEscapedLen": "Escape-Länge",
      "metaCharsOut": "Ausgabezeichen",
      "metaEscapes": "Escape-Sequenzen",
      "metaBytes": "UTF-8-Bytes",
      "recNewlines": "Echte Zeilenumbrüche in \\n umwandeln",
      "recSingleQuotes": "Einfache Quotes in doppelte umwandeln"
    }
  },
  "knowledge": {
    "summary": "Maskiert Text für JSON-String-Literale und entschlüsselt Backslash-Sequenzen im Browser zurück in Klartext.",
    "useCases": [
      "Mehrzeiligen Text sicher in eine JSON-Konfiguration einfügen.",
      "Ein komplettes JSON-Dokument als String in ein anderes JSON einbetten.",
      "Code-Snippets oder Logs für API-Payloads vorbereiten.",
      "Maskierte Log-Strings wieder lesbar als Klartext anzeigen."
    ],
    "mistakes": [
      "Text versehentlich zweimal escapen und doppelte Backslashes erzeugen.",
      "Unbehandelte Zeilenumbrüche direkt zwischen JSON-Anführungszeichen kleben."
    ]
  },
  "faqs": [
    {
      "id": "je-faq-1",
      "question": "Was bedeutet JSON-String-Escaping?",
      "answer": "Doppelte Anführungszeichen, Backslashes und Steuerzeichen werden durch \\\", \\\\ und \\n ersetzt, damit die JSON-Syntax gültig bleibt."
    },
    {
      "id": "je-faq-2",
      "question": "Welche Zeichen müssen in JSON escaped werden?",
      "answer": "Anführungszeichen (\"), Backslash (\\) sowie Steuerzeichen U+0000 bis U+001F. Umlaute und Emojis sind direkt erlaubt."
    },
    {
      "id": "je-faq-3",
      "question": "Enthält die Ausgabe äußere Anführungszeichen?",
      "answer": "Nein, sie liefert den reinen String-Inhalt zwischen deinen vorhandenen Quotes. Beim Unescape werden beide Varianten akzeptiert."
    },
    {
      "id": "je-faq-4",
      "question": "Warum bricht mein JSON nach dem Einfügen von Text?",
      "answer": "Meist wegen eines nicht maskierten Anführungszeichens oder echten Zeilenumbruchs."
    },
    {
      "id": "je-faq-5",
      "question": "Wie unterscheidet sich JSON-Escape von URL-Encode?",
      "answer": "JSON-Escape nutzt Backslashes für JSON-Strings; URL-Encode nutzt %20 für Adresszeilen und Query-Parameter."
    },
    {
      "id": "je-faq-6",
      "question": "Wie mache ich JSON-Escaping wieder rückgängig?",
      "answer": "Füge den String im Unescape-Modus ein: \\n wird wieder ein Umbruch und \\\" ein echtes Anführungszeichen."
    },
    {
      "id": "je-faq-7",
      "question": "Kann ich ein ganzes JSON-Objekt als String escapen?",
      "answer": "Ja, das eignet sich zum Einbetten von JSON in JSON - achte bei mehrfacher Verschachtelung nur auf wachsende Backslashes."
    },
    {
      "id": "je-faq-8",
      "question": "Bleibt mein Text auf meinem Gerät?",
      "answer": "Ja. Alles läuft vollständig lokal in deinem Browser."
    }
  ]
};
