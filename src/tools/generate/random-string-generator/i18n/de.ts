import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "random-string-generator",
  "name": "Zufallsstring Generator",
  "seoTitle": "Zufälligen String & API-Token generieren Online",
  "description": "Erzeuge kryptografisch sichere Zufallsstrings, API-Tokens und Nonces mit eigenem Zeichensatz und Entropie-Anzeige lokal im Browser.",
  "tagline": "Sichere Tokens & Strings mit wählbarem Zeichensatz lokal.",
  "knowledge": {
    "primaryConcepts": [
      "Zufallsstring & Entropie"
    ],
    "realWorldUseCases": [
      "API-Schlüssel, Session-Tokens und Nonces sicher erzeugen",
      "Eigenen Hex- oder Base32-Zeichensatz vorgeben",
      "Entropie in Bit (>= 128 Bit) direkt ablesen",
      "Kompakte Zufalls-Slugs für Dateien erstellen"
    ],
    "commonMistakes": [
      "Zu kurze Tokens unter 128 Bit Entropie für sicherheitskritische Secrets nutzen",
      "Sonderzeichen einschalten, die URLs oder Parser ablehnen"
    ]
  },
  "faqs": [
    {
      "id": "random-string-generator-faq-1",
      "question": "Was ist ein Zufallsstring-Generator?",
      "answer": "Ein Werkzeug für zufällige Zeichenketten gewünschter Länge und Zeichensätze, ideal für API-Keys, Tokens, Nonces oder Dateinamen."
    },
    {
      "id": "random-string-generator-faq-2",
      "question": "Unterschied zum Passwort-Generator?",
      "answer": "Beide nutzen dieselbe Engine, doch dieses Tool zielt auf technische Tokens inklusive freiem Zeichensatzfeld statt Passwort-Lesbarkeit."
    },
    {
      "id": "random-string-generator-faq-3",
      "question": "Kann ich einen eigenen Zeichensatz vorgeben?",
      "answer": "Ja: Trage im Feld für eigene Zeichen z. B. ABCDEF0123456789 ein; dies überschreibt die vier Schalter darüber."
    },
    {
      "id": "random-string-generator-faq-4",
      "question": "Werden generierte Strings gespeichert oder gesendet?",
      "answer": "Nein. Alles entsteht rein lokal im Browser und kein generierter Wert verlässt das Gerät."
    },
    {
      "id": "random-string-generator-faq-5",
      "question": "Wie benutze ich den Generator?",
      "answer": "Länge einstellen und Zeichensätze anhaken oder eigenen Zeichensatz tippen – das Ergebnis samt Bit-Entropie erscheint sofort."
    },
    {
      "id": "random-string-generator-faq-6",
      "question": "Eignet er sich für Tokens und Keys?",
      "answer": "Ja, jedes Zeichen stammt aus der Web Crypto API des Browsers ohne Rest-Bias."
    },
    {
      "id": "random-string-generator-faq-7",
      "question": "Funktioniert das Tool auch offline?",
      "answer": "Ja, nach dem ersten Laden läuft das lokale JavaScript vollständig ohne Internetverbindung."
    },
    {
      "id": "random-string-generator-faq-8",
      "question": "Wie lang sollte ein Sicherheits-Token sein?",
      "answer": "Mindestens 128 Bit Entropie: bei 62 alphanumerischen Zeichen rund 22 Zeichen Länge oder entsprechend mehr."
    },
    {
      "id": "random-string-generator-faq-9",
      "question": "Was bedeutet Entropie in Bit?",
      "answer": "Ein Maß dafür, wie schwer der String zu erraten ist: Länge × log2(Zeichensatzgröße)."
    },
    {
      "id": "random-string-generator-faq-10",
      "question": "Sind die Zeichen wirklich zufällig?",
      "answer": "Ja, mittels kryptografischem Web-Crypto-Zufallszahlengenerator und Rejection Sampling ohne Verzerrung."
    },
    {
      "id": "random-string-generator-faq-11",
      "question": "Kann ich Hex-Strings erzeugen?",
      "answer": "Ja, gib einfach 0123456789abcdef in das Feld für eigene Zeichen ein."
    },
    {
      "id": "random-string-generator-faq-12",
      "question": "Kann ich Sonderzeichen weglassen?",
      "answer": "Ja: Deaktiviere den Symbole-Schalter für reine Buchstaben und Ziffern."
    },
    {
      "id": "random-string-generator-faq-13",
      "question": "Was ist ein Nonce?",
      "answer": "Ein einmalig verwendeter Zufallswert gegen Replay-Angriffe auf Server-Anfragen."
    },
    {
      "id": "random-string-generator-faq-14",
      "question": "Können zwei Strings jemals kollidieren?",
      "answer": "Bei 24 alphanumerischen Zeichen gibt es über 10^42 Möglichkeiten – praktisch ausgeschlossen."
    },
    {
      "id": "random-string-generator-faq-15",
      "question": "Eignet sich das für kurze URL-Slugs?",
      "answer": "Ja, wähle Kleinbuchstaben + Zahlen mit 8–12 Zeichen; für global eindeutige IDs bietet sich UUID an."
    },
    {
      "id": "random-string-generator-faq-16",
      "question": "Warum hat ein System meinen String abgelehnt?",
      "answer": "Meist wegen eines Sonderzeichens oder Längenlimits. Symbole abschalten oder eigenen erlaubten Zeichensatz eingeben."
    },
    {
      "id": "random-string-generator-faq-17",
      "question": "Was ist die maximale Länge?",
      "answer": "Bis zu 256 Zeichen pro Generierung."
    },
    {
      "id": "random-string-generator-faq-18",
      "question": "Taugt ein Zufallsstring als Passwort?",
      "answer": "Ja, bei ausreichender Länge und Speicherung im Passwortmanager."
    },
    {
      "id": "random-string-generator-faq-19",
      "question": "Merkt sich die Seite erzeugte Werte?",
      "answer": "Nein, nur deine Formulareinstellungen bleiben lokal gespeichert, niemals generierte Strings."
    },
    {
      "id": "random-string-generator-faq-20",
      "question": "Welche Browser werden unterstützt?",
      "answer": "Alle aktuellen Desktop- und Mobilbrowser mit Unterstützung für die Web Crypto API."
    },
    {
      "id": "random-string-generator-faq-21",
      "question": "Kann man per Klick kopieren?",
      "answer": "Ja, ein Klick auf Kopieren überträgt den String direkt in die Zwischenablage."
    },
    {
      "id": "random-string-generator-faq-22",
      "question": "Wann Zufallsstring statt UUID wählen?",
      "answer": "Wenn du Länge und erlaubte Zeichen selbst bestimmen möchtest statt der festen 128-Bit-UUID-Struktur."
    }
  ],
  "guide": {
    "title": "Zufallsstrings und Tokens richtig erzeugen",
    "description": "Wie Länge und Zeichensatz die Entropie in Bit festlegen und wann Zufallsstrings besser als UUIDs passen."
  },
  "ui": {
    "emptyText": "Wähle Zeichensätze und Länge zum Erzeugen.",
    "engine": {
      "errNoSet": "Aktiviere einen Zeichensatz oder gib einen eigenen an.",
      "metaEntropy": "Entropie",
      "metaLength": "Länge",
      "metaPool": "Pool",
      "bitsTpl": "{bits} Bit",
      "charsTpl": "{n} Zeichen",
      "strength": {
        "veryWeak": "Sehr schwach",
        "weak": "Schwach",
        "fair": "Mittel",
        "strong": "Stark",
        "veryStrong": "Sehr stark"
      }
    }
  },
  "fields": {
    "length": {
      "label": "Länge",
      "help": "Anzahl der Zeichen."
    },
    "uppercase": {
      "label": "Großbuchstaben (A-Z)",
      "group": "Zeichensätze"
    },
    "lowercase": {
      "label": "Kleinbuchstaben (a-z)",
      "group": "Zeichensätze"
    },
    "numbers": {
      "label": "Zahlen (0-9)",
      "group": "Zeichensätze"
    },
    "symbols": {
      "label": "Symbole (!@#$)",
      "group": "Zeichensätze"
    },
    "custom": {
      "label": "Eigener Zeichensatz (überschreibt obige)",
      "placeholder": "z. B. ABCDEF0123456789"
    }
  }
};
