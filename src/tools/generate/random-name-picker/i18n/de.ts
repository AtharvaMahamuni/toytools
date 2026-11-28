import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "de",
  "slug": "random-name-picker",
  "name": "Namensauslosung Online",
  "seoTitle": "Zufällige Namen auslosen Online ohne Doppelung",
  "description": "Lose einen oder mehrere Namen ohne Wiederholung fair im Browser aus – mit automatischer Erkennung doppelter Einträge.",
  "tagline": "Faire Namensziehung ohne Wiederholung direkt im Browser.",
  "knowledge": {
    "primaryConcepts": [
      "faire Namensziehung"
    ],
    "realWorldUseCases": [
      "Schüler im Unterricht oder Stand-up-Reihenfolgen auslosen",
      "Mehrere Gewinnspiel-Gewinner ohne Doppeltreffer ziehen",
      "Verdeckte Duplikate mit unterschiedlicher Großschreibung aufdecken",
      "Vertrauliche Teilnehmerlisten lokal ohne Server-Upload losen"
    ],
    "commonMistakes": [
      "Doppelte Namen durch Leerzeichen oder Kleinschreibung in der Liste lassen",
      "Kommagetrennte Namen auf einer Zeile erwarten, obwohl „Nachname, Vorname“ Kommas trägt"
    ]
  },
  "faqs": [
    {
      "id": "namepick-faq-1",
      "question": "Wie ziehe ich einen zufälligen Namen aus einer Liste?",
      "answer": "Füge einen Namen pro Zeile ein und starte die Ziehung. Leere Zeilen und Rand-Leerzeichen werden automatisch ignoriert."
    },
    {
      "id": "namepick-faq-2",
      "question": "Kann ich mehrere Namen ohne Wiederholung ziehen?",
      "answer": "Ja: Erhöhe einfach die Anzahl bei aktiver Option „Keine Doppelten“. Deaktivierst du sie, wandert jeder gezogene Name zurück in den Topf."
    },
    {
      "id": "namepick-faq-3",
      "question": "Verfälschen doppelte Namen die Chancen?",
      "answer": "Ja, sie verdoppeln die Gewinnchance. Das Tool erkennt Dubletten unabhängig von Groß-/Kleinschreibung und bietet einen Ein-Klick-Fix."
    },
    {
      "id": "namepick-faq-4",
      "question": "Wird meine Namensliste hochgeladen?",
      "answer": "Nein. Klassen-, Team- oder Teilnehmerlisten verlassen niemals dein Gerät und werden nicht auf Servern gespeichert."
    },
    {
      "id": "namepick-faq-5",
      "question": "Warum kommt bei Einzelziehungen manchmal derselbe Name?",
      "answer": "Falls nicht ein Duplikat vorliegt, ist das normale Zufalls-Häufung; ziehe stattdessen mehrere Gewinner in einem Rutsch ohne Zurücklegen."
    },
    {
      "id": "namepick-faq-6",
      "question": "Warum wurde meine Komma-Liste als einzelner Name gelesen?",
      "answer": "Da viele Listen „Nachname, Vorname“ mit Komma führen, trennt das Tool bewusst strikt am Zeilenumbruch."
    },
    {
      "id": "namepick-faq-7",
      "question": "Wie viele Namen kann ich maximal einfügen?",
      "answer": "Bis zu 2000 Namen und maximal 100 Ziehungen auf einmal; ohne Zurücklegen wird bei Listenlänge automatisch gedeckelt."
    }
  ],
  "guide": {
    "title": "Namen fair aus einer Liste auslosen",
    "description": "Wie Ziehungen ohne Wiederholung ablaufen, warum Dubletten („Ana“ und „ana “) die Auslosung kippen und wie sie entfernt werden."
  },
  "ui": {
    "engine": {
      "errEmpty": "Füge mindestens einen Namen ein (einen pro Zeile).",
      "metaNames": "Namen",
      "metaPicked": "Gezogen",
      "metaEach": "Jeder Name",
      "valRatioTpl": "1 zu {n}",
      "metaCapped": "Begrenzt",
      "valHoldsTpl": "Liste hat {n}",
      "noteDupSingleTpl": "{name} steht {count}-mal auf der Liste und hat damit {count} von {total} Chancen statt 1.",
      "noteDupManyOneTpl": "{name} steht {count}-mal drauf und {others} weiterer Name ist doppelt – {name} hat {count} Chancen von {total}.",
      "noteDupManyOtherTpl": "{name} steht {count}-mal drauf und {others} weitere Namen sind doppelt – {name} hat {count} Chancen von {total}.",
      "fixDupOne": "1 Duplikat entfernen",
      "fixDupManyTpl": "{n} Duplikate entfernen"
    }
  },
  "fields": {
    "names": {
      "label": "Namen",
      "placeholder": "Ein Name pro Zeile",
      "help": "Liste einfügen: ein Name je Zeile, Leerzeilen entfallen."
    },
    "count": {
      "label": "Wie viele ziehen"
    },
    "unique": {
      "label": "Jeden Eintrag höchstens einmal ziehen",
      "help": "Deaktiviert legt jeden Namen nach dem Zug zurück in den Topf."
    }
  }
};
