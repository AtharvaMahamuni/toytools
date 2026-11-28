import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "random-choice-picker",
  "name": "Selector de Opciones Aleatorio",
  "seoTitle": "Elegir una Opción al Azar o Mezclar Lista Online",
  "description": "Pega tus opciones una por línea para elegir ganador o barajar toda la lista en orden aleatorio de forma justa en tu navegador.",
  "tagline": "Elige una opción al azar o ordena toda la lista aleatoriamente.",
  "knowledge": {
    "primaryConcepts": [
      "selector aleatorio de opciones"
    ],
    "realWorldUseCases": [
      "Elegir qué cenar, qué película ver o quién empieza un juego",
      "Sortear orden de turnos en presentaciones o demos",
      "Barajar hasta 2000 opciones de golpe sin repeticiones",
      "Separar automáticamente listas pegadas en una sola línea con comas"
    ],
    "commonMistakes": [
      "Pegar opciones separadas por comas en una sola línea",
      "Repetir un elemento por error alterando su probabilidad al doble"
    ]
  },
  "faqs": [
    {
      "id": "choicepick-faq-1",
      "question": "¿Por qué toda mi lista contó como una sola opción?",
      "answer": "El selector lee una opción por línea. Si detecta una única línea separada por comas, punto y coma o «o» / «|», te ofrece dividirla en un toque."
    },
    {
      "id": "choicepick-faq-2",
      "question": "¿Cómo pongo toda la lista en orden aleatorio?",
      "answer": "Cambia el modo a «Ordenar todas al azar» y devolverá cada opción numerada del primero al último sin repetir ninguna."
    },
    {
      "id": "choicepick-faq-3",
      "question": "¿La elección es realmente aleatoria?",
      "answer": "Sí. Baraja usando Fisher-Yates alimentado por la API criptográfica Web Crypto del navegador sin sesgos."
    },
    {
      "id": "choicepick-faq-4",
      "question": "¿Qué pasa si vuelvo a sortear hasta que me guste el resultado?",
      "answer": "Significa que ya sabes lo que prefieres: notar tu decepción ante la primera tirada suele desbloquear la decisión."
    },
    {
      "id": "choicepick-faq-5",
      "question": "¿Repetir una opción cambia las probabilidades?",
      "answer": "Sí: una opción escrita dos veces tiene el doble de probabilidad. Límpiala antes con Quitar Líneas Duplicadas si fue un error."
    },
    {
      "id": "choicepick-faq-6",
      "question": "¿Cuántas opciones puedo pegar?",
      "answer": "Hasta 2000 líneas y hasta 50 extracciones, ignorando líneas vacías, todo en local sin enviarse ni guardarse en servidores."
    }
  ],
  "guide": {
    "title": "Usar un selector aleatorio para elegir sin dudas",
    "description": "Cómo elegir ganador o sortear el orden completo de una lista, por qué fallan listas con comas y mezcla justa Fisher-Yates."
  },
  "ui": {
    "engine": {
      "separators": {
        "commas": "comas",
        "semicolons": "punto y coma",
        "\"or\"": "\"o\"",
        "pipes": "barras"
      },
      "noteCompoundTpl": "Esto es una sola línea con {separator} dentro, así que no habría nada entre qué elegir.",
      "fixSplitTpl": "Dividir en {n} opciones",
      "errEmpty": "Añade al menos una opción, una por línea.",
      "metaOptions": "Opciones",
      "metaOrder": "Orden",
      "valAllShuffled": "todas mezcladas",
      "metaEach": "Cada opción",
      "valRatioTpl": "1 de {n}"
    }
  },
  "fields": {
    "options": {
      "label": "Opciones",
      "placeholder": "Una opción por línea",
      "help": "Una opción por línea. Se ignoran las vacías."
    },
    "mode": {
      "label": "Qué hacer",
      "options": {
        "pick": "Elegir ganador",
        "order": "Ordenar todas al azar"
      }
    },
    "count": {
      "label": "Cuántas elegir"
    }
  }
};
