import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "remove-accents",
  "name": "Quitar Acentos y Tildes",
  "seoTitle": "Quitar Acentos y Diacríticos a Texto Online",
  "description": "Elimina tildes, diéresis, cedillas y signos diacríticos dejando letras ASCII planas en tu navegador sin alterar mayúsculas ni espacios.",
  "tagline": "Convierte caracteres acentuados a letras sin tilde.",
  "knowledge": {
    "primaryConcepts": [
      "quitar acentos (diacríticos)"
    ],
    "realWorldUseCases": [
      "Limpiar nombres propios antes de importar un CSV en sistemas ASCII",
      "Normalizar textos para buscadores o bases de datos antiguas",
      "Quitar tildes de títulos conservando espacios y mayúsculas",
      "Combinar con camelCase o kebab-case para obtener ASCII puro"
    ],
    "commonMistakes": [
      "Esperar que caracteres no combinables como ß u ø cambien",
      "Confundirlo con Slugify, que además pasa a minúsculas y pone guiones"
    ]
  },
  "faqs": [
    {
      "id": "remove-accents-faq-1",
      "question": "¿Qué hace Quitar Acentos?",
      "answer": "Suprime las marcas diacríticas conservando la letra base: \"café\" pasa a \"cafe\" y \"ñandú\" a \"nandu\". Mayúsculas, espacios y signos quedan intactos."
    },
    {
      "id": "remove-accents-faq-2",
      "question": "¿Cómo funciona internamente?",
      "answer": "Descompone cada letra mediante normalización Unicode NFD en letra base más marca combinada (U+0300 a U+036F) y elimina la marca."
    },
    {
      "id": "remove-accents-faq-3",
      "question": "¿Cambia letras como ß alemán u ø nórdico?",
      "answer": "No. Esos caracteres no se componen con diacrítico combinable y permanecen igual sin transliteración manual."
    },
    {
      "id": "remove-accents-faq-4",
      "question": "¿Cuándo hace falta texto ASCII plano?",
      "answer": "En bases de datos antiguas, nombres de archivo estrictos, importaciones CSV o índices sin plegado de acentos."
    },
    {
      "id": "remove-accents-faq-5",
      "question": "¿Qué es la normalización Unicode NFD?",
      "answer": "Un estándar que separa un carácter como é en \"e\" + acento agudo combinable (U+0301) para eliminar únicamente las marcas."
    },
    {
      "id": "remove-accents-faq-6",
      "question": "¿Cómo limpio acentos antes de importar un CSV?",
      "answer": "Pega la columna y copia el resultado: las comas, comillas y mayúsculas del CSV sobreviven exactamente igual sin perder filas."
    },
    {
      "id": "remove-accents-faq-7",
      "question": "¿Diferencia entre quitar acentos y crear un slug?",
      "answer": "Quitar acentos mantiene espacios, signos y mayúsculas (\"Crème Brûlée!\" -> \"Creme Brulee!\"), mientras <a href>Slugify</a> genera \"creme-brulee\"."
    },
    {
      "id": "remove-accents-faq-8",
      "question": "¿Por qué ø, ß o æ quedaron igual?",
      "answer": "Porque no nacen de una letra base más tilde combinada en el rango U+0300-U+036F; para transliterarlas usa reemplazo explícito."
    }
  ],
  "guide": {
    "title": "Cómo quitar acentos y tildes a un texto",
    "description": "Cómo funciona la descomposición Unicode NFD, excepciones como ß/ø/æ y diferencia frente a Slugify."
  },
  "ui": {
    "placeholder": "Pega nombres o textos con tildes y diéresis",
    "outputPlaceholder": "El texto sin diacríticos aparecerá aquí",
    "sampleText": "José García, Crème brûlée, São Paulo, naïve résumé",
    "handoff": {
      "msg": "No hay acentos separables; los caracteres no ASCII de este texto no llevan tilde combinable.",
      "siblings": {
        "remove-emoji": "Quitar Emojis"
      }
    }
  }
};
