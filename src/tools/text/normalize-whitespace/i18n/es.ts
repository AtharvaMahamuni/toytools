import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "normalize-whitespace",
  "name": "Normalizar Espacios",
  "seoTitle": "Normalizar Espacios y Saltos de Línea Online",
  "description": "Colapsa cualquier mezcla de espacios, tabulaciones y saltos de línea en un solo espacio simple en tu navegador sin subir datos.",
  "tagline": "Unifica espacios, tabs y saltos en una sola línea.",
  "knowledge": {
    "primaryConcepts": [
      "normalizar espacios"
    ],
    "realWorldUseCases": [
      "Convertir direcciones o notas multilínea en una celda CSV limpia",
      "Limpiar espacios no separables y tabs antes de indexar o buscar",
      "Unificar formato de texto copiado de tablas o formularios",
      "Preparar consultas o parámetros de una única línea"
    ],
    "commonMistakes": [
      "Usarlo cuando se desean conservar párrafos o saltos de línea",
      "Aplicarlo a tablas completas con tabuladores esperando mantener columnas"
    ]
  },
  "faqs": [
    {
      "id": "nw-faq-1",
      "question": "¿Qué hace normalizar espacios en blanco?",
      "answer": "Sustituye cada secuencia de espacios, tabulaciones y saltos de línea por un único espacio normal y recorta los extremos."
    },
    {
      "id": "nw-faq-2",
      "question": "¿En qué se diferencia de Quitar Espacios Extra?",
      "answer": "Quitar Espacios Extra conserva los saltos de línea; Normalizar Espacios también los aplana creando una sola línea continua."
    },
    {
      "id": "nw-faq-3",
      "question": "¿Cuándo conviene utilizarlo?",
      "answer": "Al preparar textos copiados de varias líneas para celdas CSV, buscadores, campos de base de datos o parámetros URL."
    },
    {
      "id": "nw-faq-4",
      "question": "¿Mantendrá separados mis párrafos?",
      "answer": "No. Todo pasa a ser una sola línea; si necesitas conservar párrafos usa Quitar Espacios Extra o Recortar Espacios."
    },
    {
      "id": "nw-faq-5",
      "question": "¿Qué significa normalización de espacios?",
      "answer": "Estandarizar cualquier mezcla irregular (tabs, múltiples espacios, saltos y espacios Unicode) a un único espacio de ancho estándar."
    },
    {
      "id": "nw-faq-6",
      "question": "¿Qué caracteres se estandarizan?",
      "answer": "Espacios normales, tabulaciones, saltos LF/CR y espacios Unicode como el espacio duro (NBSP) heredado de páginas web."
    },
    {
      "id": "nw-faq-7",
      "question": "¿Cómo normalizo texto antes de procesarlo en un script?",
      "answer": "Pégalo aquí para garantizar que tu analizador reciba exactamente un espacio simple entre tokens. No pegues tablas enteras si necesitas columnas."
    },
    {
      "id": "nw-faq-8",
      "question": "¿Diferencia entre normalizar espacios y recortar bordes?",
      "answer": "Recortar solo borra márgenes externos y deja los tabs interiores; normalizar reescribe tanto bordes como interior a un espacio."
    },
    {
      "id": "nw-faq-9",
      "question": "¿Es seguro pegar registros privados para normalizar?",
      "answer": "Sí, toda la limpieza ocurre en JavaScript local sin enviar nada a servidores externos."
    },
    {
      "id": "nw-faq-10",
      "question": "¿Qué ocurre al pegar una dirección postal en varias líneas?",
      "answer": "Las líneas se unen separadas por un solo espacio limpio (\"12 Park Road Pune\") listo para un campo de formulario único."
    }
  ],
  "ui": {
    "placeholder": "Pega texto desordenado con espacios, tabs o saltos",
    "outputPlaceholder": "La línea única normalizada aparecerá aquí",
    "sampleText": "  12   Calle Mayor  \n\t Madrid\n\n  28001   ",
    "handoff": {
      "msgTpl": "Esto también colapsó {n} saltos de línea en espacios.",
      "siblings": {
        "remove-extra-spaces": "Quitar Espacios Extra"
      }
    }
  }
};
