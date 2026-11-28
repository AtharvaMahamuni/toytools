import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de VO2 Máx",
  "seoTitle": "Calculadora de VO2 Máx - Test de Cooper y Pulso",
  "description": "Estima tu capacidad aeróbica VO2 máx con el test de Cooper de 12 minutos o con pulso en reposo y edad, manteniendo ambas cifras separadas.",
  "tagline": "Distancia de Cooper o pulso en reposo como dos cifras distintas.",
  "craft": {
    "solves": "El test de Cooper y el pulso en reposo pueden discrepar 5 ml/kg/min o más, y una cifra aislada oculta de qué método proviene."
  },
  "citation": {
    "problem": "Úsala para calcular una estimación de VO2 máx a partir de 12 minutos de carrera o de edad y pulso en reposo.",
    "nonGoal": "diagnosticar condición médica, sustituir una prueba de gases ni calcular edad biológica fitness."
  },
  "guide": {
    "title": "Cómo estimar el VO2 máx sin laboratorio",
    "description": "El test de Cooper en 2,4 km y la fórmula de Uth por pulso en reposo explicados por separado con sus diferencias reales."
  },
  "fields": {
    "unit": {
      "label": "Unidad de distancia",
      "options": {
        "km": "Kilómetros",
        "mi": "Millas"
      }
    },
    "distance": {
      "label": "Distancia en 12 min",
      "help": "Cuánto recorriste en 12 minutos. Déjalo vacío para usar solo pulso en reposo."
    },
    "age": {
      "label": "Edad",
      "help": "Años. Solo se usa junto al pulso en reposo; déjala vacía para omitir esa vía."
    },
    "resting": {
      "label": "Pulso en reposo",
      "help": "Latidos por minuto en calma. No es una distancia."
    }
  },
  "ui": {
    "emptyText": "Introduce una distancia en doce minutos, o bien edad y pulso en reposo.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "una unidad de distancia",
      "fieldDistance": "distancia",
      "fieldAge": "edad",
      "fieldResting": "pulso en reposo",
      "errAgeMin": "La edad debe ser al menos 10 años, o déjala en blanco.",
      "errRestMin": "El pulso en reposo debe ser al menos 30 lpm, o déjalo en blanco.",
      "errMetresKm": "La distancia va en kilómetros. Un test de Cooper ronda 2,4 km, no un valor en metros.",
      "errMetresMi": "La distancia va en millas. Un test de Cooper ronda 1,5 millas, no yardas ni metros.",
      "errRecordKm": "Esa distancia supera marcas mundiales en doce minutos. Un test de Cooper suele rondar 2,4 km.",
      "errRecordMi": "Esa distancia supera marcas mundiales en doce minutos. Un test de Cooper ronda 1,5 millas.",
      "errShortKm": "La distancia está en kilómetros. Un test de Cooper ronda 2,4 km, así que 0,5 km es demasiado bajo.",
      "errShortMi": "La distancia está en millas. Un test de Cooper ronda 1,5 millas, así que 0,3 mi es demasiado bajo.",
      "errMissing": "Introduce una distancia en doce minutos o bien edad y pulso en reposo.",
      "heroLabel": "VO2 máx",
      "noteCooper": "Test de Cooper (12 min)",
      "noteUth": "Pulso en reposo (Uth)",
      "cardPulseEst": "Estimación por pulso en reposo",
      "notePulseTanaka": "Uth, con FC máxima de Tanaka",
      "cardHrMax": "FC máxima estimada",
      "noteTanaka": "Tanaka: 208 menos 0,7 x edad",
      "insCooperTpl": "{d} {u} en doce minutos dan una estimación de Cooper de {vo2}.",
      "insPulseTpl": "Un pulso en reposo de {rest} lpm con {age} años da un VO2 de Uth de {vo2}, con máximo Tanaka de {hrMax}.",
      "insCaution": "Son estimaciones de campo. No sustituyen una ergoespirometría ni calculan la edad fitness.",
      "asmUnit": "Unidad de distancia",
      "valKm": "kilómetros",
      "valMi": "millas",
      "valCooper": "distancia en doce minutos, 1968",
      "asmPulse": "Pulso en reposo",
      "valPulse": "Uth 2004 con Tanaka 2001",
      "decHr": "Configurar zonas cardíacas desde tu edad",
      "decPace": "Convertir distancia y tiempo en ritmo de carrera",
      "q1": "¿Qué es el VO2 máx?",
      "q2": "¿Cómo estima el VO2 máx el test de Cooper?",
      "q3": "¿Calcula esto la edad fitness?",
      "explanation": "El VO2 máx mide el consumo máximo de oxígeno durante esfuerzo intenso en ml/kg/min. Cooper (1968) usa los metros recorridos en doce minutos; Uth (2004) relaciona la FC máxima de Tanaka con el pulso en reposo. Cuando rellenas ambos, ambos resultados permanecen etiquetados por separado."
    }
  },
  "knowledge": {
    "summary": "Estima tu VO2 máx mediante el test de Cooper de doce minutos o la ecuación de Uth por pulso en reposo manteniendo ambas cifras separadas.",
    "useCases": [
      "Obtener una estimación por Cooper desde una prueba de 2,4 km en 12 minutos.",
      "Comparar ese test de campo con la estimación por pulso en reposo de 60 lpm.",
      "Dejar un método en blanco para consultar solo el otro de forma aislada."
    ],
    "mistakes": [
      "Escribir la distancia en metros (2400) dentro del campo de kilómetros.",
      "Mezclar Cooper y pulso en reposo como si fueran el mismo dato medido.",
      "Esperar una supuesta edad física o fitness age en lugar de ml/kg/min."
    ]
  },
  "faqs": [
    {
      "id": "vo2-max-calculator-faq-1",
      "question": "¿Qué es el VO2 máx?",
      "answer": "Es la tasa máxima de consumo de oxígeno durante esfuerzo intenso, en ml/kg/min. Un laboratorio lo mide con mascarilla; aquí se estima mediante métodos de campo."
    },
    {
      "id": "vo2-max-calculator-faq-2",
      "question": "¿Cómo estima el VO2 máx el test de Cooper?",
      "answer": "Cooper (1968) usa los metros cubiertos en doce minutos: (metros - 504,9) / 44,73. Correr 2,4 km resulta en 42,4 ml/kg/min."
    },
    {
      "id": "vo2-max-calculator-faq-3",
      "question": "¿Cómo estima el VO2 máx el pulso en reposo?",
      "answer": "Uth et al. (2004) multiplican 15,3 por el cociente entre FC máxima (Tanaka: 208 - 0,7 x edad) y pulso en reposo. Con 30 años y 60 lpm da cerca de 47,7."
    },
    {
      "id": "vo2-max-calculator-faq-4",
      "question": "¿Qué diferencia hay entre Cooper y el método del pulso?",
      "answer": "Usan entradas completamente distintas: rendimiento real corriendo frente a frecuencia cardíaca en reposo por edad. Pueden diferir 5 ml/kg/min o más."
    },
    {
      "id": "vo2-max-calculator-faq-5",
      "question": "¿Calcula esta página la edad fitness?",
      "answer": "No. No emite edad biológica ni sustituye análisis médicos; solo estima VO2 máx etiquetando el método usado."
    },
    {
      "id": "vo2-max-calculator-faq-6",
      "question": "¿Qué distancia cuenta como carrera de doce minutos?",
      "answer": "Introduce kilómetros o millas reales (por ejemplo 2,4 km o 1,5 mi). Valores en metros como 2400 se rechazan automáticamente."
    }
  ]
};
