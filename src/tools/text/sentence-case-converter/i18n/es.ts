import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "sentence-case-converter",
  "name": "Conversor Tipo Oración",
  "seoTitle": "Convertir Texto a Tipo Oración Online",
  "description": "Corrige textos en mayúsculas poniendo en mayúscula solo la primera letra de cada oración en segundos dentro de tu navegador.",
  "tagline": "Mayúscula inicial por oración. Ideal para textos en bloque.",
  "knowledge": {
    "primaryConcepts": [
      "tipo oración"
    ],
    "realWorldUseCases": [
      "Corregir párrafos copiados accidentalmente todo en MAYÚSCULAS",
      "Aplicar estilo de interfaz natural a botones y etiquetas UI",
      "Normalizar textos antes de revisar nombres propios",
      "Preparar descripciones legibles frente a Title Case excesivo"
    ],
    "commonMistakes": [
      "Esperar que reconozca nombres propios o marcas automáticamente",
      "Olvidar puntos finales y obtener solo la primera letra en mayúscula"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "¿Qué es el formato tipo oración?",
      "answer": "Capitaliza únicamente la primera letra de cada oración y pasa el resto a minúsculas: \"hola mundo. adiós.\" pasa a \"Hola mundo. Adiós.\"."
    },
    {
      "id": "sc-faq-2",
      "question": "¿Cómo detecta dónde empieza una oración?",
      "answer": "Capitaliza la primera letra del texto y cada letra después de punto, signo de interrogación o exclamación seguido de espacio."
    },
    {
      "id": "sc-faq-3",
      "question": "¿Por qué los equipos de diseño prefieren tipo oración en UI?",
      "answer": "Resulta más natural, se lee más rápido y sobrevive mejor al traducir interfaces que el formato Title Case inglés."
    },
    {
      "id": "sc-faq-4",
      "question": "¿Es lo mismo tipo oración que minúsculas completas?",
      "answer": "No: las minúsculas dejan todo plano (\"urgente.\"), mientras que tipo oración devuelve la mayúscula al inicio de cada frase (\"Urgente.\")."
    },
    {
      "id": "sc-faq-5",
      "question": "¿Los nombres propios siguen yendo en mayúscula?",
      "answer": "Gramaticalmente sí, aunque el conversor mecánico no tiene diccionario de personas o marcas; revísalos tras convertir."
    },
    {
      "id": "sc-faq-6",
      "question": "¿Por qué el conversor puso en minúscula una marca o nombre?",
      "answer": "Porque primero pasa todo a minúsculas y luego solo sube el inicio de oración. Restaura nombres propios o usa Buscar y Reemplazar."
    },
    {
      "id": "sc-faq-7",
      "question": "¿Por qué se capitalizó la palabra tras una abreviatura como Dr.?",
      "answer": "Cualquier punto seguido de espacio se interpreta como cierre de oración (\"Dr. Lee\"). Ajusta esas iniciales manualmente si hay abreviaturas."
    },
    {
      "id": "sc-faq-8",
      "question": "¿Es mejor tipo oración que Title Case para textos largos?",
      "answer": "Sí, para párrafos, botones y subtítulos largos es mucho más cómodo de leer. Reserva Title Case para títulos cortos en inglés."
    }
  ],
  "guide": {
    "title": "Cómo cambiar texto a tipo oración",
    "description": "Reglas del formato tipo oración para UI y redacción, diferencias frente a minúsculas y límite con nombres propios."
  },
  "ui": {
    "placeholder": "Pega texto en MAYÚSCULAS o sin formato aquí",
    "outputPlaceholder": "El texto en tipo oración aparecerá aquí",
    "sampleText": "ATENCIÓN: EL ENVÍO HA SALIDO. ¡COMPRUEBA TU CORREO! gracias por tu compra.",
    "handoff": {
      "msg": "No se encontraron cierres de oración (. ! ?), así que solo se capitalizó la primera letra.",
      "siblings": {
        "title-case-converter": "Formato Título"
      }
    }
  }
};
