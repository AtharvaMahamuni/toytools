import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "sentence-case-converter",
  "name": "Conversor Tipo Frase",
  "seoTitle": "Converter Texto para Maiúscula de Frase Online",
  "description": "Corrija textos em caixa alta mantendo apenas a primeira letra de cada frase em maiúscula no seu navegador.",
  "tagline": "Primeira letra de cada frase em maiúscula.",
  "knowledge": {
    "primaryConcepts": [
      "capitalização de frase"
    ],
    "realWorldUseCases": [
      "Corrigir parágrafos colados acidentalmente em CAIXA ALTA",
      "Padronizar botões e mensagens de interface UI",
      "Limpar títulos exagerados antes da revisão editorial",
      "Unificar descrições de produtos ou respostas de suporte"
    ],
    "commonMistakes": [
      "Esperar que nomes próprios mantenham maiúscula automaticamente",
      "Usar sem pontuação final achando que vai capitalizar todas as linhas"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "O que é estilo tipo frase (sentence case)?",
      "answer": "Deixa todo o texto em minúsculas e coloca maiúscula apenas na primeira letra de cada frase: \"olá. tudo bem.\" vira \"Olá. Tudo bem.\"."
    },
    {
      "id": "sc-faq-2",
      "question": "Como a ferramenta sabe onde começa a frase?",
      "answer": "Capitaliza a primeira letra do texto e a primeira após ponto final, exclamação ou interrogação seguido de espaço."
    },
    {
      "id": "sc-faq-3",
      "question": "Por que equipes de produto usam tipo frase em interfaces?",
      "answer": "É mais fácil de ler rapidamente e se traduz muito melhor entre idiomas do que o Title Case do inglês."
    },
    {
      "id": "sc-faq-4",
      "question": "É igual a converter tudo para minúsculas?",
      "answer": "Não: minúsculas deixam tudo plano, enquanto o tipo frase restaura o início correto de cada oração."
    },
    {
      "id": "sc-faq-5",
      "question": "Nomes próprios continuam em maiúsculas?",
      "answer": "Na ortografia correta sim, mas o conversor não tem dicionário de nomes; restaure nomes próprios e marcas após converter."
    },
    {
      "id": "sc-faq-6",
      "question": "Por que uma marca ficou em minúscula?",
      "answer": "O algoritmo primeiro reduz todo o texto e depois eleva apenas os inícios de frase. Use Localizar e Substituir se uma marca se repetir muito."
    },
    {
      "id": "sc-faq-7",
      "question": "Por que após abreviações como \"Dr.\" veio letra maiúscula?",
      "answer": "Qualquer ponto seguido de espaço é tratado como fim de frase. Ajuste abreviações pontuais manualmente."
    },
    {
      "id": "sc-faq-8",
      "question": "É melhor que Title Case na maioria dos textos?",
      "answer": "Sim, para parágrafos, botões e subtítulos é muito mais natural e agradável à leitura."
    }
  ],
  "guide": {
    "title": "Como converter texto para tipo frase",
    "description": "Regras da capitalização de frase para interfaces e redação, diferenças para minúsculas e revisão de nomes."
  },
  "ui": {
    "placeholder": "Cole seu texto em MAIÚSCULAS aqui",
    "outputPlaceholder": "O texto em formato de frase aparecerá aqui",
    "sampleText": "AVISO: SEU PEDIDO SAIU. CONFIRA SEU EMAIL! obrigado.",
    "handoff": {
      "msg": "Sem pontuação final (. ! ?), apenas a primeira letra de todo o texto foi capitalizada.",
      "siblings": {
        "title-case-converter": "Iniciais Maiúsculas"
      }
    }
  }
};
