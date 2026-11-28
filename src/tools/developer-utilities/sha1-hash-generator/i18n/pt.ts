import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Gerador de Hash SHA-1",
  "seoTitle": "Gerador de Hash SHA-1 Online - Digest 40 Hex",
  "description": "Gere um hash SHA-1 de qualquer texto em 40 caracteres hexadecimais localmente no seu navegador, rápido e sem envios.",
  "tagline": "Gere um resumo SHA-1 de 160 bits instantaneamente.",
  "craft": {
    "solves": "Comparar dezenas de caracteres hexadecimais visualmente induz erros e esconde incompatibilidade entre algoritmos."
  },
  "citation": {
    "problem": "Calcula o digest SHA-1 de textos localmente no navegador sem enviar dados.",
    "nonGoal": "reverter um hash criptográfico ou chamar modelos de IA."
  },
  "guide": {
    "title": "O que é SHA-1 e por que foi descontinuado?",
    "description": "Entenda o algoritmo SHA-1 de 160 bits, o ataque prático de colisão SHAttered em 2017 e quando migrar para SHA-256."
  },
  "ui": {
    "displayName": "SHA-1",
    "inputAriaLabel": "Texto para gerar hash SHA-1",
    "comparePlaceholder": "Cole um hash SHA-1 de 40 caracteres para comparar",
    "historyTitle": "Histórico recente",
    "insight": "SHA-1 gera 160 bits (40 dígitos hex). Foi descontinuado para segurança por colisões viáveis; adote SHA-256 para assinaturas e integridade.",
    "technical": [
      {
        "term": "Família",
        "detail": "SHA-1 (FIPS 180-4)"
      },
      {
        "term": "Saída",
        "detail": "160 bits, 40 caracteres hexadecimais"
      },
      {
        "term": "Direção",
        "detail": "Mão única: impossível reverter para o original"
      },
      {
        "term": "Segurança",
        "detail": "Obsoleto: ataques de colisão são viáveis"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcula resumos SHA-1 de 40 caracteres hex no navegador. Desaconselhado para segurança desde 2017.",
    "useCases": [
      "Conferir identificadores legados de objetos Git.",
      "Validar HMAC-SHA1 em autenticadores TOTP RFC 6238.",
      "Verificar checksums antigos sem risco de adulteração."
    ],
    "mistakes": [
      "Empregar SHA-1 em novas assinaturas ou certificados digitais.",
      "Armazenar senhas usando SHA-1 puro."
    ]
  },
  "faqs": [
    {
      "id": "sha1-faq-1",
      "question": "O que é SHA-1?",
      "answer": "Função hash de 160 bits (40 dígitos hex) publicada em 1995 e tornada obsoleta em segurança após a colisão prática SHAttered em 2017."
    },
    {
      "id": "sha1-faq-2",
      "question": "Como é um hash SHA-1?",
      "answer": "Sempre tem 40 caracteres hex minúsculos, como `aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d` para \"hello\"."
    },
    {
      "id": "sha1-faq-3",
      "question": "SHA-1 ainda é seguro?",
      "answer": "Não para segurança. Certificados e verificações críticas exigem SHA-256 ou superior."
    },
    {
      "id": "sha1-faq-4",
      "question": "O que foi o ataque SHAttered?",
      "answer": "Em 2017 pesquisadores do CWI e Google criaram dois PDFs distintos com o mesmo hash SHA-1."
    },
    {
      "id": "sha1-faq-5",
      "question": "O que usar no lugar de SHA-1?",
      "answer": "SHA-256 (ou HMAC-SHA256) para integridade e Argon2, bcrypt ou scrypt para senhas."
    },
    {
      "id": "sha1-faq-6",
      "question": "O Git usa SHA-1? Isso é um problema?",
      "answer": "O Git usou SHA-1 com detecção contra colisões adicionada e segue em transição para SHA-256."
    },
    {
      "id": "sha1-faq-7",
      "question": "É possível reverter um hash SHA-1?",
      "answer": "Não matematicamente; é função unidirecional, vulnerável apenas a tabelas prévias para textos comuns."
    },
    {
      "id": "sha1-faq-8",
      "question": "Qual a diferença entre SHA-1 e SHA-256?",
      "answer": "SHA-1 gera 160 bits (40 hex) vulneráveis; SHA-256 gera 256 bits (64 hex) seguros."
    },
    {
      "id": "sha1-faq-9",
      "question": "HMAC-SHA1 ainda é seguro?",
      "answer": "Por usar chave secreta resiste muito mais, mas novos protocolos devem preferir HMAC-SHA256."
    },
    {
      "id": "sha1-faq-10",
      "question": "Posso gerar SHA-1 sem enviar o texto?",
      "answer": "Sim, via Web Crypto API direto no seu navegador."
    },
    {
      "id": "sha1-faq-11",
      "question": "O gerador usa IA?",
      "answer": "Não, apenas computação criptográfica determinística padrão."
    }
  ]
};
