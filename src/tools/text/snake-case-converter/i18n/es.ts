import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "snake-case-converter",
  "name": "Conversor a snake_case",
  "seoTitle": "Conversor a snake_case Online para Python y SQL",
  "description": "Convierte texto y cabeceras a snake_case con guiones bajos en tu navegador para variables Python, tablas SQL y constantes .env.",
  "tagline": "Identificadores snake_case para Python y SQL.",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Nombrar variables y funciones en Python, Ruby o Rust",
      "Convertir encabezados de Excel/CSV en columnas de tablas SQL",
      "Preparar claves de entorno antes de pasarlas a SCREAMING_SNAKE_CASE",
      "Migrar identificadores JSON camelCase a modelos de backend"
    ],
    "commonMistakes": [
      "Dejar letras acentuadas si tu base de datos exige ASCII estricto",
      "Mezclar snake_case y camelCase dentro del mismo módulo"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "¿Qué es snake_case?",
      "answer": "Escribe todas las palabras en minúsculas unidas con guion bajo: \"user profile image\" pasa a \"user_profile_image\". Es el estándar en Python y SQL."
    },
    {
      "id": "snk-faq-2",
      "question": "¿Por qué Python y SQL prefieren snake_case?",
      "answer": "Aumenta la legibilidad en nombres compuestos y evita problemas en motores SQL donde los identificadores no distinguen mayúsculas."
    },
    {
      "id": "snk-faq-3",
      "question": "¿Qué es SCREAMING_SNAKE_CASE?",
      "answer": "Es snake_case en mayúsculas completas (MAX_RETRY_COUNT) para constantes y variables .env. Convierte primero aquí y luego pásalo a mayúsculas."
    },
    {
      "id": "snk-faq-4",
      "question": "¿Cómo maneja camelCase, espacios o guiones?",
      "answer": "Todos se detectan como límites de palabra: \"firstName\", \"first-name\" y \"First Name\" generan \"first_name\" línea a línea."
    },
    {
      "id": "snk-faq-5",
      "question": "¿Cómo convierto encabezados de tabla en columnas SQL?",
      "answer": "Pega una columna por línea: \"Order Date\" pasa a \"order_date\" y \"Price (USD)\" a \"price_usd\", listo para CREATE TABLE."
    },
    {
      "id": "snk-faq-6",
      "question": "¿Cuándo usar snake_case frente a camelCase?",
      "answer": "Usa snake_case en Python, SQL, Rust y Ruby; reserva camelCase para JavaScript, TypeScript y Java según la convención de cada lenguaje."
    },
    {
      "id": "snk-faq-7",
      "question": "¿Por qué un número obtuvo su propio guion bajo?",
      "answer": "Los números tras un espacio o guion reciben separador (\"utf-8\" -> \"utf_8\"); pegados a letras quedan unidos (\"base64\")."
    },
    {
      "id": "snk-faq-8",
      "question": "¿Cómo creo una variable de entorno .env desde texto?",
      "answer": "Pásalo a snake_case aquí y luego a Mayúsculas; los shells POSIX rechazan guiones medios pero aceptan guiones bajos en MAYÚSCULAS."
    }
  ],
  "guide": {
    "title": "Cómo convertir texto a snake_case",
    "description": "Convenciones de snake_case en Python, SQL y archivos .env, manejo de números y SCREAMING_SNAKE_CASE."
  },
  "ui": {
    "placeholder": "Pega cabeceras o frases, una por línea",
    "outputPlaceholder": "El resultado en snake_case aparecerá aquí",
    "sampleText": "Fecha De Pedido\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "Las letras con tilde se conservan intactas; varias bases de datos esperan ASCII puro.",
      "siblings": {
        "remove-accents": "Quitar Acentos"
      }
    }
  }
};
