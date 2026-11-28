import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora Superficie Corporal",
  "seoTitle": "Calculadora Superficie Corporal - Mosteller y Du Bois",
  "description": "Compara el área de superficie corporal (BSA) con Mosteller y Du Bois lado a lado y revisa la diferencia. No calcula dosis de quimioterapia.",
  "tagline": "Mosteller y Du Bois lado a lado con diferencia en m².",
  "craft": {
    "solves": "Mosteller y Du Bois pueden diferir en más de 0,05 m², y mostrar un solo número oculta qué fórmula se copió."
  },
  "citation": {
    "problem": "Úsala para calcular y comparar la superficie corporal según Mosteller y Du Bois desde altura y peso.",
    "nonGoal": "calcular dosis de quimioterapia, índice cardíaco ni posología pediátrica."
  },
  "guide": {
    "title": "Cómo estimar la superficie corporal (BSA)",
    "description": "Mosteller y Du Bois con 175 cm y 70 kg, cuándo divergen y por qué este cálculo no determina dosis de quimioterapia."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "height": {
      "label": "Altura",
      "help": "Centímetros en métrico, pulgadas totales en imperial. No metros."
    },
    "weight": {
      "label": "Peso",
      "help": "Kilogramos en métrico, libras en imperial."
    }
  },
  "ui": {
    "emptyText": "Introduce una altura y un peso.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "tu sistema de unidades",
      "fieldHeight": "tu altura",
      "fieldWeight": "tu peso",
      "errHeightCmTpl": "Tu altura debe ser al menos {min} cm. ¿Metros? Escribe centímetros: 1,8 m son 180.",
      "errHeightInTpl": "Tu altura debe ser al menos {min} in. Escribe pulgadas totales: 71.",
      "heroLabel": "Superficie corporal (BSA)",
      "heroNote": "Fórmula de Mosteller",
      "cardDubois": "Fórmula de Du Bois",
      "cardSpread": "Diferencia entre fórmulas",
      "noteSpread": "Mosteller menos Du Bois",
      "decBmi": "Comprobar IMC con esta altura y peso",
      "decLeanMass": "Comparar fórmulas de masa magra",
      "decIdealWeight": "Consultar peso ideal por altura y sexo",
      "insCompareTpl": "Mosteller da {mosteller} y Du Bois da {dubois}. Mosteller menos Du Bois es {spread}.",
      "insCaution": "Ambas fórmulas estiman superficie desde altura y peso. Ninguna cifra es una dosis de quimioterapia, índice cardíaco ni dosis pediátrica.",
      "asmUnits": "Unidades",
      "valMetric": "métrico (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmFormulas": "Fórmulas",
      "valFormulas": "Mosteller 1987 y Du Bois 1916",
      "asmHero": "Principal",
      "q1": "¿Qué es el área de superficie corporal?",
      "q2": "¿Cuál es la fórmula de Mosteller?",
      "q3": "¿Sirve para dosificar quimioterapia?",
      "explanation": "El área de superficie corporal se estima mediante Mosteller (1987: raíz de cm x kg / 3600) y Du Bois (1916). Mosteller aparece como tarjeta principal junto a Du Bois y su diferencia firmada para evitar confusiones. No calcula dosis médicas."
    }
  },
  "knowledge": {
    "summary": "Estima el área de superficie corporal (BSA) con Mosteller y Du Bois lado a lado junto a su diferencia en metros cuadrados.",
    "useCases": [
      "Comparar Mosteller y Du Bois antes de anotar una cifra en metros cuadrados.",
      "Comprobar 175 cm y 70 kg donde ambas fórmulas coinciden alrededor de 1,84 m².",
      "Observar la brecha de ~0,07 m² en perfiles como 160 cm y 90 kg."
    ],
    "mistakes": [
      "Escribir la altura en metros (1,75) en vez de centímetros (175).",
      "Usar un valor aislado como orden de dosificación oncológica.",
      "Leer un resultado sin identificar la fórmula origen."
    ]
  },
  "faqs": [
    {
      "id": "body-surface-area-calculator-faq-1",
      "question": "¿Qué es la superficie corporal?",
      "answer": "Es una estimación matemática del área total de la piel en m² desde altura y peso. Con 175 cm y 70 kg, Mosteller da 1,84 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-2",
      "question": "¿Cuál es la fórmula de Mosteller?",
      "answer": "Publicada en NEJM 1987: raíz cuadrada de (altura en cm x peso en kg / 3600). Actúa como resultado principal junto a Du Bois."
    },
    {
      "id": "body-surface-area-calculator-faq-3",
      "question": "¿Qué diferencia hay entre Mosteller y Du Bois?",
      "answer": "La ecuación. Du Bois (1916) usa potencias 0,007184 x cm^0,725 x kg^0,425. En 175 cm y 70 kg distan apenas 0,003 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-4",
      "question": "¿Calcula esto una dosis de quimioterapia?",
      "answer": "No. No calcula quimioterapia, índice cardíaco ni dosificación pediátrica; eso exige protocolos y prescripción médica."
    },
    {
      "id": "body-surface-area-calculator-faq-5",
      "question": "¿Por qué divergen en ciertos cuerpos?",
      "answer": "Se ajustaron en épocas y poblaciones distintas. A 160 cm y 90 kg llegan a separarse unos 0,07 m² (2,00 frente a 1,93)."
    },
    {
      "id": "body-surface-area-calculator-faq-6",
      "question": "¿Qué pasa si escribo la altura en metros?",
      "answer": "El formulario rechaza alturas menores a 50 cm (o 20 pulgadas) y te pide introducir centímetros totales."
    }
  ]
};
