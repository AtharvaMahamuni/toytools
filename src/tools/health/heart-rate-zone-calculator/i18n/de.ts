import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Herzfrequenzzonen-Rechner",
  "seoTitle": "Herzfrequenzzonen-Rechner - Max-Puls und Karvonen",
  "description": "Berechne deine maximale Herzfrequenz und fünf Trainingszonen nach Alter - inklusive Karvonen-Methode mit deinem Ruhepuls.",
  "tagline": "Maximalpuls und fünf Trainingszonen direkt aus deinem Alter.",
  "craft": {
    "solves": "Altersformeln streuen rund zehn Schläge nach oben oder unten, was das obere Ende von Zone 2 um sieben Schläge verschiebt. Die Berechnung zeigt diesen Spielraum offen."
  },
  "guide": {
    "title": "Herzfrequenzzonen berechnen und nutzen",
    "description": "Was die fünf Pulsbereiche bedeuten, wie 220 minus Alter gegen Tanaka abschneidet und wann Karvonen mit Ruhepuls sinnvoll ist."
  },
  "fields": {
    "age": {
      "label": "Alter",
      "suffix": "Jahre"
    },
    "method": {
      "label": "Max-Puls-Formel",
      "options": {
        "simple": "220 - Alter (klassisch)",
        "tanaka": "208 - 0,7 x Alter (Tanaka)"
      }
    },
    "resting": {
      "label": "Ruhepuls (optional)",
      "suffix": "S/min",
      "help": "Für die persönliche Berechnung nach der Karvonen-Formel ergänzen."
    }
  },
  "ui": {
    "emptyText": "Gib dein Alter ein, um Maximalpuls und fünf Trainingszonen anzuzeigen. Mit Ruhepuls passt sich die Berechnung persönlich an.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldMethod": "eine Formel für die maximale Herzfrequenz",
      "fieldAge": "dein Alter",
      "errAgeZero": "Gib ein Alter über null ein, um deine Pulszonen zu schätzen.",
      "fieldResting": "deinen Ruhepuls",
      "errRestHigh": "Dein Ruhepuls sollte deutlich unter dem geschätzten Maximum liegen. Bitte prüfe den Wert.",
      "zones": {
        "zone1": {
          "name": "Zone 1 - Sehr leicht (Aufwärmen)",
          "short": "Z1 Aufwärmen"
        },
        "zone2": {
          "name": "Zone 2 - Leicht (Fettstoffwechsel, Basis)",
          "short": "Z2 Basis"
        },
        "zone3": {
          "name": "Zone 3 - Moderat (aerob)",
          "short": "Z3 Aerob"
        },
        "zone4": {
          "name": "Zone 4 - Hart (anaerobe Schwelle)",
          "short": "Z4 Schwelle"
        },
        "zone5": {
          "name": "Zone 5 - Maximal (VO2max)",
          "short": "Z5 Max"
        }
      },
      "heroLabel": "Maximale Herzfrequenz",
      "noteKarvonen": "mit Ruhepuls personalisierte Zonen",
      "noteTanaka": "Tanaka-Schätzung",
      "zoneNoteTpl": "{lo}-{hi} % Intensität",
      "vizTitle": "Deine fünf Trainingszonen in Schlägen pro Minute",
      "vizDescKarvonen": "Mit deinem Ruhepuls nach Karvonen berechnet.",
      "vizDescPct": "Prozent vom geschätzten Maximum. Ruhepuls ergänzt persönliche Reservewerte.",
      "insMaxTpl": "Dein geschätztes Maximum liegt bei etwa {maxHr} S/min. Lockeres Grundlagentraining in Zone 2 liegt um {z2}.",
      "insKarvonen": "Da du einen Ruhepuls eingetragen hast, nutzt die Berechnung die Karvonen-Reserve und bildet deinen Trainingszustand besser ab.",
      "insAddRest": "Ergänze deinen Ruhepuls, um auf die Karvonen-Methode umzuschalten statt fester Prozente des Maximums.",
      "insSpread": "Maximalpuls-Formeln haben eine Streuung von etwa zehn Schlägen. Präzisere Werte liefert ein Brustgurt beim Stufentest.",
      "decTdee": "Täglichen Kalorienbedarf berechnen",
      "decMove": "Tägliche Bewegung erfassen",
      "asmFormula": "Max-Puls-Formel",
      "asmZoneMethod": "Zonen-Methode",
      "valKarvonen": "Karvonen (Herzfrequenzreserve)",
      "valPctMax": "Prozent vom Maximum",
      "asmResting": "Ruhepuls",
      "q1": "Wo liegt meine Fettverbrennungszone?",
      "q2": "Wie genau ist 220 minus Alter?",
      "q3": "Was ist die Karvonen-Methode?",
      "explanation": "Trainingszonen teilen deine Belastung in fünf Bereiche vom leichten Einlaufen bis zum Sprint. Ausgangspunkt ist dein geschätzter Maximalpuls aus 220 minus Alter oder Tanaka. Mit Angabe des Ruhepulses berechnet die Karvonen-Methode die Zonen über deine Herzfrequenzreserve."
    }
  },
  "knowledge": {
    "summary": "Schätzt deine maximale Herzfrequenz und fünf Trainingszonen anhand des Alters, optional nach Karvonen mit Ruhepuls.",
    "useCases": [
      "Ruhiges Zone-2-Tempo für das Grundlagentraining beim Laufen oder Radfahren finden.",
      "Belastungsobergrenzen für harte Intervalleinheiten festlegen.",
      "Zonen über den morgendlichen Ruhepuls an das eigene Fitnessniveau anpassen."
    ],
    "mistakes": [
      "Die Altersformel als exakten Messwert statt Schätzung ansehen.",
      "Keinen Ruhepuls angeben und dadurch die Karvonen-Anpassung verschenken.",
      "Lockere Zone-2-Läufe zu schnell in Zone 3 laufen."
    ]
  },
  "faqs": [
    {
      "id": "heart-rate-zone-calculator-faq-1",
      "question": "Was sind die fünf Herzfrequenzzonen?",
      "answer": "Es sind Belastungsbereiche vom Maximalpuls: Zone 1 (50-60 %) dient dem Aufwärmen. Zone 2 (60-70 %) baut die aerobe Basis auf. Zone 3 (70-80 %) ist gleichmäßig moderat. Zone 4 (80-90 %) liegt an der Schwelle. Zone 5 (90-100 %) ist kurzzeitige Maximalbelastung."
    },
    {
      "id": "heart-rate-zone-calculator-faq-2",
      "question": "Was ist meine Fettverbrennungszone?",
      "answer": "Das ist Zone 2 bei rund 60 bis 70 % deines Maximalpulses. Hier nutzt der Körper anteilig mehr Fett als Brennstoff. Höhere Intensitäten verbrauchen zwar mehr Gesamtkalorien, aber Zone 2 erlaubt hohen Trainingsumfang bei guter Erholung."
    },
    {
      "id": "heart-rate-zone-calculator-faq-3",
      "question": "Wie genau ist 220 minus Alter?",
      "answer": "Sie ist eine grobe Faustregel. Echte Maximalwerte weichen oft rund zehn Schläge nach oben oder unten ab. Die Tanaka-Formel (208 - 0,7 x Alter) passt meist etwas besser, besonders bei Älteren. Am genauesten misst ein betreuter Test."
    },
    {
      "id": "heart-rate-zone-calculator-faq-4",
      "question": "Was ist die Karvonen-Methode?",
      "answer": "Sie rechnet mit der Herzfrequenzreserve, also der Spanne zwischen Ruhepuls und Maximalpuls. Ein Prozentsatz dieser Reserve plus Ruhepuls bildet persönliche Fitness deutlich besser ab als reine Maximalprozente."
    },
    {
      "id": "heart-rate-zone-calculator-faq-5",
      "question": "Wie messe ich meinen Ruhepuls?",
      "answer": "Direkt morgens nach dem Aufwachen im Liegen, bevor du aufstehst. Zähle eine volle Minute oder nutze den Nachtwert deiner Sportuhr. Erwachsene liegen meist zwischen 50 und 80 S/min, Ausdauersportler oft darunter."
    },
    {
      "id": "heart-rate-zone-calculator-faq-6",
      "question": "Bleiben meine Daten privat?",
      "answer": "Ja. Die gesamte Berechnung läuft direkt in deinem Browser. Alter und Ruhepuls werden weder übertragen noch gespeichert."
    }
  ]
};
