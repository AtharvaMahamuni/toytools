import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Generador de Hash SHA-512",
  "seoTitle": "Generador de Hash SHA-512 Online - 128 Hex",
  "description": "Calcula un resumen criptográfico SHA-512 de 512 bits (128 caracteres hex) localmente en tu navegador sin enviar ningún dato.",
  "tagline": "Genera un hash SHA-512 de cualquier texto en tu dispositivo.",
  "craft": {
    "solves": "Revisar 128 caracteres hexadecimales a simple vista falla fácilmente; comparar contra el valor esperado evita errores."
  },
  "citation": {
    "problem": "Úsalo cuando necesites calcular o verificar un digest SHA-512 sin subir texto a servidores.",
    "nonGoal": "revertir un hash o enviar la entrada a un modelo de IA."
  },
  "guide": {
    "title": "Guía completa de SHA-512 y su uso frente a SHA-256",
    "description": "Qué es SHA-512, por qué produce 128 caracteres, cuándo es más rápido en CPU de 64 bits y errores comunes con contraseñas."
  },
  "ui": {
    "displayName": "SHA-512",
    "inputAriaLabel": "Texto a resumir con SHA-512",
    "comparePlaceholder": "Pega un resumen SHA-512 de 128 caracteres para compararlo",
    "historyTitle": "Historial reciente",
    "insight": "SHA-512 produce un digest seguro de 512 bits (128 hex) en 80 rondas de 64 bits dentro de la familia SHA-2.",
    "technical": [
      {
        "term": "Familia",
        "detail": "SHA-2 (FIPS 180-4)"
      },
      {
        "term": "Salida",
        "detail": "512 bits, 128 caracteres hexadecimales"
      },
      {
        "term": "Dirección",
        "detail": "Unidireccional: el digest no puede revertirse"
      },
      {
        "term": "Seguridad",
        "detail": "Recomendado para integridad y firmas digitales"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcula un resumen SHA-512 de 128 caracteres hexadecimales localmente en tu navegador.",
    "useCases": [
      "Verificar descargas con sumas de comprobación SHA-512.",
      "Validar firmas HMAC-SHA512 en APIs y webhooks.",
      "Comprobar integridad de copias en sistemas distribuidos."
    ],
    "mistakes": [
      "Guardar contraseñas con SHA-512 directo sin sal ni KDF lento.",
      "Confundir su salida de 128 hex con los 64 hex de SHA-256."
    ]
  },
  "faqs": [
    {
      "id": "sha512-faq-1",
      "question": "¿Qué es SHA-512?",
      "answer": "Una función hash criptográfica de la familia SHA-2 (NIST 2001) que produce un resumen de 512 bits representado en 128 dígitos hexadecimales."
    },
    {
      "id": "sha512-faq-2",
      "question": "¿Cuántos caracteres tiene un hash SHA-512?",
      "answer": "Siempre exactamente 128 caracteres hexadecimales en minúscula, el doble que los 64 de SHA-256."
    },
    {
      "id": "sha512-faq-3",
      "question": "¿Se puede revertir un hash SHA-512?",
      "answer": "No. Es una función unidireccional sin operación inversa; para contraseñas usa Argon2, bcrypt o scrypt."
    },
    {
      "id": "sha512-faq-4",
      "question": "¿Es mejor SHA-512 que SHA-256?",
      "answer": "SHA-512 es más rápido en CPUs de 64 bits para entradas grandes y ofrece mayor margen de salida, aunque SHA-256 es el estándar más compatible."
    },
    {
      "id": "sha512-faq-5",
      "question": "¿Es seguro SHA-512 para contraseñas?",
      "answer": "No por sí solo: es demasiado rápido frente a ataques de fuerza bruta en GPU. Usa PBKDF2, bcrypt o Argon2."
    },
    {
      "id": "sha512-faq-6",
      "question": "¿Para qué se utiliza SHA-512 en la práctica?",
      "answer": "Verificación de integridad de archivos, firmas HMAC-SHA512 en APIs, derivados PBKDF2-SHA512 y certificados."
    },
    {
      "id": "sha512-faq-7",
      "question": "¿Qué diferencia hay entre SHA-512 y SHA-256?",
      "answer": "SHA-256 trabaja con palabras de 32 bits y 64 rondas (64 hex); SHA-512 usa palabras de 64 bits y 80 rondas (128 hex)."
    },
    {
      "id": "sha512-faq-8",
      "question": "¿Una misma entrada da siempre el mismo SHA-512?",
      "answer": "Sí, es totalmente determinista; por eso las contraseñas requieren una sal aleatoria única."
    },
    {
      "id": "sha512-faq-9",
      "question": "¿Cómo se compara SHA-512 con MD5 y SHA-1?",
      "answer": "MD5 (128 bits) y SHA-1 (160 bits) tienen colisiones prácticas; SHA-512 (512 bits) es seguro actualmente."
    },
    {
      "id": "sha512-faq-10",
      "question": "¿Puedo calcular SHA-512 sin subir mi texto?",
      "answer": "Sí. Toda la operación corre dentro de tu navegador sin servidores ni registros."
    },
    {
      "id": "sha512-faq-11",
      "question": "¿Usa inteligencia artificial esta herramienta?",
      "answer": "No. Ejecuta el algoritmo determinista oficial de 80 rondas de SHA-512."
    }
  ]
};
