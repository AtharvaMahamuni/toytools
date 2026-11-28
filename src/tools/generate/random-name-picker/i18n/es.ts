import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "random-name-picker",
  "name": "Selector Aleatorio de Nombres",
  "seoTitle": "Sorteo de Nombres Aleatorios Online Sin Repetir",
  "description": "Sortea uno o varios nombres al azar sin repeticiones en tu navegador para clases o sorteos y detecta nombres duplicados al instante.",
  "tagline": "Sorteo justo de nombres sin repeticiones en tu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "sorteo aleatorio de nombres"
    ],
    "realWorldUseCases": [
      "Elegir participantes en clase o turnos de equipo sin repetir",
      "Sortear múltiples ganadores de una lista de asistentes",
      "Detectar automáticamente nombres repetidos que duplican probabilidades",
      "Realizar sorteos privados sin subir listados nominales"
    ],
    "commonMistakes": [
      "Mantener nombres duplicados con mayúsculas o espacios distintos",
      "Pegar nombres separados por comas esperando que divida apellidos como «García, Ana»"
    ]
  },
  "faqs": [
    {
      "id": "namepick-faq-1",
      "question": "¿Cómo elijo un nombre al azar de una lista?",
      "answer": "Pega un nombre por línea y pulsa generar. Las líneas vacías y espacios sobrantes en bordes se limpian automáticamente."
    },
    {
      "id": "namepick-faq-2",
      "question": "¿Puedo sortear varios ganadores sin repetir nombre?",
      "answer": "Sí: sube la cantidad y mantén activa la opción de no repetir. Si la desactivas, cada nombre vuelve al bombo tras cada extracción."
    },
    {
      "id": "namepick-faq-3",
      "question": "¿Los nombres duplicados alteran el sorteo?",
      "answer": "Sí, duplican la probabilidad de esa persona aunque ignore mayúsculas o espacios. El selector te avisa quién se repite y ofrece depurarlo en un clic."
    },
    {
      "id": "namepick-faq-4",
      "question": "¿Se sube mi lista de nombres a internet?",
      "answer": "No. Todo transcurre en tu navegador sin enviar ni almacenar listas de clase o clientes."
    },
    {
      "id": "namepick-faq-5",
      "question": "¿Por qué vuelve a salir el mismo nombre en sorteos seguidos?",
      "answer": "Si está duplicado lo verás en el aviso; si no, es simple azar en grupos pequeños. Para evitar repeticiones sortea varios de una vez sin reposición."
    },
    {
      "id": "namepick-faq-6",
      "question": "¿Por qué una lista separada por comas salió como una entrada?",
      "answer": "El selector solo parte por líneas porque muchos formatos usan «Apellido, Nombre» con coma. Pasa las comas a saltos antes si hace falta."
    },
    {
      "id": "namepick-faq-7",
      "question": "¿Cuántos nombres admite como máximo?",
      "answer": "Hasta 2000 nombres y hasta 100 extracciones por tirada (ajustándose al tamaño real de la lista cuando no hay repetición)."
    }
  ],
  "guide": {
    "title": "Sortear nombres de forma justa desde una lista",
    "description": "Cómo sortear ganadores sin repeticiones, detectar duplicados ocultos (Ana / ana) y evitar errores en listados nominales."
  },
  "ui": {
    "engine": {
      "errEmpty": "Añade al menos un nombre, uno por línea.",
      "metaNames": "Nombres",
      "metaPicked": "Elegidos",
      "metaEach": "Cada nombre",
      "valRatioTpl": "1 de {n}",
      "metaCapped": "Limitado",
      "valHoldsTpl": "la lista tiene {n}",
      "noteDupSingleTpl": "{name} aparece {count} veces en la lista, por lo que tiene {count} oportunidades entre {total} mientras los demás tienen 1.",
      "noteDupManyOneTpl": "{name} aparece {count} veces y hay {others} nombre más repetido, así que {name} tiene {count} oportunidades entre {total}.",
      "noteDupManyOtherTpl": "{name} aparece {count} veces y otros {others} nombres se repiten, así que {name} tiene {count} oportunidades entre {total}.",
      "fixDupOne": "Eliminar 1 duplicado",
      "fixDupManyTpl": "Eliminar {n} duplicados"
    }
  },
  "fields": {
    "names": {
      "label": "Nombres",
      "placeholder": "Un nombre por línea",
      "help": "Pega un listado. Un nombre por línea; filas vacías ignoradas."
    },
    "count": {
      "label": "Cuántos sortear"
    },
    "unique": {
      "label": "No repetir la misma entrada dos veces",
      "help": "Desactivado devuelve cada nombre al bombo tras cada extracción."
    }
  }
};
