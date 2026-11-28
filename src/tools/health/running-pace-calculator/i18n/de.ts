import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Laufpace-Rechner",
  "seoTitle": "Laufpace-Rechner - Min/km, Tempo und Wettkampfzeiten",
  "description": "Berechne aus Strecke und Zeit deine Pace pro km und Meile, Geschwindigkeit sowie prognostizierte Zeiten für 5 km, 10 km, Halbmarathon und Marathon.",
  "tagline": "Pace pro km und Meile sowie Riegel-Prognosen für Wettkämpfe.",
  "craft": {
    "solves": "Einen Marathon aus einem 5-km-Lauf abzuleiten extrapoliert um das Achtfache; der Rechner erklärt offen die Grenzen des Riegel-Modells."
  },
  "guide": {
    "title": "Laufpace und Riegel-Prognosen verstehen",
    "description": "Unterschied zwischen Pace und Geschwindigkeit, wie die Riegel-Formel längere Distanzen vorhersagt und wie weit die Prognose trägt."
  },
  "fields": {
    "unit": {
      "label": "Streckeneinheit",
      "options": {
        "km": "Kilometer",
        "mi": "Meilen"
      }
    },
    "distance": {
      "label": "Distanz",
      "help": "Gelaufene Strecke in der oben gewählten Einheit."
    },
    "hours": {
      "label": "Stunden"
    },
    "minutes": {
      "label": "Minuten"
    },
    "seconds": {
      "label": "Sekunden"
    }
  },
  "ui": {
    "emptyText": "Gib Laufstrecke und benötigte Zeit ein, um Pace, Tempo und erwartete Wettkampfzeiten zu berechnen.",
    "engine": {
      "errEnterTpl": "Bitte {label} eingeben.",
      "errNotNumberTpl": "{label} muss eine Zahl sein.",
      "errMinTpl": "{label} darf nicht kleiner als {min} sein.",
      "errMaxTpl": "{label} darf nicht größer als {max} sein.",
      "errPositiveTpl": "{label} muss größer als null sein.",
      "errChooseTpl": "Bitte {label} wählen.",
      "fieldUnit": "eine Streckeneinheit",
      "fieldDistance": "die Distanz",
      "fieldHours": "Stunden",
      "fieldMinutes": "Minuten",
      "fieldSeconds": "Sekunden",
      "errDistZero": "Gib eine Distanz über null ein, um die Pace zu berechnen.",
      "errTimeZero": "Gib deine Laufzeit in Stunden, Minuten und Sekunden ein.",
      "raceLabels": {
        "5k": "5 km",
        "10k": "10 km",
        "half": "Halbmarathon",
        "full": "Marathon"
      },
      "heroLabel": "Pace",
      "heroNoteTpl": "{d} {u} in {dur}",
      "cardPaceMi": "Pace pro Meile",
      "cardPaceKm": "Pace pro Kilometer",
      "cardSpeed": "Geschwindigkeit",
      "predRaceTpl": "Prognose {race}",
      "insSummaryTpl": "{d} {u} in {dur} entsprechen {perKm} /km oder {perMi} /mi bei {kmh} km/h.",
      "insMarathonTpl": "Nach Riegel liegt ein Marathon auf Basis dieser Leistung bei etwa {marathon} - passendes Langstreckentraining vorausgesetzt.",
      "insRiegelTpl": "Das Modell nutzt den Exponenten {exp}, sodass längere Rennen langsamer prognostiziert werden. Verlässlich ist dies bis etwa zur dreifachen Ausgangsdistanz.",
      "decHr": "Passende Pulszonen für dieses Tempo bestimmen",
      "decTdee": "Kalorienverbrauch fürs Training prüfen",
      "decMove": "Heutige Bewegung protokollieren",
      "vizTitle": "Prognostizierte Wettkampfzeiten in Minuten",
      "vizDescTpl": "Abgeleitet aus {d} {u} in {dur} mit dem Ausdauermodell nach Riegel.",
      "asmUnit": "Streckeneinheit",
      "valKm": "Kilometer",
      "valMi": "Meilen",
      "asmModel": "Prognosemodell",
      "valModelTpl": "Riegel, Exponent {exp}",
      "asmTerrain": "Gelände",
      "valTerrain": "flach und gleichmäßig gelaufen",
      "q1": "Wie berechne ich meine Laufpace?",
      "q2": "Was ist eine gute 5-km-Pace?",
      "q3": "Kann ein 5-km-Lauf meine Marathonzeit vorhersagen?",
      "explanation": "Pace bedeutet Zeit pro Strecke (min/km), Geschwindigkeit das Umgekehrte (km/h). Wettkampfprognosen basieren auf der Riegel-Formel mit Exponent 1,06 unter Annahme flacher Strecke, gleichmäßigen Tempos und passender Vorbereitung."
    }
  },
  "knowledge": {
    "summary": "Berechnet Pace pro Kilometer und Meile, Geschwindigkeit sowie Riegel-Prognosen für 5 km, 10 km, Halbmarathon und Marathon.",
    "useCases": [
      "Zielpace für einen Wettkampf aus einem aktuellen Testlauf ableiten.",
      "Laufband-km/h schnell in Minuten pro Kilometer umrechnen.",
      "Eine Marathon-Zielzeit anhand der aktuellen 10-km-Form prüfen."
    ],
    "mistakes": [
      "Einen Marathon blind aus einem einzelnen 5-km-Lauf hochrechnen.",
      "Bergab-Strecken oder Rückenwind als flachen Vergleichsmaßstab nutzen.",
      "Das Tempo eines einzelnen schnellen Kilometers als Renntempo ansetzen."
    ]
  },
  "faqs": [
    {
      "id": "running-pace-calculator-faq-1",
      "question": "Wie berechne ich meine Laufpace?",
      "answer": "Teile die Gesamtzeit durch die Distanz: 5 km in 25 Minuten sind 5:00 min/km bzw. 8:03 pro Meile. Der Rechner liefert beide Werte gleichzeitig."
    },
    {
      "id": "running-pace-calculator-faq-2",
      "question": "Was unterscheidet Pace von Geschwindigkeit?",
      "answer": "Pace gibt Minuten pro Kilometer an (kleiner heißt schneller); Geschwindigkeit misst km/h auf dem Laufband (größer heißt schneller). 5:00/km entspricht 12 km/h."
    },
    {
      "id": "running-pace-calculator-faq-3",
      "question": "Kann eine 5-km-Zeit meinen Marathon vorhersagen?",
      "answer": "Nur als grober Anhaltspunkt. Das Riegel-Modell trägt zuverlässig bis etwa zur dreifachen Distanz; ein Marathon ist über achtmal länger und braucht spezifische Umfänge."
    },
    {
      "id": "running-pace-calculator-faq-4",
      "question": "Was ist eine gute 5-km-Pace?",
      "answer": "30 Minuten (6:00/km) sind ein solides Freizeitergebnis, 25 Minuten (5:00/km) flott im Hobbylauf und unter 20 Minuten (4:00/km) starkes Vereinstempo."
    },
    {
      "id": "running-pace-calculator-faq-5",
      "question": "Warum sinkt die prognostizierte Pace auf langen Strecken?",
      "answer": "Weil sich hohes Tempo über längere Zeit nicht konstant halten lässt. Riegels Exponent 1,06 bildet diesen typischen Leistungsabfall ab."
    },
    {
      "id": "running-pace-calculator-faq-6",
      "question": "Verfälschen Hügel oder Wind die Prognose?",
      "answer": "Ja. Die Rechnung unterstellt flachen Untergrund und gleichmäßiges Tempo."
    }
  ]
};
