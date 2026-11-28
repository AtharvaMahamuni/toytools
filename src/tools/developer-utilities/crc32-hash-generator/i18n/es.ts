import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Generador de Checksum CRC32",
  "seoTitle": "Generador CRC32 Online - Suma de Comprobación",
  "description": "Calcula un checksum CRC32 de 8 dígitos hexadecimales al instante en tu navegador. Detección rápida de errores, no apto para seguridad.",
  "tagline": "Checksum CRC32 para detectar errores accidentales, no seguridad.",
  "craft": {
    "solves": "Comparar sumas de comprobación visualmente induce errores o mezcla variantes; nuestro verificador compara el valor exacto al instante."
  },
  "guide": {
    "title": "Qué es un checksum CRC32 y cómo detecta errores",
    "description": "Cómo funciona CRC32 (IEEE 802.3), por qué detecta fallos de bits en ZIP/PNG y por qué jamás sustituye a SHA-256."
  },
  "ui": {
    "displayName": "CRC32",
    "inputAriaLabel": "Texto para calcular CRC32",
    "comparePlaceholder": "Pega un checksum CRC32 de 8 caracteres para compararlo",
    "historyTitle": "Historial reciente",
    "insight": "CRC32 es una suma de comprobación de 32 bits usada para detectar cambios accidentales en datos (ZIP, PNG, Ethernet). Es muy rápida, pero no es segura frente a manipulaciones.",
    "technical": [
      {
        "term": "Algoritmo",
        "detail": "CRC-32/IEEE 802.3, polinomio 0xEDB88320 (reflejado)"
      },
      {
        "term": "Salida",
        "detail": "32 bits en 8 dígitos hexadecimales"
      },
      {
        "term": "Uso",
        "detail": "Detección de errores (checksums), no integridad segura"
      },
      {
        "term": "Entrada",
        "detail": "Codificada en UTF-8 antes del cálculo"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcula un checksum CRC32 de 8 dígitos en tu navegador para detectar errores accidentales de datos.",
    "useCases": [
      "Detectar corrupción accidental tras mover o guardar datos.",
      "Verificar tramas o cargas en formatos compatibles con ZIP/PNG.",
      "Generar claves de caché rápidas sin requisitos de seguridad."
    ],
    "mistakes": [
      "Usar CRC32 para contraseñas o defensa contra atacantes.",
      "Creer que un checksum de 32 bits carece de colisiones."
    ]
  },
  "faqs": [
    {
      "id": "crc32-faq-1",
      "question": "¿Para qué se usa CRC32?",
      "answer": "Para detectar alteraciones accidentales en transmisión o almacenamiento. ZIP, PNG y Ethernet lo integran para detectar bytes corruptos."
    },
    {
      "id": "crc32-faq-2",
      "question": "¿Es seguro o criptográfico CRC32?",
      "answer": "No. Está pensado para fallos fortuitos, no ataques: cualquiera puede alterar el archivo y recalcular un CRC32 idéntico."
    },
    {
      "id": "crc32-faq-3",
      "question": "¿Por qué la salida tiene siempre ocho caracteres?",
      "answer": "Porque 32 bits equivalen a ocho dígitos hexadecimales de cuatro bits cada uno, completados con ceros si hace falta."
    },
    {
      "id": "crc32-faq-4",
      "question": "¿Pueden dos entradas tener el mismo CRC32?",
      "answer": "Sí. Solo hay unos 4.300 millones de valores posibles, por lo que las colisiones son seguras en volúmenes altos."
    },
    {
      "id": "crc32-faq-5",
      "question": "¿Por qué mi CRC32 difiere de otro programa?",
      "answer": "Existen distintos polinomios CRC32; aquí usamos IEEE 802.3 (0xEDB88320 reflejado), igual que ZIP y PNG."
    },
    {
      "id": "crc32-faq-7",
      "question": "¿Qué es una comprobación de redundancia cíclica?",
      "answer": "Divide los bits de entrada entre un polinomio fijo y conserva el resto de 32 bits; cambiar un solo bit altera el resto."
    },
    {
      "id": "crc32-faq-8",
      "question": "¿Debo usar CRC32 o MD5?",
      "answer": "CRC32 sirve para velocidad ante errores fortuitos y MD5 da 128 bits sin valor criptográfico; frente a atacantes usa siempre SHA-256."
    },
    {
      "id": "crc32-faq-9",
      "question": "¿Un CRC32 coincidente garantiza autenticidad?",
      "answer": "No, solo descarta corrupción aleatoria. Alguien malicioso puede falsificar los últimos bytes para mantener el mismo CRC32."
    },
    {
      "id": "crc32-faq-6",
      "question": "¿El cálculo corre en mi dispositivo?",
      "answer": "Sí, en JavaScript dentro de tu navegador sin enviar datos."
    }
  ]
};
