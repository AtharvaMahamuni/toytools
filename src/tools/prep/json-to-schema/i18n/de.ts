import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON zu JSON Schema",
  "seoTitle": "JSON Schema aus JSON-Beispiel generieren",
  "description": "Erstelle aus einem JSON-Beispiel einen JSON-Schema-Entwurf anhand der vorkommenden Typen. Markiert keine Felder als required.",
  "tagline": "Typen aus dem Beispiel abgeleitet, ohne Pflichtfeld-Vermutungen.",
  "craft": {
    "solves": "JSON.parse nennt nur einen schwer abzählbaren Zeichenversatz bei hängendem Komma oder falschen Anführungszeichen."
  },
  "citation": {
    "problem": "Erzeugt aus einem JSON-Beispiel lokal einen Schema-Entwurf ohne Daten-Upload.",
    "nonGoal": "Pflichtfelder festlegen oder JSON an eine KI senden."
  },
  "guide": {
    "title": "Was ein JSON-Beispiel für ein Schema aussagt",
    "description": "Entwirft ein Schema aus den Typen eines JSON-Werts, ohne required oder Formate zu erraten - komplett lokal."
  },
  "ui": {
    "displayName": "JSON zu JSON Schema",
    "inputLabel": "JSON-Eingabe",
    "placeholder": "Beispiel-JSON hier einfügen",
    "moreAboutHeading": "So arbeitet JSON zu JSON Schema",
    "insight": "Das Schema erfasst nur die im Beispiel sichtbaren JSON-Typen. Ein String bleibt ein String ohne Vermutung zu Name, E-Mail oder Pflichtfeld.",
    "technical": [
      {
        "term": "Eingabe",
        "detail": "Ein JSON-Wert"
      },
      {
        "term": "Typen",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "Nicht abgeleitet",
        "detail": "required, format, enum oder additionalProperties"
      },
      {
        "term": "Leeres Array",
        "detail": "type array ohne items-Schema"
      }
    ]
  },
  "knowledge": {
    "summary": "Erstellt einen JSON-Schema-Entwurf aus den Typen eines Beispiels ohne erratene Formate oder Pflichtfelder.",
    "useCases": [
      "Schnellen Schema-Entwurf aus einer API-Antwort gewinnen.",
      "Struktur eines minimierten JSON-Blocks überblicken.",
      "Typen wie integer, number und string schnell erfassen."
    ],
    "mistakes": [
      "Den Entwurf direkt als fertigen Produktionsvertrag behandeln.",
      "Von einem Beispielstring ein Personenname- oder E-Mail-Format erwarten.",
      "Aus einmaligem Vorkommen auf required schließen."
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "Was leitet JSON zu JSON Schema ab?",
      "answer": "Die beobachteten JSON-Typen: Text als string, Ganzzahl als integer, Dezimalzahl als number, Wahrheitswert als boolean. Leere Arrays bleiben ohne items."
    },
    {
      "id": "jts-faq-2",
      "question": "Wird ein Namensfeld als Personenname markiert?",
      "answer": "Nein. \"Atharva\" zeigt nur den Typ string ohne format, enum oder Beschreibung."
    },
    {
      "id": "jts-faq-3",
      "question": "Werden Felder als required markiert?",
      "answer": "Nein. Ein einzelnes Beispiel belegt nicht, ob ein Feld immer vorkommen muss."
    },
    {
      "id": "jts-faq-4",
      "question": "Geht mein JSON an einen Server oder eine KI?",
      "answer": "Nein. Das Schema wird direkt im Browser ohne KI-Aufruf erzeugt."
    }
  ]
};
