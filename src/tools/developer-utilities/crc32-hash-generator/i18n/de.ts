import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "CRC32-Prüfsummen-Generator",
  "seoTitle": "CRC32 Generator Online - 8-stellige Prüfsumme",
  "description": "Erzeuge sofort eine 8-stellige CRC32-Prüfsumme lokal im Browser. Schnelle Fehlererkennung für Daten, nicht für Sicherheit geeignet.",
  "tagline": "CRC32-Prüfsumme zur Fehlererkennung - kein Sicherheitshash.",
  "craft": {
    "solves": "Prüfsummen per Auge abzugleichen oder verschiedene Polynome zu verwechseln kostet Zeit; der Vergleich zeigt sofort Gleichheit."
  },
  "guide": {
    "title": "Was ist CRC32 und wie erkennt man Fehler?",
    "description": "Wie CRC32 (IEEE 802.3) zufällige Bitfehler in ZIP/PNG aufdeckt und warum er gegen Manipulationen keinen Schutz bietet."
  },
  "ui": {
    "displayName": "CRC32",
    "inputAriaLabel": "Text für CRC32-Prüfsumme",
    "comparePlaceholder": "8-stellige CRC32-Prüfsumme zum Vergleichen einfügen",
    "historyTitle": "Verlauf",
    "insight": "CRC32 ist eine 32-Bit-Prüfsumme für zufällige Datenfehler (ZIP, PNG, Ethernet). Sie ist sehr schnell, aber leicht fälschbar und somit nicht sicherheitsrelevant.",
    "technical": [
      {
        "term": "Algorithmus",
        "detail": "CRC-32/IEEE 802.3, Polynom 0xEDB88320 (reflektiert)"
      },
      {
        "term": "Ausgabe",
        "detail": "32-Bit-Wert als 8 Hexadezimalziffern"
      },
      {
        "term": "Zweck",
        "detail": "Fehlererkennung (Checksum), keine kryptografische Sicherheit"
      },
      {
        "term": "Eingabe",
        "detail": "Text wird vor der Prüfsummenbildung UTF-8-kodiert"
      }
    ]
  },
  "knowledge": {
    "summary": "Erzeugt im Browser eine 8-stellige CRC32-Prüfsumme zur schnellen Erkennung zufälliger Datenfehler.",
    "useCases": [
      "Zufällige Übertragungsfehler in Strings schnell aufspüren.",
      "CRC32-Werte kompatibel zu ZIP- und PNG-Polynom prüfen.",
      "Günstigen Fingerprint für nicht-kritische Cache-Keys bilden."
    ],
    "mistakes": [
      "CRC32 für Passwörter oder Manipulationsschutz verwenden.",
      "Annehmen, eine 32-Bit-Checksumme wäre kollisionsfrei."
    ]
  },
  "faqs": [
    {
      "id": "crc32-faq-1",
      "question": "Wofür wird CRC32 verwendet?",
      "answer": "Zur Erkennung zufälliger Übertragungs- oder Speicherfehler, etwa direkt in ZIP-Archiven, PNG-Bildern und Ethernet."
    },
    {
      "id": "crc32-faq-2",
      "question": "Ist CRC32 sicher oder kryptografisch?",
      "answer": "Nein. Ein Angreifer kann Daten verändern und sofort wieder dieselbe CRC32-Summe erzwingen."
    },
    {
      "id": "crc32-faq-3",
      "question": "Warum hat die Ausgabe immer acht Zeichen?",
      "answer": "32 Bit entsprechen genau acht Hexadezimalziffern (je 4 Bit), bei Bedarf mit führenden Nullen."
    },
    {
      "id": "crc32-faq-4",
      "question": "Können zwei Eingaben denselben CRC32 ergeben?",
      "answer": "Ja. Bei nur etwa 4,3 Milliarden Werten treten Kollisionen ab größeren Datenmengen sicher auf."
    },
    {
      "id": "crc32-faq-5",
      "question": "Warum liefert ein anderes Tool ein anderes Ergebnis?",
      "answer": "Es gibt mehrere Polynome. Hier läuft IEEE 802.3 (0xEDB88320 reflektiert), identisch zu ZIP und PNG."
    },
    {
      "id": "crc32-faq-7",
      "question": "Was ist eine zyklische Redundanzprüfung?",
      "answer": "Sie teilt die Eingabebits durch ein festes Generatorpolynom und behält den 32-Bit-Rest; schon ein gekipptes Bit verändert ihn."
    },
    {
      "id": "crc32-faq-8",
      "question": "Sollte ich CRC32 oder MD5 wählen?",
      "answer": "CRC32 für schnelle Fehlerprüfung, MD5 für 128-Bit-Fingerprints ohne Sicherheit, und SHA-256 gegen Manipulationen."
    },
    {
      "id": "crc32-faq-9",
      "question": "Beweist ein passender CRC32 die Echtheit einer Datei?",
      "answer": "Nein, nur fehlende zufällige Beschädigung; für Authentizität braucht es SHA-256."
    },
    {
      "id": "crc32-faq-6",
      "question": "Läuft die Berechnung auf meinem Gerät?",
      "answer": "Ja, rein lokal im Browser per JavaScript."
    }
  ]
};
