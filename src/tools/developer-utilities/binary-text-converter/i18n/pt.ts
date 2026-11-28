import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Conversor de Texto para Binário",
  "seoTitle": "Conversor Texto para Binário - Binário para Texto",
  "description": "Converta texto UTF-8 em código binário de 8 bits (0s e 1s) e decodifique binário de volta para texto direto no navegador.",
  "tagline": "Converta texto em binário de 8 bits e binário em texto.",
  "craft": {
    "solves": "Binário copiado de códigos costuma trazer prefixos 0b ou delimitadores que causam falhas ao decodificar."
  },
  "guide": {
    "title": "Como converter texto para binário e voltar",
    "description": "Entenda como cada caractere vira bytes UTF-8 em blocos de 8 bits e evite erros ao decodificar binário."
  },
  "ui": {
    "forwardLabel": "Codificar →",
    "inverseLabel": "Decodificar ←",
    "outputLabel": "Saída",
    "outputPlaceholder": "O resultado aparecerá aqui…",
    "modeAriaLabel": "Direção da conversão",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Resultado convertido",
    "swapLabel": "Trocar",
    "swapAriaLabel": "Trocar entrada e saída",
    "displayName": "Binário",
    "placeholder": "Digite texto para codificar ou cole 0s e 1s para decodificar.",
    "insight": "Binário mostra cada byte UTF-8 em oito bits (0s e 1s), revelando exatamente como os caracteres são armazenados.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 2, cada byte tem oito bits"
      },
      {
        "term": "Codificação",
        "detail": "Entrada convertida para UTF-8 antes dos bits"
      },
      {
        "term": "Decodificação",
        "detail": "Tolerante: ignora tudo que não for 0 ou 1"
      },
      {
        "term": "Saída",
        "detail": "Grupos de 8 bits separados por espaço"
      }
    ],
    "engine": {
      "detBinary": "Binário",
      "detText": "Texto",
      "errBadCharTpl": "Caractere inesperado \"{ch}\" perto da posição {pos}: binário usa apenas 0 e 1.",
      "errMultiple8": "Binário exige múltiplo de 8 bits porque cada byte tem exatamente oito bits.",
      "byteOneTpl": "{n} byte",
      "byteManyTpl": "{n} bytes",
      "metaBytes": "Bytes",
      "metaBits": "Bits",
      "metaTextBytes": "Bytes do texto",
      "recStrip0b": "Remover prefixos 0b",
      "recDelimiters": "Remover delimitadores"
    }
  },
  "knowledge": {
    "summary": "Converte texto para binário de 8 bits e volta a UTF-8 localmente no navegador.",
    "useCases": [
      "Aprender ou ensinar como computadores guardam texto em bits.",
      "Inspecionar os bytes UTF-8 exatos de uma palavra.",
      "Resolver enigmas ou desafios CTF codificados em binário.",
      "Conferir quantos bytes um acento ou emoji consome."
    ],
    "mistakes": [
      "Colar sequência de bits que não é múltipla de oito.",
      "Assumir que todo caractere visível ocupa apenas um byte."
    ]
  },
  "faqs": [
    {
      "id": "btc-faq-1",
      "question": "Como o texto é convertido em binário?",
      "answer": "Cada caractere vira byte(s) UTF-8 e cada byte é escrito em oito bits. A letra \"H\" vale 72, logo 01001000."
    },
    {
      "id": "btc-faq-2",
      "question": "Por que alguns caracteres geram mais de oito bits?",
      "answer": "Letras ASCII simples usam um byte; acentos, símbolos e emojis usam de dois a quatro bytes em UTF-8."
    },
    {
      "id": "btc-faq-3",
      "question": "Como converter binário de volta para texto?",
      "answer": "Cole os 0s e 1s na entrada. Os bits são agrupados de oito em oito e decodificados como UTF-8."
    },
    {
      "id": "btc-faq-4",
      "question": "Por que aparece erro de múltiplo de oito?",
      "answer": "Cada byte exige exatamente oito bits. Um dígito faltando ou sobrando impede completar o último byte."
    },
    {
      "id": "btc-faq-5",
      "question": "Binário é uma forma de criptografia?",
      "answer": "Não. É apenas representação reversível sem sigilo algum."
    },
    {
      "id": "btc-faq-6",
      "question": "A conversão acontece no meu dispositivo?",
      "answer": "Sim. Tudo roda localmente no seu navegador sem envios."
    }
  ]
};
