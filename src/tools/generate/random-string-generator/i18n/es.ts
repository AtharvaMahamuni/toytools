import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "random-string-generator",
  "name": "Generador de Cadenas Aleatorias",
  "seoTitle": "Generador de Cadenas y Tokens Aleatorios Online",
  "description": "Genera cadenas aleatorias, tokens API y nonces con alfabeto personalizado y cálculo de entropía usando Web Crypto en tu navegador.",
  "tagline": "Tokens y cadenas criptográficas con alfabeto propio en local.",
  "knowledge": {
    "primaryConcepts": [
      "cadenas aleatorias y entropía"
    ],
    "realWorldUseCases": [
      "Generar tokens de sesión, claves API y nonces de un solo uso",
      "Limitar el alfabeto a hexadecimal o solo minúsculas y números",
      "Verificar si la entropía supera los 128 bits recomendados",
      "Crear sufijos aleatorios cortos para URLs o nombres de archivo"
    ],
    "commonMistakes": [
      "Usar cadenas demasiado cortas con menos de 128 bits para secretos",
      "Incluir símbolos que luego rechazan cabeceras URL o configuraciones"
    ]
  },
  "faqs": [
    {
      "id": "random-string-generator-faq-1",
      "question": "¿Qué es un generador de cadenas aleatorias?",
      "answer": "Crea una secuencia de caracteres al azar con la longitud y el alfabeto que elijas para claves API, tokens, nonces o identificadores."
    },
    {
      "id": "random-string-generator-faq-2",
      "question": "¿Diferencia frente al generador de contraseñas?",
      "answer": "Este está pensado para valores de máquina (tokens, alfabeto libre), mientras que el de contraseñas añade opciones pensadas para personas."
    },
    {
      "id": "random-string-generator-faq-3",
      "question": "¿Puedo indicar un juego de caracteres propio?",
      "answer": "Sí: escribe tu alfabeto en el campo personalizado (por ejemplo ABCDEF0123456789) y sustituirá a las casillas superiores."
    },
    {
      "id": "random-string-generator-faq-4",
      "question": "¿Se sube o guarda algún valor generado?",
      "answer": "No. Todo se genera en tu navegador mediante JavaScript local sin cuentas ni registros en servidor."
    },
    {
      "id": "random-string-generator-faq-5",
      "question": "¿Cómo se utiliza?",
      "answer": "Elige longitud y conjuntos (mayúsculas, minúsculas, números o símbolos) o define un alfabeto personalizado; la cadena y su entropía se actualizan al instante."
    },
    {
      "id": "random-string-generator-faq-6",
      "question": "¿Es seguro para claves API y tokens?",
      "answer": "Sí. Cada carácter proviene de Web Crypto API sin sesgos y el indicador de entropía te confirma el nivel de seguridad."
    },
    {
      "id": "random-string-generator-faq-7",
      "question": "¿Funciona sin conexión a internet?",
      "answer": "Sí. Una vez cargada la página funciona completamente sin conexión."
    },
    {
      "id": "random-string-generator-faq-8",
      "question": "¿Qué longitud debe tener un token?",
      "answer": "Para tokens de seguridad apunta a al menos 128 bits de entropía (unos 22 caracteres alfanuméricos o menos si incluyes símbolos)."
    },
    {
      "id": "random-string-generator-faq-9",
      "question": "¿Qué es la entropía y por qué importa?",
      "answer": "Mide en bits la dificultad de adivinar la cadena: longitud multiplicada por log2 del tamaño del alfabeto."
    },
    {
      "id": "random-string-generator-faq-10",
      "question": "¿Son realmente aleatorias las cadenas?",
      "answer": "Usan window.crypto.getRandomValues con muestreo por rechazo sin sesgos, apto para uso criptográfico."
    },
    {
      "id": "random-string-generator-faq-11",
      "question": "¿Puedo generar cadenas hexadecimales?",
      "answer": "Sí, escribe 0123456789abcdef (o en mayúsculas) en el campo personalizado."
    },
    {
      "id": "random-string-generator-faq-12",
      "question": "¿Puedo excluir símbolos?",
      "answer": "Sí, desactiva la opción de símbolos para obtener únicamente letras y dígitos seguros en URLs y cabeceras."
    },
    {
      "id": "random-string-generator-faq-13",
      "question": "¿Qué es un nonce?",
      "answer": "Un valor utilizado una sola vez para impedir ataques de repetición; no reutilices nunca el mismo nonce."
    },
    {
      "id": "random-string-generator-faq-14",
      "question": "¿Pueden coincidir dos cadenas generadas?",
      "answer": "Con 24 caracteres alfanuméricos hay más de 10^42 combinaciones, por lo que una colisión resulta prácticamente imposible."
    },
    {
      "id": "random-string-generator-faq-15",
      "question": "¿Sirve para slugs o nombres de archivo aleatorios?",
      "answer": "Sí, activa minúsculas y números con 8 a 12 caracteres; si necesitas unicidad universal estandarizada elige UUID."
    },
    {
      "id": "random-string-generator-faq-16",
      "question": "¿Por qué un sistema rechazó mi cadena?",
      "answer": "Normalmente por un símbolo no permitido o por superar su longitud máxima; apaga símbolos o usa un alfabeto a medida."
    },
    {
      "id": "random-string-generator-faq-17",
      "question": "¿Cuál es la longitud máxima?",
      "answer": "Hasta 256 caracteres por generación, más que suficiente para cualquier token o clave."
    },
    {
      "id": "random-string-generator-faq-18",
      "question": "¿Sirve una cadena aleatoria como contraseña?",
      "answer": "Sí, si tiene longitud suficiente y la guardas en un gestor de contraseñas."
    },
    {
      "id": "random-string-generator-faq-19",
      "question": "¿La herramienta recuerda las cadenas generadas?",
      "answer": "No: solo guarda tus opciones de configuración locales, jamás ningún valor generado."
    },
    {
      "id": "random-string-generator-faq-20",
      "question": "¿En qué navegadores funciona?",
      "answer": "En todos los navegadores modernos de escritorio y móvil compatibles con Web Crypto API."
    },
    {
      "id": "random-string-generator-faq-21",
      "question": "¿Puedo copiar la cadena en un clic?",
      "answer": "Sí, con el botón Copiar pasa directo al portapapeles."
    },
    {
      "id": "random-string-generator-faq-22",
      "question": "¿Cuándo usar cadena aleatoria frente a UUID?",
      "answer": "Usa cadena aleatoria cuando quieras controlar longitud y caracteres; usa UUID cuando necesites el formato estándar de 128 bits con guiones."
    }
  ],
  "guide": {
    "title": "Cómo generar una cadena aleatoria",
    "description": "Usos de tokens y nonces aleatorios, cómo calcular entropía en bits con tu alfabeto y seguridad Web Crypto."
  },
  "ui": {
    "emptyText": "Configura la longitud y los conjuntos de caracteres para generar.",
    "engine": {
      "errNoSet": "Activa al menos un conjunto o escribe un alfabeto personalizado.",
      "metaEntropy": "Entropía",
      "metaLength": "Longitud",
      "metaPool": "Alfabeto",
      "bitsTpl": "{bits} bits",
      "charsTpl": "{n} caract.",
      "strength": {
        "veryWeak": "Muy débil",
        "weak": "Débil",
        "fair": "Aceptable",
        "strong": "Fuerte",
        "veryStrong": "Muy fuerte"
      }
    }
  },
  "fields": {
    "length": {
      "label": "Longitud",
      "help": "Número de caracteres."
    },
    "uppercase": {
      "label": "Mayúsculas (A-Z)",
      "group": "Conjuntos de caracteres"
    },
    "lowercase": {
      "label": "Minúsculas (a-z)",
      "group": "Conjuntos de caracteres"
    },
    "numbers": {
      "label": "Números (0-9)",
      "group": "Conjuntos de caracteres"
    },
    "symbols": {
      "label": "Símbolos (!@#$)",
      "group": "Conjuntos de caracteres"
    },
    "custom": {
      "label": "Alfabeto personalizado (anula los anteriores)",
      "placeholder": "ej. ABCDEF0123456789"
    }
  }
};
