import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "SHA-1-Hash-Generator",
  "seoTitle": "SHA-1 Hash Generator Online - 40 Hex-Zeichen",
  "description": "Erzeuge einen 40-stelligen SHA-1-Hash direkt im Browser und prüfe, wo SHA-1 noch eingesetzt wird. Keine Datenübertragung.",
  "tagline": "40-stelligen SHA-1-Digest aus beliebigem Text berechnen.",
  "craft": {
    "solves": "40 Hex-Zeichen mit bloßem Auge abzugleichen ist fehleranfällig; zudem zeigt ein Längenvergleich sofort falsche Hash-Verfahren."
  },
  "citation": {
    "problem": "Berechnet lokal einen SHA-1-Text-Digest ohne Upload auf fremde Server.",
    "nonGoal": "einen Hash umkehren oder Eingaben an eine KI senden."
  },
  "guide": {
    "title": "Was ist SHA-1 und warum gilt er als veraltet?",
    "description": "Wie der 160-Bit-SHA-1-Hash arbeitet, was beim SHAttered-Angriff 2017 geschah und wann SHA-256 nötig ist."
  },
  "ui": {
    "displayName": "SHA-1",
    "inputAriaLabel": "Text für SHA-1-Hash",
    "comparePlaceholder": "40-stelligen SHA-1-Hash zum Vergleichen einfügen",
    "historyTitle": "Verlauf",
    "insight": "SHA-1 erzeugt einen 160-Bit-Digest (40 Hex-Zeichen). Seit praktischen Kollisionen ist SHA-1 sicherheitstechnisch veraltet; nutze für Integrität besser SHA-256.",
    "technical": [
      {
        "term": "Familie",
        "detail": "SHA-1 (FIPS 180-4)"
      },
      {
        "term": "Ausgabe",
        "detail": "160 Bits, 40 Hexadezimalzeichen"
      },
      {
        "term": "Richtung",
        "detail": "Einwegfunktion ohne Rückrechnung"
      },
      {
        "term": "Sicherheit",
        "detail": "Veraltet: Kollisionsangriffe praktisch möglich"
      }
    ]
  },
  "knowledge": {
    "summary": "Erzeugt im Browser eine 40-stellige SHA-1-Prüfsumme. Seit der Kollision 2017 nicht mehr für Sicherheit empfohlen.",
    "useCases": [
      "Historische Git-Objekt-IDs prüfen.",
      "HMAC-SHA1 in bestehenden TOTP-Systemen testen.",
      "Ältere Download-Prüfsummen ohne Sicherheitsrelevanz abgleichen."
    ],
    "mistakes": [
      "SHA-1 für neue Signaturen oder Zertifikate einsetzen.",
      "Passwörter mit blankem SHA-1 speichern."
    ]
  },
  "faqs": [
    {
      "id": "sha1-faq-1",
      "question": "Was ist SHA-1?",
      "answer": "Eine kryptografische Hashfunktion mit 160-Bit-Ausgabe (40 Hex-Zeichen) von 1995. Seit der SHAttered-Kollision 2017 gilt sie als veraltet."
    },
    {
      "id": "sha1-faq-2",
      "question": "Wie sieht ein SHA-1-Hash aus?",
      "answer": "Immer exakt 40 kleingeschriebene Hex-Zeichen, z. B. `aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d` für \"hello\"."
    },
    {
      "id": "sha1-faq-3",
      "question": "Ist SHA-1 noch sicher?",
      "answer": "Nein, nicht für sicherheitskritische Zwecke. Zertifikate und Signaturen müssen auf SHA-256 oder stärker setzen."
    },
    {
      "id": "sha1-faq-4",
      "question": "Was war der SHAttered-Angriff?",
      "answer": "2017 erzeugten Forschende von CWI und Google zwei unterschiedliche PDFs mit identischem SHA-1-Hash."
    },
    {
      "id": "sha1-faq-5",
      "question": "Was soll ich statt SHA-1 verwenden?",
      "answer": "SHA-256 oder HMAC-SHA256 für Integrität und Argon2, bcrypt oder scrypt für Passwörter."
    },
    {
      "id": "sha1-faq-6",
      "question": "Nutzt Git SHA-1 und ist das problematisch?",
      "answer": "Git nutzt SHA-1 historisch mit Kollisionsschutz für Objekte und führt schrittweise SHA-256 ein."
    },
    {
      "id": "sha1-faq-7",
      "question": "Lässt sich ein SHA-1-Hash umkehren?",
      "answer": "Nein. Als Einwegfunktion erlaubt er keine Umkehrung, nur Nachschlagen kurzer Standardbegriffe."
    },
    {
      "id": "sha1-faq-8",
      "question": "Worin unterscheiden sich SHA-1 und SHA-256?",
      "answer": "SHA-1 liefert 160 Bits (40 Zeichen) mit bekannten Kollisionen; SHA-256 liefert 256 Bits (64 Zeichen) ohne bekannte Angriffe."
    },
    {
      "id": "sha1-faq-9",
      "question": "Ist HMAC-SHA1 noch sicher?",
      "answer": "HMAC ist durch den geheimen Schlüssel deutlich widerstandsfähiger, neue Systeme sollten dennoch HMAC-SHA256 bevorzugen."
    },
    {
      "id": "sha1-faq-10",
      "question": "Kann ich Text ohne Upload mit SHA-1 hashen?",
      "answer": "Ja, alles läuft per Browser Web Crypto API lokal ab."
    },
    {
      "id": "sha1-faq-11",
      "question": "Verwendet dieses Tool KI?",
      "answer": "Nein, ausschließlich deterministische Kryptografie nach Standard."
    }
  ]
};
