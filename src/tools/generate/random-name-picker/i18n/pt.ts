import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "random-name-picker",
  "name": "Sorteador de Nomes Online",
  "seoTitle": "Sortear Nomes Aleatórios Online Sem Repetição",
  "description": "Sorteie um ou vários nomes de uma lista sem repetir no navegador e identifique nomes duplicados que distorcem as chances na hora.",
  "tagline": "Sorteio justo de nomes sem repetições no seu dispositivo.",
  "knowledge": {
    "primaryConcepts": [
      "sorteio justo de nomes"
    ],
    "realWorldUseCases": [
      "Sortear alunos em aula ou ordem de apresentação em equipe",
      "Escolher vários ganhadores de rifa sem repetir a mesma pessoa",
      "Detectar nomes repetidos ocultos por maiúsculas ou espaços",
      "Processar listas confidenciais localmente sem enviar à nuvem"
    ],
    "commonMistakes": [
      "Deixar nome repetido com letras minúsculas/maiúsculas distintas",
      "Colar lista separada por vírgula pensando que divide sobrenomes"
    ]
  },
  "faqs": [
    {
      "id": "namepick-faq-1",
      "question": "Como sortear um nome aleatório de uma lista?",
      "answer": "Cole um nome por linha e faça o sorteio. Linhas vazias e espaços nas pontas são ignorados automaticamente."
    },
    {
      "id": "namepick-faq-2",
      "question": "Posso sortear vários nomes sem repetir?",
      "answer": "Sim: aumente a quantidade deixando ativa a opção de nunca sortear o mesmo item duas vezes."
    },
    {
      "id": "namepick-faq-3",
      "question": "Nomes repetidos alteram o sorteio?",
      "answer": "Sim, dobram a chance daquela pessoa. A ferramenta avisa após cada sorteio (ignorando caixa e espaços) e remove duplicados em um toque."
    },
    {
      "id": "namepick-faq-4",
      "question": "Minha lista de nomes é enviada pela internet?",
      "answer": "Não. Tudo roda localmente no navegador e nenhuma lista é gravada em servidores."
    },
    {
      "id": "namepick-faq-5",
      "question": "Por que o mesmo nome sai seguido?",
      "answer": "Se houver duplicata, o alerta aponta; em lista limpa é agrupamento normal em listas pequenas. Para rodízio real, sorteie vários de uma vez."
    },
    {
      "id": "namepick-faq-6",
      "question": "O que houve com minha lista separada por vírgulas?",
      "answer": "O sorteador lê estritamente por linhas para não quebrar nomes no formato \"Sobrenome, Nome\". Use Localizar e Substituir se quiser trocar vírgulas por quebras."
    },
    {
      "id": "namepick-faq-7",
      "question": "Quantos nomes posso colar?",
      "answer": "Até 2000 nomes e até 100 sorteados por vez, limitando automaticamente ao total da lista quando sem repetição."
    }
  ],
  "guide": {
    "title": "Como sortear nomes com justiça de uma lista",
    "description": "Entenda sorteios sem repetição, por que nomes duplicados (\"Ana\" / \"ana\") distorcem rifas e como corrigir em um clique."
  },
  "ui": {
    "engine": {
      "errEmpty": "Adicione pelo menos um nome, um por linha.",
      "metaNames": "Nomes",
      "metaPicked": "Sorteados",
      "metaEach": "Cada nome",
      "valRatioTpl": "1 em {n}",
      "metaCapped": "Limitado",
      "valHoldsTpl": "a lista tem {n}",
      "noteDupSingleTpl": "{name} aparece {count} vezes na lista, tendo {count} chances em {total} enquanto todos os outros têm 1.",
      "noteDupManyOneTpl": "{name} aparece {count} vezes e {others} outro nome está repetido: {name} tem {count} chances em {total}.",
      "noteDupManyOtherTpl": "{name} aparece {count} vezes e {others} outros nomes se repetem: {name} tem {count} chances em {total}.",
      "fixDupOne": "Remover 1 duplicata",
      "fixDupManyTpl": "Remover {n} duplicatas"
    }
  },
  "fields": {
    "names": {
      "label": "Nomes",
      "placeholder": "Um nome por linha",
      "help": "Cole a lista: um nome por linha, linhas vazias ignoradas."
    },
    "count": {
      "label": "Quantos sortear"
    },
    "unique": {
      "label": "Nunca sortear o mesmo espaço duas vezes",
      "help": "Desligado recoloca cada nome na urna a cada retirada."
    }
  }
};
