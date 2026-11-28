import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "remove-tabs",
  "name": "Remover Tabulações",
  "seoTitle": "Substituir Tabulações por Espaços Online",
  "description": "Troque cada caractere tab (\\t) por um espaço simples no navegador sem enviar arquivos, ideal ao colar linhas do Excel.",
  "tagline": "Substitui tabs por espaços simples localmente.",
  "knowledge": {
    "primaryConcepts": [
      "remover tabulações"
    ],
    "realWorldUseCases": [
      "Limpar linhas copiadas de planilhas Excel ou Google Sheets",
      "Eliminar tabs invisíveis antes de validar formulários rígidos",
      "Transformar dados tabulados em texto simples legível",
      "Preparar texto antes de reduzir lacunas duplas"
    ],
    "commonMistakes": [
      "Apagar tabs sem espaço e grudar palavras (NomeIdade)",
      "Esperar conversão de 1 tab em 4 espaços de indentação de código"
    ]
  },
  "faqs": [
    {
      "id": "rt-faq-1",
      "question": "O que faz a ferramenta Remover Tabs?",
      "answer": "Substitui todo caractere de tabulação (U+0009) por um único espaço simples mantendo todo o resto igual."
    },
    {
      "id": "rt-faq-2",
      "question": "Por que trocar por um espaço em vez de apagar?",
      "answer": "Tabs costumam separar palavras ou colunas; apagá-los grudaria \"Nome\\tIdade\" virando \"NomeIdade\"."
    },
    {
      "id": "rt-faq-3",
      "question": "Quando remover tabs ajuda?",
      "answer": "Ao colar células do Excel/Sheets, limpar logs tabulados ou corrigir texto rejeitado por campos que proíbem \\t."
    },
    {
      "id": "rt-faq-4",
      "question": "Ela junta espaços duplos que sobrarem?",
      "answer": "Não. Cada tab vira exatamente 1 espaço; caso gere espaços extras use Remover Espaços Extras depois."
    },
    {
      "id": "rt-faq-5",
      "question": "Por que tabs causam desalinhamento?",
      "answer": "A largura visual do tab varia conforme o programa (8, 4 ou 2 colunas), enquanto espaços mantêm medida fixa."
    },
    {
      "id": "rt-faq-6",
      "question": "Como limpar tabs copiados de planilhas?",
      "answer": "Cole as células aqui: cada \\t inserido pelo Excel entre colunas vira um espaço legível."
    },
    {
      "id": "rt-faq-7",
      "question": "Um tab é igual a quatro espaços?",
      "answer": "Não: tab (U+0009) é um único caractere elástico até a próxima parada, diferente de quatro espaços fixos."
    },
    {
      "id": "rt-faq-8",
      "question": "Por que o alinhamento encolheu ao converter?",
      "answer": "Porque um salto visual largo de tab virou apenas um caractere espaço. Em código, use a conversão de recuo do editor."
    },
    {
      "id": "rt-faq-9",
      "question": "Por que outros espaços não foram alterados?",
      "answer": "O filtro atua exclusivamente sobre \\t para nunca bagunçar o restante do layout."
    }
  ],
  "guide": {
    "title": "Como remover tabs no Excel, Word e código",
    "description": "Substitua o caractere tab (U+0009) por espaço limpo após colar do Excel, Word ou terminais."
  },
  "ui": {
    "placeholder": "Cole texto ou células com tabulações aqui",
    "outputPlaceholder": "O texto com espaços aparecerá aqui",
    "sampleText": "Produto\tPreço\tStatus\nTeclado\t49.90\tEm estoque",
    "handoff": {
      "msgTpl": "Cada tab virou um espaço, deixando {n} sequências de dois ou mais espaços.",
      "siblings": {
        "remove-extra-spaces": "Remover Espaços Extras"
      }
    }
  }
};
