import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "trim-text",
  "name": "Recortar Espacios",
  "seoTitle": "Recortar Espacios en Bordes de Línea Online",
  "description": "Elimina espacios y tabulaciones al inicio y final de cada línea en tu navegador sin alterar las palabras ni espacios internos.",
  "tagline": "Limpia márgenes de cada línea en tu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "recortar espacios (trim)"
    ],
    "realWorldUseCases": [
      "Quitar indentación heredada al copiar bloques de código",
      "Corregir espacios finales invisibles antes de importar a Excel o CSV",
      "Limpiar códigos de cupón o contraseñas con espacios al final",
      "Evitar falsos fallos de coincidencia en filtros y búsquedas exactas"
    ],
    "commonMistakes": [
      "Esperar que también junte dobles espacios en medio de la frase",
      "Creer que borrará las líneas vacías por completo"
    ]
  },
  "faqs": [
    {
      "id": "trm-faq-1",
      "question": "¿Qué hace Recortar Espacios?",
      "answer": "Elimina espacios y tabulaciones únicamente al principio y al final de cada línea, dejando intacto el interior de las frases."
    },
    {
      "id": "trm-faq-2",
      "question": "¿Por qué molestan tanto los espacios finales?",
      "answer": "Son invisibles pero reales: rompen comparaciones exactas, desalinean columnas CSV y provocan advertencias en linters de código."
    },
    {
      "id": "trm-faq-3",
      "question": "¿También colapsa dobles espacios en mitad de una línea?",
      "answer": "No. Solo limpia los extremos de cada línea; para espacios repetidos entre palabras usa Eliminar Espacios Extra."
    },
    {
      "id": "trm-faq-4",
      "question": "¿Elimina las líneas completamente en blanco?",
      "answer": "Las líneas con solo espacios quedan vacías, pero no se suprimen. Usa Eliminar Líneas en Blanco si deseas borrarlas."
    },
    {
      "id": "trm-faq-5",
      "question": "¿Cómo quito la sangría de código copiado?",
      "answer": "Pega el bloque aquí y todas las líneas quedarán alineadas a la izquierda en una sola pasada manteniendo el código intacto."
    },
    {
      "id": "trm-faq-6",
      "question": "¿Diferencia entre recortar bordes y colapsar espacios internos?",
      "answer": "Recortar limpia solo inicio y final (\"  a  b  \" -> \"a  b\"); colapsar reduce los huecos centrales a uno solo."
    },
    {
      "id": "trm-faq-7",
      "question": "¿Actúa por línea o sobre todo el bloque?",
      "answer": "Sobre cada línea de forma independiente, no solo al principio y final del bloque completo como hace String.trim() en JS."
    },
    {
      "id": "trm-faq-8",
      "question": "¿Por qué siguen quedando huecos entre palabras?",
      "answer": "Para respetar deliberadamente columnas alineadas o sangrías internas. Usa Eliminar Espacios Extra si también quieres unificar el interior."
    },
    {
      "id": "trm-faq-9",
      "question": "¿Por qué siguen ahí las líneas vacías?",
      "answer": "El recorte nunca borra saltos de línea ni cambia el recuento total de filas; acompáñalo de Eliminar Líneas en Blanco si buscas compactar."
    }
  ],
  "guide": {
    "title": "Cómo recortar espacios iniciales y finales",
    "description": "Cómo limpiar espacios en bordes de línea en código y hojas de cálculo, y diferencia con TRIM de Excel."
  },
  "ui": {
    "placeholder": "Pega líneas con sangrías o espacios sobrantes",
    "outputPlaceholder": "Las líneas recortadas aparecerán aquí",
    "sampleText": "   primera línea   \n\t  segunda línea  \t\n   total  =  42   ",
    "handoff": {
      "msgTpl": "Los bordes están limpios, pero aún quedan {n} huecos de dos o más espacios dentro de las líneas.",
      "siblings": {
        "remove-extra-spaces": "Quitar Espacios Extra"
      }
    }
  }
};
