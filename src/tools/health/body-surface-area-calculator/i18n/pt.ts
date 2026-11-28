import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora Área de Superfície Corporal",
  "seoTitle": "Superfície Corporal (ASC / BSA) - Mosteller e Du Bois",
  "description": "Compare as fórmulas de superfície corporal (BSA) de Mosteller e Du Bois lado a lado e veja a diferença em m². Não calcula quimioterapia.",
  "tagline": "Mosteller e Du Bois lado a lado com diferença em m².",
  "craft": {
    "solves": "Mosteller e Du Bois podem diferir mais de 0,05 m², e exibir um número sem rótulo oculta qual equação foi usada."
  },
  "citation": {
    "problem": "Use para estimar a superfície corporal pelas equações de Mosteller e Du Bois a partir de altura e peso.",
    "nonGoal": "calcular dose de quimioterapia, índice cardíaco ou dose pediátrica."
  },
  "guide": {
    "title": "Como estimar a superfície corporal (BSA / ASC)",
    "description": "Mosteller e Du Bois em 175 cm e 70 kg, quando diferem em m² e por que o cálculo não gera dose quimioterápica."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "height": {
      "label": "Altura",
      "help": "Centímetros no métrico, polegadas totais no imperial. Não metros."
    },
    "weight": {
      "label": "Peso",
      "help": "Quilogramas no métrico, libras no imperial."
    }
  },
  "ui": {
    "emptyText": "Informe altura e peso.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "seu sistema de unidades",
      "fieldHeight": "sua altura",
      "fieldWeight": "seu peso",
      "errHeightCmTpl": "A altura deve ser ao menos {min} cm. Não use metros: informe centímetros (ex. 180).",
      "errHeightInTpl": "A altura deve ser ao menos {min} in. Informe polegadas totais.",
      "heroLabel": "Superfície corporal (BSA)",
      "heroNote": "Fórmula de Mosteller",
      "cardDubois": "Fórmula de Du Bois",
      "cardSpread": "Diferença entre fórmulas",
      "noteSpread": "Mosteller menos Du Bois",
      "decBmi": "Conferir IMC para a mesma altura e peso",
      "decLeanMass": "Comparar fórmulas de massa magra",
      "decIdealWeight": "Ver peso ideal por altura e sexo",
      "insCompareTpl": "Mosteller resulta em {mosteller} e Du Bois em {dubois}. Mosteller menos Du Bois dá {spread}.",
      "insCaution": "Ambas estimam área corporal apenas com altura e peso. Nenhuma calcula dose de quimioterapia, índice cardíaco ou dose pediátrica.",
      "asmUnits": "Unidades",
      "valMetric": "métrico (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmFormulas": "Fórmulas",
      "valFormulas": "Mosteller 1987 e Du Bois 1916",
      "asmHero": "Principal",
      "q1": "O que é área de superfície corporal?",
      "q2": "Qual é a fórmula de Mosteller?",
      "q3": "Isso calcula dose de quimioterapia?",
      "explanation": "A área de superfície corporal é estimada por Mosteller (1987: raiz de cm x kg / 3600) e Du Bois (1916). Mosteller fica em destaque ao lado de Du Bois e da diferença entre ambas. A página não calcula dosagem de medicamentos."
    }
  },
  "knowledge": {
    "summary": "Estima a área de superfície corporal (BSA) por Mosteller e Du Bois lado a lado com a diferença em metros quadrados.",
    "useCases": [
      "Comparar Mosteller e Du Bois antes de anotar um resultado em m².",
      "Conferir 175 cm e 70 kg onde ambas concordam em ~1,84 m².",
      "Observar a diferença próxima a 0,07 m² em 160 cm e 90 kg."
    ],
    "mistakes": [
      "Digitar altura em metros (1,75) em vez de centímetros (175).",
      "Usar uma fórmula isolada para dosagem de quimioterapia.",
      "Copiar um valor sem o nome da fórmula."
    ]
  },
  "faqs": [
    {
      "id": "body-surface-area-calculator-faq-1",
      "question": "O que é superfície corporal?",
      "answer": "Uma estimativa da área total da pele em metros quadrados a partir de altura e peso. A 175 cm e 70 kg, Mosteller marca 1,84 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-2",
      "question": "Como funciona a fórmula de Mosteller?",
      "answer": "Publicada no NEJM 1987, é a raiz quadrada de (altura em cm x peso em kg / 3600). Fica em destaque ao lado de Du Bois."
    },
    {
      "id": "body-surface-area-calculator-faq-3",
      "question": "Qual a diferença entre Mosteller e Du Bois?",
      "answer": "Du Bois (1916) aplica potências: 0,007184 x cm^0,725 x kg^0,425. A 175 cm e 70 kg diferem apenas 0,003 m²."
    },
    {
      "id": "body-surface-area-calculator-faq-4",
      "question": "Isso calcula dose de quimioterapia?",
      "answer": "Não. Não calcula quimioterapia, índice cardíaco nem dose pediátrica."
    },
    {
      "id": "body-surface-area-calculator-faq-5",
      "question": "Por que as duas fórmulas divergem?",
      "answer": "Foram ajustadas em décadas e amostras diferentes. A 160 cm e 90 kg abrem cerca de 0,07 m² (2,00 contra 1,93)."
    },
    {
      "id": "body-surface-area-calculator-faq-6",
      "question": "E se eu digitar altura em metros?",
      "answer": "Alturas menores que 50 cm (ou 20 pol.) são recusadas com orientação para digitar em centímetros."
    }
  ]
};
