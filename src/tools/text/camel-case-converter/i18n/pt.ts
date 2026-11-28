import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "camel-case-converter",
  "name": "Conversor camelCase",
  "seoTitle": "Conversor camelCase Online para Código e JSON",
  "description": "Converta frases e listas para camelCase no navegador para variáveis JavaScript, funções Java e chaves JSON.",
  "tagline": "Formatação camelCase direta no seu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "Nomear variáveis e funções em JavaScript, TypeScript ou Java",
      "Gerar chaves JSON a partir de rótulos em texto",
      "Padronizar cabeçalhos de planilhas para nomes de campos",
      "Converter várias linhas de identificadores de uma vez"
    ],
    "commonMistakes": [
      "Capitalizar a primeira letra (isso cria PascalCase)",
      "Manter acentos em linguagens que exigem ASCII estrito"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "O que é camelCase?",
      "answer": "É o estilo que une palavras sem separadores deixando a primeira minúscula e a inicial das seguintes maiúscula: \"user profile image\" vira \"userProfileImage\"."
    },
    {
      "id": "cml-faq-2",
      "question": "Qual a diferença para PascalCase?",
      "answer": "No camelCase a primeira letra é minúscula (\"myValue\"); no PascalCase todas começam em maiúscula (\"MyValue\"), comum em classes e componentes."
    },
    {
      "id": "cml-faq-3",
      "question": "Como o conversor separa as palavras?",
      "answer": "Espaços, hífens, underlines, símbolos e maiúsculas existentes funcionam como limite: \"first_name\" e \"First Name\" geram \"firstName\"."
    },
    {
      "id": "cml-faq-4",
      "question": "Funciona com várias linhas?",
      "answer": "Sim. Cada linha é processada separadamente para transformar listas inteiras preservando quebras em branco."
    },
    {
      "id": "cml-faq-5",
      "question": "Onde camelCase é usado?",
      "answer": "É o padrão para variáveis, funções e chaves JSON em JavaScript, TypeScript, Java, Kotlin e Swift."
    },
    {
      "id": "cml-faq-6",
      "question": "Como gerar uma chave JSON a partir de uma frase?",
      "answer": "Cole os rótulos linha a linha e copie a saída: \"date of birth\" vira \"dateOfBirth\"."
    },
    {
      "id": "cml-faq-7",
      "question": "Devo escrever userId ou userID?",
      "answer": "Guias modernos (como Google TypeScript e Java) usam userId, htmlParser e apiUrl, tratando siglas como palavras comuns."
    },
    {
      "id": "cml-faq-8",
      "question": "Por que números afetam a separação?",
      "answer": "Dígitos ficam ligados ao termo anterior, e uma maiúscula depois inicia nova palavra (\"top 10 list\" -> \"top10List\"). Evite iniciar identificadores JS com número."
    },
    {
      "id": "cml-faq-9",
      "question": "Por que HTML virou Html?",
      "answer": "Cada palavra é convertida para minúsculas e só a primeira letra fica maiúscula (\"parse HTML\" -> \"parseHtml\"). Separe com espaço se quiser dividir siglas coladas."
    }
  ],
  "guide": {
    "title": "Como converter texto para camelCase",
    "description": "Entenda camelCase, comparação com PascalCase, tratamento de siglas e uso em JSON e código."
  },
  "ui": {
    "placeholder": "Cole termos ou listas, um por linha",
    "outputPlaceholder": "O texto em camelCase aparecerá aqui",
    "sampleText": "nome completo cliente\ncodigo_postal_envio\nData De Criacao",
    "handoff": {
      "msg": "Letras acentuadas são mantidas; compiladores e URLs costumam exigir ASCII puro.",
      "siblings": {
        "remove-accents": "Remover Acentos"
      }
    }
  }
};
