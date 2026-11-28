import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Conversor Punycode",
  "seoTitle": "Conversor Punycode - Dominios IDN Unicode y xn--",
  "description": "Convierte nombres de dominio internacionalizados entre Unicode y formato Punycode (xn--) al instante en tu navegador.",
  "tagline": "Convierte dominios entre formato Unicode y Punycode xn--.",
  "craft": {
    "solves": "Las etiquetas DNS sin el prefijo xn-- fallan al decodificar, por lo que ofrecemos añadir xn-- con un clic."
  },
  "guide": {
    "title": "Qué es Punycode y cómo funciona en DNS",
    "description": "Cómo permite Punycode usar tildes o caracteres no latinos en dominios DNS solo ASCII y detectar dominios homógrafos."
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
    "displayName": "Punycode",
    "placeholder": "Escribe un dominio Unicode (p. ej. münchen.de) o uno con xn--.",
    "insight": "Punycode adapta dominios internacionalizados (IDN) al DNS que solo acepta ASCII: münchen.de se guarda como xn--mnchen-3ya.de mediante etiquetas xn--.",
    "technical": [
      {
        "term": "Estándar",
        "detail": "RFC 3492 (Bootstring) usado por IDNA para dominios"
      },
      {
        "term": "Prefijo",
        "detail": "Las etiquetas codificadas comienzan con \"xn--\""
      },
      {
        "term": "Alcance",
        "detail": "Convierte por etiqueta separada por puntos; ASCII queda igual"
      },
      {
        "term": "Nota",
        "detail": "Punycode puro sin normalización IDNA completa"
      }
    ],
    "engine": {
      "detAscii": "ASCII",
      "errBadPunycodeTpl": "Etiqueta Punycode no válida cerca de \"{bad}\".",
      "recAddPrefix": "Añadir prefijo xn-- y decodificar"
    }
  },
  "knowledge": {
    "summary": "Convierte etiquetas de dominio entre Unicode y Punycode (xn--) para depurar IDN y enlaces sospechosos.",
    "useCases": [
      "Inspeccionar dominios internacionalizados antes de registrarlos.",
      "Revelar el dominio Unicode real tras un enlace xn--.",
      "Detectar suplantaciones por caracteres homógrafos.",
      "Depurar correos, DNS o certificados TLS con IDN."
    ],
    "mistakes": [
      "Intentar aplicar Punycode a toda la URL en lugar de solo el dominio.",
      "Confundir Punycode reversible con seguridad o validación."
    ]
  },
  "faqs": [
    {
      "id": "puny-faq-1",
      "question": "¿Qué es Punycode?",
      "answer": "Codificación RFC 3492 que representa texto Unicode con letras ASCII, dígitos y guiones compatibles con DNS. Así münchen.de viaja como xn--mnchen-3ya.de."
    },
    {
      "id": "puny-faq-2",
      "question": "¿Qué significa el prefijo \"xn--\"?",
      "answer": "Es el prefijo ACE de IDNA que indica que esa etiqueta está codificada en Punycode y debe decodificarse a Unicode para mostrarla."
    },
    {
      "id": "puny-faq-3",
      "question": "¿Por qué solo se convirtió parte del dominio?",
      "answer": "Punycode actúa etiqueta por etiqueta entre puntos: las partes ya ASCII como \".de\" o \".com\" permanecen intactas."
    },
    {
      "id": "puny-faq-4",
      "question": "¿Qué diferencia hay respecto al URL encode?",
      "answer": "Punycode codifica únicamente el nombre de dominio (host); el URL/percent encoding codifica la ruta y parámetros."
    },
    {
      "id": "puny-faq-5",
      "question": "¿Puede usarse Punycode para suplantar dominios?",
      "answer": "Sí, en ataques homógrafos donde letras de otros alfabetos imitan letras latinas. Decodificar el enlace xn-- aquí revela los caracteres reales."
    },
    {
      "id": "puny-faq-6",
      "question": "¿Realiza normalización IDNA completa?",
      "answer": "Ejecuta codificación/decodificación Punycode RFC 3492 por etiqueta, sin aplicar reglas completas de normalización de registradores."
    },
    {
      "id": "puny-faq-7",
      "question": "¿Cuál es la diferencia entre Punycode y UTF-8?",
      "answer": "UTF-8 codifica cualquier página y ruta URL en bytes; Punycode restringe una etiqueta DNS al alfabeto ASCII permitido."
    },
    {
      "id": "puny-faq-8",
      "question": "¿Punycode es cifrado?",
      "answer": "No. Es una representación reversible pública sin clave ni ocultamiento real."
    },
    {
      "id": "puny-faq-9",
      "question": "¿Por qué no decodifica mi cadena xn--?",
      "answer": "Porque falta algún carácter final o incluye símbolos fuera del alfabeto base-36 tras \"xn--\" según RFC 3492."
    }
  ]
};
