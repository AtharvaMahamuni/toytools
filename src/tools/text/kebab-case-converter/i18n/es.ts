import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "kebab-case-converter",
  "name": "Conversor a kebab-case",
  "seoTitle": "Conversor a kebab-case Online para CSS y URLs",
  "description": "Convierte texto a kebab-case (todo minúsculas con guiones) para clases CSS, IDs HTML, flags CLI y URLs limpias en tu navegador.",
  "tagline": "Texto en kebab-case con guiones en segundos.",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "Crear nombres de clases CSS e IDs HTML consistentes",
      "Formatear nombres de archivos, rutas y parámetros de consola",
      "Preparar slugs y atributos data-* en componentes web",
      "Limpiar guiones duplicados de cadenas mal generadas"
    ],
    "commonMistakes": [
      "Usar kebab-case en variables JS o Python (el guion se interpreta como resta)",
      "Esperar que elimine tildes como hace Slugify Text"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "¿Qué es kebab-case?",
      "answer": "Escribe todo en minúsculas separando palabras con guiones medios: \"User Profile Image\" pasa a \"user-profile-image\". Es el estándar en CSS, HTML y CLI."
    },
    {
      "id": "kbb-faq-2",
      "question": "¿Por qué kebab-case es ideal para URLs?",
      "answer": "Los buscadores leen los guiones como separadores de palabras y evita problemas de espacios y mayúsculas en servidores web."
    },
    {
      "id": "kbb-faq-3",
      "question": "¿Puedo usar kebab-case para nombres de variables?",
      "answer": "No en la mayoría de lenguajes porque el guion significa resta. Úsalo en CSS, URLs y archivos; para código usa camelCase o snake_case."
    },
    {
      "id": "kbb-faq-4",
      "question": "¿Cómo trata puntuación y mayúsculas previas?",
      "answer": "Espacios, guiones bajos y saltos camelCase dividen palabras; la puntuación se elimina y cada línea se convierte por separado."
    },
    {
      "id": "kbb-faq-5",
      "question": "¿Diferencia entre kebab-case y Slugify para blogs?",
      "answer": "kebab-case conserva letras acentuadas (\"Café Menu\" -> \"café-menu\"), mientras Slugify las pliega a ASCII puro (\"cafe-menu\")."
    },
    {
      "id": "kbb-faq-6",
      "question": "¿Sirve para generar clases CSS válidas?",
      "answer": "Sí: \"Primary Button Large\" pasa a \"primary-button-large\". Solo recuerda que en CSS una clase no debe comenzar con un dígito."
    },
    {
      "id": "kbb-faq-7",
      "question": "¿Por qué quedaron letras con tilde en el resultado?",
      "answer": "Porque es válido en CSS, atributos HTML y archivos locales; si necesitas ASCII estricto para una URL pública usa Slugify o Quitar Acentos."
    },
    {
      "id": "kbb-faq-8",
      "question": "¿Genera guiones dobles seguidos?",
      "answer": "No. Cualquier secuencia de espacios, símbolos o guiones se colapsa en un único guion y nunca deja guiones en los extremos."
    }
  ],
  "guide": {
    "title": "Cómo convertir texto a kebab-case",
    "description": "Qué es kebab-case, usos en CSS, HTML y URLs, diferencia frente a snake_case y Slugify."
  },
  "ui": {
    "placeholder": "Pega títulos o clases CSS, una por línea",
    "outputPlaceholder": "El texto en kebab-case aparecerá aquí",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "Se conservan letras acentuadas (válidas en CSS/archivos, pero no en identificadores ASCII puros).",
      "siblings": {
        "remove-accents": "Quitar Acentos"
      }
    }
  }
};
