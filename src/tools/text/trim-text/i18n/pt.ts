import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "trim-text",
  "name": "Aparar Espaços (Trim)",
  "seoTitle": "Remover Espaços nas Bordas da Linha Online",
  "description": "Remova espaços e tabulações no início e fim de cada linha no navegador mantendo o espaçamento interno intacto.",
  "tagline": "Limpa bordas e recuos de cada linha localmente.",
  "knowledge": {
    "primaryConcepts": [
      "trim de texto"
    ],
    "realWorldUseCases": [
      "Tirar recuos de indentação em código copiado",
      "Excluir espaços invisíveis no fim antes de importar CSV ou Excel",
      "Limpar cupons ou códigos copiados com margem",
      "Evitar falhas de comparação exata por trailing space"
    ],
    "commonMistakes": [
      "Esperar redução de espaços duplos no meio das frases",
      "Achar que linhas em branco serão removidas da lista"
    ]
  },
  "faqs": [
    {
      "id": "trm-faq-1",
      "question": "O que faz Aparar Texto?",
      "answer": "Remove espaços e tabs apenas do início e do fim de cada linha sem modificar palavras ou espaços no meio."
    },
    {
      "id": "trm-faq-2",
      "question": "Por que espaços no final da linha dão problema?",
      "answer": "São invisíveis e quebram buscas exatas, validações de cupom, colunas CSV e regras de linter em código."
    },
    {
      "id": "trm-faq-3",
      "question": "Também junta espaços duplos no meio da frase?",
      "answer": "Não. Ele atua somente nas extremidades das linhas; para espaços internos repetidos use Remover Espaços Extras."
    },
    {
      "id": "trm-faq-4",
      "question": "Ele apaga linhas vazias?",
      "answer": "Linhas que tinham apenas espaços ficam vazias, mas continuam existindo. Use Remover Linhas em Branco depois se quiser excluí-las."
    },
    {
      "id": "trm-faq-5",
      "question": "Como remover recuo de código colado?",
      "answer": "Cole o trecho e todas as linhas perderão o recuo à esquerda mantendo as instruções originais."
    },
    {
      "id": "trm-faq-6",
      "question": "Qual a diferença para ARRUMAR (TRIM) do Excel?",
      "answer": "No Excel, a função também junta espaços duplos no meio; aqui limpamos estritamente as bordas de cada linha."
    },
    {
      "id": "trm-faq-7",
      "question": "Funciona por linha ou no bloco inteiro?",
      "answer": "Cada linha é aparada separadamente, ao contrário de um String.trim() simples que limparia só início e fim do texto todo."
    },
    {
      "id": "trm-faq-8",
      "question": "Por que sobraram espaços entre palavras?",
      "answer": "Para preservar alinhamentos intencionais internos; limpe o interior depois se necessário."
    },
    {
      "id": "trm-faq-9",
      "question": "Por que as linhas vazias continuaram?",
      "answer": "Aparar nunca exclui quebras de linha nem altera o total de linhas do texto."
    }
  ],
  "guide": {
    "title": "Como aparar espaços em código e planilhas",
    "description": "Como funciona o trim linha a linha, diferenças frente ao Excel e erros causados por espaços ocultos."
  },
  "ui": {
    "placeholder": "Cole linhas com espaços nas bordas ou recuo",
    "outputPlaceholder": "As linhas aparadas aparecerão aqui",
    "sampleText": "   primeira linha   \n\t  segunda linha  \t\n   total  =  42   ",
    "handoff": {
      "msgTpl": "As bordas foram limpas, mas restam {n} lacunas de múltiplos espaços dentro das linhas.",
      "siblings": {
        "remove-extra-spaces": "Remover Espaços Extras"
      }
    }
  }
};
