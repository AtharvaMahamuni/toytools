import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON para JSON Schema",
  "seoTitle": "Gerador JSON Schema a partir de Exemplo JSON",
  "description": "Crie um rascunho de JSON Schema com os tipos de um exemplo JSON. Não marca campos como required e roda direto no navegador.",
  "tagline": "Tipos extraídos do exemplo sem chutar obrigatoriedade.",
  "craft": {
    "solves": "Erros de JSON.parse apontam posições difíceis de contar quando há vírgula sobrando ou aspas curvas; oferecemos reparo rápido."
  },
  "citation": {
    "problem": "Gera um rascunho de JSON Schema a partir de um exemplo localmente sem upload.",
    "nonGoal": "decidir quais campos são required ou enviar JSON a modelos de IA."
  },
  "guide": {
    "title": "O que um exemplo JSON diz a um Schema",
    "description": "Como montar um JSON Schema com os tipos reais do exemplo sem inferir required nem formatos, direto no navegador."
  },
  "ui": {
    "displayName": "JSON para JSON Schema",
    "inputLabel": "Entrada JSON",
    "placeholder": "Cole um valor JSON de exemplo aqui",
    "moreAboutHeading": "Como funciona JSON para JSON Schema",
    "insight": "O esquema registra apenas os tipos JSON observados no exemplo. Texto continua string: não adivinha nome, e-mail nem obrigatoriedade.",
    "technical": [
      {
        "term": "Entrada",
        "detail": "Um valor JSON"
      },
      {
        "term": "Tipos",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "Não inferido",
        "detail": "required, format, enum ou additionalProperties"
      },
      {
        "term": "Array vazio",
        "detail": "type array, sem esquema de items"
      }
    ]
  },
  "knowledge": {
    "summary": "Gera um JSON Schema pelos tipos de um exemplo JSON sem marcar required ou inventar formatos.",
    "useCases": [
      "Criar rapidamente um rascunho de schema a partir de uma resposta de API.",
      "Enxergar a estrutura de tipos de um JSON minificado.",
      "Confirmar propriedades entre string, integer e number."
    ],
    "mistakes": [
      "Usar o rascunho inicial como contrato completo definitivo.",
      "Esperar formato de e-mail ou nome a partir de texto comum.",
      "Achar que aparecer uma vez torna o campo required."
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "O que o JSON para JSON Schema infere?",
      "answer": "Apenas os tipos JSON observados: string, integer para inteiros, number para frações e boolean. Array vazio fica sem items."
    },
    {
      "id": "jts-faq-2",
      "question": "Um campo de nome será marcado como nome de pessoa?",
      "answer": "Não. \"Atharva\" indica apenas type string sem format, enum ou descrição."
    },
    {
      "id": "jts-faq-3",
      "question": "Os campos são marcados como required?",
      "answer": "Não. Um único exemplo não comprova obrigatoriedade; required fica em aberto."
    },
    {
      "id": "jts-faq-4",
      "question": "Meu JSON é enviado a servidor ou IA?",
      "answer": "Não. O esquema é montado localmente no navegador sem IA."
    }
  ]
};
