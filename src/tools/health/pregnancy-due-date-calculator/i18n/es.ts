import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "pregnancy-due-date-calculator",
  "name": "Calculadora Fecha de Parto",
  "seoTitle": "Calculadora de Fecha Probable de Parto Online",
  "description": "Calcula tu fecha probable de parto (regla de Naegele ajustada al ciclo), semanas de embarazo y trimestres en privado en tu navegador.",
  "tagline": "Fecha probable de parto, semanas y trimestres desde tu regla.",
  "knowledge": {
    "primaryConcepts": [
      "fecha probable de parto (Naegele)"
    ],
    "realWorldUseCases": [
      "Calcular la fecha probable de parto con ajuste por duración del ciclo",
      "Consultar cuántas semanas y días de embarazo llevas hoy",
      "Ver las fechas de inicio del segundo y tercer trimestre",
      "Estimar fechas gestacionales sin registro ni envíos externos"
    ],
    "commonMistakes": [
      "Mover las semanas de embarazo cuando cambia la duración del ciclo",
      "Priorizar un cálculo de calendario sobre la datación por ecografía"
    ]
  },
  "faqs": [
    {
      "id": "pregnancy-due-date-calculator-faq-1",
      "question": "¿De cuántas semanas estoy embarazada?",
      "answer": "Cuenta los días exactos desde el primer día de la última regla hasta hoy y divide entre 7. Las semanas de embarazo no se mueven aunque cambie la duración del ciclo."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-2",
      "question": "¿Qué es la regla de Naegele?",
      "answer": "Suma 280 días (40 semanas) al primer día de la última regla para un ciclo de 28 días. Contar por días exactos evita errores con años bisiestos y meses de distinta duración."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-3",
      "question": "¿Qué pasa si mi ciclo no es de 28 días?",
      "answer": "Cada día por encima de 28 suma un día a la fecha de parto; cada día por debajo resta uno. El recuento de semanas gestacionales se mantiene ligado a la última regla."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-4",
      "question": "¿Cuándo empiezan los trimestres?",
      "answer": "El segundo trimestre inicia el día 98 (14 semanas) y el tercero el día 196 (28 semanas) desde la última regla, sin desplazarse aunque cambie el ciclo."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-5",
      "question": "¿Cuál es la fecha estimada de concepción?",
      "answer": "Se estima como la duración del ciclo menos 14 días tras la última regla (día 14 en ciclo de 28). No sustituye una prueba médica."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-6",
      "question": "¿Puedo calcular una fecha pasada la fecha probable de parto?",
      "answer": "Sí, verás los días transcurridos pasados de fecha y las semanas totales (ej. 40 semanas y 2 días), siempre que la fecha de cálculo sea posterior a la regla."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-7",
      "question": "¿Sustituye a una consulta prenatal o ecografía?",
      "answer": "No. Es aritmética de calendario; ante discrepancias manda siempre la ecografía de datación y el criterio de tu matrona u obstetra."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-8",
      "question": "¿Se suben o guardan mis fechas de embarazo?",
      "answer": "No. Todos los cálculos permanecen estrictamente en local dentro de tu navegador."
    }
  ],
  "guide": {
    "title": "Cómo la última regla fija la fecha de parto",
    "description": "Cómo la regla de Naegele y la duración del ciclo calculan fecha probable de parto, semanas de gestación y trimestres."
  },
  "ui": {
    "emptyText": "Introduce el primer día de tu última regla.",
    "resultNote": "Estimación solo por fechas. Consulta la datación con tu matrona u obstetra.",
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
      "errLmpAfterRef": "La última regla es posterior a la fecha indicada.",
      "errOver44Weeks": "Han pasado más de 44 semanas desde esa regla. Revisa el año o indica la regla más reciente.",
      "errEnterLabelTpl": "Introduce {label}.",
      "errWholeTpl": "{label} debe ser un entero.",
      "errRangeTpl": "{label} debe estar entre {min} y {max}.",
      "dirLater": "más tarde",
      "dirEarlier": "antes",
      "cycleShiftTpl": "Un ciclo de {cycle} días mueve la fecha probable de parto {days} {dir} que un ciclo de 28 días.",
      "triFirst": "Primero",
      "triFirstLow": "primer",
      "triSecond": "Segundo",
      "triSecondLow": "segundo",
      "triThird": "Tercero",
      "triThirdLow": "tercer",
      "heroLabel": "Fecha probable de parto",
      "cardGestAge": "Semanas de embarazo",
      "cardTrimester": "Trimestre",
      "triValueTpl": "{name}. El segundo inicia el {second} y el tercero el {third}.",
      "triNoteTpl": "Segundo trimestre desde {second}; tercero desde {third}.",
      "cardUntilDue": "Días hasta el parto",
      "cardPastDue": "Días tras la fecha",
      "cardDue": "Cumple fecha",
      "valToday": "Hoy",
      "cardConception": "Concepción estimada",
      "noteConception": "Duración del ciclo menos 14 días tras la última regla.",
      "insDueTpl": "La fecha estimada de parto cae {days} días después del {lmp}. Las semanas siguen contándose desde ese primer día.",
      "asmLmp": "Última regla",
      "asmCycle": "Duración del ciclo",
      "asmCounted": "Fecha de cálculo",
      "asmRule": "Regla de cálculo",
      "ruleValTpl": "{days} días tras la última regla",
      "msSecondTpl": "Segundo trimestre {date}",
      "msThirdTpl": "Tercer trimestre {date}",
      "msDueTpl": "Fecha probable de parto {date}",
      "decDiff": "Contar los días entre dos fechas",
      "decAge": "Calcular edad exacta desde un nacimiento",
      "explanationTpl": "Fecha probable de parto el {due} ({dueDays} días tras {lmp}). A {ref} llevas {gest} ({trimester} trimestre). Segundo trimestre inicia {second} y tercero {third}. Concepción estimada el {conception}. Es aritmética de calendario y no sustituye a una ecografía."
    }
  },
  "fields": {
    "lmp": {
      "label": "Primer día de la última regla"
    },
    "cycle": {
      "label": "Duración del ciclo (días)",
      "help": "28 días es el estándar. Ciclos más largos retrasan la fecha de parto los mismos días."
    },
    "asOf": {
      "label": "Semanas de embarazo el",
      "help": "Déjalo vacío para usar hoy."
    }
  }
};
