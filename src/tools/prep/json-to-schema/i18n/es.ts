import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON a JSON Schema",
  "seoTitle": "Generador JSON Schema desde Ejemplo JSON",
  "description": "Crea un borrador JSON Schema desde los tipos observados en un ejemplo JSON. No marca campos requeridos ni envía datos.",
  "tagline": "Tipos detectados del ejemplo, sin inventar campos requeridos.",
  "craft": {
    "solves": "Un JSON.parse señala un desplazamiento difícil de contar a mano cuando sobra una coma final o hay comillas tipográficas."
  },
  "citation": {
    "problem": "Úsalo cuando necesites generar un borrador JSON Schema desde un ejemplo sin subir el JSON.",
    "nonGoal": "decidir si un campo es obligatorio o enviarlo a un modelo de IA."
  },
  "guide": {
    "title": "Qué puede deducir un ejemplo para JSON Schema",
    "description": "Genera un esquema con los tipos de un JSON de ejemplo. No infiere required ni formatos personales y corre en tu navegador."
  },
  "ui": {
    "displayName": "JSON a JSON Schema",
    "inputLabel": "Entrada JSON",
    "placeholder": "Pega aquí un valor JSON de ejemplo",
    "moreAboutHeading": "Cómo funciona JSON a JSON Schema",
    "insight": "El esquema registra los tipos JSON vistos en este ejemplo. Un texto sigue siendo string: no asume si es nombre, correo ni si es obligatorio.",
    "technical": [
      {
        "term": "Entrada",
        "detail": "Un valor JSON"
      },
      {
        "term": "Tipos",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "No inferido",
        "detail": "required, format, enum ni additionalProperties"
      },
      {
        "term": "Array vacío",
        "detail": "type array, sin esquema items"
      }
    ]
  },
  "knowledge": {
    "summary": "Genera un JSON Schema desde los tipos observados en un ejemplo sin campos obligatorios inventados ni formatos adivinados.",
    "useCases": [
      "Borrador rápido de esquema a partir de una respuesta de API.",
      "Visualizar la estructura de un JSON minificado antes de validarlo.",
      "Confirmar si las propiedades contienen strings, enteros o booleanos."
    ],
    "mistakes": [
      "Tomar el borrador automático como un contrato cerrado de producción.",
      "Esperar formato de email o nombre solo porque el texto lo parezca.",
      "Suponer que aparecer una vez hace el campo required."
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "¿Qué deduce JSON a JSON Schema?",
      "answer": "Solo los tipos JSON presentes: texto como string, entero como integer, decimal como number y true/false como boolean. Un arreglo vacío no infiere items."
    },
    {
      "id": "jts-faq-2",
      "question": "¿Se marcará un campo de nombre como nombre de persona?",
      "answer": "No. \"Atharva\" indica únicamente type string; no agrega format, enum ni descripciones."
    },
    {
      "id": "jts-faq-3",
      "question": "¿Se marcan los campos como requeridos?",
      "answer": "No. Un único ejemplo no demuestra que un campo deba existir siempre, así que required queda sin definir."
    },
    {
      "id": "jts-faq-4",
      "question": "¿Se envía mi JSON a algún servidor o IA?",
      "answer": "No. Todo el esquema se construye localmente en tu navegador sin llamadas a modelos ni servidores."
    }
  ]
};
