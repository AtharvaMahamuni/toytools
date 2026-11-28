import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "camel-case-converter",
  "name": "Conversor a camelCase",
  "seoTitle": "Conversor a camelCase Online para Código y JSON",
  "description": "Convierte cualquier frase o lista a camelCase al instante para variables JavaScript, funciones Java y claves JSON en tu navegador.",
  "tagline": "Formato camelCase para variables y claves JSON en tu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "Nombrar variables y funciones en JavaScript, TypeScript o Java",
      "Generar claves de propiedades JSON a partir de etiquetas humanas",
      "Convertir encabezados de tabla en nombres de campos de código",
      "Transformar descripciones de funciones en identificadores limpios"
    ],
    "commonMistakes": [
      "Poner mayúscula inicial creyendo que es camelCase (eso es PascalCase)",
      "Dejar espacios o acentos cuando el compilador exige ASCII puro"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "¿Qué es el formato camelCase?",
      "answer": "Une palabras sin separadores poniendo la primera en minúscula y la inicial de las siguientes en mayúscula: \"user profile image\" pasa a \"userProfileImage\". Es el estándar en JavaScript, TypeScript, Java y Swift."
    },
    {
      "id": "cml-faq-2",
      "question": "¿En qué se diferencia camelCase de PascalCase?",
      "answer": "En camelCase la primera letra va en minúscula (\"myValue\"); en PascalCase cada palabra empieza en mayúscula (\"MyValue\"). Usa camelCase para variables y PascalCase para clases y componentes."
    },
    {
      "id": "cml-faq-3",
      "question": "¿Cómo separa el conversor las palabras del texto?",
      "answer": "Usa espacios, guiones, guiones bajos y signos de puntuación como límites, y también divide camelCase ya existente. \"first-name\", \"first_name\" y \"First Name\" dan \"firstName\"."
    },
    {
      "id": "cml-faq-4",
      "question": "¿Qué ocurre si pego varias líneas?",
      "answer": "Cada línea se convierte por separado, obteniendo una lista limpia de identificadores camelCase uno por línea y conservando líneas en blanco."
    },
    {
      "id": "cml-faq-5",
      "question": "¿Dónde se utiliza camelCase en programación?",
      "answer": "Es la convención habitual para variables, funciones y propiedades JSON en JavaScript, TypeScript, Java, Kotlin y Swift, mientras Python y SQL usan snake_case."
    },
    {
      "id": "cml-faq-6",
      "question": "¿Cómo convierto una frase en una clave JSON válida?",
      "answer": "Pega las etiquetas una por línea y copia el resultado: \"date of birth\" pasa a \"dateOfBirth\" y \"shipping address line 1\" a \"shippingAddressLine1\"."
    },
    {
      "id": "cml-faq-7",
      "question": "¿Debo escribir userId o userID en camelCase?",
      "answer": "Las guías de estilo modernas (Google Java y TypeScript) recomiendan userId, htmlParser y apiUrl tratando siglas como palabras normales. Este conversor aplica esa regla."
    },
    {
      "id": "cml-faq-8",
      "question": "¿Por qué los números dividen el identificador?",
      "answer": "Los dígitos quedan pegados a la palabra previa, pero un dígito seguido de mayúscula abre palabra nueva (\"top 10 list\" -> \"top10List\"). Evita empezar un identificador con dígito en JavaScript."
    },
    {
      "id": "cml-faq-9",
      "question": "¿Por qué HTML se convirtió en Html?",
      "answer": "Cada palabra se pasa primero a minúsculas y solo se capitaliza la inicial (\"parse HTML\" -> \"parseHtml\"). Si pegas XMLHttpRequest junto, inserta un espacio (\"XML Http Request\") para controlar el corte."
    }
  ],
  "guide": {
    "title": "Cómo convertir texto a camelCase",
    "description": "Qué es camelCase, diferencias con PascalCase y snake_case, reglas con siglas y cómo convertir listas."
  },
  "ui": {
    "placeholder": "Pega frases o identificadores, uno por línea",
    "outputPlaceholder": "El resultado en camelCase aparecerá aquí",
    "sampleText": "nombre completo usuario\ncodigo_postal_envio\nFecha De Nacimiento",
    "handoff": {
      "msg": "Se conservan letras con tilde; muchos compiladores y URLs esperan identificadores ASCII puros.",
      "siblings": {
        "remove-accents": "Quitar Acentos"
      }
    }
  }
};
