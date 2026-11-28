import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Conversor Punycode",
  "seoTitle": "Conversor Punycode - Domínios IDN Unicode e xn--",
  "description": "Converta nomes de domínio internacionalizados (IDNs) entre Unicode e Punycode (xn--) direto no navegador, sem envios.",
  "tagline": "Converta domínios entre Unicode e Punycode xn--.",
  "craft": {
    "solves": "Rótulos DNS colados sem o prefixo xn-- falham ao decodificar; o conversor oferece adicionar xn-- em um clique."
  },
  "guide": {
    "title": "O que é Punycode e como funciona no DNS",
    "description": "Como o Punycode leva acentos ao DNS ASCII e ajuda a revelar domínios falsos por homógrafos."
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
    "displayName": "Punycode",
    "placeholder": "Digite um domínio Unicode (ex. münchen.de) ou xn-- para converter.",
    "insight": "Punycode permite usar domínios com acentos (IDNs) no DNS só ASCII: münchen.de é armazenado como xn--mnchen-3ya.de com prefixo xn--.",
    "technical": [
      {
        "term": "Padrão",
        "detail": "RFC 3492 (Bootstring) usado por IDNA para domínios"
      },
      {
        "term": "Prefixo",
        "detail": "Rótulos codificados começam com \"xn--\""
      },
      {
        "term": "Escopo",
        "detail": "Converte por rótulo entre pontos; ASCII permanece igual"
      },
      {
        "term": "Nota",
        "detail": "Punycode puro sem normalização IDNA completa"
      }
    ],
    "engine": {
      "detAscii": "ASCII",
      "errBadPunycodeTpl": "Rótulo Punycode inválido próximo a \"{bad}\".",
      "recAddPrefix": "Adicionar prefixo xn-- e decodificar"
    }
  },
  "knowledge": {
    "summary": "Converte rótulos de domínio entre Unicode e Punycode (xn--) no navegador para inspecionar IDNs.",
    "useCases": [
      "Conferir um domínio internacionalizado antes de registrar.",
      "Revelar o endereço Unicode real atrás de um link xn--.",
      "Detectar domínios sósias em tentativas de phishing.",
      "Depurar IDNs em e-mail, DNS e certificados TLS."
    ],
    "mistakes": [
      "Esperar conversão da URL inteira em vez de apenas o domínio.",
      "Confundir Punycode reversível com proteção de segurança."
    ]
  },
  "faqs": [
    {
      "id": "puny-faq-1",
      "question": "O que é Punycode?",
      "answer": "Uma codificação RFC 3492 para escrever Unicode usando só letras ASCII, dígitos e hífen aceitos pelo DNS. Assim münchen.de vira xn--mnchen-3ya.de."
    },
    {
      "id": "puny-faq-2",
      "question": "O que significa o prefixo \"xn--\"?",
      "answer": "É o prefixo ACE indicando que aquele rótulo de domínio está codificado em Punycode."
    },
    {
      "id": "puny-faq-3",
      "question": "Por que apenas parte do domínio foi convertida?",
      "answer": "Cada parte separada por ponto é tratada à parte; segmentos já em ASCII como \".com\" ou \".de\" não mudam."
    },
    {
      "id": "puny-faq-4",
      "question": "Como Punycode difere de URL encoding?",
      "answer": "Punycode atua só no domínio (host); codificação por porcentagem (%) cuida do caminho e query string."
    },
    {
      "id": "puny-faq-5",
      "question": "Punycode pode ser usado para enganar usuários?",
      "answer": "Sim, por ataques homógrafos com caracteres parecidos de outros alfabetos. Decodificar o link xn-- revela os caracteres verdadeiros."
    },
    {
      "id": "puny-faq-6",
      "question": "Este conversor faz normalização IDNA completa?",
      "answer": "Ele aplica Punycode RFC 3492 puro por rótulo sem etapas extras de normalização do registrador."
    },
    {
      "id": "puny-faq-7",
      "question": "Diferença entre Punycode e UTF-8?",
      "answer": "UTF-8 codifica páginas e caminhos URL em bytes; Punycode comprime um rótulo de host ao alfabeto ASCII do DNS."
    },
    {
      "id": "puny-faq-8",
      "question": "Punycode é criptografia?",
      "answer": "Não. É uma forma pública e totalmente reversível de representar nomes DNS."
    },
    {
      "id": "puny-faq-9",
      "question": "Por que minha string xn-- não decodifica?",
      "answer": "O rótulo está truncado ou contém caracteres inválidos fora da base-36 após \"xn--\"."
    }
  ]
};
