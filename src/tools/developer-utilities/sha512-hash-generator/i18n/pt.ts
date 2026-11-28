import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Gerador de Hash SHA-512",
  "seoTitle": "Gerador de Hash SHA-512 Online - 128 Hex",
  "description": "Calcule um digest criptográfico SHA-512 de 512 bits (128 caracteres hex) localmente no seu navegador, rápido e seguro.",
  "tagline": "Gere um hash SHA-512 a partir de qualquer texto no aparelho.",
  "craft": {
    "solves": "Comparar 128 dígitos hexadecimais visualmente gera erros; colar o esperado valida o resumo na hora."
  },
  "citation": {
    "problem": "Calcule digests SHA-512 localmente sem enviar textos para servidores.",
    "nonGoal": "reverter um hash ou acionar modelos de IA."
  },
  "guide": {
    "title": "Guia completo do gerador SHA-512",
    "description": "O que é SHA-512, diferenças para SHA-256 em CPUs 64 bits e por que evitar hashes puros em senhas."
  },
  "ui": {
    "displayName": "SHA-512",
    "inputAriaLabel": "Texto para gerar hash SHA-512",
    "comparePlaceholder": "Cole um resumo SHA-512 de 128 caracteres para comparar",
    "historyTitle": "Histórico recente",
    "insight": "SHA-512 produz um resumo seguro de 512 bits (128 hex) em 80 rodadas de 64 bits na família SHA-2.",
    "technical": [
      {
        "term": "Família",
        "detail": "SHA-2 (FIPS 180-4)"
      },
      {
        "term": "Saída",
        "detail": "512 bits, 128 caracteres hexadecimais"
      },
      {
        "term": "Direção",
        "detail": "Unidirecional: irreversível"
      },
      {
        "term": "Segurança",
        "detail": "Recomendado para integridade e assinaturas"
      }
    ]
  },
  "knowledge": {
    "summary": "Gera um resumo criptográfico SHA-512 de 128 caracteres hex localmente no navegador.",
    "useCases": [
      "Verificar integridade de downloads via checksum SHA-512.",
      "Assinar e conferir HMAC-SHA512 em APIs e webhooks.",
      "Checar consistência em sistemas distribuídos."
    ],
    "mistakes": [
      "Armazenar senhas com SHA-512 puro sem salt nem fator de custo.",
      "Confundir a saída de 128 caracteres com os 64 do SHA-256."
    ]
  },
  "faqs": [
    {
      "id": "sha512-faq-1",
      "question": "O que é SHA-512?",
      "answer": "Uma função hash criptográfica da família SHA-2 (NIST 2001) com digest de 512 bits (128 dígitos hex) sem ataques de colisão práticos."
    },
    {
      "id": "sha512-faq-2",
      "question": "Quantos caracteres tem um hash SHA-512?",
      "answer": "Sempre 128 caracteres hex minúsculos, exatamente o dobro do SHA-256."
    },
    {
      "id": "sha512-faq-3",
      "question": "Um hash SHA-512 pode ser revertido?",
      "answer": "Não, é uma função de mão única irreversível."
    },
    {
      "id": "sha512-faq-4",
      "question": "SHA-512 é melhor que SHA-256?",
      "answer": "Ambos são seguros. Em CPUs 64 bits o SHA-512 é até mais rápido para entradas grandes, mas SHA-256 tem adoção mais ampla."
    },
    {
      "id": "sha512-faq-5",
      "question": "É seguro para armazenar senhas?",
      "answer": "Não sozinho por ser veloz demais em GPUs. Use Argon2, bcrypt ou scrypt."
    },
    {
      "id": "sha512-faq-6",
      "question": "Onde SHA-512 é usado na prática?",
      "answer": "Checksums de arquivos, HMAC-SHA512 em APIs, PBKDF2-SHA512 e certificados digitais."
    },
    {
      "id": "sha512-faq-7",
      "question": "Diferença entre SHA-512 e SHA-256?",
      "answer": "SHA-256 usa blocos de 32 bits e 64 rodadas (64 hex); SHA-512 usa 64 bits e 80 rodadas (128 hex)."
    },
    {
      "id": "sha512-faq-8",
      "question": "Mesma entrada sempre gera o mesmo hash?",
      "answer": "Sim, é totalmente determinístico."
    },
    {
      "id": "sha512-faq-9",
      "question": "Como se compara com MD5 e SHA-1?",
      "answer": "MD5 e SHA-1 têm colisões práticas comprovadas; SHA-512 permanece sólido para aplicações críticas."
    },
    {
      "id": "sha512-faq-10",
      "question": "Posso calcular sem enviar dados?",
      "answer": "Sim, roda integralmente no navegador sem rede."
    },
    {
      "id": "sha512-faq-11",
      "question": "A ferramenta usa IA?",
      "answer": "Não, apenas o algoritmo matemático oficial de 80 rodadas."
    }
  ]
};
