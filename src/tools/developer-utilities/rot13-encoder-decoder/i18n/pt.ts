import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Codificador e Decodificador ROT13",
  "seoTitle": "Codificador e Decodificador ROT13 Online",
  "description": "Codifique ou decodifique texto com ROT13 (deslocamento de 13 letras) de uma só vez no navegador. Não é criptografia segura.",
  "tagline": "Texto ROT13 instantâneo: a mesma passagem vai e volta.",
  "craft": {
    "solves": "Muitos procuram um decodificador separado sem saber que o ROT13 é simétrico e aplicá-lo duas vezes restaura o original."
  },
  "guide": {
    "title": "O que é ROT13 e como funciona",
    "description": "Entenda como a rotação de 13 letras atua como seu próprio inverso, ideal para ocultar spoilers sem ser criptografia."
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
    "displayName": "ROT13",
    "placeholder": "Digite ou cole texto; ROT13 funciona igualmente nos dois sentidos.",
    "craftNote": "ROT13 é simétrico: aplicar a cifra duas vezes devolve exatamente o texto original.",
    "insight": "ROT13 avança cada letra latina em 13 posições no alfabeto (A vira N e N vira A). Aplicado duas vezes retorna ao início - útil para spoilers, nunca para senhas.",
    "technical": [
      {
        "term": "Cifra",
        "detail": "Deslocamento César de 13 sobre A-Z e a-z"
      },
      {
        "term": "Autoinverso",
        "detail": "encode(encode(x)) = x em qualquer direção"
      },
      {
        "term": "Intocados",
        "detail": "Dígitos, pontuação, espaços e letras com acento"
      },
      {
        "term": "Segurança",
        "detail": "Nenhuma: apenas ofuscação simples"
      }
    ],
    "engine": {
      "detText": "Texto",
      "metaRotated": "Letras rotacionadas",
      "metaUnchanged": "Caracteres inalterados",
      "metaLength": "Comprimento",
      "metaBytes": "Bytes UTF-8"
    }
  },
  "knowledge": {
    "summary": "Desloca letras latinas em 13 posições para codificar ou decodificar ROT13 em uma única passada local.",
    "useCases": [
      "Ler spoilers ou respostas ocultas em fóruns.",
      "Esconder dicas de quebra-cabeças e geocaching.",
      "Ocultar gabaritos logo abaixo de perguntas.",
      "Praticar cifras clássicas em exercícios de código."
    ],
    "mistakes": [
      "Usar ROT13 para proteger senhas ou dados sensíveis.",
      "Esperar que números ou sinais gráficos sejam transformados."
    ]
  },
  "faqs": [
    {
      "id": "rot13-faq-1",
      "question": "O que é ROT13?",
      "answer": "Uma cifra por substituição que desloca cada letra latina em 13 lugares (A vira N), mantendo maiúsculas e ignorando números e pontuação."
    },
    {
      "id": "rot13-faq-2",
      "question": "Por que codificar e decodificar dão o mesmo?",
      "answer": "Como o alfabeto tem 26 letras, duas rotações de 13 somam 26 e devolvem o texto idêntico ao ponto de partida."
    },
    {
      "id": "rot13-faq-3",
      "question": "ROT13 é criptografia?",
      "answer": "Não. Sem chave secreta qualquer um reverte na hora. Serve apenas para ofuscar leitura rápida de spoilers."
    },
    {
      "id": "rot13-faq-4",
      "question": "Meu texto é enviado a algum lugar?",
      "answer": "Não. Tudo roda localmente no seu navegador."
    },
    {
      "id": "rot13-faq-5",
      "question": "Para que serve o ROT13 hoje?",
      "answer": "Ocultar spoilers em fóruns, dicas de enigmas, respostas de quiz e exemplos didáticos em programação."
    },
    {
      "id": "rot13-faq-6",
      "question": "O que acontece com números, pontuação e acentos?",
      "answer": "Ficam totalmente intactos; ROT13 atua apenas nas 26 letras A-Z e a-z."
    },
    {
      "id": "rot13-faq-7",
      "question": "Qual a relação com a cifra de César?",
      "answer": "É uma cifra de César com deslocamento fixo de 13, o único deslocamento simétrico em 26 letras."
    }
  ]
};
