import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Codificador y Decodificador Hex",
  "seoTitle": "Codificador y Decodificador Hexadecimal Online",
  "description": "Codifica texto UTF-8 a hexadecimal y decodifica cadenas hex de vuelta a texto directamente en tu navegador sin enviar datos.",
  "tagline": "Codifica texto a hexadecimal y decodifica hex a texto.",
  "craft": {
    "solves": "Las cadenas hex copiados de volcados o código suelen incluir comas, dos puntos o prefijos 0x que rompen la decodificación."
  },
  "guide": {
    "title": "Guía completa del codificador hexadecimal",
    "description": "Cómo funciona la codificación hex, cuándo usarla frente a Base64 o binario y errores frecuentes al decodificar bytes."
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
    "displayName": "Hex",
    "placeholder": "Escribe texto para codificar o pega bytes hexadecimales para decodificar.",
    "insight": "Hexadecimal representa cada byte del texto UTF-8 con dos dígitos en base 16 (00-ff), ideal para inspeccionar bytes en depuración.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 16, cada byte usa dos dígitos hex (00-ff)"
      },
      {
        "term": "Codificación",
        "detail": "Entrada codificada en UTF-8 antes de pasar a hex"
      },
      {
        "term": "Decodificación",
        "detail": "Ignora espacios y prefijos 0x; admite mayúsculas y minúsculas"
      },
      {
        "term": "Salida",
        "detail": "Pares de bytes en minúscula separados por espacio"
      }
    ],
    "engine": {
      "detHex": "Hex",
      "detText": "Texto",
      "errBadCharTpl": "Carácter hex no válido \"{ch}\" en la posición {pos}: solo se admiten 0-9 y a-f.",
      "errEvenDigits": "Hex necesita un número par de dígitos porque cada byte consta de dos dígitos.",
      "byteOneTpl": "{n} byte",
      "byteManyTpl": "{n} bytes",
      "metaBytes": "Bytes",
      "metaDigits": "Dígitos hex",
      "metaTextBytes": "Bytes del texto",
      "recDelimiters": "Quitar comas o dos puntos",
      "recStrip0x": "Quitar prefijos 0x"
    }
  },
  "knowledge": {
    "summary": "Codifica texto UTF-8 a pares hexadecimales y decodifica cadenas hex de vuelta a texto en tu navegador.",
    "useCases": [
      "Inspeccionar valores crudos de bytes al depurar cadenas.",
      "Leer o escribir volcados hexadecimales de archivos binarios.",
      "Trabajar con códigos de color CSS en hexadecimal.",
      "Depurar protocolos de red y paquetes capturados.",
      "Inspeccionar formatos de salida de hashes criptográficos."
    ],
    "mistakes": [
      "Olvidar que hexadecimal duplica la longitud respecto al número de bytes.",
      "Dejar prefijos 0x o dos puntos sin limpiar en entradas estrictas.",
      "Confundir codificación hexadecimal legible con cifrado seguro."
    ]
  },
  "faqs": [
    {
      "id": "hed-faq-1",
      "question": "¿Qué es la codificación hexadecimal?",
      "answer": "Convierte cada byte (0-255) en dos dígitos hexadecimales de 0-9 y A-F. La letra \"A\" (código 65) se representa como \"41\"."
    },
    {
      "id": "hed-faq-2",
      "question": "¿Cómo convierto texto a hexadecimal?",
      "answer": "Pega o escribe tu texto en la entrada y elige codificar a Hex. Cada byte UTF-8 aparece al instante en pares como \"48 65 6c 6c 6f\" para \"Hello\"."
    },
    {
      "id": "hed-faq-3",
      "question": "¿Cómo decodifico hex de vuelta a texto?",
      "answer": "Pega la cadena hex y usa el modo decodificar. Cada par de dígitos se interpreta como un byte UTF-8. Si falta un dígito o hay caracteres extraños se mostrará aviso."
    },
    {
      "id": "hed-faq-4",
      "question": "¿Por qué cada byte produce dos dígitos hex?",
      "answer": "Un byte abarca 256 valores (0-255) y un solo dígito hex solo cubre 16 (0-F), así que hacen falta exactamente dos dígitos (00 a FF)."
    },
    {
      "id": "hed-faq-5",
      "question": "¿Qué caracteres son válidos en una cadena hex?",
      "answer": "Solo 0-9 y A-F (o a-f) en número par de dígitos. Los espacios, dos puntos o prefijos 0x son separadores opcionales que conviene limpiar."
    },
    {
      "id": "hed-faq-6",
      "question": "¿Qué diferencia hay entre hex y Base64?",
      "answer": "Hex duplica el tamaño (2 caracteres por byte) y es muy legible byte a byte; Base64 solo crece un 33 % y es mejor para transportar datos en JSON o HTML."
    },
    {
      "id": "hed-faq-7",
      "question": "¿Por qué \"A\" se codifica como 41 en hex?",
      "answer": "Porque su código ASCII decimal es 65. En base 16, 65 = 4 x 16 + 1, lo que da \"41\"."
    },
    {
      "id": "hed-faq-8",
      "question": "¿A qué corresponde el valor hex 41?",
      "answer": "Al valor decimal 65, es decir, la \"A\" mayúscula en ASCII (\"61\" es la \"a\" minúscula). \"41 42 43\" decodifica a \"ABC\"."
    },
    {
      "id": "hed-faq-9",
      "question": "¿Funciona hex con texto con tildes o emojis?",
      "answer": "Sí. Al usar UTF-8 soporta tildes, chino, árabe o emojis; cada carácter multibyte produce entre 4 y 8 dígitos hex."
    },
    {
      "id": "hed-faq-10",
      "question": "¿Es seguro usar hex como cifrado?",
      "answer": "No. No protege confidencialidad: cualquiera puede decodificarlo en segundos. Para datos sensibles usa cifrado como AES."
    },
    {
      "id": "hed-faq-11",
      "question": "¿Se sube mi texto a algún servidor?",
      "answer": "No. Todo se ejecuta localmente en tu navegador sin enviar nada fuera de tu dispositivo."
    }
  ]
};
