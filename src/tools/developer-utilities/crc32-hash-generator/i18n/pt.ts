import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Gerador de Checksum CRC32",
  "seoTitle": "Gerador CRC32 Online - Calculadora Checksum",
  "description": "Gere um checksum CRC32 de 8 dígitos hexadecimais no navegador. Detecção rápida de erros acidentais, não indicado para segurança.",
  "tagline": "Checksum CRC32 para detectar erros, sem fins de segurança.",
  "craft": {
    "solves": "Comparar dígitos hex no olho ou misturar polinômios diferentes gera confusão; validamos contra o esperado com IEEE 802.3."
  },
  "guide": {
    "title": "O que é um checksum CRC32?",
    "description": "Como o CRC32 (IEEE 802.3) detecta corrupção acidental em ZIP/PNG e por que não substitui um hash como SHA-256."
  },
  "ui": {
    "displayName": "CRC32",
    "inputAriaLabel": "Texto para calcular CRC32",
    "comparePlaceholder": "Cole um checksum CRC32 de 8 caracteres para comparar",
    "historyTitle": "Histórico recente",
    "insight": "CRC32 é um checksum de 32 bits usado para detectar mudanças acidentais (ZIP, PNG, Ethernet). Rápido contra erros, porém inseguro contra ataques.",
    "technical": [
      {
        "term": "Algoritmo",
        "detail": "CRC-32/IEEE 802.3, polinômio 0xEDB88320 (refletido)"
      },
      {
        "term": "Saída",
        "detail": "32 bits em 8 dígitos hexadecimais"
      },
      {
        "term": "Finalidade",
        "detail": "Detecção de erros, não integridade criptográfica"
      },
      {
        "term": "Entrada",
        "detail": "Texto codificado em UTF-8 antes do checksum"
      }
    ]
  },
  "knowledge": {
    "summary": "Calcula um checksum CRC32 de 8 dígitos no navegador para detectar corrupção acidental.",
    "useCases": [
      "Detectar corrupção acidental após mover ou gravar dados.",
      "Validar somas compatíveis com arquivos ZIP e PNG.",
      "Gerar chaves rápidas de cache sem exigência criptográfica."
    ],
    "mistakes": [
      "Usar CRC32 para senhas ou proteção contra invasores.",
      "Supor que 32 bits não sofrem colisões."
    ]
  },
  "faqs": [
    {
      "id": "crc32-faq-1",
      "question": "Para que serve o CRC32?",
      "answer": "Para detectar falhas acidentais de transmissão ou armazenamento; faz parte dos padrões ZIP, PNG e Ethernet."
    },
    {
      "id": "crc32-faq-2",
      "question": "CRC32 é seguro ou criptográfico?",
      "answer": "Não. Qualquer atacante altera dados e recalcula um CRC32 idêntico facilmente. Para proteção use SHA-256."
    },
    {
      "id": "crc32-faq-3",
      "question": "Por que a saída tem sempre oito caracteres?",
      "answer": "Porque 32 bits correspondem a oito dígitos hexadecimais (4 bits por dígito), preenchidos com zero à esquerda."
    },
    {
      "id": "crc32-faq-4",
      "question": "Duas entradas diferentes podem gerar o mesmo CRC32?",
      "answer": "Sim. Com ~4,3 bilhões de valores possíveis, colisões são inevitáveis em grandes volumes."
    },
    {
      "id": "crc32-faq-5",
      "question": "Por que meu CRC32 difere de outro site?",
      "answer": "Há variantes de polinômio; este usa IEEE 802.3 (0xEDB88320 refletido), igual a ZIP e PNG."
    },
    {
      "id": "crc32-faq-7",
      "question": "O que é verificação cíclica de redundância?",
      "answer": "Divide os dados por um polinômio fixo mantendo o resto de 32 bits; mudar um único bit muda o resto."
    },
    {
      "id": "crc32-faq-8",
      "question": "Devo usar CRC32 ou MD5?",
      "answer": "CRC32 pela rapidez contra erros acidentais, MD5 para fingerprints de 128 bits sem segurança e SHA-256 contra adulteração."
    },
    {
      "id": "crc32-faq-9",
      "question": "Um CRC32 igual prova que o arquivo é autêntico?",
      "answer": "Não, apenas sugere ausência de erro aleatório."
    },
    {
      "id": "crc32-faq-6",
      "question": "O cálculo roda no meu dispositivo?",
      "answer": "Sim, localmente via JavaScript no navegador."
    }
  ]
};
