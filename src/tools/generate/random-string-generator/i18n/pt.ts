import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "random-string-generator",
  "name": "Gerador de Strings Aleatórias",
  "seoTitle": "Gerador de Strings, Tokens e Chaves Online",
  "description": "Gere strings aleatórias, tokens API e nonces com alfabeto personalizado e cálculo de entropia via Web Crypto no navegador.",
  "tagline": "Tokens e chaves seguras com alfabeto customizado em local.",
  "knowledge": {
    "primaryConcepts": [
      "strings aleatórias e entropia"
    ],
    "realWorldUseCases": [
      "Criar tokens de sessão, chaves API e nonces seguros",
      "Limitar a geração a caracteres hexadecimais ou alfanuméricos",
      "Conferir entropia mínima recomendada de 128 bits",
      "Gerar sufixos curtos para URLs ou arquivos"
    ],
    "commonMistakes": [
      "Usar tokens curtos com menos de 128 bits para segredos",
      "Manter símbolos que APIs ou URLs acabam rejeitando"
    ]
  },
  "faqs": [
    {
      "id": "random-string-generator-faq-1",
      "question": "O que é um gerador de strings aleatórias?",
      "answer": "Ferramenta que monta uma sequência aleatória de caracteres com tamanho e alfabeto definidos para tokens, chaves API, nonces ou nomes únicos."
    },
    {
      "id": "random-string-generator-faq-2",
      "question": "Qual a diferença para um gerador de senhas?",
      "answer": "Compartilham o motor criptográfico, mas este foca em tokens de máquina com alfabeto livre em vez de opções para memorização ou leitura humana."
    },
    {
      "id": "random-string-generator-faq-3",
      "question": "Posso usar um conjunto personalizado de caracteres?",
      "answer": "Sim: basta preencher o campo personalizado (como ABCDEF0123456789) para substituir as chaves acima."
    },
    {
      "id": "random-string-generator-faq-4",
      "question": "Algo é enviado quando gero uma string?",
      "answer": "Não. Tudo roda localmente no navegador sem conta, envio ou gravação dos valores gerados."
    },
    {
      "id": "random-string-generator-faq-5",
      "question": "Como usar?",
      "answer": "Escolha tamanho e conjuntos (maiúsculas, minúsculas, números, símbolos) ou digite seu próprio alfabeto; resultado e entropia atualizam na hora."
    },
    {
      "id": "random-string-generator-faq-6",
      "question": "É seguro para tokens e chaves API?",
      "answer": "Sim, usa o gerador criptográfico seguro do navegador sem viés e mostra a entropia em bits."
    },
    {
      "id": "random-string-generator-faq-7",
      "question": "Funciona offline?",
      "answer": "Sim. Depois de carregar a página uma vez, continua funcionando localmente sem conexão."
    },
    {
      "id": "random-string-generator-faq-8",
      "question": "Qual deve ser o tamanho de um token?",
      "answer": "Mire ao menos 128 bits de entropia (cerca de 22 caracteres alfanuméricos ou menos com símbolos)."
    },
    {
      "id": "random-string-generator-faq-9",
      "question": "O que é entropia e por que importa?",
      "answer": "Mede em bits a resistência a adivinhação: comprimento multiplicado pelo log2 do tamanho do alfabeto."
    },
    {
      "id": "random-string-generator-faq-10",
      "question": "As strings são realmente aleatórias?",
      "answer": "Usam a API Web Crypto do navegador com seleção uniforme imparcial própria para segurança."
    },
    {
      "id": "random-string-generator-faq-11",
      "question": "Posso gerar string hexadecimal?",
      "answer": "Sim, coloque 0123456789abcdef no campo personalizado."
    },
    {
      "id": "random-string-generator-faq-12",
      "question": "Posso excluir símbolos?",
      "answer": "Sim, desligue a chave de símbolos para usar apenas letras e números seguros em URLs."
    },
    {
      "id": "random-string-generator-faq-13",
      "question": "O que é um nonce?",
      "answer": "Um número ou string usado uma única vez para evitar ataques de repetição em requisições."
    },
    {
      "id": "random-string-generator-faq-14",
      "question": "Duas strings geradas podem repetir?",
      "answer": "Com 24 caracteres alfanuméricos existem mais de 10^42 combinações, tornando colisões improváveis na prática."
    },
    {
      "id": "random-string-generator-faq-15",
      "question": "Serve para slugs ou nomes de arquivo?",
      "answer": "Sim, combine minúsculas e números com 8 a 12 caracteres; para unicidade padronizada prefira UUID."
    },
    {
      "id": "random-string-generator-faq-16",
      "question": "Por que um sistema rejeitou minha string?",
      "answer": "Provavelmente por um símbolo proibido ou limite de tamanho; desligue símbolos ou restrinja o alfabeto."
    },
    {
      "id": "random-string-generator-faq-17",
      "question": "Qual é o tamanho máximo?",
      "answer": "Até 256 caracteres por geração."
    },
    {
      "id": "random-string-generator-faq-18",
      "question": "Serve como senha?",
      "answer": "Sim, desde que tenha comprimento suficiente e seja guardada num gerenciador de senhas."
    },
    {
      "id": "random-string-generator-faq-19",
      "question": "A página guarda as strings geradas?",
      "answer": "Não: apenas suas preferências de opções ficam no navegador, nunca o texto gerado."
    },
    {
      "id": "random-string-generator-faq-20",
      "question": "Em quais navegadores funciona?",
      "answer": "Em todos os navegadores atuais desktop e mobile que implementam Web Crypto API."
    },
    {
      "id": "random-string-generator-faq-21",
      "question": "Posso copiar com um clique?",
      "answer": "Sim, clicando em Copiar o valor vai direto para a área de transferência."
    },
    {
      "id": "random-string-generator-faq-22",
      "question": "Quando usar string aleatória em vez de UUID?",
      "answer": "Quando precisar escolher exatamente o tamanho e o alfabeto aceito, em vez do padrão fixo de 128 bits do UUID."
    }
  ],
  "guide": {
    "title": "Como gerar uma string aleatória segura",
    "description": "Entenda usos de tokens e nonces, cálculo de entropia por tamanho/alfabeto e garantias da Web Crypto API."
  },
  "ui": {
    "emptyText": "Configure o tamanho e conjuntos de caracteres para gerar.",
    "engine": {
      "errNoSet": "Ative um conjunto ou digite um alfabeto personalizado.",
      "metaEntropy": "Entropia",
      "metaLength": "Tamanho",
      "metaPool": "Conjunto",
      "bitsTpl": "{bits} bits",
      "charsTpl": "{n} caract.",
      "strength": {
        "veryWeak": "Muito fraca",
        "weak": "Fraca",
        "fair": "Razoável",
        "strong": "Forte",
        "veryStrong": "Muito forte"
      }
    }
  },
  "fields": {
    "length": {
      "label": "Tamanho",
      "help": "Quantidade de caracteres."
    },
    "uppercase": {
      "label": "Maiúsculas (A-Z)",
      "group": "Conjuntos de caracteres"
    },
    "lowercase": {
      "label": "Minúsculas (a-z)",
      "group": "Conjuntos de caracteres"
    },
    "numbers": {
      "label": "Números (0-9)",
      "group": "Conjuntos de caracteres"
    },
    "symbols": {
      "label": "Símbolos (!@#$)",
      "group": "Conjuntos de caracteres"
    },
    "custom": {
      "label": "Alfabeto personalizado (substitui acima)",
      "placeholder": "ex. ABCDEF0123456789"
    }
  }
};
