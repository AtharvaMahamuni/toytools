import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "ROT13-Encoder und Decoder",
  "seoTitle": "ROT13 Encoder Decoder Online - Text drehen",
  "description": "Kodiere oder dekodiere Text mit ROT13 (Caesar-Verschiebung um 13 Stellen) lokal im Browser. Nur Verschleierung, keine Verschlüsselung.",
  "tagline": "ROT13-Textumwandlung: ein Durchgang gilt für beide Richtungen.",
  "craft": {
    "solves": "Oft wird ein getrennter ROT13-Decoder gesucht, obwohl die 13er-Rotation symmetrisch und selbstinvers ist."
  },
  "guide": {
    "title": "Was ist ROT13 und wie funktioniert es",
    "description": "Warum ROT13 um 13 Buchstaben verschiebt, selbstinvers arbeitet und sich für Spoiler statt Geheimnisse eignet."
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
    "displayName": "ROT13",
    "placeholder": "Text eingeben oder einfügen; ROT13 wirkt vorwärts wie rückwärts identisch.",
    "craftNote": "ROT13 ist symmetrisch: zweimal anwenden ergibt wieder den Originaltext.",
    "insight": "ROT13 verschiebt jeden lateinischen Buchstaben um 13 Plätze im Alphabet (A wird N und N wird A). Damit hebt eine zweite Anwendung die erste auf - gut für Spoiler, nie für Sicherheit.",
    "technical": [
      {
        "term": "Verfahren",
        "detail": "Caesar-Verschiebung um 13 über A-Z und a-z"
      },
      {
        "term": "Selbstinvers",
        "detail": "encode(encode(x)) = x in einem Schritt"
      },
      {
        "term": "Unberührt",
        "detail": "Ziffern, Satzzeichen, Leerzeichen, Umlaute"
      },
      {
        "term": "Sicherheit",
        "detail": "Keine; reine Verschleierung gegen schnelles Mitlesen"
      }
    ],
    "engine": {
      "detText": "Text",
      "metaRotated": "Rotierte Buchstaben",
      "metaUnchanged": "Unveränderte Zeichen",
      "metaLength": "Länge",
      "metaBytes": "UTF-8-Bytes"
    }
  },
  "knowledge": {
    "summary": "Dreht lateinische Buchstaben um 13 Stellen und kodiert oder dekodiert ROT13 in einem Schritt lokal.",
    "useCases": [
      "Spoiler oder Foren-Rätsel mit einem Klick lesbar machen.",
      "Hinweise für Rätsel und Geocaching verbergen.",
      "Quiz-Lösungen direkt unter der Frage tarnen.",
      "Einfache Substitutionschiffre beim Programmieren üben."
    ],
    "mistakes": [
      "ROT13 für vertrauliche Passwörter oder Token verwenden.",
      "Erwarten, dass Zahlen, Satzzeichen oder Umlaute geändert werden."
    ]
  },
  "faqs": [
    {
      "id": "rot13-faq-1",
      "question": "Was ist ROT13?",
      "answer": "Eine einfache Buchstabenersetzung um 13 Stellen: A wird N, B wird O. Groß-/Kleinschreibung bleibt erhalten, Ziffern und Zeichen bleiben unverändert."
    },
    {
      "id": "rot13-faq-2",
      "question": "Warum sind Kodieren und Dekodieren gleich?",
      "answer": "Das Alphabet hat 26 Buchstaben und 13 ist genau die Hälfte. Zweimal 13 ergibt 26 und landet exakt am Ausgangspunkt."
    },
    {
      "id": "rot13-faq-3",
      "question": "Ist ROT13 eine Verschlüsselung?",
      "answer": "Nein. Ohne geheimen Schlüssel kann jeder den Text sofort zurückdrehen. Es schützt nur gegen versehentliches Mitlesen."
    },
    {
      "id": "rot13-faq-4",
      "question": "Wird mein Text irgendwohin gesendet?",
      "answer": "Nein. Die Drehung läuft rein lokal in deinem Browser."
    },
    {
      "id": "rot13-faq-5",
      "question": "Wozu wird ROT13 eingesetzt?",
      "answer": "Für Foren-Spoiler, Rätselhinweise, Geocaching-Tipps, Pointen und als klassische Programmierübung."
    },
    {
      "id": "rot13-faq-6",
      "question": "Was passiert mit Zahlen und anderen Schriften?",
      "answer": "Sie bleiben völlig unverändert, da nur A-Z und a-z rotiert werden."
    },
    {
      "id": "rot13-faq-7",
      "question": "Wie hängt ROT13 mit der Caesar-Chiffre zusammen?",
      "answer": "Es ist die Caesar-Chiffre mit Verschiebung 13 - der einzigen Verschiebung im 26er-Alphabet, die sich selbst aufhebt."
    }
  ]
};
