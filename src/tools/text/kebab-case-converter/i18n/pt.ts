import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "kebab-case-converter",
  "name": "Conversor kebab-case",
  "seoTitle": "Conversor kebab-case Online para CSS e URLs",
  "description": "Converta texto para kebab-case (minúsculas com hífens) no navegador para classes CSS, IDs HTML e nomes de arquivo.",
  "tagline": "Palavras em minúsculas ligadas por hífens.",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "Criar classes CSS e atributos data-* padronizados",
      "Formatar nomes de arquivos e flags de terminal CLI",
      "Converter termos camelCase ou snake_case para hífens",
      "Corrigir hífens duplos em slugs copiados"
    ],
    "commonMistakes": [
      "Tentar usar hífen em variáveis JavaScript ou Python (sinal de subtração)",
      "Esperar remoção automática de acentos como no Slugify"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "O que é kebab-case?",
      "answer": "Escreve todas as letras em minúsculas e une as palavras com hífen: \"User Profile Image\" vira \"user-profile-image\". Muito comum em CSS e HTML."
    },
    {
      "id": "kbb-faq-2",
      "question": "Por que kebab-case é ótimo para URLs?",
      "answer": "Buscadores tratam o hífen como separador de palavras, evitando espaços e problemas de diferenciação entre maiúsculas e minúsculas."
    },
    {
      "id": "kbb-faq-3",
      "question": "Posso usar kebab-case em variáveis de código?",
      "answer": "Não na maioria das linguagens, pois o hífen significa menos. Use camelCase ou snake_case em variáveis e kebab-case em CSS e arquivos."
    },
    {
      "id": "kbb-faq-4",
      "question": "Como lida com pontuação e várias palavras?",
      "answer": "Espaços, underlines e saltos camelCase viram separadores limpos linha por linha, removendo pontuação extra."
    },
    {
      "id": "kbb-faq-5",
      "question": "Diferença entre kebab-case e Slugify?",
      "answer": "kebab-case mantém letras acentuadas (\"Café Menu\" -> \"café-menu\"), enquanto o Slugify converte tudo para ASCII puro."
    },
    {
      "id": "kbb-faq-6",
      "question": "Gera nomes seguros para classes CSS?",
      "answer": "Sim: \"Primary Button Large\" vira \"primary-button-large\". Apenas evite iniciar nomes CSS com dígitos."
    },
    {
      "id": "kbb-faq-7",
      "question": "Por que acentos foram mantidos?",
      "answer": "CSS, atributos HTML e arquivos aceitam Unicode. Para endereços estritamente ASCII, remova os acentos em seguida."
    },
    {
      "id": "kbb-faq-8",
      "question": "Pode gerar hífens consecutivos?",
      "answer": "Nunca: sequências de espaços, símbolos ou vários hífens são reduzidas a apenas um hífen sem sobras nas pontas."
    }
  ],
  "guide": {
    "title": "Como converter texto para kebab-case",
    "description": "O que é kebab-case, aplicações em CSS, HTML e CLI e comparação com snake_case e Slugify."
  },
  "ui": {
    "placeholder": "Cole termos ou classes CSS, um por linha",
    "outputPlaceholder": "O texto em kebab-case aparecerá aqui",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "Letras acentuadas continuam no texto; remova acentos se precisar de ASCII estrito.",
      "siblings": {
        "remove-accents": "Remover Acentos"
      }
    }
  }
};
