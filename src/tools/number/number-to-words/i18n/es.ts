import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Números a Letras (Inglés)",
  "seoTitle": "Conversor Números a Palabras en Inglés Online",
  "description": "Escribe cifras en palabras en inglés o convierte palabras numéricas en dígitos hasta cuatrillones cortos, limpiando signos de moneda y comas.",
  "tagline": "Escribe cualquier número en palabras inglesas o vuelve a dígitos.",
  "craft": {
    "solves": "Los importes pegados desde hojas de cálculo o facturas suelen llevar signos monetarios y comas de miles; ofrecemos limpiarlos en un clic."
  },
  "guide": {
    "title": "Escribir números con letras en inglés y cheques",
    "description": "Dónde va el guion en inglés, por qué se omite el \"and\", lectura dígito a dígito de decimales y diferencia entre escala corta y larga."
  },
  "ui": {
    "forwardLabel": "A palabras →",
    "inverseLabel": "A dígitos ←",
    "outputLabel": "Resultado",
    "outputPlaceholder": "El resultado aparecerá aquí…",
    "modeAriaLabel": "Dirección de conversión",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Resultado convertido",
    "swapLabel": "Intercambiar",
    "swapAriaLabel": "Intercambiar entrada y salida",
    "displayName": "Número en palabras",
    "placeholder": "Escribe un número (p. ej. 4213.75) o palabras en inglés.",
    "insight": [
      "Sigue la escala corta inglesa: un billion son mil millones (10^9), mientras que la escala larga (un millón de millones) sobrevive en español, francés o alemán.",
      "Solo las decenas compuestas llevan guion en inglés (twenty-one, ninety-nine); cientos y miles nunca llevan guion.",
      "Los decimales se leen dígito a dígito tras \"point\" (four point seven five) para evitar ambigüedad."
    ],
    "technical": [
      {
        "term": "Escala",
        "detail": "Escala corta inglesa hasta 999.999.999.999.999"
      },
      {
        "term": "Guiones",
        "detail": "Solo decenas compuestas: twenty-one, no four-thousand"
      },
      {
        "term": "\"and\"",
        "detail": "Omitido en salida (uso EE. UU.); aceptado en entrada"
      },
      {
        "term": "Decimales",
        "detail": "Leídos dígito por dígito después de \"point\""
      },
      {
        "term": "Negativos",
        "detail": "Prefijo \"negative\"; admite \"minus\" al decodificar"
      }
    ],
    "engine": {
      "detNumber": "Número",
      "detWords": "Palabras",
      "errFormatting": "Incluye formato extra. Solo dígitos y un punto decimal.",
      "errDigitsOnly": "Introduce un número solo con dígitos.",
      "errTooLarge": "Demasiado grande para deletrearlo con exactitud (límite 999,999,999,999,999).",
      "errBadWords": "No se pudo interpretar ese texto como número.",
      "metaGrouped": "Agrupado",
      "metaWords": "Palabras",
      "metaCharacters": "Caracteres",
      "recUseTpl": "Usar {val}"
    }
  },
  "knowledge": {
    "summary": "Convierte cifras a palabras en inglés estadounidense (escala corta) y devuelve palabras a números en el navegador.",
    "useCases": [
      "Redactar importes en cheques y facturas en inglés sin errores de guiones.",
      "Deletrear cifras contractuales junto al número en dígitos.",
      "Convertir precios copiados de facturas eliminando símbolos y separadores.",
      "Leer números extensos evitando errores entre escala corta y larga."
    ],
    "mistakes": [
      "Poner guion en four-thousand cuando solo twenty-one lo lleva.",
      "Confundir un billion inglés (10^9) con un billón español (10^12).",
      "Pegar símbolos de moneda o separadores sin limpiar."
    ]
  },
  "faqs": [
    {
      "id": "numwords-faq-1",
      "question": "¿Dónde va el guion en números escritos en inglés?",
      "answer": "Únicamente entre decena y unidad (twenty-one, ninety-nine). Centenas y millares como four thousand two hundred nunca llevan guion."
    },
    {
      "id": "numwords-faq-2",
      "question": "¿Se escribe \"one hundred and five\" o \"one hundred five\"?",
      "answer": "El inglés estadounidense omite \"and\" (estándar en cheques y facturas) y el británico lo conserva. La salida usa el formato sin \"and\", pero al leer acepta ambos."
    },
    {
      "id": "numwords-faq-3",
      "question": "¿Cómo se escribe un importe en un cheque en inglés?",
      "answer": "Deletrea la parte entera y añade los centavos como fracción sobre 100: 4213.75 queda \"Four thousand two hundred thirteen and 75/100\"."
    },
    {
      "id": "numwords-faq-4",
      "question": "¿Por qué 4.75 se lee \"four point seven five\"?",
      "answer": "Leer decimales dígito a dígito evita ambigüedades a partir de tres decimales como .125."
    },
    {
      "id": "numwords-faq-5",
      "question": "¿Qué es la escala corta?",
      "answer": "Sistema anglosajón actual donde cada nivel multiplica por mil: million (10^6), billion (10^9), trillion (10^12), a diferencia del billón español (10^12)."
    },
    {
      "id": "numwords-faq-6",
      "question": "¿Qué pasó con mi signo $ y comas?",
      "answer": "El conversor detecta monedas y separadores de miles pegados desde facturas y ofrece limpiarlos a formato numérico puro en un clic."
    }
  ]
};
