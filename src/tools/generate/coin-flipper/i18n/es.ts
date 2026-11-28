import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "coin-flipper",
  "name": "Cara o Cruz Online",
  "seoTitle": "Lanzar Moneda (Cara o Cruz) Online Gratis",
  "description": "Lanza una moneda virtual justa al instante hasta 500 veces, con Cara/Cruz o Sí/No y probabilidad exacta de la racha en tu navegador.",
  "tagline": "Lanza una moneda justa 1 o 500 veces en tu navegador.",
  "knowledge": {
    "primaryConcepts": [
      "lanzamiento de moneda justo"
    ],
    "realWorldUseCases": [
      "Desempatar una decisión rápida con Cara o Cruz o Sí o No",
      "Simular cientos de tiradas para clases de probabilidad",
      "Comprobar lo normales que son rachas de 7 u 8 caras sobre 10",
      "Tirar monedas sin sesgo físico ni registro alguno"
    ],
    "commonMistakes": [
      "Creer que tras 4 caras seguidas la próxima tiene más probabilidad de ser cruz",
      "Pensar que 8 caras de 10 demuestran que el generador está amañado"
    ]
  },
  "faqs": [
    {
      "id": "coin-faq-1",
      "question": "¿Es realmente 50/50 un lanzamiento digital?",
      "answer": "Sí, incluso más equilibrado que una moneda física. Usa aleatoriedad criptográfica del navegador descartando sesgos de módulo."
    },
    {
      "id": "coin-faq-2",
      "question": "¿Por qué salieron 8 caras de 10 tiradas?",
      "answer": "Ese reparto o peor ocurre en alrededor del 11% de las series de 10 (1 de cada 9 intentos). En muestras pequeñas las rachas desiguales son completamente normales."
    },
    {
      "id": "coin-faq-3",
      "question": "¿Tras cuatro caras seguidas es más probable que salga cruz?",
      "answer": "No. Cada tirada es independiente al 50%: pensar lo contrario es la falacia del jugador."
    },
    {
      "id": "coin-faq-4",
      "question": "¿Cuántas tiradas hacen falta para ver el equilibrio 50/50?",
      "answer": "Alrededor de mil tiradas para notarlo claramente en porcentaje (entre 47% y 53% casi siempre), aunque la diferencia absoluta en conteo siga creciendo."
    },
    {
      "id": "coin-faq-5",
      "question": "¿Puedo lanzar para Sí o No en lugar de Cara o Cruz?",
      "answer": "Sí, puedes alternar entre Cara/Cruz, Sí/No, Verdadero/Falso o A/B para ver al momento si te convence el veredicto."
    },
    {
      "id": "coin-faq-6",
      "question": "¿Cuántas tiradas puedo ejecutar a la vez?",
      "answer": "Hasta 500 lanzamientos por pulsación con recuento de ambos lados y sin subir datos fuera de tu navegador."
    }
  ],
  "guide": {
    "title": "Cara o cruz y por qué las rachas son normales",
    "description": "Por qué una moneda justa produce 8 caras de 10 más a menudo de lo que parece y cuándo decidir al azar."
  },
  "ui": {
    "engine": {
      "pctUnder1": "menos del 1",
      "pctOver99": "más del 99",
      "metaFlips": "Tiradas",
      "faces": {
        "heads-tails": [
          "Cara",
          "Cruz"
        ],
        "yes-no": [
          "Sí",
          "No"
        ],
        "true-false": [
          "Verdadero",
          "Falso"
        ],
        "a-b": [
          "A",
          "B"
        ]
      },
      "noteEvenTpl": "{heads} {low} y {tails} {lowTails}. Un empate perfecto es el caso más probable de {n} tiradas y aun así solo sale un {pct}% de las veces.",
      "noteUnevenTpl": "{heads} {low}, {tails} {lowTails}. Un reparto así de desigual o mayor ocurre en el {pct}% de las series de {n} tiradas."
    }
  },
  "fields": {
    "flips": {
      "label": "Número de tiradas"
    },
    "faces": {
      "label": "Lados",
      "options": {
        "heads-tails": "Cara y Cruz",
        "yes-no": "Sí y No",
        "true-false": "Verdadero y Falso",
        "a-b": "A y B"
      }
    }
  }
};
