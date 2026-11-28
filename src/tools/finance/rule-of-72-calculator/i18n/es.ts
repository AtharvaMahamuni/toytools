import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "es",
  "slug": "rule-of-72-calculator",
  "name": "Calculadora Regla del 72",
  "seoTitle": "Calculadora de la Regla del 72 Online",
  "description": "Estima cuántos años tarda en duplicarse tu inversión con la Regla del 72 y compáralo al instante con la fórmula exacta en tu navegador.",
  "tagline": "Tiempo para duplicar capital: 72 dividido por la tasa anual.",
  "knowledge": {
    "primaryConcepts": [
      "regla del 72"
    ],
    "realWorldUseCases": [
      "Estimar mentalmente en cuántos años se duplica un ahorro al 8%",
      "Calcular qué rentabilidad anual necesitas para duplicar en 10 años",
      "Medir en cuántos años la inflación reduce a la mitad tu poder de compra",
      "Comparar el atajo 72/r con el cálculo logarítmico exacto"
    ],
    "commonMistakes": [
      "Confiar en el atajo por igual a tasas extremas del 1% o 50%",
      "Dividir por 0,08 en vez de 8 cuando usas porcentajes"
    ]
  },
  "faqs": [
    {
      "id": "r72-faq-1",
      "question": "¿Qué es la Regla del 72?",
      "answer": "Un atajo mental para saber cuándo se duplica una inversión: divide 72 entre la tasa anual (%). Al 8% anual se duplica en unos 72/8 = 9 años."
    },
    {
      "id": "r72-faq-2",
      "question": "¿Qué precisión tiene la Regla del 72?",
      "answer": "Es muy precisa entre el 6% y el 10%. Fuera de ese rango se desvía algo de la fórmula exacta ln(2) / ln(1 + r), que también mostramos aquí."
    },
    {
      "id": "r72-faq-3",
      "question": "¿Por qué funciona dividir por 72?",
      "answer": "Aproxima el logaritmo del interés compuesto y 72 resulta cómodo porque tiene muchos divisores exactos (2, 3, 4, 6, 8, 9, 12)."
    },
    {
      "id": "r72-faq-4",
      "question": "¿Qué tasa necesito para duplicar mi dinero en 10 años?",
      "answer": "Invierte la regla: 72 / 10 = 7,2% anual. Para duplicar en 5 años hace falta alrededor de 14,4% al año."
    },
    {
      "id": "r72-faq-5",
      "question": "¿Sirve la Regla del 72 para la inflación?",
      "answer": "Sí, a la inversa: muestra en cuántos años se reduce a la mitad el poder adquisitivo (al 3% de inflación, 72 / 3 = 24 años)."
    },
    {
      "id": "r72-faq-6",
      "question": "¿Es lo mismo que el interés compuesto?",
      "answer": "No: es un atajo derivado del interés compuesto que solo estima el tiempo de duplicación, sin proyectar aportes periódicos."
    },
    {
      "id": "r72-faq-7",
      "question": "¿Qué tasa de crecimiento conviene asumir?",
      "answer": "Depende del activo; en bolsa global histórica a largo plazo ronda 7%-10% nominal, mientras en efectivo es menor. Usa cifras prudentes."
    }
  ],
  "guide": {
    "title": "Qué es la Regla del 72 y cuándo usarla",
    "description": "Cómo estimar cuándo se duplica un capital, comparación con el logaritmo exacto y aplicación inversa contra inflación."
  },
  "ui": {
    "engine": {
      "fieldRate": "una tasa de crecimiento",
      "errRateZero": "Introduce una tasa superior a cero para estimar el tiempo de duplicación.",
      "heroLabel": "Tiempo para duplicar",
      "heroNoteTpl": "al {rate} anual",
      "cardExact": "Tiempo exacto para duplicar",
      "cardQuad": "Tiempo para cuadruplicar",
      "insRuleTpl": "Al {rate}, el capital se duplica aproximadamente cada {years} con la Regla del 72.",
      "insClose": "La Regla del 72 queda muy cerca del resultado logarítmico exacto a esta tasa.",
      "insFar": "A tasas muy altas o bajas el atajo del 72 es aproximado y se aleja un poco de la cifra exacta.",
      "asmRate": "Tasa de crecimiento",
      "asmCompound": "Capitalización",
      "asmAnnual": "anual",
      "msWithin10": "Se duplica en menos de 10 años",
      "decCompound": "Proyectar el crecimiento real con interés compuesto",
      "decInflation": "Comprobar el efecto de la inflación a ese ritmo",
      "q1": "¿A cuánto crecerá una cantidad concreta?",
      "q2": "¿Supera esta tasa a la inflación?",
      "explanationTpl": "La Regla del 72 divide 72 entre la tasa anual para estimar el tiempo de duplicación. Tasas habituales: {rows}."
    }
  },
  "fields": {
    "rate": {
      "label": "Tasa de crecimiento anual"
    }
  }
};
