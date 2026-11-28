import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Números por Extenso (Inglês)",
  "seoTitle": "Conversor Números por Extenso em Inglês Online",
  "description": "Escreva números por extenso em inglês ou converta palavras inglesas em dígitos até quatrilhões curtos, limpando cifrões e vírgulas.",
  "tagline": "Escreva números por extenso em inglês ou volte a dígitos.",
  "craft": {
    "solves": "Valores colados de planilhas ou faturas trazem símbolos de moeda e separadores de milhar; limpamos com um clique."
  },
  "guide": {
    "title": "Escrevendo números em inglês - Hífens e Escala",
    "description": "Onde entra o hífen em inglês, por que omitir \"and\", leitura dígito a dígito de decimais e diferença entre escala curta e longa."
  },
  "ui": {
    "forwardLabel": "Por extenso →",
    "inverseLabel": "Em dígitos ←",
    "outputLabel": "Resultado",
    "outputPlaceholder": "O resultado aparecerá aqui…",
    "modeAriaLabel": "Direção da conversão",
    "inputAriaLabel": "Entrada",
    "outputAriaLabel": "Resultado convertido",
    "swapLabel": "Trocar",
    "swapAriaLabel": "Trocar entrada e saída",
    "displayName": "Número por extenso",
    "placeholder": "Digite um número (ex. 4213.75) ou palavras numéricas em inglês.",
    "insight": [
      "Segue a escala curta inglesa: billion equivale a mil milhões (10^9), diferente do bilhão em português ou francês antigo.",
      "Hífens aplicam-se apenas a dezenas compostas em inglês (twenty-one, ninety-nine), nunca a hundreds ou thousands.",
      "Decimais são lidos dígito a dígito após \"point\" (four point seven five) sem ambiguidade."
    ],
    "technical": [
      {
        "term": "Escala",
        "detail": "Escala curta inglesa até 999.999.999.999.999"
      },
      {
        "term": "Hífens",
        "detail": "Só dezenas compostas: twenty-one"
      },
      {
        "term": "\"and\"",
        "detail": "Omitido na saída (padrão EUA); aceito na entrada"
      },
      {
        "term": "Decimais",
        "detail": "Lidos dígito por dígito após \"point\""
      },
      {
        "term": "Negativos",
        "detail": "Com \"negative\"; \"minus\" aceito na entrada"
      }
    ],
    "engine": {
      "detNumber": "Número",
      "detWords": "Palavras",
      "errFormatting": "Há caracteres de formatação. Use só dígitos e um ponto decimal.",
      "errDigitsOnly": "Informe um número apenas com dígitos.",
      "errTooLarge": "Grande demais para escrever com exatidão (limite 999,999,999,999,999).",
      "errBadWords": "Não foi possível interpretar isso como número.",
      "metaGrouped": "Agrupado",
      "metaWords": "Palavras",
      "metaCharacters": "Caracteres",
      "recUseTpl": "Usar {val}"
    }
  },
  "knowledge": {
    "summary": "Escreve números por extenso em inglês (escala curta) e lê palavras numéricas de volta para dígitos.",
    "useCases": [
      "Preencher cheques e contratos em inglês sem erro de grafia.",
      "Conferir cifras de contratos ao lado dos algarismos.",
      "Limpar rapidamente cifras coladas com cifrão e separadores.",
      "Comparar valores em inglês evitando erros de escala curta/longa."
    ],
    "mistakes": [
      "Colocar hífen em four-thousand quando apenas twenty-one leva hífen.",
      "Traduzir \"trillion\" inglês (10^12) como trilhão português em escala longa.",
      "Colar símbolo de moeda sem limpar antes."
    ]
  },
  "faqs": [
    {
      "id": "numwords-faq-1",
      "question": "Onde vai o hífen em um número escrito em inglês?",
      "answer": "Apenas entre dezena e unidade (twenty-one, ninety-nine), nunca em hundred ou thousand."
    },
    {
      "id": "numwords-faq-2",
      "question": "Escrevo \"one hundred and five\" ou \"one hundred five\"?",
      "answer": "O padrão americano (usado em cheques) omite o \"and\", enquanto o britânico mantém. Na volta o conversor aceita ambos."
    },
    {
      "id": "numwords-faq-3",
      "question": "Como preencher o valor de um cheque em inglês?",
      "answer": "Escreva a parte inteira por extenso seguida dos centavos sobre 100: 4213.75 fica \"Four thousand two hundred thirteen and 75/100\"."
    },
    {
      "id": "numwords-faq-4",
      "question": "Por que 4.75 lê \"four point seven five\"?",
      "answer": "Ler dígito por dígito elimina ambiguidade a partir de três casas decimais."
    },
    {
      "id": "numwords-faq-5",
      "question": "O que é a escala curta?",
      "answer": "Cada nome multiplica o anterior por mil: million (10^6), billion (10^9 = bilhão no Brasil), trillion (10^12)."
    },
    {
      "id": "numwords-faq-6",
      "question": "Meu valor tinha cifrão e vírgulas, o que aconteceu?",
      "answer": "O conversor reconhece moedas e separadores de milhar e oferece extrair 4213.75 em um toque."
    }
  ]
};
