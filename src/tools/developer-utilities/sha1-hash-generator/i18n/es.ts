import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Generador de Hash SHA-1",
  "seoTitle": "Generador de Hash SHA-1 Online - Digest 40 Hex",
  "description": "Genera un resumen SHA-1 de cualquier texto en 40 dígitos hexadecimales directamente en tu navegador, rápido y privado.",
  "tagline": "Genera al instante un hash SHA-1 de 160 bits desde texto.",
  "craft": {
    "solves": "Comparar 40 caracteres hexadecimales a ojo falla fácilmente o confunde longitudes con otros algoritmos."
  },
  "citation": {
    "problem": "Úsalo cuando necesites calcular o comprobar un digest SHA-1 localmente sin subir tu texto a internet.",
    "nonGoal": "revertir un hash criptográfico ni enviar la entrada a una IA."
  },
  "guide": {
    "title": "Qué es SHA-1 y dónde sigue siendo útil",
    "description": "Cómo funciona SHA-1 de 160 bits, por qué fue reemplazado tras el ataque SHAttered de 2017 y qué usar en su lugar."
  },
  "ui": {
    "displayName": "SHA-1",
    "inputAriaLabel": "Texto a resumir con SHA-1",
    "comparePlaceholder": "Pega un resumen SHA-1 de 40 caracteres para compararlo",
    "historyTitle": "Historial reciente",
    "insight": "SHA-1 genera un resumen de 160 bits (40 hex). Está obsoleto para seguridad tras demostrarse colisiones prácticas; usa SHA-256 para firmas o integridad segura.",
    "technical": [
      {
        "term": "Familia",
        "detail": "SHA-1 (FIPS 180-4)"
      },
      {
        "term": "Salida",
        "detail": "160 bits, 40 caracteres hexadecimales"
      },
      {
        "term": "Dirección",
        "detail": "Unidireccional: el digest no puede revertirse"
      },
      {
        "term": "Seguridad",
        "detail": "Obsoleto: existen ataques prácticos de colisión"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcula un resumen hexadecimal SHA-1 de 40 caracteres en tu navegador. Obsoleto en seguridad desde 2017.",
    "useCases": [
      "Inspeccionar identificadores históricos de commits en Git.",
      "Comprobar HMAC-SHA1 heredado como códigos TOTP RFC 6238.",
      "Verificar sumas heredadas donde no existe riesgo de manipulación."
    ],
    "mistakes": [
      "Usar SHA-1 en nuevas firmas digitales o certificados TLS.",
      "Guardar contraseñas usando SHA-1 directo."
    ]
  },
  "faqs": [
    {
      "id": "sha1-faq-1",
      "question": "¿Qué es SHA-1?",
      "answer": "Una función hash criptográfica de 160 bits (40 dígitos hexadecimales) estandarizada en 1995 y obsoleta en seguridad desde las colisiones prácticas de 2017."
    },
    {
      "id": "sha1-faq-2",
      "question": "¿Qué aspecto tiene un hash SHA-1?",
      "answer": "Siempre consta de 40 dígitos hexadecimales en minúscula, como `aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d` para \"hello\"."
    },
    {
      "id": "sha1-faq-3",
      "question": "¿Sigue siendo seguro usar SHA-1?",
      "answer": "No para seguridad ni certificados. Tras el ataque SHAttered, cualquier aplicación crítica debe usar SHA-256 o SHA-512."
    },
    {
      "id": "sha1-faq-4",
      "question": "¿Qué fue el ataque SHAttered?",
      "answer": "En 2017 CWI y Google generaron dos archivos PDF distintos con el mismo resumen SHA-1, probando la primera colisión práctica."
    },
    {
      "id": "sha1-faq-5",
      "question": "¿Qué debo usar en lugar de SHA-1?",
      "answer": "SHA-256 para integridad o firmas (HMAC-SHA256) y Argon2, bcrypt o scrypt para contraseñas."
    },
    {
      "id": "sha1-faq-6",
      "question": "¿Usa Git SHA-1 y supone un problema?",
      "answer": "Git usó SHA-1 para identificar objetos con detector de colisiones añadido y está migrando progresivamente a SHA-256."
    },
    {
      "id": "sha1-faq-7",
      "question": "¿Se puede revertir un hash SHA-1?",
      "answer": "No matemáticamente, es unidireccional. Solo cadenas comunes o cortas pueden buscarse en tablas precalculadas."
    },
    {
      "id": "sha1-faq-8",
      "question": "¿Qué diferencia hay entre SHA-1 y SHA-256?",
      "answer": "SHA-1 da 160 bits (40 hex) con colisiones conocidas; SHA-256 da 256 bits (64 hex) sin colisiones prácticas conocidas."
    },
    {
      "id": "sha1-faq-9",
      "question": "¿Sigue siendo seguro HMAC-SHA1?",
      "answer": "HMAC resiste mucho mejor porque depende de una clave secreta, aunque en diseños nuevos conviene usar HMAC-SHA256."
    },
    {
      "id": "sha1-faq-10",
      "question": "¿Puedo calcular SHA-1 sin subir mi texto?",
      "answer": "Sí. Se calcula en tu CPU mediante Web Crypto API directamente en el navegador."
    },
    {
      "id": "sha1-faq-11",
      "question": "¿Utiliza IA este generador SHA-1?",
      "answer": "No. Ejecuta el algoritmo determinista oficial sin redes neuronales ni servicios externos."
    }
  ]
};
