import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "remove-accents",
  "name": "Remover Acentos",
  "seoTitle": "Remover Acentos e Sinais Diacríticos Online",
  "description": "Remova acentos, cedilhas e tremas usando decomposição Unicode NFD no navegador preservando maiúsculas, espaços e pontuação.",
  "tagline": "Retira acentuação mantendo letras, caixa e pontuação.",
  "knowledge": {
    "primaryConcepts": [
      "remover acentos (NFD)"
    ],
    "realWorldUseCases": [
      "Limpar listas de nomes antes de importar CSV em sistemas ASCII",
      "Padronizar termos para busca sem diferenciar acentuação",
      "Remover diacríticos mantendo maiúsculas e pontuação",
      "Preparar nomes antes de converter em camelCase ou kebab-case"
    ],
    "commonMistakes": [
      "Esperar conversão de caracteres não decomponíveis como ß ou ø",
      "Confundir com Slugify que deixa tudo minúsculo com hífens"
    ]
  },
  "faqs": [
    {
      "id": "remove-accents-faq-1",
      "question": "O que faz Remover Acentos?",
      "answer": "Retira sinais diacríticos mantendo a letra base (\"café\" vira \"cafe\", \"São Paulo\" vira \"Sao Paulo\") sem mudar caixa ou espaços."
    },
    {
      "id": "remove-accents-faq-2",
      "question": "Como funciona nos bastidores?",
      "answer": "Usa normalização Unicode NFD para separar cada letra acentuada em base + marca combinante (U+0300 a U+036F) e descarta a marca."
    },
    {
      "id": "remove-accents-faq-3",
      "question": "Altera letras como ß alemão ou ł polonês?",
      "answer": "Não. Letras autônomas sem marca separável permanecem intactas, pois exigiriam transliteração explícita."
    },
    {
      "id": "remove-accents-faq-4",
      "question": "Quando preciso de texto ASCII puro?",
      "answer": "Bancos legados, nomes de arquivo rígidos, importações CSV antigas e comparações sem suporte a acentuação."
    },
    {
      "id": "remove-accents-faq-5",
      "question": "O que é normalização Unicode NFD?",
      "answer": "Um padrão que decompõe \"é\" na letra \"e\" mais o acento agudo combinante U+0301, permitindo remover só o acento."
    },
    {
      "id": "remove-accents-faq-6",
      "question": "Como tirar acentos antes de importar um CSV?",
      "answer": "Cole a coluna aqui e copie de volta: vírgulas, aspas e maiúsculas sobrevivem perfeitamente."
    },
    {
      "id": "remove-accents-faq-7",
      "question": "Qual a diferença para criar um slug?",
      "answer": "Aqui espaços e maiúsculas ficam intactos (\"Crème Brûlée!\" -> \"Creme Brulee!\"), enquanto o Slugify gera \"creme-brulee\"."
    },
    {
      "id": "remove-accents-faq-8",
      "question": "Por que ø, ß ou æ não mudaram?",
      "answer": "Esses caracteres não se formam por letra base + diacrítico combinante no intervalo U+0300-U+036F."
    }
  ],
  "guide": {
    "title": "Como remover acentos e diacríticos de textos",
    "description": "Entenda a normalização Unicode NFD, exceções como ß/ø/æ e a diferença entre tirar acentos e gerar slugs."
  },
  "ui": {
    "placeholder": "Cole nomes ou textos com acentos e cedilhas",
    "outputPlaceholder": "O texto sem acentos aparecerá aqui",
    "sampleText": "José García, Crème brûlée, São Paulo, naïve résumé",
    "handoff": {
      "msg": "Nenhum acento separável foi encontrado; os caracteres especiais mantidos não possuem marca combinante.",
      "siblings": {
        "remove-emoji": "Remover Emojis"
      }
    }
  }
};
