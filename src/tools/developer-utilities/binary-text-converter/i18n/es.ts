import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Conversor de Texto a Binario",
  "seoTitle": "Conversor Texto a Binario - Binario a Texto Online",
  "description": "Convierte texto UTF-8 a binario (ceros y unos en grupos de 8 bits) y decodifica binario de vuelta a texto en tu navegador.",
  "tagline": "Convierte texto a binario de 8 bits y binario de vuelta a texto.",
  "craft": {
    "solves": "El texto binario copiado de código suele traer prefijos 0b o separadores que provocan errores al decodificar."
  },
  "guide": {
    "title": "Cómo convertir texto a binario y viceversa",
    "description": "Aprende cómo cada carácter pasa a bytes UTF-8 en grupos de 8 bits y cómo leer o corregir cadenas binarias."
  },
  "ui": {
    "forwardLabel": "Codificar →",
    "inverseLabel": "Decodificar ←",
    "outputLabel": "Salida",
    "outputPlaceholder": "El resultado aparecerá aquí…",
    "modeAriaLabel": "Dirección de conversión",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Salida convertida",
    "swapLabel": "Intercambiar",
    "swapAriaLabel": "Intercambiar entrada y salida",
    "displayName": "Binario",
    "placeholder": "Escribe texto para codificar o pega ceros y unos para decodificar.",
    "insight": "Binario muestra cada byte del texto UTF-8 en ocho bits (0 y 1). Permite ver con exactitud cómo se almacenan letras, tildes y emojis.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 2: cada byte ocupa ocho bits"
      },
      {
        "term": "Codificación",
        "detail": "Entrada codificada en UTF-8 antes de pasar a bits"
      },
      {
        "term": "Decodificación",
        "detail": "Tolerante: ignora caracteres distintos de 0 o 1"
      },
      {
        "term": "Salida",
        "detail": "Grupos de 8 bits separados por espacios"
      }
    ],
    "engine": {
      "detBinary": "Binario",
      "detText": "Texto",
      "errBadCharTpl": "Carácter inesperado \"{ch}\" en la posición {pos}: el binario solo usa 0 y 1.",
      "errMultiple8": "El binario requiere un múltiplo de 8 bits porque cada byte mide exactamente ocho bits.",
      "byteOneTpl": "{n} byte",
      "byteManyTpl": "{n} bytes",
      "metaBytes": "Bytes",
      "metaBits": "Bits",
      "metaTextBytes": "Bytes del texto",
      "recStrip0b": "Quitar prefijos 0b",
      "recDelimiters": "Eliminar separadores"
    }
  },
  "knowledge": {
    "summary": "Convierte texto UTF-8 a binario de 8 bits y viceversa localmente para inspeccionar bytes exactos.",
    "useCases": [
      "Explicar o aprender cómo los ordenadores codifican texto en bits.",
      "Inspeccionar la secuencia exacta de bytes UTF-8 de una cadena.",
      "Resolver acertijos o retos CTF con mensajes en código binario.",
      "Comprobar cuántos bytes ocupa un carácter especial o emoji."
    ],
    "mistakes": [
      "Pegar una longitud de bits que no sea múltiplo de ocho.",
      "Suponer que todo carácter equivale a un solo byte (tildes y emojis usan varios)."
    ]
  },
  "faqs": [
    {
      "id": "btc-faq-1",
      "question": "¿Cómo se convierte texto a binario?",
      "answer": "Cada carácter se codifica primero como bytes UTF-8 y cada byte se escribe con ocho bits. Por ejemplo, la \"H\" es el byte 72: 01001000."
    },
    {
      "id": "btc-faq-2",
      "question": "¿Por qué algunos caracteres generan más de ocho bits?",
      "answer": "Las letras inglesas básicas caben en un byte, pero letras acentuadas, símbolos y emojis usan dos a cuatro bytes en UTF-8, generando varios bloques de 8 bits."
    },
    {
      "id": "btc-faq-3",
      "question": "¿Cómo convierto binario de vuelta a texto?",
      "answer": "Pega los ceros y unos en la entrada. El conversor agrupa de ocho en ocho bits, reconstruye cada byte y lo decodifica como texto UTF-8."
    },
    {
      "id": "btc-faq-4",
      "question": "¿Por qué aparece un error sobre múltiplo de ocho?",
      "answer": "Cada byte mide exactamente ocho bits, así que el total de dígitos debe ser divisible por 8 para poder decodificar."
    },
    {
      "id": "btc-faq-5",
      "question": "¿El binario sirve para cifrar texto?",
      "answer": "No. Es solo otra representación legible de los mismos bytes y cualquiera puede revertirla al instante."
    },
    {
      "id": "btc-faq-6",
      "question": "¿La conversión ocurre en mi dispositivo?",
      "answer": "Sí. Todo se ejecuta localmente en tu navegador con JavaScript sin enviar datos."
    }
  ]
};
