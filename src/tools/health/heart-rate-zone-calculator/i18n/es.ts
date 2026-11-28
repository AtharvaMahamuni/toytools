import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Zonas Cardíacas",
  "seoTitle": "Calculadora de Zonas Cardíacas - FC Máx y Karvonen",
  "description": "Calcula tu frecuencia cardíaca máxima y cinco zonas de entrenamiento desde tu edad, con método Karvonen al añadir pulso en reposo.",
  "tagline": "Tu FC máxima y cinco zonas de entrenamiento desde tu edad.",
  "craft": {
    "solves": "Una fórmula de FC máxima tiene unos diez latidos de margen, lo que desplaza el techo de la Zona 2 en siete latidos. Mostramos las bandas junto a esa incertidumbre."
  },
  "guide": {
    "title": "Cómo calcular y entrenar por zonas cardíacas",
    "description": "Qué son las cinco zonas de frecuencia cardíaca, cómo funciona el método Karvonen frente a 220 menos edad y cómo usar la Zona 2."
  },
  "fields": {
    "age": {
      "label": "Edad",
      "suffix": "años"
    },
    "method": {
      "label": "Fórmula de FC máx.",
      "options": {
        "simple": "220 - edad (clásica)",
        "tanaka": "208 - 0,7 x edad (Tanaka)"
      }
    },
    "resting": {
      "label": "Pulso en reposo (opcional)",
      "suffix": "lpm",
      "help": "Añádelo para personalizar las zonas con el método de Karvonen."
    }
  },
  "ui": {
    "emptyText": "Introduce tu edad para ver tu frecuencia cardíaca máxima y cinco zonas de entrenamiento. Añade tu pulso en reposo para personalizarlas.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldMethod": "una fórmula de frecuencia cardíaca máxima",
      "fieldAge": "tu edad",
      "errAgeZero": "Introduce una edad mayor que cero para estimar tus zonas cardíacas.",
      "fieldResting": "tu pulso en reposo",
      "errRestHigh": "Tu pulso en reposo debe ser bastante menor que el máximo estimado. Revisa el dato.",
      "zones": {
        "zone1": {
          "name": "Zona 1 - Muy suave (calentamiento)",
          "short": "Z1 Calentamiento"
        },
        "zone2": {
          "name": "Zona 2 - Suave (quema de grasa, base)",
          "short": "Z2 Base"
        },
        "zone3": {
          "name": "Zona 3 - Moderada (aeróbica)",
          "short": "Z3 Aeróbica"
        },
        "zone4": {
          "name": "Zona 4 - Intensa (umbral anaeróbico)",
          "short": "Z4 Intensa"
        },
        "zone5": {
          "name": "Zona 5 - Máxima (VO2 máx.)",
          "short": "Z5 Máxima"
        }
      },
      "heroLabel": "Frecuencia cardíaca máxima",
      "noteKarvonen": "zonas personalizadas con pulso en reposo",
      "noteTanaka": "estimación Tanaka",
      "zoneNoteTpl": "{lo}-{hi} % de intensidad",
      "vizTitle": "Tus cinco zonas en latidos por minuto",
      "vizDescKarvonen": "Personalizadas con tu pulso en reposo (método de Karvonen).",
      "vizDescPct": "Porcentaje del máximo estimado. Añade tu pulso en reposo para personalizarlas.",
      "insMaxTpl": "Tu máximo estimado ronda los {maxHr} lpm. El trabajo fácil de base aeróbica se sitúa en la Zona 2, alrededor de {z2}.",
      "insKarvonen": "Al introducir tu pulso en reposo, las zonas usan el método de Karvonen, que mide el esfuerzo según tu reserva cardíaca y refleja tu condición física.",
      "insAddRest": "Añade tu pulso en reposo para activar el método Karvonen y ajustar las zonas a tu forma física en lugar de usar un porcentaje fijo.",
      "insSpread": "Las fórmulas de FC máxima tienen un margen de unos diez latidos arriba o abajo. Para mayor precisión, usa una banda pectoral o prueba de esfuerzo.",
      "decTdee": "Estima las calorías que quemas al día",
      "decMove": "Registra tu movimiento diario",
      "asmFormula": "Fórmula de FC máx.",
      "asmZoneMethod": "Método de zonas",
      "valKarvonen": "Karvonen (reserva cardíaca)",
      "valPctMax": "porcentaje del máximo",
      "asmResting": "Pulso en reposo",
      "q1": "¿Cuál es mi zona de quema de grasa?",
      "q2": "¿Qué precisión tiene 220 menos edad?",
      "q3": "¿Qué es el método de Karvonen?",
      "explanation": "Las zonas de entrenamiento dividen el esfuerzo en cinco bandas desde suave hasta máximo. Se calculan a partir de tu FC máxima estimada por edad con la fórmula clásica (220 menos edad) o Tanaka (más precisa en adultos). Si añades tu pulso en reposo, el cálculo cambia a Karvonen usando tu reserva cardíaca."
    }
  },
  "knowledge": {
    "summary": "Estima tu frecuencia cardíaca máxima y cinco zonas de entrenamiento desde tu edad, con método Karvonen si añades pulso en reposo.",
    "useCases": [
      "Definir ritmos suaves de Zona 2 para construir base aeróbica en carrera o ciclismo.",
      "Conocer el techo de pulsaciones para series exigentes e intervalos.",
      "Ajustar las zonas a tu condición física mediante el pulso en reposo matutino."
    ],
    "mistakes": [
      "Tomar la fórmula de FC máxima como un dato exacto sin margen individual.",
      "Omitir el pulso en reposo y perder la personalización de Karvonen.",
      "Entrenar demasiado fuerte en sesiones pensadas para Zona 2."
    ]
  },
  "faqs": [
    {
      "id": "heart-rate-zone-calculator-faq-1",
      "question": "¿Cuáles son las cinco zonas de frecuencia cardíaca?",
      "answer": "Son bandas de esfuerzo sobre tu FC máxima. Zona 1 (50-60 %) es calentamiento muy suave. Zona 2 (60-70 %) es trabajo aeróbico fácil o base. Zona 3 (70-80 %) es ritmo moderado sostenido. Zona 4 (80-90 %) es esfuerzo duro cerca del umbral. Zona 5 (90-100 %) es esfuerzo máximo breve."
    },
    {
      "id": "heart-rate-zone-calculator-faq-2",
      "question": "¿Cuál es mi zona cardíaca de quema de grasa?",
      "answer": "Corresponde a la Zona 2, entre el 60 % y el 70 % de tu máximo. A este ritmo cómodo el cuerpo oxida mayor proporción de grasa. Aunque sesiones intensas queman más calorías totales, la Zona 2 destaca para acumular volumen aeróbico sin fatiga excesiva."
    },
    {
      "id": "heart-rate-zone-calculator-faq-3",
      "question": "¿Qué precisión tiene 220 menos edad?",
      "answer": "Es una aproximación sencilla, no una medición exacta. Los valores reales varían alrededor de diez latidos respecto a la fórmula. La ecuación de Tanaka (208 - 0,7 x edad) suele ajustarse mejor en adultos. Una prueba supervisada o banda de pecho siempre es más fiable."
    },
    {
      "id": "heart-rate-zone-calculator-faq-4",
      "question": "¿Qué es el método de Karvonen?",
      "answer": "Personaliza las zonas mediante tu reserva cardíaca, que es la diferencia entre tu FC máxima y tu pulso en reposo. En lugar de aplicar un porcentaje plano sobre el máximo, toma el porcentaje de la reserva y suma el pulso en reposo, reflejando mejor tu estado físico."
    },
    {
      "id": "heart-rate-zone-calculator-faq-5",
      "question": "¿Cómo mido mi pulso en reposo?",
      "answer": "Mídelo nada más despertar, antes de levantarte y estando tranquilo. Cuenta los latidos durante un minuto completo o revisa el promedio nocturno de tu reloj. Lo habitual en adultos es entre 50 y 80 lpm, menor cuanto más entrenado estás."
    },
    {
      "id": "heart-rate-zone-calculator-faq-6",
      "question": "¿Mis datos son privados?",
      "answer": "Sí. Todo el cálculo se ejecuta localmente en tu navegador. Tu edad y pulsaciones nunca se envían a ningún servidor ni se almacenan entre recargas."
    }
  ]
};
