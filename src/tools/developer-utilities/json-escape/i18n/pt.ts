import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Escapar / Desescapar JSON",
  "seoTitle": "Escapar e Desescapar String JSON Online",
  "description": "Escape textos para uso dentro de strings JSON válidas ou desescape uma string JSON de volta para texto puro direto no navegador.",
  "tagline": "Escape texto para strings JSON ou converta de volta.",
  "craft": {
    "solves": "Texto multilinha colado no modo unescape traz quebras de linha reais que violam a gramática JSON."
  },
  "guide": {
    "title": "Como escapar e desescapar strings JSON",
    "description": "Quais caracteres o JSON exige escapar segundo RFC 8259, diferença para URL encode e erros como duplo escape."
  },
  "ui": {
    "forwardLabel": "Escapar →",
    "inverseLabel": "Desescapar ←",
    "outputLabel": "Saída",
    "outputPlaceholder": "O resultado aparecerá aqui…",
    "modeAriaLabel": "Direção da conversão",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Resultado convertido",
    "swapLabel": "Trocar",
    "swapAriaLabel": "Trocar entrada e saída",
    "displayName": "String JSON",
    "placeholder": "Digite texto para escapar ou cole uma string JSON escapada.",
    "insight": "Strings JSON proíbem aspas duplas, barras invertidas e quebras reais sem escape. O escape usa sequências (\\\" \\\\ \\n \\t) conforme a RFC 8259.",
    "technical": [
      {
        "term": "Escapados",
        "detail": "\" \\ e controle U+0000..U+001F (+ U+2028/U+2029)"
      },
      {
        "term": "Sequências",
        "detail": "\\\" \\\\ \\/ \\b \\f \\n \\r \\t e \\uXXXX"
      },
      {
        "term": "Aspas",
        "detail": "Sem aspas externas na saída; aceita ambas ao desescapar"
      },
      {
        "term": "Padrão",
        "detail": "Gramática de string RFC 8259"
      }
    ],
    "engine": {
      "detEscaped": "String JSON escapada",
      "detText": "Texto",
      "errInvalidJsonStr": "Corpo de string JSON inválido (aspa não escapada, caractere de controle ou \\u inválido).",
      "metaCharsIn": "Caracteres entrada",
      "metaEscapedLen": "Tam. escapado",
      "metaCharsOut": "Caracteres saída",
      "metaEscapes": "Sequências escape",
      "metaBytes": "Bytes UTF-8",
      "recNewlines": "Escapar quebras de linha para \\n",
      "recSingleQuotes": "Converter aspas simples para duplas"
    }
  },
  "knowledge": {
    "summary": "Escapa texto para literais JSON e reverte sequências de barra invertida para texto legível no navegador.",
    "useCases": [
      "Colar texto multilinha dentro de uma configuração JSON.",
      "Incorporar um documento JSON inteiro dentro de outro como string.",
      "Preparar trechos de código ou logs para payloads de API.",
      "Ler strings escapadas extraídas de logs como texto limpo."
    ],
    "mistakes": [
      "Escapar duas vezes seguidas duplicando todas as barras invertidas.",
      "Colar quebras de linha cruas diretamente entre aspas JSON."
    ]
  },
  "faqs": [
    {
      "id": "je-faq-1",
      "question": "O que significa escapar uma string JSON?",
      "answer": "Trocar aspas duplas, barras invertidas e quebras de linha por \\\", \\\\ e \\n para manter o JSON sintaticamente válido."
    },
    {
      "id": "je-faq-2",
      "question": "Quais caracteres o JSON exige escapar?",
      "answer": "Aspas duplas (\"), barra invertida (\\) e caracteres de controle U+0000 a U+001F. Acentos e emojis são válidos diretamente."
    },
    {
      "id": "je-faq-3",
      "question": "A saída inclui as aspas externas?",
      "answer": "Não, apenas o conteúdo interno para você colar dentro das aspas do seu JSON. Ao desescapar aceita ambos."
    },
    {
      "id": "je-faq-4",
      "question": "Por que o JSON falha após eu colar texto?",
      "answer": "Quase sempre por uma aspa dupla sem escape ou quebra de linha real que interrompe a string."
    },
    {
      "id": "je-faq-5",
      "question": "Diferença entre escape JSON e URL encode?",
      "answer": "Escape JSON protege strings com barras invertidas; URL encode usa %20 para endereços web."
    },
    {
      "id": "je-faq-6",
      "question": "Como reverter uma string JSON escapada?",
      "answer": "Cole no modo desescapar: \\n volta a ser quebra de linha real e \\\" volta a aspas."
    },
    {
      "id": "je-faq-7",
      "question": "Posso escapar um documento JSON inteiro como string?",
      "answer": "Sim, muito comum ao aninhar payloads; apenas observe a multiplicação de barras se repetir níveis."
    },
    {
      "id": "je-faq-8",
      "question": "Meu texto é enviado para algum servidor?",
      "answer": "Não. Tudo roda localmente no seu navegador."
    }
  ]
};
