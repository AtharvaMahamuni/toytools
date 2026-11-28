import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "snake-case-converter",
  "name": "Conversor snake_case",
  "seoTitle": "Conversor snake_case Online para Python e SQL",
  "description": "Converta textos e cabeçalhos para snake_case com sublinhados no navegador para Python, colunas SQL e variáveis .env.",
  "tagline": "Identificadores snake_case para Python e SQL.",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Nomear variáveis e funções em Python, Ruby e Rust",
      "Converter cabeçalhos de planilhas em colunas SQL",
      "Preparar constantes SCREAMING_SNAKE_CASE para arquivos .env",
      "Traduzir campos camelCase de JSON para modelos Python"
    ],
    "commonMistakes": [
      "Manter letras acentuadas em bancos que exigem ASCII puro",
      "Misturar camelCase e snake_case no mesmo módulo"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "O que é snake_case?",
      "answer": "Todas as letras minúsculas separadas por underline: \"user profile image\" vira \"user_profile_image\". É o padrão em Python e bancos SQL."
    },
    {
      "id": "snk-faq-2",
      "question": "Por que Python e SQL preferem snake_case?",
      "answer": "Facilita a leitura de nomes longos e evita ambiguidades em servidores SQL insensíveis a maiúsculas e minúsculas."
    },
    {
      "id": "snk-faq-3",
      "question": "O que é SCREAMING_SNAKE_CASE?",
      "answer": "É snake_case todo em maiúsculas (MAX_RETRY_COUNT) para constantes. Converta aqui primeiro e depois aplique maiúsculas."
    },
    {
      "id": "snk-faq-4",
      "question": "Como o conversor trata hífens e camelCase?",
      "answer": "Espaços, hífens e saltos camelCase funcionam como separadores: \"firstName\" e \"First Name\" viram \"first_name\"."
    },
    {
      "id": "snk-faq-5",
      "question": "Como transformar títulos de planilha em colunas SQL?",
      "answer": "Cole um por linha: \"Order Date\" vira \"order_date\" e \"Price (USD)\" vira \"price_usd\", pronto para CREATE TABLE."
    },
    {
      "id": "snk-faq-6",
      "question": "Quando usar snake_case ou camelCase?",
      "answer": "Use snake_case em Python, SQL, Rust e Ruby; use camelCase em JavaScript, TypeScript e Java conforme a linguagem."
    },
    {
      "id": "snk-faq-7",
      "question": "Por que o número ganhou um underline próprio?",
      "answer": "Grupos numéricos após espaço ou hífen viram segmento (\"utf-8\" -> \"utf_8\"), enquanto \"base64\" permanece unido."
    },
    {
      "id": "snk-faq-8",
      "question": "Como criar variável de ambiente .env?",
      "answer": "Converta para snake_case aqui e passe para maiúsculas depois, já que shells POSIX rejeitam hífens em variáveis."
    }
  ],
  "guide": {
    "title": "Como converter texto para snake_case",
    "description": "Uso de snake_case em Python, SQL e .env, tratamento de números e formato para constantes."
  },
  "ui": {
    "placeholder": "Cole cabeçalhos ou frases, um por linha",
    "outputPlaceholder": "O texto em snake_case aparecerá aqui",
    "sampleText": "Data Do Pedido\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "Letras com acento permanecem intactas; bancos estritos costumam exigir ASCII.",
      "siblings": {
        "remove-accents": "Remover Acentos"
      }
    }
  }
};
