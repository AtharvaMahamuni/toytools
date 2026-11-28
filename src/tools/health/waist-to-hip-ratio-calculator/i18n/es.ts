import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora Índice Cintura-Cadera",
  "seoTitle": "Calculadora Índice Cintura-Cadera (ICC) - Umbral OMS",
  "description": "Calcula tu índice cintura-cadera (ICC / WHR) y consulta los umbrales de la OMS 2008 para hombres y mujeres. No calcula cintura-estatura.",
  "tagline": "Cintura entre cadera con el umbral de la OMS según sexo.",
  "craft": {
    "solves": "Introducir cintura en pulgadas junto a cadera en centímetros sigue dividiendo y produce un número engañoso sin advertencia."
  },
  "citation": {
    "problem": "Úsala para dividir contorno de cintura entre cadera y leer el umbral de la OMS según sexo.",
    "nonGoal": "diagnosticar obesidad central, estimar grasa corporal ni calcular el índice cintura-altura."
  },
  "guide": {
    "title": "Cómo interpretar el índice cintura-cadera",
    "description": "Los umbrales de la OMS 2008 (0,90 y 0,85), por qué se diferencia del índice cintura-estatura y el riesgo de mezclar unidades."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (cm)",
        "imperial": "Imperial (in)"
      }
    },
    "sex": {
      "label": "Sexo",
      "options": {
        "male": "Hombre",
        "female": "Mujer"
      }
    },
    "waist": {
      "label": "Cintura",
      "help": "Centímetros en métrico, pulgadas en imperial. La parte más estrecha, no el ombligo."
    },
    "hip": {
      "label": "Cadera",
      "help": "La parte más ancha de las caderas, en la misma unidad que la cintura."
    }
  },
  "ui": {
    "emptyText": "Introduce el contorno de cintura y el de cadera.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "tu sistema de unidades",
      "fieldSex": "el sexo para el umbral",
      "fieldWaist": "el contorno de cintura",
      "fieldHip": "el contorno de cadera",
      "errWaistMinTpl": "La cintura debe medir al menos {min} {u}.",
      "errHipMinTpl": "La cadera debe medir al menos {min} {u}.",
      "bandHighTpl": "Igual o superior a {cut}",
      "bandLowTpl": "Por debajo de {cut}",
      "heroLabel": "Índice cintura-cadera",
      "valMen": "hombres",
      "valWomen": "mujeres",
      "decBmi": "Comprobar el IMC para el mismo cuerpo",
      "decBodyFat": "Estimar grasa corporal con cinta métrica",
      "decLeanMass": "Comparar fórmulas de masa magra",
      "cardBand": "Umbral OMS 2008",
      "noteMen": "Hombres, 0,90",
      "noteWomen": "Mujeres, 0,85",
      "insSummaryTpl": "Cintura {waist} {u} entre cadera {hip} {u} es {ratio}. El umbral elevado de la OMS para {sex} es {cut}.",
      "insCaution": "Es un corte orientativo de la consulta OMS 2008. No constituye diagnóstico médico ni mide grasa corporal.",
      "asmUnits": "Unidades",
      "valCm": "centímetros",
      "valIn": "pulgadas",
      "asmSex": "Sexo",
      "valMale": "hombre",
      "valFemale": "mujer",
      "asmCut": "Corte OMS",
      "valCutTpl": "OMS 2008, {cut} en {sex}",
      "q1": "¿Qué es el índice cintura-cadera?",
      "q2": "¿Qué valores se consideran elevados?",
      "q3": "¿Calcula el índice cintura-estatura?",
      "explanation": "El índice cintura-cadera divide la cintura entre la cadera cuando ambos usan la misma unidad. Según la OMS (2008), 0,90 o más en hombres y 0,85 o más en mujeres marcan riesgo sustancialmente aumentado. No calcula cintura-estatura ni emite diagnósticos."
    }
  },
  "knowledge": {
    "summary": "Divide cintura entre cadera, contrasta con el umbral OMS 2008 para hombres y mujeres y alerta sobre unidades mezcladas.",
    "useCases": [
      "Consultar la franja OMS según sexo con cintura y cadera medidas en la misma unidad.",
      "Verificar una razón 0,80 frente al corte masculino de 0,90.",
      "Detectar errores al mezclar pulgadas y centímetros en el cálculo."
    ],
    "mistakes": [
      "Escribir una medida en pulgadas y la otra en centímetros.",
      "Interpretar el corte estadístico como diagnóstico clínico.",
      "Esperar aquí un índice cintura-estatura (WHtR)."
    ]
  },
  "faqs": [
    {
      "id": "waist-to-hip-ratio-calculator-faq-1",
      "question": "¿Qué es el índice cintura-cadera?",
      "answer": "Es el cociente de dividir el contorno de cintura entre el de cadera. Con 80 cm y 100 cm resulta 0,80, sin unidades si ambas usan el mismo sistema."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-2",
      "question": "¿Qué valores son altos para hombres y mujeres?",
      "answer": "La consulta OMS de 2008 establece 0,90 o más para hombres y 0,85 o más para mujeres como riesgo metabólico elevado. Un 0,80 queda por debajo."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-3",
      "question": "¿Calcula esto el índice cintura-estatura?",
      "answer": "No. No se pide la altura ni se divide por ella; ese es otro indicador diferente."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-4",
      "question": "¿Qué pasa si mezclo pulgadas y centímetros?",
      "answer": "Un valor en pulgadas dividido por centímetros daría un resultado irreal como 0,31 (32 entre 102). Usa siempre la misma unidad en ambos lados."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-5",
      "question": "¿Un índice alto diagnostica obesidad central?",
      "answer": "No. Es un criterio poblacional de cribado, no un diagnóstico médico ni una medición directa de grasa visceral."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-6",
      "question": "¿Dónde debo colocar la cinta métrica?",
      "answer": "En la zona más estrecha de la cintura (no necesariamente el ombligo) y la zona más ancha de la cadera, usando la misma unidad."
    }
  ]
};
