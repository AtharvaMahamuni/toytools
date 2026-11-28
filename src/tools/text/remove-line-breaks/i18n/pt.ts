import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "remove-line-breaks",
  "name": "Remover Quebras de Linha",
  "seoTitle": "Remover Quebras de Linha do Texto Online",
  "description": "Remova quebras de linha de textos copiados de PDF ou e-mail e junte tudo em um parágrafo contínuo com espaço simples no navegador.",
  "tagline": "Une linhas partidas em um parágrafo contínuo.",
  "knowledge": {
    "primaryConcepts": [
      "remover quebras de linha"
    ],
    "realWorldUseCases": [
      "Consertar frases partidas ao copiar de arquivos PDF",
      "Limpar quebras fixas de e-mails formatados em largura fixa",
      "Preparar notas de várias linhas para um bloco corrido",
      "Remover quebras LF e CRLF sem colar palavras juntas"
    ],
    "commonMistakes": [
      "Usar pensando que apagará só linhas vazias (use Remover Linhas em Branco)",
      "Colar múltiplos parágrafos juntos esperando manter separação"
    ]
  },
  "faqs": [
    {
      "id": "remove-line-breaks-faq-1",
      "question": "O que faz Remover Quebras de Linha?",
      "answer": "Substitui retornos duros por um único espaço simples e apara as pontas, restaurando o fluxo contínuo do parágrafo."
    },
    {
      "id": "remove-line-breaks-faq-2",
      "question": "Sobram espaços duplos onde havia quebra?",
      "answer": "Não. Cada quebra de linha e quaisquer espaços ou tabs adjacentes viram exatamente um espaço simples."
    },
    {
      "id": "remove-line-breaks-faq-3",
      "question": "Qual a diferença para Remover Linhas em Branco?",
      "answer": "Aqui todas as linhas se fundem em um bloco; Remover Linhas em Branco exclui apenas as filas vazias mantendo o resto separado."
    },
    {
      "id": "remove-line-breaks-faq-4",
      "question": "Por que o texto copiado vem quebrado?",
      "answer": "PDFs, clientes de e-mail e editores inserem quebras duras ao atingir a margem visual de cada linha."
    },
    {
      "id": "remove-line-breaks-faq-5",
      "question": "Ele apaga somente as linhas vazias?",
      "answer": "Não, junta todas as linhas em sequência contínua. Para manter cada item na sua linha use Remover Linhas em Branco."
    },
    {
      "id": "remove-line-breaks-faq-6",
      "question": "As palavras podem grudar sem espaço?",
      "answer": "Nunca nesta ferramenta: cada quebra vira um espaço garantido entre a última palavra e a próxima."
    },
    {
      "id": "remove-line-breaks-faq-7",
      "question": "Por que meus parágrafos foram unidos?",
      "answer": "A ferramenta não diferencia quebra automática de PDF de fim de parágrafo; limpe um parágrafo por vez para preservá-los."
    },
    {
      "id": "remove-line-breaks-faq-8",
      "question": "Por que ficaram hífens soltos de um PDF?",
      "answer": "Hifenização de PDF na margem (\"informa-\\nção\") mantém o hífen formando \"informa- ção\"; remova \"- \" depois se necessário."
    }
  ],
  "guide": {
    "title": "Como remover quebras de linha de texto copiado",
    "description": "Junte linhas quebradas de PDF e e-mail (LF/CRLF) com espaço único e veja quando usar Remover Linhas em Branco."
  },
  "ui": {
    "placeholder": "Cole linhas partidas de um PDF ou e-mail aqui",
    "outputPlaceholder": "O parágrafo contínuo aparecerá aqui",
    "sampleText": "Este parágrafo foi copiado de um\narquivo PDF que inseriu\nquebras no meio das frases.",
    "handoff": {
      "msgTpl": "{n} parágrafos agora formam um único bloco contínuo de texto.",
      "siblings": {
        "remove-blank-lines": "Remover Linhas em Branco"
      }
    }
  }
};
