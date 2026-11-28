import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "random-choice-picker",
  "name": "Seletor Aleatório de Opções",
  "seoTitle": "Escolher Opção Aleatória ou Embaralhar Lista",
  "description": "Cole opções uma por linha para sortear um vencedor ou embaralhar toda a lista em ordem aleatória justa direto no navegador.",
  "tagline": "Sorteie uma opção ou embaralhe toda a lista localmente.",
  "knowledge": {
    "primaryConcepts": [
      "seletor aleatório (Fisher-Yates)"
    ],
    "realWorldUseCases": [
      "Decidir rapidamente o que comer, assistir ou quem começa",
      "Definir ordem aleatória de apresentações sem repetição",
      "Sortear ou embaralhar até 2000 opções coladas de planilhas",
      "Dividir em um toque listas coladas numa linha com vírgulas"
    ],
    "commonMistakes": [
      "Colar tudo separado por vírgulas na mesma linha",
      "Deixar opção repetida na lista dobrando sua chance"
    ]
  },
  "faqs": [
    {
      "id": "choicepick-faq-1",
      "question": "Por que minha lista inteira contou como uma opção só?",
      "answer": "Porque a ferramenta lê uma opção por linha. Quando vê tudo numa linha com vírgulas ou ponto e vírgula, oferece um botão para dividir na hora."
    },
    {
      "id": "choicepick-faq-2",
      "question": "Como colocar toda a lista em ordem aleatória?",
      "answer": "Mude o modo para \"Colocar todas em ordem aleatória\" e cada opção sairá numerada uma única vez do topo ao fim."
    },
    {
      "id": "choicepick-faq-3",
      "question": "A escolha é realmente aleatória?",
      "answer": "Sim. Usa embaralhamento Fisher-Yates com a API Web Crypto segura do navegador sem viés."
    },
    {
      "id": "choicepick-faq-4",
      "question": "E se eu continuar sorteando até gostar da resposta?",
      "answer": "Significa que você já escolheu: perceber frustração no primeiro sorteio revela o que realmente quer."
    },
    {
      "id": "choicepick-faq-5",
      "question": "Uma opção repetida altera as chances?",
      "answer": "Sim, itens duplicados ocupam duas vagas e saem duas vezes mais; limpe antes com Remover Linhas Duplicadas se for acidental."
    },
    {
      "id": "choicepick-faq-6",
      "question": "Quantas opções posso colar?",
      "answer": "Até 2000 linhas e até 50 sorteios por vez, tudo rodando no seu dispositivo sem upload nem gravação em servidor."
    }
  ],
  "guide": {
    "title": "Resolvendo decisões travadas com seletor aleatório",
    "description": "Como sortear opções ou embaralhar listas completas, evitar erro de lista numa linha e garantir imparcialidade Fisher-Yates."
  },
  "ui": {
    "engine": {
      "separators": {
        "commas": "vírgulas",
        "semicolons": "ponto e vírgula",
        "\"or\"": "\"ou\"",
        "pipes": "barras"
      },
      "noteCompoundTpl": "Isso é uma única opção com {separator} dentro, então não há entre o que escolher.",
      "fixSplitTpl": "Dividir em {n} opções",
      "errEmpty": "Adicione pelo menos uma opção, uma por linha.",
      "metaOptions": "Opções",
      "metaOrder": "Ordem",
      "valAllShuffled": "todas embaralhadas",
      "metaEach": "Cada opção",
      "valRatioTpl": "1 em {n}"
    }
  },
  "fields": {
    "options": {
      "label": "Opções",
      "placeholder": "Uma opção por linha",
      "help": "Uma opção por linha. Linhas vazias são ignoradas."
    },
    "mode": {
      "label": "O que fazer",
      "options": {
        "pick": "Sortear vencedor",
        "order": "Colocar todas em ordem aleatória"
      }
    },
    "count": {
      "label": "Quantas escolher"
    }
  }
};
