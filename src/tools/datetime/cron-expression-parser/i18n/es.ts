import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "cron-expression-parser",
  "name": "Analizador de Expresiones Cron",
  "seoTitle": "Analizador Cron y Próximas Ejecuciones Online",
  "description": "Traduce cualquier expresión cron de 5 campos a lenguaje claro, consulta frecuencia diaria y próximas 5 ejecuciones UTC en tu navegador.",
  "tagline": "Explica expresiones cron y calcula las próximas ejecuciones UTC.",
  "knowledge": {
    "primaryConcepts": [
      "expresión cron (crontab)"
    ],
    "realWorldUseCases": [
      "Traducir expresiones crontab de 5 campos antes de desplegar un job",
      "Comprobar las próximas 5 fechas exactas de ejecución en UTC",
      "Entender la regla OR cuando se combinan día del mes y día de la semana",
      "Validar rangos, listas y pasos (*/15, 1-5, etc.) sin conectar a servidor"
    ],
    "commonMistakes": [
      "Pegar sintaxis cron de 6 campos con segundos esperando que la lea",
      "Olvidar que restringir día de mes y día de semana a la vez actúa como O lógico"
    ]
  },
  "faqs": [
    {
      "id": "cron-expression-parser-faq-1",
      "question": "¿Qué significa esta expresión cron?",
      "answer": "Analiza los 5 campos (minuto, hora, día del mes, mes y día de la semana) admitiendo asteriscos, rangos, listas, pasos y nombres en inglés (ej. */15 * * * * = cada 15 minutos)."
    },
    {
      "id": "cron-expression-parser-faq-2",
      "question": "¿Cuándo volverá a ejecutarse la tarea cron?",
      "answer": "Calcula y muestra las próximas 5 horas exactas en UTC avanzando minuto a minuto. Si no coincide en cuatro años lo avisa explícitamente."
    },
    {
      "id": "cron-expression-parser-faq-3",
      "question": "¿Cuáles son los cinco campos del cron?",
      "answer": "En orden: minuto (0-59), hora (0-23), día del mes (1-31), mes (1-12) y día de la semana (0-6, aceptando 0 y 7 como domingo). No lee variantes de 6 campos con segundos."
    },
    {
      "id": "cron-expression-parser-faq-4",
      "question": "¿Cómo funcionan los pasos y rangos?",
      "answer": "Un rango 1-5 cubre del 1 al 5; un paso */15 dispara cada 15 valores desde el mínimo (0, 15, 30, 45); las comas unen listas concretas como 0,30."
    },
    {
      "id": "cron-expression-parser-faq-5",
      "question": "¿Por qué mi cron corre días inesperados al combinar día de mes y semana?",
      "answer": "En cron clásico, si ambos campos están restringidos, se ejecuta cuando cumple CUALQUIERA de los dos (O lógico), no solo cuando coinciden ambos."
    }
  ],
  "guide": {
    "title": "Cómo leer una expresión cron",
    "description": "Guía de los 5 campos de crontab, asteriscos, rangos, pasos */n y por qué día de mes y semana siguen lógica OR."
  },
  "ui": {
    "emptyText": "Introduce una expresión cron como */15 * * * * para ver cuándo corre.",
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
      "cronFieldNames": [
        "minuto",
        "hora",
        "día del mes",
        "mes",
        "día de la semana"
      ],
      "errEmpty": "Introduce una expresión cron.",
      "errFieldsTpl": "Una expresión cron tiene 5 campos; esta tiene {n}.",
      "errFieldTpl": "El campo «{field}» no es válido.",
      "errEnterExpr": "Introduce una expresión cron para analizar.",
      "cronEveryMinute": "Cada minuto",
      "cronEveryMinStepTpl": "Cada {step} minutos",
      "cronEveryMinHourTpl": "Cada minuto durante las {hh}:00",
      "cronEveryHourStepTpl": "Cada {step} horas en el minuto {m}",
      "cronAtMinEveryHourTpl": "En el minuto {m} de cada hora",
      "cronAtTimeTpl": "A las {hh}:{mm}",
      "cronAtMinsPastTpl": "En los minutos {mins} pasadas las {hh}:00",
      "cronAtMinHourTpl": "En el minuto {mins} de la hora {hours}",
      "cronOnDowTpl": "en {list}",
      "cronOnDomTpl": "el día {list} del mes",
      "cronInMonthTpl": "en {list}",
      "heroLabel": "Programación",
      "notePerDayTpl": "{n} ejecuciones al día",
      "noteVaries": "La frecuencia varía según el día",
      "cardPerDay": "Ejecuciones / día",
      "valVaries": "Variable",
      "noteRestricted": "Día de semana o mes restringido",
      "noteUnrestricted": "En días sin restricción",
      "cardNextRun": "Próxima ejecución",
      "valNone4y": "Ninguna en 4 años",
      "cardAfterThat": "Siguiente",
      "cardMinHours": "Minutos / horas",
      "noteDistinct": "Valores distintos coincidentes",
      "insPlainTpl": "Interpretación: {desc}.",
      "insNextTpl": "La próxima ejecución es {time}.",
      "insNoRun": "No hay ninguna ejecución programada dentro de los próximos cuatro años.",
      "insBothDays": "Tanto el día del mes como el día de la semana están restringidos: correrá cuando se cumpla cualquiera de los dos.",
      "insUtc": "Todas las horas se muestran en UTC.",
      "msOnceDay": "Se ejecuta al menos una vez al día",
      "msMoreHourly": "Se ejecuta más de una vez por hora",
      "decTimezone": "Convertir una hora de ejecución a otra zona horaria",
      "decUnix": "Pasar una ejecución a marca Unix",
      "q1": "¿Cuándo se ejecuta a continuación?",
      "q2": "¿Cuántas veces al día corre?",
      "runsBlockTpl": "Próximas ejecuciones (UTC):\n{list}",
      "noRunsBlock": "No se hallaron ejecuciones en los próximos cuatro años.",
      "explanationTpl": "La expresión \"{expr}\" significa: {desc}. {runs}",
      "asmUtc": "Las ejecuciones se calculan en UTC."
    }
  },
  "fields": {
    "expression": {
      "label": "Expresión cron",
      "help": "Cinco campos: minuto hora día-mes mes día-semana."
    }
  }
};
