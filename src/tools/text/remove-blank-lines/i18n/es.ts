import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "remove-blank-lines",
  "name": "Quitar Líneas en Blanco",
  "seoTitle": "Eliminar Líneas en Blanco Online Gratis",
  "description": "Borra líneas vacías o con solo espacios en blanco al instante en tu navegador, conservando intactas todas tus líneas con contenido.",
  "tagline": "Elimina líneas vacías manteniendo cada fila con texto.",
  "knowledge": {
    "primaryConcepts": [
      "quitar líneas en blanco"
    ],
    "realWorldUseCases": [
      "Compactar listas copiadas con filas vacías intercaladas",
      "Limpiar exportaciones CSV o logs antes de importarlos",
      "Eliminar líneas con solo espacios o tabulaciones ocultas",
      "Ordenar bloques de código antes de revisarlos"
    ],
    "commonMistakes": [
      "Usarlo esperando unir todas las líneas en un párrafo (eso es Quitar Saltos)",
      "Pasar archivos Markdown y perder la separación de párrafos"
    ]
  },
  "faqs": [
    {
      "id": "rbl-faq-1",
      "question": "¿Qué cuenta como línea en blanco?",
      "answer": "Cualquier línea vacía o que solo contenga espacios o tabulaciones. Las líneas con texto visible se conservan intactas y en orden."
    },
    {
      "id": "rbl-faq-2",
      "question": "¿Para qué sirve eliminar líneas en blanco?",
      "answer": "Compacta listas pegadas desde PDF o correo, limpia código y prepara archivos de datos donde las filas vacías provocarían errores de importación."
    },
    {
      "id": "rbl-faq-3",
      "question": "¿También elimina líneas duplicadas o espacios internos?",
      "answer": "No, solo borra filas vacías enteras. Usa Eliminar Duplicados o Quitar Espacios Extra si necesitas esas acciones."
    },
    {
      "id": "rbl-faq-4",
      "question": "¿Unirá todas mis líneas restantes en una sola?",
      "answer": "No. Cada línea con contenido mantiene su propio salto de línea; solo desaparecen las filas vacías intermedias."
    },
    {
      "id": "rbl-faq-5",
      "question": "¿Por qué borra líneas que tenían un espacio?",
      "answer": "La herramienta recorta cada línea al evaluarla, por lo que una fila con espacios ocultos cuenta como vacía y también se elimina."
    },
    {
      "id": "rbl-faq-6",
      "question": "¿Destruye la estructura en Markdown o HTML?",
      "answer": "En texto plano solo quita huecos visuales, pero en Markdown elimina las líneas vacías que separan párrafos; úsalo en listas y datos."
    },
    {
      "id": "rbl-faq-7",
      "question": "¿Por qué desaparecieron mis saltos intencionales?",
      "answer": "No distingue entre un hueco accidental y un separador de sección; limpia sección por sección si necesitas conservar divisiones."
    }
  ],
  "guide": {
    "title": "Quitar líneas en blanco y normalizar espacios",
    "description": "Cómo borrar filas vacías conservando tus saltos de línea, y cuándo normalizar espacios en una sola línea."
  },
  "ui": {
    "placeholder": "Pega una lista o texto con líneas vacías",
    "outputPlaceholder": "Las líneas compactadas aparecerán aquí",
    "sampleText": "Elemento uno\n\n   \nElemento dos\n\t\nElemento tres",
    "handoff": {
      "msgTpl": "No hay líneas en blanco que eliminar: estas {n} líneas tienen contenido.",
      "siblings": {
        "remove-line-breaks": "Quitar Saltos de Línea"
      }
    }
  }
};
