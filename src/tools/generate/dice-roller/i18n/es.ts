import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "dice-roller",
  "name": "Tirador de Dados Online",
  "seoTitle": "Tirar Dados Online (d20, 2d6, 4d8+3) Gratis",
  "description": "Tira dados virtuales en notación DND y rol (2d6, d20, 4d6+2) en tu navegador y consulta cada dado, el total y su probabilidad exacta.",
  "tagline": "Notación de dados clásica con probabilidad exacta de la tirada.",
  "knowledge": {
    "primaryConcepts": [
      "notación de dados (XdY+Z)"
    ],
    "realWorldUseCases": [
      "Tirar dados de rol y juegos de mesa como d20, 2d6 o 4d6+2",
      "Calcular al vuelo la probabilidad real de igualar o superar un resultado",
      "Comparar tiradas planas (1d12) frente a campana (2d6)",
      "Ejecutar hasta 20 tiradas simultáneas de hasta 100 dados cada una"
    ],
    "commonMistakes": [
      "Asumir que 2d6 y 1d12 tienen las mismas probabilidades en valores extremos",
      "Creer que tras sacar puros 1 en d20 toca compensación alta"
    ]
  },
  "faqs": [
    {
      "id": "dice-faq-1",
      "question": "¿Qué significa 4d6+2?",
      "answer": "Tira cuatro dados de 6 caras, súmalos y añade 2 una sola vez al total (rango de 6 a 26). «d20» a secas equivale a un dado de 20 caras."
    },
    {
      "id": "dice-faq-2",
      "question": "¿Es realmente aleatorio este tirador?",
      "answer": "Usa Web Crypto API sin sesgos de módulo, siendo más uniforme que un dado físico desgastado, y muestra la probabilidad matemática exacta de tu tirada."
    },
    {
      "id": "dice-faq-3",
      "question": "¿Cuál es la probabilidad de sacar 15 o más en 2d6+3?",
      "answer": "Alrededor del 17% (6 de 36 combinaciones posibles), pues dos dados forman una campana centrada en 7."
    },
    {
      "id": "dice-faq-4",
      "question": "¿Por qué 2d6 y 1d12 se comportan tan distinto?",
      "answer": "1d12 reparte igual del 1 al 12 (8,3% cada número), mientras que 2d6 concentra resultados en 6–8 y hace el 12 mucho más raro (1 de 36)."
    },
    {
      "id": "dice-faq-5",
      "question": "He sacado tiradas bajas seis veces, ¿me toca una alta?",
      "answer": "No. Cada tirada es independiente sin memoria de las anteriores."
    },
    {
      "id": "dice-faq-6",
      "question": "¿Cuántos dados puedo tirar a la vez?",
      "answer": "Hasta 100 dados de hasta 1000 caras y hasta 20 tiradas por clic. La línea exacta de probabilidades aparece hasta 20 dados de 100 caras."
    }
  ],
  "guide": {
    "title": "Notación de dados y probabilidades reales",
    "description": "Cómo leer notación tipo 4d6+2, por qué 2d6 difiere de 1d12 y cálculo exacto de probabilidad de éxito."
  },
  "ui": {
    "engine": {
      "errNotationTpl": "No se pudo leer esa notación. Prueba 2d6, d20 o 4d8+3 (hasta {maxDice} dados de {maxSides} caras).",
      "metaPool": "Reserva",
      "metaRange": "Rango",
      "rangeTpl": "{min} a {max}",
      "metaAverage": "Promedio",
      "metaSum": "Suma total",
      "noteSingleTpl": "{best} en {label}. Una tirada alcanza {best} o más el {share}% de las veces.",
      "noteBestTpl": "Mejor de {rolls}: {best}. Una tirada de {label} llega ahí o más el {share}% de las veces."
    }
  },
  "fields": {
    "notation": {
      "label": "Dados",
      "help": "Notación estándar: d20, 3d8, 4d6+2, 2d10-1."
    },
    "rolls": {
      "label": "Cantidad de tiradas"
    },
    "breakdown": {
      "label": "Mostrar cada dado"
    }
  }
};
