import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "dice-roller",
  "name": "Rolador de Dados Online",
  "seoTitle": "Rolar Dados Online (d20, 2d6, 4d8+3) Grátis",
  "description": "Role dados virtuais por notação RPG (2d6, d20, 4d6+2) no navegador e veja cada dado, a soma e a chance exata da jogada.",
  "tagline": "Notação de dados com probabilidade exata em cada rolagem.",
  "knowledge": {
    "primaryConcepts": [
      "notação de dados (XdY+Z)"
    ],
    "realWorldUseCases": [
      "Rolar d20, 2d6 ou 4d6+2 em RPGs de mesa e jogos",
      "Calcular na hora a chance exata de bater um alvo na jogada",
      "Comparar distribuição uniforme (1d12) contra curva central (2d6)",
      "Fazer até 20 rolagens de até 100 dados cada em um clique"
    ],
    "commonMistakes": [
      "Supor que 2d6 e 1d12 se comportam igual nos valores extremos",
      "Achar que vários resultados baixos garantem um valor alto depois"
    ]
  },
  "faqs": [
    {
      "id": "dice-faq-1",
      "question": "O que significa 4d6+2?",
      "answer": "Rola quatro dados de 6 lados, soma todos e adiciona 2 uma única vez ao resultado (de 6 a 26). \"d20\" sozinho significa 1 dado de 20 lados."
    },
    {
      "id": "dice-faq-2",
      "question": "Um rolador de dados online é aleatório mesmo?",
      "answer": "Sim: usa a fonte criptográfica segura do navegador sem atalhos viciados e informa a chance exata da jogada logo abaixo."
    },
    {
      "id": "dice-faq-3",
      "question": "Qual a chance de tirar 15 ou mais em 2d6+3?",
      "answer": "Cerca de 17% (6 resultados em 36), porque 2d6 concentra muito as somas no meio em volta de 7."
    },
    {
      "id": "dice-faq-4",
      "question": "Por que 2d6 e 1d12 são tão diferentes?",
      "answer": "1d12 dá a mesma chance (1 em 12) para todos os números; já em 2d6 há seis formas de tirar 7 contra apenas uma de tirar 12."
    },
    {
      "id": "dice-faq-5",
      "question": "Tirei valores baixos seis vezes; agora vem um alto?",
      "answer": "Não. Dados não guardam memória das rolagens anteriores; cada jogada recomeça com a mesma distribuição."
    },
    {
      "id": "dice-faq-6",
      "question": "Quantos dados posso rolar juntos?",
      "answer": "Até 100 dados de 1000 lados em até 20 rolagens seguidas. O cálculo exato de chance aparece para pools de até 20 dados e 100 lados."
    }
  ],
  "guide": {
    "title": "Notação de dados e probabilidade real da jogada",
    "description": "Entenda notações como 4d6+2, a diferença prática entre 2d6 e 1d12 e as chances exatas de sucesso."
  },
  "ui": {
    "engine": {
      "errNotationTpl": "Não entendi como dado. Tente 2d6, d20 ou 4d8+3 (até {maxDice} dados de {maxSides} lados).",
      "metaPool": "Dados",
      "metaRange": "Faixa",
      "rangeTpl": "{min} a {max}",
      "metaAverage": "Média",
      "metaSum": "Soma total",
      "noteSingleTpl": "{best} em {label}. Uma rolagem chega a {best} ou mais {share}% das vezes.",
      "noteBestTpl": "Melhor de {rolls}: {best}. Um único {label} atinge isso ou mais {share}% das vezes."
    }
  },
  "fields": {
    "notation": {
      "label": "Dados",
      "help": "Notação padrão: d20, 3d8, 4d6+2, 2d10-1."
    },
    "rolls": {
      "label": "Quantas rolagens"
    },
    "breakdown": {
      "label": "Mostrar cada dado"
    }
  }
};
