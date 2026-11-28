import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "sentence-counter",
  "name": "Contador de Frases",
  "seoTitle": "Contador de Frases Online Grátis",
  "description": "Conte frases, palavras, parágrafos e média de palavras por frase instantaneamente no navegador pela pontuação final.",
  "tagline": "Mede quantidade e tamanho médio das frases localmente.",
  "knowledge": {
    "primaryConcepts": [
      "contador de frases"
    ],
    "realWorldUseCases": [
      "Controlar ritmo e tamanho médio de frases em artigos web",
      "Calcular variáveis para testes de legibilidade (Flesch)",
      "Identificar períodos longos demais em redações e relatórios",
      "Contar rascunhos privados localmente sem envio de dados"
    ],
    "commonMistakes": [
      "Deixar abreviações com ponto (Dr., etc.) inflarem a contagem sem notar",
      "Confundir contagem de frases com quantidade de parágrafos"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "Como funciona um contador de frases?",
      "answer": "Procura sinais de pontuação final (., !, ?) seguidos de espaço ou fim do texto e divide o total de palavras para obter a média por frase."
    },
    {
      "id": "sc-faq-2",
      "question": "O que conta como frase?",
      "answer": "Qualquer sequência de palavras fechada por ponto final, exclamação ou interrogação (sinais duplos como ?! contam como 1 pausa)."
    },
    {
      "id": "sc-faq-3",
      "question": "Como abreviações afetam a contagem?",
      "answer": "Abreviações terminadas em ponto (\"Dr.\", \"etc.\") podem ser lidas como fim de frase. Revise manualmente textos cheios de siglas pontuadas."
    },
    {
      "id": "sc-faq-4",
      "question": "Qual é uma boa média de palavras por frase?",
      "answer": "Em textos web 12 a 18 palavras; prosa geral 15 a 20; escrita acadêmica 20 a 25. Variar curtas e longas melhora muito a leitura."
    },
    {
      "id": "sc-faq-5",
      "question": "Quantas frases deve ter um parágrafo?",
      "answer": "Para leitura digital, geralmente 3 a 5 frases funcionam bem; o principal é iniciar novo parágrafo a cada nova ideia."
    },
    {
      "id": "sc-faq-6",
      "question": "Útil para medir legibilidade?",
      "answer": "Sim. O número médio de palavras por frase é dado essencial em fórmulas como Flesch Reading Ease."
    },
    {
      "id": "sc-faq-7",
      "question": "A ferramenta envia meu texto à internet?",
      "answer": "Não. Tudo roda localmente no navegador em JavaScript sem cadastro."
    },
    {
      "id": "sc-faq-8",
      "question": "Meus documentos ficam realmente privados?",
      "answer": "Sim: textos, capítulos e rascunhos permanecem só na sessão local do navegador."
    },
    {
      "id": "sc-faq-9",
      "question": "Usa inteligência artificial?",
      "answer": "Não. A contagem segue regras objetivas de pontuação final sem chamar nenhum modelo de IA."
    }
  ],
  "guide": {
    "title": "Contador de frases: como funciona a detecção",
    "description": "Entenda a detecção pela pontuação final, médias ideais por estilo e cuidado com abreviações com ponto."
  },
  "ui": {
    "emptyMessage": "Cole ou digite um texto para contar frases.",
    "sampleText": "A raposa marrom saltou sobre o muro. Uma brisa fresca soprou pelo jardim. Você ouviu os pássaros? A tarde caiu tranquila.",
    "statSentences": "Frases",
    "statWords": "Palavras",
    "statParagraphs": "Parágrafos",
    "statAvgSentence": "Média / frase",
    "engine": {
      "sentenceAbbrevOneTpl": "{n} abreviação com ponto pode estar sendo contada como fim de frase",
      "sentenceAbbrevManyTpl": "{n} abreviações com ponto podem estar sendo contadas como fins de frase"
    }
  }
};
