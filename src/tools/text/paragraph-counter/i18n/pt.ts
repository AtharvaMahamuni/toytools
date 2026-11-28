import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "paragraph-counter",
  "name": "Contador de Parágrafos",
  "seoTitle": "Contador de Parágrafos Online Grátis",
  "description": "Conte parágrafos, frases, palavras e linhas separados por linhas em branco direto no navegador, sem enviar seu texto.",
  "tagline": "Conta parágrafos divididos por linhas em branco.",
  "knowledge": {
    "primaryConcepts": [
      "contador de parágrafos"
    ],
    "realWorldUseCases": [
      "Conferir número de parágrafos em redações ou artigos",
      "Evitar blocos gigantes difíceis de ler na tela do celular",
      "Checar se textos colados do Word mantiveram divisões de bloco",
      "Avaliar densidade visual junto de frases e palavras"
    ],
    "commonMistakes": [
      "Achar que uma quebra simples (Enter uma vez) cria novo parágrafo",
      "Deixar espaço oculto na linha do meio impedindo a separação"
    ]
  },
  "faqs": [
    {
      "id": "pc-faq-1",
      "question": "Como funciona o contador de parágrafos?",
      "answer": "Divide o texto onde há linhas completamente vazias. Cada bloco contínuo sem linhas vazias conta como 1 parágrafo."
    },
    {
      "id": "pc-faq-2",
      "question": "O que define um parágrafo?",
      "answer": "Um bloco de texto separado dos blocos vizinhos por uma ou mais linhas em branco, convenção padrão em textos digitais e web."
    },
    {
      "id": "pc-faq-3",
      "question": "Quantos parágrafos deve ter uma redação ou artigo?",
      "answer": "Redações clássicas costumam ter cerca de 5 parágrafos; em artigos web recomenda-se de 2 a 4 frases por ideia."
    },
    {
      "id": "pc-faq-4",
      "question": "Qual é o tamanho ideal de parágrafo para a web?",
      "answer": "Entre 2 e 4 frases e até 100 a 150 palavras no máximo para evitar muros de texto difíceis no celular."
    },
    {
      "id": "pc-faq-5",
      "question": "Qual a diferença para contar frases?",
      "answer": "Frases medem orações encerradas com pontuação final; parágrafos medem blocos visuais separados por linha vazia."
    },
    {
      "id": "pc-faq-6",
      "question": "Por que contar parágrafos?",
      "answer": "Ajuda a conferir consistência estrutural, atender requisitos de trabalhos e notar se blocos acabaram colados num só bloco."
    },
    {
      "id": "pc-faq-8",
      "question": "O que separa um parágrafo do outro exatamente?",
      "answer": "Uma linha totalmente vazia sem nenhum caractere. Se houver até um espaço ou tab nessa linha, os blocos viram 1 parágrafo só."
    },
    {
      "id": "pc-faq-9",
      "question": "Diferença entre parágrafo e seção?",
      "answer": "Uma seção reúne vários parágrafos sob um título (um título isolado entre linhas vazias também registra como 1 bloco)."
    },
    {
      "id": "pc-faq-10",
      "question": "Itens de lista contam como parágrafos separados?",
      "answer": "Apenas se houver linha vazia entre cada item; itens em linhas seguidas contam juntos como 1 parágrafo."
    },
    {
      "id": "pc-faq-11",
      "question": "Por que a contagem mudou ao colar do Word?",
      "answer": "Muitas vezes o Word cola apenas quebras simples em vez de linhas vazias. Quebras visuais automáticas na margem nunca alteram o total."
    },
    {
      "id": "pc-faq-7",
      "question": "A ferramenta envia meu texto para algum servidor?",
      "answer": "Não. Toda análise acontece localmente no seu navegador sem cadastro nem upload."
    }
  ],
  "guide": {
    "title": "Contador de parágrafos: como funciona a detecção",
    "description": "Entenda a divisão por linhas em branco, tamanho ideal na web e por que colar do Word pode juntar parágrafos."
  },
  "ui": {
    "emptyMessage": "Cole ou digite um texto para contar parágrafos.",
    "sampleText": "A raposa marrom saltou perto da velha fazenda. Uma brisa leve balançava as folhas do carvalho.\n\nPássaros cantavam nos galhos acima da trilha ensolarada. Mais abaixo corria um riacho entre pedras.\n\nA raposa parou observando as colinas douradas no fim da tarde de verão.",
    "statParagraphs": "Parágrafos",
    "statSentences": "Frases",
    "statWords": "Palavras",
    "statLines": "Linhas",
    "engine": {
      "paraSingleOneTpl": "{n} quebra de linha simples não divide parágrafos, portanto conta como um bloco",
      "paraSingleManyTpl": "{n} quebras de linha simples não dividem parágrafos, portanto conta como um bloco"
    }
  }
};
