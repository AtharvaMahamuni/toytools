import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "kebab-case-converter",
  "name": "kebab-case Konverter",
  "seoTitle": "Text in kebab-case umwandeln Online",
  "description": "Wandle Begriffe im Browser in kleingeschriebenes kebab-case mit Bindestrichen um, ideal für CSS-Klassen, HTML-IDs und Dateinamen.",
  "tagline": "Sauberes kebab-case lokal mit Bindestrichen erstellen.",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "CSS-Klassennamen und HTML-Data-Attribute einheitlich benennen",
      "Dateinamen und Kommandozeilen-Flags ohne Leerzeichen erzeugen",
      "Mehrere camelCase- oder snake_case-Terme in Bindestrich-Form konvertieren",
      "Doppelte Bindestriche aus kaputten Slugs bereinigen"
    ],
    "commonMistakes": [
      "kebab-case für JS- oder Python-Variablen verwenden (Minus-Operator)",
      "Erwarten, dass Akzente oder Umlaute wie beim Slugifier verschwinden"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "Was bedeutet kebab-case?",
      "answer": "Alle Buchstaben werden kleingeschrieben und Wörter durch Bindestriche verbunden: \"User Profile Image\" wird zu \"user-profile-image\"."
    },
    {
      "id": "kbb-faq-2",
      "question": "Warum ist kebab-case gut für URLs?",
      "answer": "Suchmaschinen lesen Bindestriche als Worttrenner, und Kleinschreibung verhindert Probleme auf Case-sensitiven Webservern."
    },
    {
      "id": "kbb-faq-3",
      "question": "Kann man kebab-case als Variablennamen nutzen?",
      "answer": "In fast allen Sprachen nein, da \"-\" als Subtraktion geparst wird. Nutze dafür camelCase oder snake_case."
    },
    {
      "id": "kbb-faq-4",
      "question": "Wie werden Sonderzeichen behandelt?",
      "answer": "Leerzeichen, Unterstriche und Großbuchstaben-Wechsel teilen Wörter; Satzzeichen entfallen sauber ohne doppelte Striche."
    },
    {
      "id": "kbb-faq-5",
      "question": "Unterschied zu Slugify?",
      "answer": "kebab-case belässt Umlaute/Akzente (\"Café Menu\" -> \"café-menu\"), während Slugify sie in reines ASCII umwandelt."
    },
    {
      "id": "kbb-faq-6",
      "question": "Eignet sich das Format für CSS-Klassen?",
      "answer": "Ja: \"Primary Button Large\" wird zu \"primary-button-large\". CSS-Klassen dürfen allerdings nicht mit einer Ziffer beginnen."
    },
    {
      "id": "kbb-faq-7",
      "question": "Warum bleiben Umlaute erhalten?",
      "answer": "Unicode-Zeichen sind in CSS-Klassen und Dateinamen zulässig. Für reine ASCII-Webadressen anschließend Akzente entfernen."
    },
    {
      "id": "kbb-faq-8",
      "question": "Können doppelte Bindestriche entstehen?",
      "answer": "Nein, aufeinanderfolgende Trenner fallen stets zu einem einzelnen Bindestrich zusammen."
    }
  ],
  "guide": {
    "title": "Text in kebab-case umwandeln",
    "description": "Was kebab-case ist, Einsatz in CSS und URLs sowie Abgrenzung zu camelCase und Slugify."
  },
  "ui": {
    "placeholder": "CSS-Klassen oder Titel zeilenweise einfügen",
    "outputPlaceholder": "kebab-case-Ergebnis erscheint hier",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "Umlaute und Akzente bleiben erhalten; für reines ASCII vorab bereinigen.",
      "siblings": {
        "remove-accents": "Akzente entfernen"
      }
    }
  }
};
