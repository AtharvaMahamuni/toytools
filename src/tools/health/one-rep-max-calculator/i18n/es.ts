import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de 1RM",
  "seoTitle": "Calculadora de 1RM - Repetición Máxima y Porcentajes",
  "description": "Estima tu repetición máxima (1RM) desde una serie levantada con las fórmulas de Epley, Brzycki, Lombardi y O'Conner más tabla de porcentajes.",
  "tagline": "Tu 1RM desde una serie real, en cuatro fórmulas y tabla de cargas.",
  "craft": {
    "solves": "Pasadas unas cinco repeticiones las cuatro fórmulas empiezan a divergir por resistencia muscular, por lo que mostramos el rango completo junto al promedio."
  },
  "guide": {
    "title": "Cómo estimar tu repetición máxima (1RM)",
    "description": "Qué hacen las fórmulas de Epley y Brzycki, por qué divergen arriba de diez repeticiones y cómo convertir tu 1RM en pesos de trabajo."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "kg": "Kilogramos",
        "lb": "Libras"
      }
    },
    "weight": {
      "label": "Peso levantado",
      "help": "La carga total de la barra en la serie completada."
    },
    "reps": {
      "label": "Repeticiones",
      "suffix": "reps",
      "help": "Cuenta solo series exigentes cercanas al fallo; una serie cómoda infravalora tu máximo."
    }
  },
  "ui": {
    "emptyText": "Introduce el peso levantado y las repeticiones completadas para estimar tu repetición máxima (1RM).",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "tu unidad",
      "fieldWeight": "el peso levantado",
      "fieldReps": "las repeticiones completadas",
      "errWeightZero": "Introduce un peso mayor que cero para estimar una repetición máxima.",
      "errRepsRange": "Ese número de repeticiones queda fuera del rango fiable. Usa una serie de 15 o menos.",
      "heroLabel": "1RM estimado",
      "noteSingleRep": "lo levantaste una vez: este es tu máximo directo",
      "noteFromSetTpl": "desde {w} {u} a {reps} repeticiones",
      "cardSpread": "Rango entre fórmulas",
      "spreadValTpl": "{lo} a {hi} {u}",
      "formulaTpl": "Fórmula {name}",
      "pctRowTpl": "{pct} % (unas {reps} reps)",
      "bandEndurance": "Resistencia (65 a 75 %)",
      "bandHypertrophy": "Hipertrofia (75 a 85 %)",
      "bandStrength": "Fuerza (85 a 100 %)",
      "insSingleRep": "Una sola repetición no necesita estimación: el peso levantado ya es tu 1RM y las cuatro fórmulas coinciden.",
      "insSummaryTpl": "Levantar {w} {u} a {reps} repeticiones sitúa tu techo en torno a {avg}. Las cuatro fórmulas van de {lo} a {hi} {u}.",
      "insLowReps": "Series de cinco o menos repeticiones ofrecen la estimación más fiable.",
      "insHighRepsTpl": "Con {reps} repeticiones las fórmulas discrepan más porque influye la resistencia muscular. Usa 3 a 5 repeticiones para mayor precisión.",
      "insCaution": "Es una estimación, no luz verde inmediata. Sube de peso progresivamente con soportes de seguridad o compañero.",
      "vizTitleTpl": "Cargas de entrenamiento sobre tu máximo de {max}",
      "vizValTpl": "{load} al 80 %",
      "vizDescTpl": "Gran parte del trabajo de hipertrofia se sitúa entre {lo} y {hi} {u}; la fuerza pura va por encima.",
      "vizHighlight": "rango habitual de trabajo",
      "asmUnit": "Unidad",
      "valKg": "kilogramos",
      "valLb": "libras",
      "asmFormulas": "Fórmulas",
      "asmSet": "Exigencia de serie",
      "valFailure": "llevada cerca del fallo",
      "q1": "¿Cómo se calcula mi 1RM?",
      "q2": "¿Qué fórmula de 1RM es más precisa?",
      "q3": "¿A qué porcentaje debo entrenar?",
      "explanation": "El 1RM es la carga máxima que puedes levantar una vez con buena técnica. Epley, Brzycki, Lombardi y O'Conner ajustan la relación entre peso y repeticiones. Coinciden cerca de 3 a 5 reps y divergen por encima de 10."
    }
  },
  "knowledge": {
    "summary": "Estima tu repetición máxima desde una serie submáxima con cuatro fórmulas y muestra los pesos de trabajo por porcentaje.",
    "useCases": [
      "Convertir la serie principal de la semana pasada en cargas de entrenamiento por porcentajes.",
      "Medir progreso de fuerza sin arriesgar intentos máximos cada semana.",
      "Elegir peso inicial tras un descanso en press banca, sentadilla o peso muerto."
    ],
    "mistakes": [
      "Estimar con una serie muy suave lejos del fallo.",
      "Usar series de más de diez o doce repeticiones donde las fórmulas se desvían.",
      "Intentar de golpe el 1RM calculado sin aproximar ni proteger el levantamiento."
    ]
  },
  "faqs": [
    {
      "id": "one-rep-max-calculator-faq-1",
      "question": "¿Cómo calculo mi 1RM?",
      "answer": "Toma una serie exigente cerca del fallo, anota kilos y repeticiones. Por ejemplo, Epley usa peso x (1 + reps / 30), así que 100 kg a 5 reps dan cerca de 117 kg. Aquí promediamos cuatro ecuaciones."
    },
    {
      "id": "one-rep-max-calculator-faq-2",
      "question": "¿Qué fórmula de 1RM es más exacta?",
      "answer": "Ninguna gana siempre. Brzycki tiende algo abajo con muchas reps y Epley algo arriba. Entre 3 y 5 repeticiones coinciden casi al 1-2 %; desde 12 reps el dato fiable es el intervalo entre ellas."
    },
    {
      "id": "one-rep-max-calculator-faq-3",
      "question": "¿Con qué porcentaje de mi máximo entrenar?",
      "answer": "Fuerza máxima suele ir del 85 % en adelante (1-5 reps); hipertrofia entre 70 y 85 % (6-12 reps); resistencia debajo del 70 %. La tabla te traduce el porcentaje directamente a kilos."
    },
    {
      "id": "one-rep-max-calculator-faq-4",
      "question": "¿Cuántas repeticiones conviene usar?",
      "answer": "Entre tres y cinco llevadas cerca del fallo. Extrapolan muy poco y reflejan fuerza real mejor que series de 12-15 donde manda la resistencia."
    },
    {
      "id": "one-rep-max-calculator-faq-5",
      "question": "¿Puedo intentar enseguida el máximo estimado?",
      "answer": "No de golpe. La fórmula estima potencial teórico, no tu técnica o estado articular ese día. Sube con series de aproximación y usa topes de seguridad."
    },
    {
      "id": "one-rep-max-calculator-faq-6",
      "question": "¿Funciona en cualquier ejercicio?",
      "answer": "Rinde mejor en básicos compuestos (sentadilla, press banca, peso muerto, press militar). En ejercicios aislados o donde falla antes el equilibrio, las fórmulas son mucho más ruidosas."
    }
  ]
};
