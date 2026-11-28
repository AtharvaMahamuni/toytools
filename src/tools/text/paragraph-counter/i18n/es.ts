import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "paragraph-counter",
  "name": "Contador de Párrafos",
  "seoTitle": "Contador de Párrafos Online Gratis",
  "description": "Cuenta párrafos, oraciones, palabras y líneas separados por líneas en blanco al instante en tu navegador sin subir tus textos.",
  "tagline": "Cuenta párrafos por bloques de líneas en blanco.",
  "knowledge": {
    "primaryConcepts": [
      "contador de párrafos"
    ],
    "realWorldUseCases": [
      "Comprobar la estructura de ensayos o trabajos con mínimo de párrafos",
      "Detectar bloques excesivamente largos al maquetar para lectura móvil",
      "Verificar que un texto copiado no perdió sus divisiones de bloque",
      "Medir densidad visual junto al total de oraciones y palabras"
    ],
    "commonMistakes": [
      "Confundir un salto simple (Enter una vez) con una separación de párrafo",
      "Dejar un espacio invisible en la línea intermedia creyendo que está vacía"
    ]
  },
  "faqs": [
    {
      "id": "pc-faq-1",
      "question": "¿Cómo funciona el contador de párrafos?",
      "answer": "Divide el texto por líneas completamente vacías. Cada bloque contiguo sin saltos vacíos cuenta como un párrafo, aunque haya múltiples líneas en blanco seguidas."
    },
    {
      "id": "pc-faq-2",
      "question": "¿Qué define a un párrafo aquí?",
      "answer": "Un bloque de texto separado de los bloques vecinos por al menos una línea en blanco, la convención estándar en web y texto plano."
    },
    {
      "id": "pc-faq-3",
      "question": "¿Cuántos párrafos debe tener un ensayo o artículo?",
      "answer": "Un ensayo escolar clásico lleva 5 párrafos; en artículos web se recomiendan párrafos breves de 2 a 4 oraciones por cada subtema."
    },
    {
      "id": "pc-faq-4",
      "question": "¿Cuál es la longitud ideal para leer en pantalla?",
      "answer": "Entre 2 y 4 oraciones (menos de 100 a 150 palabras por bloque) para evitar muros de texto densos en móvil."
    },
    {
      "id": "pc-faq-5",
      "question": "¿Diferencia entre contar párrafos y contar oraciones?",
      "answer": "Las oraciones miden ideas terminadas en punto; los párrafos agrupan esas oraciones en bloques estructurales separados por línea vacía."
    },
    {
      "id": "pc-faq-6",
      "question": "¿Para qué sirve conocer el número de párrafos?",
      "answer": "Para cumplir pautas académicas, revisar el equilibrio estructural de un borrador y verificar que al copiar no se fusionaran bloques."
    },
    {
      "id": "pc-faq-8",
      "question": "¿Qué separa exactamente un párrafo del siguiente?",
      "answer": "Una línea vacía sin ningún carácter. Si esa fila intermedia contiene aunque sea un espacio o tabulación, ambos bloques cuentan como uno solo."
    },
    {
      "id": "pc-faq-9",
      "question": "¿Qué diferencia hay entre párrafo y sección?",
      "answer": "Un párrafo es un bloque entre líneas vacías; una sección agrupa varios párrafos bajo un encabezado. Un título suelto entre líneas vacías también cuenta como 1 bloque."
    },
    {
      "id": "pc-faq-10",
      "question": "¿Las viñetas de una lista cuentan como párrafos aparte?",
      "answer": "Solo si hay una línea vacía entre cada viñeta. Cinco viñetas en líneas seguidas forman 1 bloque; con línea vacía intermedia forman 5."
    },
    {
      "id": "pc-faq-11",
      "question": "¿Por qué cambió mi recuento al pegar desde Word?",
      "answer": "Al pegar desde Word los saltos simples reemplazan a veces a las líneas vacías, fusionando párrafos. El ajuste visual de línea no afecta nunca al conteo."
    },
    {
      "id": "pc-faq-7",
      "question": "¿El contador de párrafos sube mi texto a internet?",
      "answer": "No. Todo el conteo se realiza localmente en tu navegador sin registro ni envíos externos."
    }
  ],
  "guide": {
    "title": "Contador de párrafos: cómo se detectan",
    "description": "Cómo separa párrafos por líneas vacías, longitudes recomendadas en web y errores al pegar desde Word."
  },
  "ui": {
    "emptyMessage": "Pega o escribe texto para contar párrafos.",
    "sampleText": "El zorro marrón saltó junto a la antigua granja. Una brisa suave movía las hojas del roble.\n\nLos pájaros cantaban desde las ramas sobre el sendero soleado. Abajo corría un arroyo entre piedras.\n\nEl zorro observó las colinas doradas al caer la tarde mientras terminaba el verano.",
    "statParagraphs": "Párrafos",
    "statSentences": "Oraciones",
    "statWords": "Palabras",
    "statLines": "Líneas",
    "engine": {
      "paraSingleOneTpl": "{n} salto simple no separa párrafo, por eso cuenta como un párrafo",
      "paraSingleManyTpl": "{n} saltos simples no separan párrafos, por eso cuenta como un párrafo"
    }
  }
};
