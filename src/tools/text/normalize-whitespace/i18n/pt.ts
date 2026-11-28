import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "normalize-whitespace",
  "name": "Normalizar Espaços",
  "seoTitle": "Normalizar Espaços e Quebras de Linha Online",
  "description": "Substitua qualquer mistura de espaços, tabulações e quebras de linha por um único espaço simples no seu navegador.",
  "tagline": "Padroniza espaços, tabs e quebras em uma linha.",
  "knowledge": {
    "primaryConcepts": [
      "normalização de espaço em branco"
    ],
    "realWorldUseCases": [
      "Transformar endereços multilinha em uma única célula CSV",
      "Limpar espaços inquebráveis e tabs antes de indexação ou scripts",
      "Padronizar trechos copiados de páginas e documentos",
      "Preparar valores de busca ou parâmetros em linha única"
    ],
    "commonMistakes": [
      "Usar esperando manter parágrafos separados",
      "Colar uma tabela inteira esperando manter colunas tabuladas"
    ]
  },
  "faqs": [
    {
      "id": "nw-faq-1",
      "question": "O que faz normalizar espaços em branco?",
      "answer": "Substitui qualquer sequência de espaços, tabs e quebras de linha por um único espaço simples e apara as pontas."
    },
    {
      "id": "nw-faq-2",
      "question": "Diferença para Remover Espaços Extras?",
      "answer": "Remover Espaços Extras preserva as quebras de linha; Normalizar Espaços achata também as quebras deixando tudo em uma linha."
    },
    {
      "id": "nw-faq-3",
      "question": "Quando devo usar?",
      "answer": "Ao transformar textos copiados em várias linhas em uma linha limpa para células CSV, campos de busca ou parâmetros de URL."
    },
    {
      "id": "nw-faq-4",
      "question": "Ele mantém meus parágrafos separados?",
      "answer": "Não. Tudo vira uma linha contínua. Para manter parágrafos, use Remover Espaços Extras ou Aparar Texto."
    },
    {
      "id": "nw-faq-5",
      "question": "O que é normalização de whitespace?",
      "answer": "É padronizar qualquer combinação irregular de espaçamentos em um único espaço simples previsível entre palavras."
    },
    {
      "id": "nw-faq-6",
      "question": "Quais caracteres são padronizados?",
      "answer": "Espaços normais, tabs, quebras LF/CR e espaços Unicode como o espaço inquebrável copiado da web."
    },
    {
      "id": "nw-faq-7",
      "question": "Como padronizar antes de analisar texto?",
      "answer": "Passe a string aqui para garantir que scripts encontrem só espaços simples entre termos. Evite colar tabelas completas."
    },
    {
      "id": "nw-faq-8",
      "question": "Diferença entre normalizar e aparar (trim)?",
      "answer": "Aparar apaga somente as pontas sem tocar no meio; normalizar reescreve tanto as bordas quanto o espaçamento interno."
    },
    {
      "id": "nw-faq-9",
      "question": "É seguro colar registros privados?",
      "answer": "Sim, o processamento acontece inteiramente em JavaScript local no navegador sem envio ao servidor."
    },
    {
      "id": "nw-faq-10",
      "question": "O que acontece com um endereço em várias linhas?",
      "answer": "As linhas se juntam separadas por espaços simples (\"Av. Paulista 1000 São Paulo\") prontas para um campo único."
    }
  ],
  "ui": {
    "placeholder": "Cole texto bagunçado com espaços, tabs ou quebras",
    "outputPlaceholder": "A linha normalizada aparecerá aqui",
    "sampleText": "  Av. Paulista   1000  \n\t São Paulo\n\n  01310-100   ",
    "handoff": {
      "msgTpl": "Isso também converteu {n} quebras de linha em espaços.",
      "siblings": {
        "remove-extra-spaces": "Remover Espaços Extras"
      }
    }
  }
};
