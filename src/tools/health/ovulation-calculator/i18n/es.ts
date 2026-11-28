import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "ovulation-calculator",
  "name": "Calculadora de Ovulación",
  "seoTitle": "Calculadora de Ovulación y Días Fértiles Online",
  "description": "Estima tu fecha de ovulación, ventana fértil y próximo periodo desde la última regla y duración del ciclo en tu navegador.",
  "tagline": "Estima ovulación, días fértiles y próximo periodo en privado.",
  "knowledge": {
    "primaryConcepts": [
      "ovulación y ventana fértil"
    ],
    "realWorldUseCases": [
      "Estimar días fértiles según duración real del ciclo y fase lútea",
      "Ver cómo cambia la fecha esperada del próximo periodo",
      "Comprobar si la fecha actual cae antes, dentro o después de la ventana",
      "Calcular fechas íntimas sin subir datos médicos"
    ],
    "commonMistakes": [
      "Asumir que todo ciclo ovula siempre en el día 14 sin contar la fase lútea",
      "Confiar en un calendario estimado como método anticonceptivo"
    ]
  },
  "faqs": [
    {
      "id": "ovulation-calculator-faq-1",
      "question": "¿Cuándo ocurre la ovulación?",
      "answer": "Se estima restando la fase lútea a la duración del ciclo desde el primer día de la última regla (ej. ciclo 28 - fase lútea 14 = día 14)."
    },
    {
      "id": "ovulation-calculator-faq-2",
      "question": "¿Qué es la ventana fértil?",
      "answer": "Son los cinco días anteriores a la ovulación más el propio día de la ovulación (6 días en total)."
    },
    {
      "id": "ovulation-calculator-faq-3",
      "question": "¿Qué pasa si mi fase lútea no es de 14 días?",
      "answer": "Cada día menor a 14 mueve la ovulación un día más tarde; cada día mayor la adelanta un día. El próximo periodo no cambia con la fase lútea."
    },
    {
      "id": "ovulation-calculator-faq-4",
      "question": "¿Cuándo empieza la próxima regla?",
      "answer": "Una duración completa de ciclo después de la última regla; la fase lútea mueve la ovulación dentro del ciclo pero no la fecha final."
    },
    {
      "id": "ovulation-calculator-faq-5",
      "question": "¿La fecha de ovulación equivale al día de concepción?",
      "answer": "Es una estimación calendaria próxima al momento más probable dentro de la ventana fértil, no una prueba diagnóstica."
    },
    {
      "id": "ovulation-calculator-faq-6",
      "question": "¿Puedo calcular respecto a una fecha ya pasada?",
      "answer": "Sí, usando el campo \"Calcular en\": verás cuántos días faltan o pasaron respecto a la ventana, siempre que la fecha sea posterior a la última regla."
    },
    {
      "id": "ovulation-calculator-faq-7",
      "question": "¿Sustituye a un test de ovulación o consejo médico?",
      "answer": "No. Es un cálculo de calendario, no es anticonceptivo ni lee hormonas; ante ciclos irregulares o SOP consulta con ginecología o usa test."
    },
    {
      "id": "ovulation-calculator-faq-8",
      "question": "¿Se guardan o suben mis fechas menstruales?",
      "answer": "No. Todo el cálculo se ejecuta localmente en tu navegador sin enviarse a ningún servidor."
    }
  ],
  "guide": {
    "title": "Cómo la fase lútea fija la ovulación",
    "description": "Cómo la duración del ciclo y la fase lútea determinan la fecha de ovulación, días fértiles y próxima regla."
  },
  "ui": {
    "emptyText": "Introduce el primer día de tu última regla.",
    "resultNote": "Estimación de calendario, no anticonceptivo. El ciclo varía; consulta con un profesional de salud.",
    "engine": {
      "months": [
        "enero",
        "febrero",
        "marzo",
        "abril",
        "mayo",
        "junio",
        "julio",
        "agosto",
        "septiembre",
        "octubre",
        "noviembre",
        "diciembre"
      ],
      "weekdays": [
        "domingo",
        "lunes",
        "martes",
        "miércoles",
        "jueves",
        "viernes",
        "sábado"
      ],
      "dateTpl": "{d} de {m} de {y}",
      "listSep": ", ",
      "wordAnd": "y",
      "units": {
        "day": [
          "día",
          "días"
        ],
        "week": [
          "semana",
          "semanas"
        ],
        "cycle": [
          "ciclo",
          "ciclos"
        ]
      },
      "errEnterCalcTpl": "Introduce {label} para calcular.",
      "errInvalidDateTpl": "{label} no es una fecha válida.",
      "fieldLmp": "el primer día de la última regla",
      "fieldAsOf": "la fecha de referencia",
      "fieldCycle": "la duración del ciclo",
      "fieldLuteal": "la fase lútea",
      "errLmpAfterRef": "La última regla es posterior a la fecha de referencia. Revisa las fechas.",
      "errOverYear": "Esa última regla es de hace más de un año. Introduce la fecha más reciente.",
      "errEnterLabelTpl": "Introduce {label}.",
      "errWholeTpl": "{label} debe ser un número entero.",
      "errRangeTpl": "{label} debe estar entre {min} y {max}.",
      "dirLater": "más tarde",
      "dirEarlier": "antes",
      "lutealShiftTpl": "Una fase lútea de {luteal} días mueve la ovulación {days} {dir} que una de 14 días.",
      "statusThisDate": "En esta fecha",
      "statusInsideWindow": "Dentro de la ventana fértil",
      "statusBeforeWindow": "Antes de la ventana",
      "statusAfterWindow": "Después de la ventana",
      "heroLabel": "Fecha estimada de ovulación",
      "rangeTpl": "{start} a {end}",
      "cardFertileWindow": "Ventana fértil",
      "noteFertile": "Cinco días antes de la ovulación hasta el día de la ovulación.",
      "cardNextPeriod": "Próxima regla",
      "noteNextRolled": "Un ciclo tras el inicio proyectado. La fase lútea no la desplaza.",
      "noteNextDirect": "Un ciclo tras la última regla. La fase lútea no la desplaza.",
      "caveat": "Estimación de calendario, no anticonceptivo ni fiable para evitar embarazos. La ovulación varía en cada ciclo.",
      "insRolledTpl": "La fecha ingresada fue hace {since}, así que se proyectaron {rolled} adelante al inicio del {start}.",
      "insSummaryTpl": "La ovulación cae {offset} días tras el {start}. Ventana fértil del {windowStart} al {ovulation}. Próxima regla el {next}.",
      "asmLmp": "Última regla",
      "asmProjected": "Inicio proyectado",
      "asmCycle": "Duración del ciclo",
      "asmLuteal": "Fase lútea",
      "asmCounted": "Fecha de cálculo",
      "msWindowTpl": "Ventana fértil {date}",
      "msOvulationTpl": "Ovulación {date}",
      "msNextTpl": "Próxima regla {date}",
      "decDue": "Calcular fecha probable de parto desde la misma regla",
      "decDiff": "Contar los días exactos entre dos fechas",
      "explanationTpl": "Ovulación estimada el {ovulation} ({offset} días tras {start}) con ciclo de {cycle} días y fase lútea de {luteal}. Ventana del {windowStart} al {ovulation}; siguiente regla el {next}. {caveat}"
    }
  },
  "fields": {
    "lmp": {
      "label": "Primer día de la última regla"
    },
    "cycle": {
      "label": "Duración del ciclo (días)",
      "help": "Días desde el inicio de una regla hasta la siguiente."
    },
    "luteal": {
      "label": "Fase lútea (días)",
      "help": "Lo habitual son 14 días. Si es más corta, la ovulación se retrasa los mismos días."
    },
    "asOf": {
      "label": "Calcular en fecha",
      "help": "Déjalo vacío para usar hoy."
    }
  }
};
