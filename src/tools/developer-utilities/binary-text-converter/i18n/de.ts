import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Text-zu-Binär-Konverter",
  "seoTitle": "Text in Binär umwandeln - Binärcode Übersetzer Online",
  "description": "Wandle Text in 8-Bit-Binärcode (0 und 1) um und dekodiere Binärfolgen direkt im Browser zurück in UTF-8-Text.",
  "tagline": "Text in 8-Bit-Binärcode und zurück in Text umwandeln.",
  "craft": {
    "solves": "Aus Code kopierte Binärfolgen enthalten oft 0b-Präfixe oder Trennzeichen, die beim Dekodieren Fehler auslösen."
  },
  "guide": {
    "title": "Text in Binärcode und zurück umwandeln",
    "description": "Wie UTF-8-Zeichen zu 8-Bit-Blöcken werden, warum Emojis mehrere Bytes brauchen und wie Binärdekodierung funktioniert."
  },
  "ui": {
    "forwardLabel": "Kodieren →",
    "inverseLabel": "Dekodieren ←",
    "outputLabel": "Ausgabe",
    "outputPlaceholder": "Hier erscheint das Ergebnis…",
    "modeAriaLabel": "Umwandlungsrichtung",
    "inputAriaLabel": "Eingabe",
    "outputAriaLabel": "Umgewandelte Ausgabe",
    "swapLabel": "Tauschen",
    "swapAriaLabel": "Eingabe und Ausgabe tauschen",
    "displayName": "Binär",
    "placeholder": "Text zum Kodieren eingeben oder Nullen und Einsen zum Dekodieren einfügen.",
    "insight": "Binär zeigt jedes Byte des UTF-8-Textes als acht Bits (0 und 1). So siehst du genau, wie Zeichen intern gespeichert werden.",
    "technical": [
      {
        "term": "Basis",
        "detail": "Basis 2, jedes Byte besteht aus acht Bits"
      },
      {
        "term": "Textkodierung",
        "detail": "Eingabe wird vorab in UTF-8 kodiert"
      },
      {
        "term": "Dekodierung",
        "detail": "Tolerant: ignoriert Zeichen außer 0 und 1"
      },
      {
        "term": "Ausgabe",
        "detail": "Durch Leerzeichen getrennte 8-Bit-Gruppen"
      }
    ],
    "engine": {
      "detBinary": "Binär",
      "detText": "Text",
      "errBadCharTpl": "Unerwartetes Zeichen \"{ch}\" an Position {pos}: Binär erlaubt nur 0 und 1.",
      "errMultiple8": "Binärcode benötigt ein Vielfaches von 8 Bits, da jedes Byte genau acht Bits hat.",
      "byteOneTpl": "{n} Byte",
      "byteManyTpl": "{n} Bytes",
      "metaBytes": "Bytes",
      "metaBits": "Bits",
      "metaTextBytes": "Text-Bytes",
      "recStrip0b": "0b-Präfixe entfernen",
      "recDelimiters": "Trennzeichen entfernen"
    }
  },
  "knowledge": {
    "summary": "Konvertiert Text in 8-Bit-Binärgruppen und zurück in UTF-8 direkt im Browser.",
    "useCases": [
      "Veranschaulichen, wie Computer Text als Bits und Bytes speichern.",
      "Exaktes Byte-Layout einer Zeichenkette prüfen.",
      "Rätsel oder CTF-Aufgaben mit Binärtext entschlüsseln.",
      "Byte-Bedarf von Umlauten und Emojis in UTF-8 kontrollieren."
    ],
    "mistakes": [
      "Bitfolgen einfügen, deren Länge nicht durch 8 teilbar ist.",
      "Annehmen, jedes Zeichen belege immer genau ein Byte."
    ]
  },
  "faqs": [
    {
      "id": "btc-faq-1",
      "question": "Wie wird Text in Binär umgewandelt?",
      "answer": "Jedes Zeichen wird in seine UTF-8-Bytes zerlegt und jedes Byte als 8 Bits dargestellt. Das \"H\" entspricht Byte 72 bzw. 01001000."
    },
    {
      "id": "btc-faq-2",
      "question": "Warum erzeugen manche Zeichen mehr als acht Bits?",
      "answer": "Einfache ASCII-Zeichen belegen ein Byte. Umlaute, Sonderzeichen und Emojis benötigen in UTF-8 zwei bis vier Bytes."
    },
    {
      "id": "btc-faq-3",
      "question": "Wie wandle ich Binär wieder in Text um?",
      "answer": "Füge die Nullen und Einsen ein. Der Konverter bildet 8er-Blöcke, liest jedes Byte aus und dekodiert es als UTF-8-Text."
    },
    {
      "id": "btc-faq-4",
      "question": "Warum erscheint die Fehlermeldung zu Vielfachen von 8?",
      "answer": "Jedes Byte besteht aus exakt acht Bits. Fehlt oder stört eine Ziffer, lässt sich das letzte Byte nicht vervollständigen."
    },
    {
      "id": "btc-faq-5",
      "question": "Ist Binär eine Verschlüsselung?",
      "answer": "Nein. Binärcode bietet keinerlei Geheimhaltung und lässt sich sofort umkehren."
    },
    {
      "id": "btc-faq-6",
      "question": "Läuft die Umwandlung auf meinem Gerät?",
      "answer": "Ja. Alles geschieht lokal im Browser per JavaScript ohne Serverübertragung."
    }
  ]
};
