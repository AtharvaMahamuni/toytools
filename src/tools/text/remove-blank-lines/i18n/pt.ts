import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "remove-blank-lines",
  "name": "Remover Linhas em Branco",
  "seoTitle": "Remover Linhas Vazias Online Grátis",
  "description": "Apague linhas em branco ou com apenas espaços instantaneamente no navegador preservando todas as linhas com texto.",
  "tagline": "Elimina linhas vazias mantendo o restante em ordem.",
  "knowledge": {
    "primaryConcepts": [
      "remover linhas em branco"
    ],
    "realWorldUseCases": [
      "Compactar listas coladas com espaços vazios extras",
      "Limpar logs ou exportações CSV antes de importar",
      "Apagar linhas invisíveis que contêm só espaços ou tabs",
      "Organizar arquivos de texto mantendo uma entrada por linha"
    ],
    "commonMistakes": [
      "Esperar que junte todas as linhas em um único parágrafo",
      "Aplicar em fontes Markdown apagando separadores de parágrafo"
    ]
  },
  "faqs": [
    {
      "id": "rbl-faq-1",
      "question": "O que conta como linha em branco?",
      "answer": "Qualquer linha vazia ou que contenha apenas espaços ou tabulações. Linhas com conteúdo visível permanecem na ordem original."
    },
    {
      "id": "rbl-faq-2",
      "question": "Por que remover linhas em branco?",
      "answer": "Para enxugar listas e códigos copiados e preparar arquivos de dados onde filas vazias causariam falhas na importação."
    },
    {
      "id": "rbl-faq-3",
      "question": "Também apaga linhas duplicadas ou espaços extras?",
      "answer": "Não, remove somente linhas inteiras em branco. Use as ferramentas próprias para duplicatas ou espaços extras."
    },
    {
      "id": "rbl-faq-4",
      "question": "Ele junta as linhas restantes em uma só?",
      "answer": "Não. Cada linha com texto mantém sua quebra de linha original; apenas as linhas vazias entre elas somem."
    },
    {
      "id": "rbl-faq-5",
      "question": "Por que linhas com só um espaço foram removidas?",
      "answer": "Porque cada linha é verificada após ignorar bordas, eliminando linhas aparentemente vazias cheias de espaços ocultos."
    },
    {
      "id": "rbl-faq-6",
      "question": "Destrói parágrafos no Markdown?",
      "answer": "Em listas comuns não perde nada, mas em Markdown a linha em branco separa blocos; use apenas em listas e dados."
    },
    {
      "id": "rbl-faq-7",
      "question": "Por que meus espaços propositais sumiram?",
      "answer": "Todas as linhas em branco são removidas por igual; se precisar manter divisões, processe cada bloco separado."
    }
  ],
  "guide": {
    "title": "Remover linhas em branco e normalizar espaços",
    "description": "Como apagar linhas vazias mantendo itens em linhas separadas e quando achatar tudo com Normalizar Espaços."
  },
  "ui": {
    "placeholder": "Cole uma lista ou texto com linhas em branco",
    "outputPlaceholder": "As linhas compactadas aparecerão aqui",
    "sampleText": "Item um\n\n   \nItem dois\n\t\nItem três",
    "handoff": {
      "msgTpl": "Não há linhas vazias para apagar: todas as {n} linhas possuem conteúdo.",
      "siblings": {
        "remove-line-breaks": "Remover Quebras de Linha"
      }
    }
  }
};
