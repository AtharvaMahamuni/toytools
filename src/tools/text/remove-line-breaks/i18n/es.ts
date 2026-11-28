import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "remove-line-breaks",
  "name": "Quitar Saltos de Línea",
  "seoTitle": "Quitar Saltos de Línea de Texto Online",
  "description": "Elimina saltos de línea de textos copiados de PDF o correo y únelos en un párrafo limpio con un espacio simple en tu navegador.",
  "tagline": "Une líneas rotas en un solo párrafo limpio.",
  "knowledge": {
    "primaryConcepts": [
      "quitar saltos de línea"
    ],
    "realWorldUseCases": [
      "Reparar párrafos partidos al copiar texto desde archivos PDF",
      "Unir líneas de correos antiguos envueltos a 72 caracteres",
      "Preparar notas de varias líneas en un bloque continuo",
      "Evitar que los renglones rotos desarmen traducciones automáticas"
    ],
    "commonMistakes": [
      "Usarlo esperando solo borrar líneas vacías (eso es Quitar Líneas en Blanco)",
      "Pegar varios párrafos juntos y sorprenderse al verlos fusionados"
    ]
  },
  "faqs": [
    {
      "id": "remove-line-breaks-faq-1",
      "question": "¿Qué hace Quitar Saltos de Línea?",
      "answer": "Sustituye cada salto de línea por un único espacio y recorta los extremos, uniendo renglones partidos en un párrafo continuo."
    },
    {
      "id": "remove-line-breaks-faq-2",
      "question": "¿Deja dobles espacios donde había saltos?",
      "answer": "No. Cada bloque de saltos, espacios o tabulaciones adyacentes se colapsa en exactamente un espacio simple."
    },
    {
      "id": "remove-line-breaks-faq-3",
      "question": "¿En qué se diferencia de Quitar Líneas en Blanco?",
      "answer": "Quitar Saltos de Línea lo junta todo en un bloque único; Quitar Líneas en Blanco solo elimina filas vacías manteniendo las demás en su línea."
    },
    {
      "id": "remove-line-breaks-faq-4",
      "question": "¿Por qué el texto copiado viene cortado por líneas?",
      "answer": "Los PDF, clientes de correo y editores insertan saltos duros (LF/CRLF) al final de cada renglón visual del documento."
    },
    {
      "id": "remove-line-breaks-faq-5",
      "question": "¿Solo borra las líneas vacías?",
      "answer": "No: une absolutamente todas las líneas, incluso si había filas en blanco entre ellas. Para conservar líneas separadas usa Quitar Líneas en Blanco."
    },
    {
      "id": "remove-line-breaks-faq-6",
      "question": "¿Puede pegar dos palabras sin espacio entre líneas?",
      "answer": "Nunca en esta herramienta: cada salto se sustituye por un espacio (\"brown\\ncat\" -> \"brown cat\"), nunca por vacío."
    },
    {
      "id": "remove-line-breaks-faq-7",
      "question": "¿Por qué desaparecieron las separaciones entre párrafos?",
      "answer": "Porque el conversor no puede distinguir un salto de ajuste de PDF de un cambio de párrafo; limpia un párrafo cada vez si quieres conservar varios."
    },
    {
      "id": "remove-line-breaks-faq-8",
      "question": "¿Por qué quedan guiones sueltos tras unir un PDF?",
      "answer": "Los PDF parten palabras largas al final del margen (\"informa-\\ntion\" -> \"informa- tion\"). Revisa \"- \" con Buscar y Reemplazar tras unir las líneas."
    }
  ],
  "guide": {
    "title": "Cómo quitar saltos de línea de texto copiado",
    "description": "Cómo reparar texto partido de PDF o email (LF y CRLF) con un espacio simple y diferencias con Quitar Líneas en Blanco."
  },
  "ui": {
    "placeholder": "Pega líneas partidas de un PDF o correo aquí",
    "outputPlaceholder": "El párrafo continuo aparecerá aquí",
    "sampleText": "El rápido zorro marrón\nsalta sobre el perro perezoso\ncopiado desde un PDF.",
    "handoff": {
      "msgTpl": "Los {n} párrafos quedaron unidos en un solo bloque continuo.",
      "siblings": {
        "remove-blank-lines": "Quitar Líneas en Blanco"
      }
    }
  }
};
