import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Hex-Encoder und -Decoder",
  "seoTitle": "Hex-Encoder und Decoder Online - Text zu Hexadezimal",
  "description": "Kodiere UTF-8-Text in Hexadezimal (Base-16) und dekodiere Hex-Strings direkt im Browser zurück zu Text, ohne Daten-Upload.",
  "tagline": "Text in Hexadezimal und Hex-Bytes zurück in Text umwandeln.",
  "craft": {
    "solves": "Hex-Dumps aus Logs oder Quellcode tragen oft Kommas, Doppelpunkte oder 0x-Präfixe, die bei strenger Dekodierung scheitern."
  },
  "guide": {
    "title": "Hex-Encoder und Decoder - Der vollständige Guide",
    "description": "Wie Hexadezimal-Kodierung Byte für Byte arbeitet, wann Hex statt Base64 passt und welche Dekodierfehler man vermeidet."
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
    "displayName": "Hex",
    "placeholder": "Text zum Kodieren eingeben oder Hex-Bytes zum Dekodieren einfügen.",
    "insight": "Hexadezimal zeigt jedes Byte des UTF-8-Textes als zwei Basis-16-Ziffern (00-ff) - ideal zum Debuggen und Prüfen roher Bytes.",
    "technical": [
      {
        "term": "Basis",
        "detail": "Basis 16, zwei Hex-Ziffern pro Byte (00-ff)"
      },
      {
        "term": "Textkodierung",
        "detail": "Vorab UTF-8-kodiert"
      },
      {
        "term": "Dekodierung",
        "detail": "Ignoriert Leerzeichen und 0x-Präfixe, unabhängig von Groß/Klein"
      },
      {
        "term": "Ausgabe",
        "detail": "Durch Leerzeichen getrennte Kleinbuchstaben-Bytepaare"
      }
    ],
    "engine": {
      "detHex": "Hex",
      "detText": "Text",
      "errBadCharTpl": "Ungültiges Hex-Zeichen \"{ch}\" an Position {pos}: nur 0-9 und a-f erlaubt.",
      "errEvenDigits": "Hex braucht eine gerade Anzahl Ziffern, da jedes Byte zwei Ziffern belegt.",
      "byteOneTpl": "{n} Byte",
      "byteManyTpl": "{n} Bytes",
      "metaBytes": "Bytes",
      "metaDigits": "Hex-Ziffern",
      "metaTextBytes": "Text-Bytes",
      "recDelimiters": "Komma- oder Doppelpunkt-Trenner entfernen",
      "recStrip0x": "0x-Präfixe entfernen"
    }
  },
  "knowledge": {
    "summary": "Kodiere Text in hexadezimale Bytepaare und dekodiere Hex-Strings mit voller UTF-8-Unterstützung lokal im Browser.",
    "useCases": [
      "Rohe Bytewerte von Strings beim Debuggen prüfen.",
      "Hex-Dumps aus Binärdateien oder Logs lesen.",
      "CSS-Hex-Farbwerte auf Byte-Ebene nachvollziehen.",
      "Netzwerkprotokolle und Paketinhalte analysieren.",
      "Kryptografische Prüfsummen und Hashes prüfen."
    ],
    "mistakes": [
      "Übersehen, dass Hex die Zeichenzahl gegenüber Bytes verdoppelt.",
      "Trenner oder 0x-Präfixe bei strikten Parsern nicht entfernen.",
      "Hexadezimal-Darstellung mit Verschlüsselung verwechseln."
    ]
  },
  "faqs": [
    {
      "id": "hed-faq-1",
      "question": "Was ist Hex-Kodierung?",
      "answer": "Sie übersetzt jedes Byte (0-255) in zwei Ziffern aus 0-9 und A-F. Aus \"A\" (ASCII 65) wird \"41\"."
    },
    {
      "id": "hed-faq-2",
      "question": "Wie wandle ich Text in Hex um?",
      "answer": "Text ins Eingabefeld einfügen: jedes UTF-8-Byte erscheint sofort als zweistelliges Paar, etwa \"48 65 6c 6c 6f\" für \"Hello\"."
    },
    {
      "id": "hed-faq-3",
      "question": "Wie dekodiere ich Hex zurück zu Text?",
      "answer": "Hex-String einfügen und Dekodierung wählen. Je zwei Ziffern ergeben ein UTF-8-Byte. Ungerade Längen melden direkt einen Fehler."
    },
    {
      "id": "hed-faq-4",
      "question": "Warum entstehen je Byte zwei Hex-Ziffern?",
      "answer": "Eine Hex-Ziffer deckt nur 16 Werte ab; erst zwei Ziffern bilden alle 256 Byte-Werte (00 bis FF) ab."
    },
    {
      "id": "hed-faq-5",
      "question": "Welche Zeichen sind in Hex zulässig?",
      "answer": "Nur 0-9 und A-F bzw. a-f in gerader Anzahl. Leerzeichen, Doppelpunkte oder 0x sind lediglich Lesehilfen."
    },
    {
      "id": "hed-faq-6",
      "question": "Was unterscheidet Hex von Base64?",
      "answer": "Hex verdoppelt die Bytelänge und bleibt pro Byte leicht ablesbar; Base64 wächst nur um rund 33 % und spart Platz in JSON oder E-Mails."
    },
    {
      "id": "hed-faq-7",
      "question": "Warum wird \"A\" zu 41?",
      "answer": "\"A\" hat den ASCII-Code 65 = 4 x 16 + 1, also 41 im Sechzehnersystem."
    },
    {
      "id": "hed-faq-8",
      "question": "Wofür steht Hex 41?",
      "answer": "Für dezimal 65, also großes \"A\" (61 steht für kleines \"a\"). \"41 42 43\" ergibt \"ABC\"."
    },
    {
      "id": "hed-faq-9",
      "question": "Funktioniert Hex mit Umlauten und Emojis?",
      "answer": "Ja. Über UTF-8 werden auch Umlaute und Emojis korrekt in 2 bis 4 Bytes bzw. 4 bis 8 Hex-Ziffern gewandelt."
    },
    {
      "id": "hed-faq-10",
      "question": "Ist Hex-Kodierung sicher wie Verschlüsselung?",
      "answer": "Nein. Hex bietet keinerlei Schutz und kann von jedem sofort zurückgerechnet werden."
    },
    {
      "id": "hed-faq-11",
      "question": "Werden meine Daten übertragen?",
      "answer": "Nein. Kodierung und Dekodierung laufen rein lokal im Browser."
    }
  ]
};
