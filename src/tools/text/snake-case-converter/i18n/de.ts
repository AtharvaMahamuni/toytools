import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "snake-case-converter",
  "name": "snake_case Konverter",
  "seoTitle": "Text in snake_case umwandeln Online",
  "description": "Wandle Bezeichnungen im Browser in kleingeschriebenes snake_case mit Unterstrichen für Python-Variablen, SQL-Spalten und .env-Keys um.",
  "tagline": "snake_case mit Unterstrichen lokal für Python & SQL.",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Variablen und Funktionen in Python, Rust oder Ruby benennen",
      "Tabellen-Überschriften in SQL-Spaltennamen konvertieren",
      ".env-Konstanten vor der Großschreibung vorbereiten",
      "camelCase-Felder aus APIs in Python-Modelle übersetzen"
    ],
    "commonMistakes": [
      "Umlaute im Spaltennamen belassen, obwohl ASCII erwartet wird",
      "camelCase und snake_case im selben Skript mischen"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "Was ist snake_case?",
      "answer": "Alle Wörter werden kleingeschrieben und per Unterstrich getrennt: \"user profile image\" wird zu \"user_profile_image\". Standard in Python und SQL."
    },
    {
      "id": "snk-faq-2",
      "question": "Warum nutzen Python und SQL snake_case?",
      "answer": "Lange Namen bleiben sehr gut lesbar und Groß-/Kleinschreibungs-Probleme in SQL-Dialekten werden vollständig umgangen."
    },
    {
      "id": "snk-faq-3",
      "question": "Was ist SCREAMING_SNAKE_CASE?",
      "answer": "Komplett großgeschriebenes snake_case (MAX_RETRY_COUNT) für Konstanten. Erst hier in snake_case, danach in Großbuchstaben umwandeln."
    },
    {
      "id": "snk-faq-4",
      "question": "Wie werden Bindestriche und camelCase verarbeitet?",
      "answer": "Jeder Trenner und jeder Großbuchstaben-Wechsel eröffnet ein neues Segment: \"firstName\" und \"first-name\" ergeben \"first_name\"."
    },
    {
      "id": "snk-faq-5",
      "question": "Wie mache ich aus Excel-Kopfzeilen SQL-Spalten?",
      "answer": "Spalten untereinander einfügen: \"Order Date\" wird direkt zu \"order_date\" und \"Price (USD)\" zu \"price_usd\"."
    },
    {
      "id": "snk-faq-6",
      "question": "Wann snake_case statt camelCase wählen?",
      "answer": "Nutze snake_case für Python, SQL, Ruby und Rust; camelCase für JavaScript, TypeScript und Java."
    },
    {
      "id": "snk-faq-7",
      "question": "Warum erhält eine Zahl manchmal einen eigenen Unterstrich?",
      "answer": "Ziffern nach Trennzeichen (\"utf-8\") werden abgetrennt (\"utf_8\"); direkt am Wort (\"base64\") bleiben sie verbunden."
    },
    {
      "id": "snk-faq-8",
      "question": "Wie erstelle ich Umgebungsvariablen (.env)?",
      "answer": "Text hier in snake_case konvertieren und anschließend großschreiben: POSIX-Shells verbieten Bindestriche in Variablennamen."
    }
  ],
  "guide": {
    "title": "Text in snake_case umwandeln",
    "description": "Regeln für snake_case in Python, SQL und .env sowie Abgrenzung zu camelCase und Konstanten."
  },
  "ui": {
    "placeholder": "Spaltennamen oder Begriffe zeilenweise einfügen",
    "outputPlaceholder": "snake_case-Ergebnis erscheint hier",
    "sampleText": "Bestell Datum\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "Umlaute bleiben erhalten; viele Datenbanken akzeptieren nur reines ASCII.",
      "siblings": {
        "remove-accents": "Akzente entfernen"
      }
    }
  }
};
