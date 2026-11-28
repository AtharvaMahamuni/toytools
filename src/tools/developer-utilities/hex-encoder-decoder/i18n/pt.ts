import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Codificador e Decodificador Hex",
  "seoTitle": "Codificador e Decodificador Hexadecimal Online",
  "description": "Codifique texto UTF-8 para hexadecimal e decodifique strings hex de volta em texto no navegador, sem enviar seus dados.",
  "tagline": "Codifique texto em hex e decodifique hex para texto.",
  "craft": {
    "solves": "Hexadecimal copiado de dumps ou código costuma conter vírgulas, dois-pontos ou prefixos 0x que geram erros."
  },
  "guide": {
    "title": "Guia completo de codificação Hex",
    "description": "Como bytes viram pares hexadecimais, comparações com Base64 e erros comuns de prefixo 0x ou dígitos ímpares."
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
    "displayName": "Hex",
    "placeholder": "Digite texto para codificar ou cole bytes hex para decodificar.",
    "insight": "Hexadecimal mostra cada byte UTF-8 como dois dígitos base 16 (00-ff), ideal para depurar bytes e inspecionar dados.",
    "technical": [
      {
        "term": "Base",
        "detail": "Base 16, dois dígitos hex por byte (00-ff)"
      },
      {
        "term": "Codificação",
        "detail": "Texto codificado em UTF-8 antes da conversão"
      },
      {
        "term": "Decodificação",
        "detail": "Tolerante: ignora espaços e 0x, maiúsculas ou minúsculas"
      },
      {
        "term": "Saída",
        "detail": "Pares minúsculos separados por espaços"
      }
    ],
    "engine": {
      "detHex": "Hex",
      "detText": "Texto",
      "errBadCharTpl": "Caractere hex inválido \"{ch}\" perto da posição {pos}: apenas 0-9 e a-f são válidos.",
      "errEvenDigits": "Hex exige quantidade par de dígitos, pois cada byte usa dois dígitos hex.",
      "byteOneTpl": "{n} byte",
      "byteManyTpl": "{n} bytes",
      "metaBytes": "Bytes",
      "metaDigits": "Dígitos hex",
      "metaTextBytes": "Bytes do texto",
      "recDelimiters": "Remover vírgulas ou dois-pontos",
      "recStrip0x": "Remover prefixos 0x"
    }
  },
  "knowledge": {
    "summary": "Codifica texto UTF-8 em bytes hexadecimais e decodifica strings hex localmente com suporte completo.",
    "useCases": [
      "Inspecionar valores exatos em bytes de strings na depuração.",
      "Ler e conferir dumps hexadecimais de arquivos binários.",
      "Interpretar códigos hex de cores CSS byte a byte.",
      "Depurar pacotes e protocolos de rede.",
      "Analisar saídas em hex de hashes criptográficos."
    ],
    "mistakes": [
      "Esquecer que hex dobra a quantidade de caracteres frente aos bytes.",
      "Incluir 0x ou dois-pontos ao colar em decodificadores estritos.",
      "Confundir formato hex legível com criptografia segura."
    ]
  },
  "faqs": [
    {
      "id": "hed-faq-1",
      "question": "O que é codificação hexadecimal?",
      "answer": "Converte cada byte (0-255) em dois caracteres de 0-9 e A-F. A letra \"A\" (ASCII 65) vira \"41\"."
    },
    {
      "id": "hed-faq-2",
      "question": "Como converter texto em hex?",
      "answer": "Cole ou digite o texto na entrada e escolha codificar para Hex: cada byte UTF-8 vira um par como \"48 65 6c 6c 6f\" para \"Hello\"."
    },
    {
      "id": "hed-faq-3",
      "question": "Como decodificar hex de volta para texto?",
      "answer": "Cole os dígitos hex e use o modo decodificar. Cada par volta a um byte UTF-8."
    },
    {
      "id": "hed-faq-4",
      "question": "Por que cada caractere gera dois dígitos hex?",
      "answer": "Um dígito hex representa só 16 valores; são necessários dois dígitos para cobrir os 256 valores do byte (00 a FF)."
    },
    {
      "id": "hed-faq-5",
      "question": "Quais caracteres são válidos em hex?",
      "answer": "Apenas 0-9 e A-F (ou a-f) em quantidade par. Espaços, dois-pontos e 0x são meros separadores visuais."
    },
    {
      "id": "hed-faq-6",
      "question": "Qual a diferença entre hex e Base64?",
      "answer": "Hex dobra o tamanho e facilita ler byte a byte; Base64 aumenta cerca de 33% e é melhor para trafegar dados em JSON ou HTML."
    },
    {
      "id": "hed-faq-7",
      "question": "Por que \"A\" codifica como 41 em hex?",
      "answer": "O código ASCII de \"A\" é 65. Em base 16, 65 = 4 x 16 + 1, gerando \"41\"."
    },
    {
      "id": "hed-faq-8",
      "question": "O que significa o valor hex 41?",
      "answer": "Equivale a 65 em decimal, isto é, \"A\" maiúsculo (\"61\" é \"a\"). \"41 42 43\" decodifica em \"ABC\"."
    },
    {
      "id": "hed-faq-9",
      "question": "Hex funciona com acentos e emojis?",
      "answer": "Sim. Como codifica via UTF-8, acentos e emojis geram de 2 a 4 bytes (4 a 8 dígitos hex)."
    },
    {
      "id": "hed-faq-10",
      "question": "Codificação hex é uma forma de criptografia?",
      "answer": "Não. Qualquer pessoa decodifica hex instantaneamente. Para sigilo use criptografia real como AES."
    },
    {
      "id": "hed-faq-11",
      "question": "Meu texto é enviado a algum servidor?",
      "answer": "Não. Toda conversão roda localmente no seu navegador."
    }
  ]
};
