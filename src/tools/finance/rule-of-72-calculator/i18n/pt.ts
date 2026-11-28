import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "rule-of-72-calculator",
  "name": "Calculadora Regra dos 72",
  "seoTitle": "Calculadora da Regra dos 72 Online",
  "description": "Estime em quantos anos seu dinheiro dobra com a Regra dos 72 e compare na hora com a fórmula logarítmica exata no navegador.",
  "tagline": "Tempo para dobrar seu capital: 72 dividido pela taxa anual.",
  "knowledge": {
    "primaryConcepts": [
      "regra dos 72"
    ],
    "realWorldUseCases": [
      "Estimar de cabeça quanto tempo leva para dobrar a 8% ao ano",
      "Calcular a taxa necessária para dobrar um investimento em 10 anos",
      "Estimar em quantos anos a inflação reduz o poder de compra à metade",
      "Comparar o atalho 72/taxa com o resultado exato"
    ],
    "commonMistakes": [
      "Dividir por 0,08 em vez de 8 ao usar 8%",
      "Esperar precisão exata em taxas muito baixas ou altíssimas"
    ]
  },
  "faqs": [
    {
      "id": "r72-faq-1",
      "question": "O que é a Regra dos 72?",
      "answer": "Um atalho mental para estimar em quantos anos um investimento dobra: divide-se 72 pela taxa anual (%). A 8% ao ano dobra em cerca de 9 anos."
    },
    {
      "id": "r72-faq-2",
      "question": "Qual é a precisão da Regra dos 72?",
      "answer": "É muito próxima entre 6% e 10%. Em taxas muito baixas ou altas ela se distancia um pouco da fórmula exata ln(2)/ln(1+r)."
    },
    {
      "id": "r72-faq-3",
      "question": "Por que dividir por 72 funciona?",
      "answer": "Ela aproxima o logaritmo dos juros compostos e 72 é prático por ter muitos divisores exatos (2, 3, 4, 6, 8, 9 e 12)."
    },
    {
      "id": "r72-faq-4",
      "question": "Qual taxa preciso para dobrar em 10 anos?",
      "answer": "Inverta a regra: 72 / 10 = 7,2% ao ano. Para dobrar em 5 anos é necessário cerca de 14,4% ao ano."
    },
    {
      "id": "r72-faq-5",
      "question": "A Regra dos 72 serve para a inflação?",
      "answer": "Sim, no sentido inverso: a 3% de inflação, os preços dobram e o dinheiro perde metade do poder de compra em cerca de 24 anos."
    },
    {
      "id": "r72-faq-6",
      "question": "É a mesma coisa que juros compostos?",
      "answer": "Não, é apenas uma simplificação derivada dos juros compostos que estima somente o tempo de dobra sem aportes mensais."
    },
    {
      "id": "r72-faq-7",
      "question": "Que taxa de retorno devo assumir?",
      "answer": "Depende do investimento: bolsas globais historicamente renderam cerca de 7% a 10% nominais ao ano no longo prazo. Seja conservador."
    }
  ],
  "guide": {
    "title": "O que é a Regra dos 72?",
    "description": "Entenda o atalho para dobrar investimentos, quando a aproximação é fiel e o efeito inverso na inflação."
  },
  "ui": {
    "engine": {
      "fieldRate": "uma taxa de crescimento",
      "errRateZero": "Informe uma taxa maior que zero para estimar o tempo de dobra.",
      "heroLabel": "Tempo para dobrar",
      "heroNoteTpl": "a {rate} ao ano",
      "cardExact": "Tempo exato para dobrar",
      "cardQuad": "Tempo para quadruplicar",
      "insRuleTpl": "A {rate}, o dinheiro dobra aproximadamente a cada {years} pela Regra dos 72.",
      "insClose": "A Regra dos 72 fica muito próxima da resposta exata nesta taxa.",
      "insFar": "A Regra dos 72 é um atalho aproximado; em taxas muito altas ou baixas o valor exato difere mais.",
      "asmRate": "Taxa anual",
      "asmCompound": "Capitalização",
      "asmAnnual": "anual",
      "msWithin10": "Dobra em até 10 anos",
      "decCompound": "Projetar crescimento real de um valor",
      "decInflation": "Conferir a inflação frente a essa taxa",
      "q1": "Quanto um valor específico crescerá no total?",
      "q2": "Essa taxa supera a inflação?",
      "explanationTpl": "A Regra dos 72 divide 72 pela taxa anual para estimar a dobra. Taxas comuns: {rows}."
    }
  },
  "fields": {
    "rate": {
      "label": "Taxa de crescimento anual"
    }
  }
};
