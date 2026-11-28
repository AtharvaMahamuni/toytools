import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "sentence-counter",
  "name": "Contador de Oraciones",
  "seoTitle": "Contador de Oraciones Online Gratis",
  "description": "Cuenta oraciones, palabras, párrafos y media de palabras por oración al instante en tu navegador sin enviar datos.",
  "tagline": "Mide oraciones y longitud media por frase al instante.",
  "knowledge": {
    "primaryConcepts": [
      "contador de oraciones"
    ],
    "realWorldUseCases": [
      "Comprobar el ritmo y longitud media de frases en artículos web",
      "Calcular entradas clave para fórmulas de legibilidad (Flesch)",
      "Detectar oraciones demasiado largas en textos académicos o técnicos",
      "Contar frases separadas sin alterar el manuscrito original"
    ],
    "commonMistakes": [
      "Contar abreviaturas con punto (Dr., etc.) como finales de oración sin revisarlas",
      "Usar el número de oraciones como equivalente al número de párrafos"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "¿Cómo funciona un contador de oraciones?",
      "answer": "Detecta límites de frase buscando puntuación final (., !, ?) seguida de espacio o fin de texto, y divide el total de palabras para dar la longitud media."
    },
    {
      "id": "sc-faq-2",
      "question": "¿Qué cuenta como una oración?",
      "answer": "Cualquier secuencia de palabras terminada en punto, exclamación o interrogación seguido de espacio o cierre; un signo múltiple (?!) cuenta como una sola frontera."
    },
    {
      "id": "sc-faq-3",
      "question": "¿Cómo afectan las abreviaturas con punto?",
      "answer": "Abreviaturas seguidas de espacio y texto (como \"Dr.\", \"etc.\") suelen incrementar el conteo; revísalo manualmente en textos cargados de siglas con punto."
    },
    {
      "id": "sc-faq-4",
      "question": "¿Cuál es una buena longitud media de oración?",
      "answer": "En prosa general entre 15 y 20 palabras; en textos web 12 a 18; en textos académicos 20 a 25. Conviene alternar frases cortas y largas para dar ritmo."
    },
    {
      "id": "sc-faq-5",
      "question": "¿Cuántas oraciones debe tener un párrafo?",
      "answer": "En web suele funcionar bien de 3 a 5 oraciones por párrafo; lo esencial es cambiar de párrafo al pasar a una nueva idea."
    },
    {
      "id": "sc-faq-6",
      "question": "¿Sirve para analizar la legibilidad?",
      "answer": "Sí: la longitud media de oración en palabras es variable básica en índices de legibilidad como Flesch Reading Ease."
    },
    {
      "id": "sc-faq-7",
      "question": "¿Sube mi texto a algún servidor?",
      "answer": "No. Todo el conteo se ejecuta en JavaScript localmente dentro de tu dispositivo sin cuenta previa."
    },
    {
      "id": "sc-faq-8",
      "question": "¿Se envían manuscritos o borradores privados fuera del equipo?",
      "answer": "No. Tus capítulos, ensayos o borradores permanecen exclusivamente en la sesión local y se limpian al cerrar la pestaña."
    },
    {
      "id": "sc-faq-9",
      "question": "¿Este contador utiliza inteligencia artificial?",
      "answer": "No. Cuenta deterministamente por signos de puntuación final sin enviar nada a modelos externos."
    }
  ],
  "guide": {
    "title": "Contador de oraciones: cómo se detectan",
    "description": "Cómo detecta límites de oración por puntuación final, longitud recomendada y efecto de las abreviaturas."
  },
  "ui": {
    "emptyMessage": "Pega o escribe texto para contar oraciones.",
    "sampleText": "El zorro marrón saltó sobre el perro. Una brisa suave movía el roble. ¿Escuchaste los pájaros en el sendero? La tarde caía tranquila.",
    "statSentences": "Oraciones",
    "statWords": "Palabras",
    "statParagraphs": "Párrafos",
    "statAvgSentence": "Palabras/oración",
    "engine": {
      "sentenceAbbrevOneTpl": "{n} abreviatura con punto podría contarse como fin de oración",
      "sentenceAbbrevManyTpl": "{n} abreviaturas con punto podrían contarse como fines de oración"
    }
  }
};
