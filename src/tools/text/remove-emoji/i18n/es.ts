import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "remove-emoji",
  "name": "Quitar Emojis",
  "seoTitle": "Eliminar Emojis de Texto Online Gratis",
  "description": "Elimina todos los emojis, banderas, tonos de piel y joiners invisibles de cualquier texto en tu navegador dejando intactas las palabras.",
  "tagline": "Borra emojis y rastros Unicode invisibles al instante.",
  "knowledge": {
    "primaryConcepts": [
      "eliminar emojis (Unicode)"
    ],
    "realWorldUseCases": [
      "Limpiar reseñas, chats o comentarios antes de guardar en SQL antiguo",
      "Preparar copys sociales para impresión o documentos formales",
      "Eliminar selectores de variación y ZWJ ocultos que rompen CSV",
      "Filtrar ruido antes de analizar frecuencias o textos"
    ],
    "commonMistakes": [
      "Usar un regex ASCII ingenuo que también borra tildes u otros alfabetos",
      "Dejar espacios dobles alrededor de donde había un emoji sin limpiarlos después"
    ]
  },
  "faqs": [
    {
      "id": "re-faq-1",
      "question": "¿Qué elimina exactamente esta herramienta?",
      "answer": "Todo lo que se muestra como emoji: caras, objetos, banderas, variantes de tono y secuencias unidas con ZWJ o selectores invisibles."
    },
    {
      "id": "re-faq-2",
      "question": "¿Por qué quitar emojis es más difícil que borrar un carácter?",
      "answer": "Un emoji familiar puede unir 7 puntos Unicode mediante joiners invisibles (ZWJ). Borrarlos con patrones simples deja residuos ocultos en CSV o bases de datos."
    },
    {
      "id": "re-faq-3",
      "question": "¿Borra símbolos de texto como © o ™?",
      "answer": "No. Símbolos tipográficos corrientes como ©, ™ o flechas planas se conservan salvo que vayan marcados como presentación emoji."
    },
    {
      "id": "re-faq-4",
      "question": "¿Afecta a tildes u otros idiomas (japonés, hindi, etc.)?",
      "answer": "No. Letras acentuadas y cualquier alfabeto humano quedan intactos; usa Quitar Acentos aparte si necesitas ASCII plano."
    },
    {
      "id": "re-faq-5",
      "question": "¿Qué pasa con los emojis de teclas numéricas como 1️⃣?",
      "answer": "Se elimina la caja invisible manteniendo intacto el dígito (\"1\"), de modo que el mensaje conserva su sentido numérico."
    },
    {
      "id": "re-faq-6",
      "question": "¿Por qué eliminar emojis de un texto?",
      "answer": "Para compatibilidad con bases de datos antiguas, documentos formales, deduplicación exacta y limpieza previa al análisis de texto."
    },
    {
      "id": "re-faq-7",
      "question": "¿Deja dobles espacios donde había un emoji?",
      "answer": "Solo borra los caracteres emoji, así que los espacios que lo rodeaban quedan. Pásalo luego por Quitar Espacios Extra si quieres unir huecos."
    },
    {
      "id": "re-faq-8",
      "question": "¿Mi texto se envía a algún servidor?",
      "answer": "Nunca. La limpieza Unicode ocurre 100 % en local dentro de tu navegador."
    }
  ],
  "guide": {
    "title": "Cómo quitar emojis de un texto",
    "description": "Por qué los emojis combinados (ZWJ, banderas, tonos) dejan restos invisibles y cómo eliminarlos sin dañar otros idiomas."
  },
  "ui": {
    "placeholder": "Pega mensajes, reseñas o listas con emojis",
    "outputPlaceholder": "El texto limpio sin emojis aparecerá aquí",
    "sampleText": "¡Gran lanzamiento 🚀🎉! Café ☕ para el equipo 👩‍💻👨‍💻 - edición #1.",
    "handoff": {
      "msg": "No hay emojis aquí: los caracteres especiales de este texto son letras, no pictogramas.",
      "siblings": {
        "remove-accents": "Quitar Acentos"
      }
    }
  }
};
