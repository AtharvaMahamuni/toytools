import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Punycode-Konverter",
  "seoTitle": "Punycode Konverter - IDN Domains Unicode und xn--",
  "description": "Wandle internationalisierte Domainnamen (IDNs) zwischen Unicode und Punycode (xn--) direkt im Browser um.",
  "tagline": "Domains zwischen Unicode und Punycode xn-- konvertieren.",
  "craft": {
    "solves": "Ohne das ACE-Präfix xn-- scheitern kopierte DNS-Labels beim Dekodieren; der Konverter ergänzt es auf Wunsch direkt."
  },
  "guide": {
    "title": "Was ist Punycode (IDN & xn--)?",
    "description": "Wie Punycode Umlaute in ASCII-kompatible DNS-Namen übersetzt und wie sich täuschende Lookalike-Domains entlarven lassen."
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
    "displayName": "Punycode",
    "placeholder": "Unicode-Domain (z. B. münchen.de) oder xn-- Domain eingeben.",
    "insight": "Punycode ermöglicht Umlaut-Domains (IDNs) im reinen ASCII-DNS: Aus münchen.de wird xn--mnchen-3ya.de mit xn-- Präfix pro Label.",
    "technical": [
      {
        "term": "Standard",
        "detail": "RFC 3492 (Bootstring) für IDNA-Domains"
      },
      {
        "term": "Präfix",
        "detail": "Kodierte Labels beginnen mit \"xn--\""
      },
      {
        "term": "Bereich",
        "detail": "Labelweise zwischen Punkten; ASCII bleibt gleich"
      },
      {
        "term": "Hinweis",
        "detail": "Reines Punycode ohne volle IDNA-Normalisierung"
      }
    ],
    "engine": {
      "detAscii": "ASCII",
      "errBadPunycodeTpl": "Ungültiges Punycode-Label nahe \"{bad}\".",
      "recAddPrefix": "xn-- Präfix voranstellen und dekodieren"
    }
  },
  "knowledge": {
    "summary": "Übersetzt Domains pro Label zwischen Unicode und Punycode (xn--) zur Prüfung von IDNs und Links.",
    "useCases": [
      "Umlaut-Domains vor der Registrierung prüfen.",
      "Den echten Unicode-Namen hinter einem xn-- Link aufdecken.",
      "Homograph-Täuschungsdomains sicher erkennen.",
      "E-Mail-, DNS- oder TLS-Konfigurationen mit IDNs debuggen."
    ],
    "mistakes": [
      "Ganze URLs samt Pfad statt nur des Hostnamens umwandeln wollen.",
      "Punycode mit einer Schutzfunktion verwechseln."
    ]
  },
  "faqs": [
    {
      "id": "puny-faq-1",
      "question": "Was ist Punycode?",
      "answer": "Eine RFC-3492-Kodierung, die Unicode mit ASCII-Buchstaben, Ziffern und Bindestrich für DNS darstellt. Aus münchen.de wird xn--mnchen-3ya.de."
    },
    {
      "id": "puny-faq-2",
      "question": "Was bedeutet das Präfix \"xn--\"?",
      "answer": "Es markiert als IDNA-ACE-Präfix, dass dieses Domain-Label Punycode-kodiert ist."
    },
    {
      "id": "puny-faq-3",
      "question": "Warum wurde nur ein Teil meiner Domain umgewandelt?",
      "answer": "Punycode arbeitet pro Punkt-Label unabhängig: bereits ASCII-haltige Teile wie \".de\" bleiben unangetastet."
    },
    {
      "id": "puny-faq-4",
      "question": "Wie unterscheidet sich Punycode von URL-Kodierung?",
      "answer": "Punycode kodiert nur den Hostnamen (Domain), URL-Prozentkodierung hingegen Pfad und Query-Parameter."
    },
    {
      "id": "puny-faq-5",
      "question": "Kann Punycode für Phishing-Domains genutzt werden?",
      "answer": "Ja, durch verwechselbare Zeichen anderer Alphabete (Homograph-Angriffe). Das Dekodieren zeigt die echten Schriftzeichen."
    },
    {
      "id": "puny-faq-6",
      "question": "Führt das Tool volle IDNA-Normalisierung durch?",
      "answer": "Es kodiert reines RFC-3492-Punycode pro Label ohne vollständige Registrar-Normalisierung."
    },
    {
      "id": "puny-faq-7",
      "question": "Was unterscheidet Punycode von UTF-8?",
      "answer": "UTF-8 kodiert beliebige Texte und Pfade in Bytes; Punycode bildet genau ein Domain-Label im ASCII-Zeichensatz des DNS ab."
    },
    {
      "id": "puny-faq-8",
      "question": "Ist Punycode eine Verschlüsselung?",
      "answer": "Nein. Es ist eine öffentlich umkehrbare ASCII-Schreibweise ohne Geheimhaltung."
    },
    {
      "id": "puny-faq-9",
      "question": "Warum wird meine xn-- Zeichenfolge nicht dekodiert?",
      "answer": "Wahrscheinlich wurde sie abgeschnitten oder enthält ungültige Zeichen jenseits a-z und 0-9 hinter xn--."
    }
  ]
};
