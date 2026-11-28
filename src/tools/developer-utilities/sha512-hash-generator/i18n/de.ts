import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "SHA-512-Hash-Generator",
  "seoTitle": "SHA-512 Hash Generator Online - 128 Hex-Zeichen",
  "description": "Berechne einen kryptografischen 512-Bit-SHA-512-Hash (128 Hex-Zeichen) lokal im Browser. Schnell, sicher und ohne Server-Upload.",
  "tagline": "128-stelligen SHA-512-Hash aus jedem Text lokal erzeugen.",
  "craft": {
    "solves": "128 Hex-Zeichen fehlerfrei per Auge zu prüfen ist kaum möglich; die direkte Vergleichsfunktion schützt vor Verwechslungen."
  },
  "citation": {
    "problem": "Berechnet einen SHA-512-Digest für Text direkt im Browser ohne Upload.",
    "nonGoal": "einen Hash umkehren oder Eingaben an ein KI-Modell schicken."
  },
  "guide": {
    "title": "SHA-512 Hash Generator - Alles im Überblick",
    "description": "Was SHA-512 ist, warum es auf 64-Bit-CPUs oft schneller als SHA-256 rechnet und typische Missverständnisse bei Passwörtern."
  },
  "ui": {
    "displayName": "SHA-512",
    "inputAriaLabel": "Text für SHA-512-Hash",
    "comparePlaceholder": "128-stelligen SHA-512-Hash zum Abgleich einfügen",
    "historyTitle": "Verlauf",
    "insight": "SHA-512 erzeugt einen sicheren 512-Bit-Digest (128 Hex-Zeichen) in 80 64-Bit-Runden aus der SHA-2-Familie.",
    "technical": [
      {
        "term": "Familie",
        "detail": "SHA-2 (FIPS 180-4)"
      },
      {
        "term": "Ausgabe",
        "detail": "512 Bits, 128 Hexadezimalzeichen"
      },
      {
        "term": "Richtung",
        "detail": "Einwegfunktion ohne Umkehrung"
      },
      {
        "term": "Sicherheit",
        "detail": "Empfohlen für Integrität und Signaturen"
      }
    ]
  },
  "knowledge": {
    "summary": "Erzeugt im Browser einen kryptografischen SHA-512-Digest mit 128 Hexadezimalzeichen.",
    "useCases": [
      "Download-Prüfsummen per SHA-512 verifizieren.",
      "HMAC-SHA512-Signaturen von APIs und Webhooks testen.",
      "Datenintegrität in verteilten Systemen prüfen."
    ],
    "mistakes": [
      "Passwörter mit rohem SHA-512 ohne Salt und Key-Stretching hashen.",
      "128 Zeichen (512 Bit) mit 64 Zeichen (SHA-256) verwechseln."
    ]
  },
  "faqs": [
    {
      "id": "sha512-faq-1",
      "question": "Was ist SHA-512?",
      "answer": "Eine kryptografische Einweg-Hashfunktion der SHA-2-Familie (NIST 2001) mit 512-Bit-Ausgabe (128 Hex-Zeichen)."
    },
    {
      "id": "sha512-faq-2",
      "question": "Wie lang ist ein SHA-512-Hash?",
      "answer": "Immer exakt 128 kleingeschriebene Hex-Zeichen - doppelt so lang wie SHA-256."
    },
    {
      "id": "sha512-faq-3",
      "question": "Kann man SHA-512 rückgängig machen?",
      "answer": "Nein. Eine Einwegfunktion lässt sich nicht entschlüsseln; für Passwörter nutze bcrypt oder Argon2."
    },
    {
      "id": "sha512-faq-4",
      "question": "Ist SHA-512 besser als SHA-256?",
      "answer": "Beide sind aktuell sicher. Auf 64-Bit-Systemen rechnet SHA-512 größere Mengen oft schneller, SHA-256 ist breiter unterstützt."
    },
    {
      "id": "sha512-faq-5",
      "question": "Eignet sich SHA-512 für Passwörter?",
      "answer": "Alleinstehend nein, da moderne GPUs Milliarden Hashes pro Sekunde schaffen. Nutze Argon2, bcrypt oder scrypt."
    },
    {
      "id": "sha512-faq-6",
      "question": "Wofür wird SHA-512 praktisch genutzt?",
      "answer": "Datei-Checksums, HMAC-SHA512-Authentifizierung, PBKDF2-SHA512 sowie digitale Zertifikate."
    },
    {
      "id": "sha512-faq-7",
      "question": "Was ist der Unterschied zwischen SHA-512 und SHA-256?",
      "answer": "SHA-256 arbeitet mit 32-Bit-Wörtern und 64 Runden; SHA-512 mit 64-Bit-Wörtern und 80 Runden."
    },
    {
      "id": "sha512-faq-8",
      "question": "Ergibt derselbe Input immer denselben SHA-512-Hash?",
      "answer": "Ja, SHA-512 ist strikt deterministisch."
    },
    {
      "id": "sha512-faq-9",
      "question": "Wie schneidet SHA-512 gegen MD5 und SHA-1 ab?",
      "answer": "MD5 (128 Bit) und SHA-1 (160 Bit) sind gebrochen; SHA-512 (512 Bit) hat keine bekannten praktischen Angriffe."
    },
    {
      "id": "sha512-faq-10",
      "question": "Kann ich ohne Upload hashen?",
      "answer": "Ja, alle Berechnungen erfolgen vollständig im Browser."
    },
    {
      "id": "sha512-faq-11",
      "question": "Nutzt das Tool künstliche Intelligenz?",
      "answer": "Nein, ausschließlich die exakte 80-Runden-Spezifikation von SHA-512."
    }
  ]
};
