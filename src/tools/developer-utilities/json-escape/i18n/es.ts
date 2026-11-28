import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Escapar / Desescapar JSON",
  "seoTitle": "Escapar y Desescapar JSON Online - Cadenas de Texto",
  "description": "Escapa texto para usarlo dentro de un literal de cadena JSON o desescapa una cadena JSON a texto plano al instante en tu navegador.",
  "tagline": "Escapa texto para cadenas JSON o desescapa a texto legible.",
  "craft": {
    "solves": "El texto multilínea pegado en desescapar JSON suele traer saltos reales que rompen la gramática RFC 8259."
  },
  "guide": {
    "title": "Cómo escapar y desescapar una cadena JSON",
    "description": "Qué caracteres prohíben las cadenas JSON, cómo funcionan las secuencias de barra invertida y cuándo usar escape frente a URL encode."
  },
  "ui": {
    "forwardLabel": "Escapar →",
    "inverseLabel": "Desescapar ←",
    "outputLabel": "Salida",
    "outputPlaceholder": "El resultado aparecerá aquí…",
    "modeAriaLabel": "Dirección de conversión",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Salida convertida",
    "swapLabel": "Intercambiar",
    "swapAriaLabel": "Intercambiar entrada y salida",
    "displayName": "Cadena JSON",
    "placeholder": "Escribe texto para escapar o pega una cadena JSON escapada.",
    "insight": "Las cadenas JSON no admiten comillas dobles ni saltos de línea sin escapar. El escape los sustituye por secuencias (\\\" \\\\ \\n \\t \\uXXXX) para encajar en un literal RFC 8259.",
    "technical": [
      {
        "term": "Escapados",
        "detail": "\" \\ y control U+0000..U+001F (más U+2028/U+2029)"
      },
      {
        "term": "Secuencias",
        "detail": "\\\" \\\\ \\/ \\b \\f \\n \\r \\t y \\uXXXX"
      },
      {
        "term": "Comillas",
        "detail": "Sin comillas exteriores al escapar; al desescapar las acepta"
      },
      {
        "term": "Estándar",
        "detail": "Gramática de cadenas RFC 8259"
      }
    ],
    "engine": {
      "detEscaped": "Cadena JSON escapada",
      "detText": "Texto",
      "errInvalidJsonStr": "No es un cuerpo de cadena JSON válido (comilla sin escapar, carácter de control o \\u inválido).",
      "metaCharsIn": "Caracteres entrada",
      "metaEscapedLen": "Long. escapada",
      "metaCharsOut": "Caracteres salida",
      "metaEscapes": "Secuencias escape",
      "metaBytes": "Bytes UTF-8",
      "recNewlines": "Escapar saltos de línea reales a \\n",
      "recSingleQuotes": "Convertir comillas simples en dobles"
    }
  },
  "knowledge": {
    "summary": "Escapa texto para cadenas JSON válidas o desescapa secuencias de barra invertida al texto original en el navegador.",
    "useCases": [
      "Pegar texto multilínea dentro de un campo de configuración JSON.",
      "Incrustar un documento JSON dentro de otro como valor string.",
      "Preparar fragmentos de código o logs para un payload de API.",
      "Leer cómodamente cadenas escapadas extraídas de registros."
    ],
    "mistakes": [
      "Aplicar el escape dos veces y duplicar todas las barras.",
      "Pegar saltos de línea crudos dentro de un literal entre comillas."
    ]
  },
  "faqs": [
    {
      "id": "je-faq-1",
      "question": "¿Qué significa escapar una cadena JSON?",
      "answer": "Sustituir comillas dobles, barras invertidas y saltos de línea por secuencias como \\\", \\\\ y \\n para que no rompan la sintaxis del JSON."
    },
    {
      "id": "je-faq-2",
      "question": "¿Qué caracteres exige escapar JSON?",
      "answer": "Tres grupos: comilla doble, barra invertida y caracteres de control U+0000 a U+001F. Tildes y emojis son válidos tal cual."
    },
    {
      "id": "je-faq-3",
      "question": "¿Incluye la salida las comillas exteriores?",
      "answer": "No, entrega solo el cuerpo interior para pegarlo entre las comillas ya existentes en tu código. Al desescapar acepta ambos formatos."
    },
    {
      "id": "je-faq-4",
      "question": "¿Por qué falla mi JSON al pegar texto?",
      "answer": "Casi siempre por una comilla doble sin escapar o un salto de línea real que corta prematuramente el literal."
    },
    {
      "id": "je-faq-5",
      "question": "¿Qué diferencia hay con URL encode?",
      "answer": "JSON escape protege cadenas dentro de documentos JSON con barras invertidas; URL encode usa %20 para direcciones web."
    },
    {
      "id": "je-faq-6",
      "question": "¿Cómo desescapo una cadena JSON a texto?",
      "answer": "Pega la cadena escapada y cambia a desescapar: \\n vuelve a salto de línea real y \\\" vuelve a comilla doble."
    },
    {
      "id": "je-faq-7",
      "question": "¿Puedo escapar un documento JSON completo?",
      "answer": "Sí, es habitual para incrustarlo como string dentro de otro JSON; solo vigila la multiplicación de barras si anidas varios niveles."
    },
    {
      "id": "je-faq-8",
      "question": "¿Se envía mi texto a un servidor?",
      "answer": "No. Todo ocurre localmente en tu navegador usando funciones integradas de JavaScript."
    }
  ]
};
