import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Codificador y Decodificador ROT13",
  "seoTitle": "Codificador y Decodificador ROT13 Online",
  "description": "Codifica o decodifica texto con ROT13 (cifrado César de 13 posiciones) al instante en tu navegador. No es cifrado seguro.",
  "tagline": "ROT13 al instante: una sola pasada codifica y decodifica.",
  "craft": {
    "solves": "Muchas personas buscan un decodificador aparte sin notar que ROT13 es simétrico y aplicarlo dos veces devuelve el texto original."
  },
  "guide": {
    "title": "Qué es ROT13 y cómo funciona",
    "description": "ROT13 rota cada letra latina 13 posiciones y actúa como su propia inversa. Ideal para spoilers, no para secretos."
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
    "displayName": "ROT13",
    "placeholder": "Escribe o pega texto; ROT13 funciona igual en ambos sentidos.",
    "craftNote": "ROT13 es simétrico: aplicar la rotación dos veces devuelve exactamente el texto original.",
    "insight": "ROT13 desplaza cada letra latina 13 lugares en el alfabeto (A pasa a N y N a A). Como 13 es la mitad de 26, aplicarlo dos veces restaura el texto; sirve para ocultar spoilers, no para seguridad.",
    "technical": [
      {
        "term": "Cifrado",
        "detail": "Desplazamiento César de 13 sobre A-Z y a-z"
      },
      {
        "term": "Autoinverso",
        "detail": "aplicar(aplicar(x)) = x en ambas direcciones"
      },
      {
        "term": "Intactos",
        "detail": "Números, signos, espacios y alfabetos no latinos"
      },
      {
        "term": "Seguridad",
        "detail": "Ninguna: ofuscación simple, nunca cifrado real"
      }
    ],
    "engine": {
      "detText": "Texto",
      "metaRotated": "Letras rotadas",
      "metaUnchanged": "Caracteres sin cambios",
      "metaLength": "Longitud",
      "metaBytes": "Bytes UTF-8"
    }
  },
  "knowledge": {
    "summary": "Rota letras latinas 13 posiciones para codificar o decodificar ROT13 en una sola pasada en el navegador.",
    "useCases": [
      "Descifrar spoilers o pistas publicadas en foros.",
      "Ocultar respuestas de acertijos y pistas de geocaching.",
      "Esconder soluciones de cuestionarios bajo la pregunta.",
      "Practicar cifrados de sustitución en programación."
    ],
    "mistakes": [
      "Usar ROT13 para proteger contraseñas o secretos reales.",
      "Esperar que números, tildes o símbolos también cambien."
    ]
  },
  "faqs": [
    {
      "id": "rot13-faq-1",
      "question": "¿Qué es ROT13?",
      "answer": "Un cifrado de sustitución que rota cada letra latina 13 lugares: A pasa a N y Z regresa después de M. Conserva mayúsculas y deja intactos dígitos y signos."
    },
    {
      "id": "rot13-faq-2",
      "question": "¿Por qué codificar y decodificar es lo mismo?",
      "answer": "El alfabeto inglés tiene 26 letras y 13 es exactamente la mitad. Rotar 13 dos veces suma 26 y regresa al punto de partida."
    },
    {
      "id": "rot13-faq-3",
      "question": "¿ROT13 es cifrado seguro?",
      "answer": "No. No tiene clave secreta y cualquiera puede revertirlo al instante. Sirve solo para ocultar spoilers o pistas a simple vista."
    },
    {
      "id": "rot13-faq-4",
      "question": "¿Se envía mi texto a algún servidor?",
      "answer": "No. Toda la rotación se ejecuta localmente en tu navegador con JavaScript."
    },
    {
      "id": "rot13-faq-5",
      "question": "¿Para qué se usa realmente ROT13?",
      "answer": "Para ocultar spoilers en foros, pistas de acertijos, remates de chistes, respuestas de exámenes y ejercicios de programación."
    },
    {
      "id": "rot13-faq-6",
      "question": "¿Qué ocurre con números, signos y otros alfabetos?",
      "answer": "Pasan intactos: ROT13 solo afecta a las 26 letras ASCII A-Z y a-z."
    },
    {
      "id": "rot13-faq-7",
      "question": "¿Qué relación tiene con el cifrado César?",
      "answer": "Es un cifrado César con desplazamiento fijo de 13, el único autoinverso dentro del alfabeto de 26 letras."
    }
  ]
};
