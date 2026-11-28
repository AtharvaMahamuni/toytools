import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "emergency-fund-calculator",
  "name": "Calculadora Fondo de Emergencia",
  "seoTitle": "Calculadora de Fondo de Emergencia Online",
  "description": "Calcula tu colchón financiero según gastos mensuales esenciales y mide cuánto te falta para alcanzarlo en tu navegador.",
  "tagline": "Dimensiona tu fondo de emergencia según gastos reales.",
  "knowledge": {
    "primaryConcepts": [
      "fondo de emergencia"
    ],
    "realWorldUseCases": [
      "Definir una reserva de 3 a 6 meses de gastos básicos",
      "Calcular la meta para ingresos variables o autónomos (6 a 12 meses)",
      "Medir tu progreso actual frente al objetivo final",
      "Planificar ahorros sin riesgo de mercado antes de invertir"
    ],
    "commonMistakes": [
      "Calcular sobre el salario bruto en lugar de gastos esenciales mensuales",
      "Invertir el colchón de emergencia en activos volátiles"
    ]
  },
  "faqs": [
    {
      "id": "ef-faq-1",
      "question": "¿Cuánto fondo de emergencia necesito?",
      "answer": "La pauta habitual es de tres a seis meses de gastos esenciales. Multiplica tu gasto mensual por los meses deseados; por ingresos variables conviene ampliar."
    },
    {
      "id": "ef-faq-2",
      "question": "¿Puedo fijar 8 meses de gastos?",
      "answer": "Sí, elige cualquier horizonte entre 1 y 24 meses (por ejemplo 3, 6, 8 o 12 meses) según tu estabilidad laboral y cargas familiares."
    },
    {
      "id": "ef-faq-3",
      "question": "¿Se calcula sobre ingresos o sobre gastos?",
      "answer": "Siempre sobre gastos esenciales (vivienda, comida, suministros, deudas mínimas), porque el fondo cubre gastos obligatorios si fallan los ingresos."
    },
    {
      "id": "ef-faq-4",
      "question": "¿Se suben mis cifras financieras a algún sitio?",
      "answer": "No. Todo el cálculo se ejecuta localmente en tu navegador y tus datos nunca salen de tu dispositivo."
    },
    {
      "id": "ef-faq-5",
      "question": "¿Cuántos meses conviene cubrir?",
      "answer": "Tres meses suele bastar con empleo estable y sin cargas; seis es el estándar común y autónomos o familias con un sueldo suelen apuntar a nueve o doce."
    },
    {
      "id": "ef-faq-6",
      "question": "¿Dónde guardar el fondo de emergencia?",
      "answer": "En un instrumento seguro y líquido de acceso inmediato, como una cuenta remunerada a la vista o monetario sin riesgo de caída."
    },
    {
      "id": "ef-faq-7",
      "question": "¿Qué gastos cuentan para este cálculo?",
      "answer": "Alquiler o hipoteca, suministros, alimentación básica, transporte, seguros y cuotas mínimas; puedes omitir ocio discrecional."
    },
    {
      "id": "ef-faq-8",
      "question": "¿Cómo voy construyendo el fondo paso a paso?",
      "answer": "Automatiza un aporte mensual fijo hasta completar la meta; puedes usar la calculadora de meta de ahorro para estimar la cuota mensual."
    },
    {
      "id": "ef-faq-9",
      "question": "¿Conviene invertir el fondo de emergencia en bolsa?",
      "answer": "En general no, porque podrías necesitar retirarlo justo tras una caída bursátil; invierte únicamente el excedente una vez cubierto el colchón."
    }
  ],
  "guide": {
    "title": "Cuánto fondo de emergencia necesitas",
    "description": "Cómo calcular tu colchón financiero por gastos mensuales, dónde guardarlo y cuándo pasar a invertir."
  },
  "ui": {
    "scenarios": {
      "Student": "Estudiante",
      "Family": "Familia",
      "Freelancer": "Autónomo"
    },
    "engine": {
      "fieldExpenses": "tus gastos mensuales",
      "fieldMonths": "el número de meses",
      "fieldSaved": "tu ahorro actual",
      "heroLabel": "Fondo recomendado",
      "heroNoteTpl": "{months} meses de gastos",
      "cardProgress": "Progreso",
      "cardRemaining": "Pendiente por ahorrar",
      "cardSaved": "Ahorrado hasta ahora",
      "partSaved": "Ahorrado",
      "partRemaining": "Pendiente",
      "insComplete": "Tu fondo de emergencia ya está completo. Tienes un sólido respaldo financiero.",
      "insProgressTpl": "Llevas un {pct} completado, con {remaining} pendientes para alcanzar la meta.",
      "insGuideline": "Una regla común es cubrir entre tres y seis meses de gastos, o más si tus ingresos son variables.",
      "msComplete": "Fondo de emergencia completo",
      "msHalf": "A mitad de camino",
      "asmExpenses": "Gastos mensuales",
      "asmCover": "Cobertura objetivo",
      "coverTpl": "{months} meses",
      "decSavingsGoal": "Calcula el ahorro mensual para cubrir la diferencia",
      "decCompound": "Haz crecer el excedente con interés compuesto",
      "q1": "¿Cuánto ahorrar al mes para completarlo?",
      "q2": "¿Dónde guardar mi fondo de emergencia?",
      "vizTitle": "Progreso del fondo de emergencia",
      "explanationMetTpl": "Con {expenses} de gastos al mes, un colchón de {months} meses equivale a {recommended}. Ya has alcanzado esa cifra.",
      "explanationTpl": "Con {expenses} al mes, un colchón de {months} meses suma {recommended}. Llevas {saved} ahorrados y te faltan {remaining}."
    }
  },
  "fields": {
    "expenses": {
      "label": "Gastos mensuales esenciales"
    },
    "months": {
      "label": "Meses de cobertura"
    },
    "saved": {
      "label": "Ahorro actual de emergencia"
    }
  }
};
