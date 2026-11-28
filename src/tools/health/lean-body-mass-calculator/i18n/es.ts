import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Masa Magra",
  "seoTitle": "Calculadora de Masa Magra - Boer, James y Hume",
  "description": "Estima tu masa corporal magra con las fórmulas de Boer, James y Hume lado a lado, junto a la diferencia en kilos.",
  "tagline": "Boer, James y Hume lado a lado, con la diferencia en kilos.",
  "craft": {
    "solves": "En pesos elevados Boer y Hume difieren en varios kilos, y mostrar un solo número sin etiqueta oculta qué fórmula se copió."
  },
  "citation": {
    "problem": "Úsala para calcular y comparar las estimaciones de masa corporal magra de Boer, James y Hume a partir de altura, peso y sexo.",
    "nonGoal": "convertir una estimación de masa magra en dosis de medicamentos, medir grasa corporal real ni enviar datos a servidores."
  },
  "guide": {
    "title": "Cómo estimar la masa corporal magra",
    "description": "Qué es la masa magra, cómo difieren Boer, James y Hume con 80 kg y 180 cm, y por qué la cifra no es una dosis."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "sex": {
      "label": "Sexo",
      "options": {
        "male": "Hombre",
        "female": "Mujer"
      }
    },
    "weight": {
      "label": "Peso",
      "help": "Kilogramos en métrico, libras en imperial."
    },
    "height": {
      "label": "Altura",
      "help": "Centímetros en métrico, pulgadas totales en imperial. No metros."
    }
  },
  "ui": {
    "emptyText": "Introduce altura, peso y sexo para comparar las estimaciones de masa corporal magra de Boer, James y Hume.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "tu sistema de unidades",
      "fieldSex": "un sexo para las fórmulas",
      "fieldWeight": "tu peso",
      "fieldHeight": "tu altura",
      "errHeightCmTpl": "Tu altura debe medir al menos {min} cm. ¿Metros? Introduce centímetros: 1,8 m es 180.",
      "errHeightInTpl": "Tu altura debe medir al menos {min} in. Introduce pulgadas totales: 71.",
      "heroLabel": "Masa corporal magra",
      "heroNote": "Fórmula de Boer",
      "cardJames": "Fórmula de James",
      "cardHume": "Fórmula de Hume",
      "cardSpread": "Amplitud entre fórmulas",
      "noteRawGap": "diferencia bruta antes del límite",
      "noteMaxMin": "máximo menos mínimo",
      "cardImpliedFat": "Grasa implícita (Boer)",
      "insCompareTpl": "Boer da {boer}, James da {james} y Hume da {hume}. La amplitud entre ellas es de {spread}.",
      "insFatTpl": "La grasa implícita según Boer es del {fat} % del peso corporal. No es una medición clínica de grasa.",
      "insCaution": "Estas fórmulas estiman masa magra por altura, peso y sexo. No son una medición directa ni sirven para dosificar fármacos.",
      "insClampedTpl": "{names} quedó fuera del rango de peso corporal, por lo que la tarjeta acota la cifra. La amplitud de {spread} es la brecha bruta.",
      "wordAnd": "y",
      "decBodyFat": "Estimar porcentaje de grasa corporal con cinta",
      "decIdealWeight": "Consultar peso ideal por altura y sexo",
      "decBmi": "Comprobar IMC con esta altura y peso",
      "asmUnits": "Unidades",
      "valMetric": "métrico (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmSex": "Sexo",
      "valMale": "hombre",
      "valFemale": "mujer",
      "asmFormulas": "Fórmulas",
      "asmHero": "Principal",
      "valHero": "Boer, referencia clínica habitual",
      "q1": "¿Qué es la masa corporal magra?",
      "q2": "¿Por qué discrepan las tres fórmulas?",
      "q3": "¿Sirve esto como dosis médica?",
      "explanation": "La masa corporal magra equivale al peso total menos la grasa. Boer (1984), James (1976) y Hume (1966) la estiman desde altura, peso y sexo. Se muestran juntas para evidenciar su margen de diferencia. La grasa implícita derivada de Boer no sustituye mediciones reales ni sirve como dosis médica."
    }
  },
  "knowledge": {
    "summary": "Estima la masa corporal magra según altura, peso y sexo mostrando Boer 1984, James 1976 y Hume 1966 lado a lado.",
    "useCases": [
      "Comparar Boer, James y Hume antes de anotar una cifra de masa magra.",
      "Estimar qué fracción del peso en báscula corresponde a tejido libre de grasa.",
      "Revisar la discrepancia en kilos entre ecuaciones antes de usar una tabla."
    ],
    "mistakes": [
      "Escribir la altura en metros (1,8) en lugar de centímetros (180).",
      "Usar un solo resultado como dosis clínica sin supervisión.",
      "Leer un único número sin saber qué ecuación lo produjo."
    ]
  },
  "faqs": [
    {
      "id": "lean-body-mass-calculator-faq-1",
      "question": "¿Qué es la masa corporal magra?",
      "answer": "Es tu peso corporal sin masa grasa: músculo, hueso, órganos y agua. Un hombre de 80 kg y 180 cm obtiene unos 61,4 kg con la ecuación de Boer como estimación estadística."
    },
    {
      "id": "lean-body-mass-calculator-faq-2",
      "question": "¿En qué se diferencian Boer, James y Hume?",
      "answer": "Solo en el ajuste matemático sobre distintas muestras. Boer (1984) es lineal y actúa como valor principal; James (1976) usa el cuadrado del peso dividido por altura en centímetros; Hume (1966) arroja 57,8 kg para ese mismo perfil."
    },
    {
      "id": "lean-body-mass-calculator-faq-3",
      "question": "¿Por qué discrepan las tres fórmulas?",
      "answer": "Cada ecuación se ajustó a un grupo poblacional distinto. Para 80 kg y 180 cm abarcan unos 4,9 kg de diferencia; con 120 kg y 170 cm superan los 7,5 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-4",
      "question": "¿Cómo se calcula con el porcentaje de grasa?",
      "answer": "Mediante Masa Magra = peso x (1 - porcentaje de grasa). Con 80 kg y 20 % de grasa son 64 kg. Al no medirse aquí la grasa, se estima solo desde altura y peso."
    },
    {
      "id": "lean-body-mass-calculator-faq-5",
      "question": "¿Qué fórmula conviene usar?",
      "answer": "Boer suele emplearse como referencia estándar manteniendo James y Hume visibles al lado para recordar que son estimaciones y no mediciones directas."
    },
    {
      "id": "lean-body-mass-calculator-faq-6",
      "question": "¿Sirve este cálculo para dosificar fármacos?",
      "answer": "No. Ninguna de estas estimaciones debe usarse como dosis médica. En pesos altos las ecuaciones difieren más de 7 kg y cualquier dosificación requiere criterio clínico."
    },
    {
      "id": "lean-body-mass-calculator-faq-7",
      "question": "¿Por qué James cae en pesos muy elevados?",
      "answer": "James resta un término proporcional al cuadrado de peso entre altura, por lo que a partir de cierto IMC desciende artificialmente. En esos casos conviene mirar Boer y Hume."
    }
  ]
};
