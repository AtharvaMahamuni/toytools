import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "remove-tabs",
  "name": "Quitar Tabulaciones",
  "seoTitle": "Convertir Tabulaciones a Espacios Online",
  "description": "Sustituye cada carácter de tabulación (\\t) por un espacio en tu navegador sin subir texto, ideal al copiar celdas desde Excel.",
  "tagline": "Reemplaza tabulaciones por espacios en tu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "eliminar tabulaciones"
    ],
    "realWorldUseCases": [
      "Limpiar filas copiadas desde Excel o Google Sheets",
      "Quitar caracteres tab invisibles antes de validar formatos estrictos",
      "Reemplazar tabs por espacios al pegar textos en formularios web",
      "Preparar datos antes de colapsar huecos con Espacios Extra"
    ],
    "commonMistakes": [
      "Borrar tabs por vacío y pegar palabras juntas (NameAge)",
      "Esperar que un tab se expanda siempre a 4 espacios en código indentado"
    ]
  },
  "faqs": [
    {
      "id": "rt-faq-1",
      "question": "¿Qué hace Quitar Tabulaciones?",
      "answer": "Reemplaza cada carácter tabulador (U+0009) por exactamente un espacio normal sin modificar el resto del texto."
    },
    {
      "id": "rt-faq-2",
      "question": "¿Por qué reemplazar tabs con un espacio y no borrarlos?",
      "answer": "Porque los tabs suelen separar columnas o palabras: borrarlos sin espacio pegaría \"Nombre\\tEdad\" en \"NombreEdad\"."
    },
    {
      "id": "rt-faq-3",
      "question": "¿Cuándo es útil quitar tabulaciones?",
      "answer": "Al pegar celdas copiadas de Excel o Google Sheets, limpiar logs tabulados o eliminar tabs invisibles que rechazan ciertos formularios."
    },
    {
      "id": "rt-faq-4",
      "question": "¿También colapsa los espacios resultantes?",
      "answer": "No. Cada tab pasa a un único espacio; si había un espacio al lado, quedará un doble hueco que puedes limpiar con Quitar Espacios Extra."
    },
    {
      "id": "rt-faq-5",
      "question": "¿Por qué los tabs causan problemas de alineación?",
      "answer": "Su ancho visual depende del visor (8 columnas en terminal, 4 en editor, 2 en correo); convertirlos a espacios fija su anchura."
    },
    {
      "id": "rt-faq-6",
      "question": "¿Cómo limpio filas pegadas de una hoja de cálculo?",
      "answer": "Pégalas aquí: Excel separa las celdas con tabulaciones y la salida las deja separadas con espacios legibles."
    },
    {
      "id": "rt-faq-7",
      "question": "¿Un tab equivale siempre a cuatro espacios?",
      "answer": "No: un tab es un carácter único de salto de parada (U+0009), mientras cuatro espacios son cuatro caracteres de ancho constante."
    },
    {
      "id": "rt-faq-8",
      "question": "¿Por qué cambió mi alineación al sustituir por un espacio?",
      "answer": "Cada tab que saltaba varias columnas visuales se sustituyó por un solo carácter espacio. En código fuente conviene la conversión de sangría de tu editor."
    },
    {
      "id": "rt-faq-9",
      "question": "¿Por qué no tocaron los demás espacios entre palabras?",
      "answer": "El alcance es estricto sobre \\t para no remaquetar el texto; acompáñalo de Quitar Espacios Extra si quedaron huecos dobles."
    }
  ],
  "guide": {
    "title": "Cómo quitar tabulaciones en Excel, Word y código",
    "description": "Cómo reemplazar el carácter tabulador (U+0009) por espacio limpio al pegar desde Excel o Word."
  },
  "ui": {
    "placeholder": "Pega texto o celdas con tabulaciones aquí",
    "outputPlaceholder": "El texto con espacios aparecerá aquí",
    "sampleText": "Producto\tPrecio\tEstado\nTeclado\t49.90\tDisponible",
    "handoff": {
      "msgTpl": "Cada tab se convirtió en un espacio, dejando {n} secuencias de dos o más espacios.",
      "siblings": {
        "remove-extra-spaces": "Quitar Espacios Extra"
      }
    }
  }
};
