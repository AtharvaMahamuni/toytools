import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "coin-flipper",
  "name": "Cara ou Coroa Online",
  "seoTitle": "Jogar Moeda (Cara ou Coroa) Online Grátis",
  "description": "Jogue uma moeda virtual justa de 1 a 500 vezes no navegador com Cara/Coroa ou Sim/Não e veja a probabilidade exata da sequência.",
  "tagline": "Cara ou coroa justo uma ou 500 vezes no navegador.",
  "knowledge": {
    "primaryConcepts": [
      "lançamento justo de moeda"
    ],
    "realWorldUseCases": [
      "Decidir rapidamente entre duas opções com Cara/Coroa ou Sim/Não",
      "Simular até 500 jogadas em aulas de probabilidade e estatística",
      "Visualizar que 8 caras em 10 jogadas é totalmente normal",
      "Gerar sorteios imparciais sem upload pela API Web Crypto"
    ],
    "commonMistakes": [
      "Achar que após 4 caras seguidas a chance de coroa aumenta",
      "Desconfiar da aleatoriedade só porque 10 jogadas deram 8 a 2"
    ]
  },
  "faqs": [
    {
      "id": "coin-faq-1",
      "question": "O cara ou coroa digital é realmente 50/50?",
      "answer": "Sim, ainda mais justo que uma moeda física, pois usa o gerador criptográfico do navegador eliminando viés físico."
    },
    {
      "id": "coin-faq-2",
      "question": "Por que tirei oito caras em dez jogadas?",
      "answer": "Uma divisão tão desigual ou pior acontece em cerca de 11% das séries de 10 (cerca de 1 em cada 9 tentativas)."
    },
    {
      "id": "coin-faq-3",
      "question": "Depois de quatro caras seguidas, coroa fica mais provável?",
      "answer": "Não. A moeda não tem memória, então o próximo lance continua tendo exatamente 50% para cada lado."
    },
    {
      "id": "coin-faq-4",
      "question": "Quantas jogadas até parecer equilibrado?",
      "answer": "Por volta de mil lançamentos, quando a proporção costuma ficar entre 47% e 53% em cerca de 95% dos casos."
    },
    {
      "id": "coin-faq-5",
      "question": "Posso jogar por Sim ou Não em vez de Cara ou Coroa?",
      "answer": "Sim, alterne entre Cara e Coroa, Sim e Não, Verdadeiro e Falso ou A e B com contagem acompanhando os rótulos."
    },
    {
      "id": "coin-faq-6",
      "question": "Quantas jogadas posso rodar de uma vez?",
      "answer": "Até 500 lançamentos por clique em linhas de dez com placar ao vivo, tudo sem sair do dispositivo."
    }
  ],
  "guide": {
    "title": "Cara ou coroa e por que séries desiguais são normais",
    "description": "Entenda a estatística de 8 caras em 10 jogadas, a falácia do apostador e quando usar uma moeda para decidir."
  },
  "ui": {
    "engine": {
      "pctUnder1": "menos de 1",
      "pctOver99": "mais de 99",
      "metaFlips": "Jogadas",
      "faces": {
        "heads-tails": [
          "Cara",
          "Coroa"
        ],
        "yes-no": [
          "Sim",
          "Não"
        ],
        "true-false": [
          "Verdadeiro",
          "Falso"
        ],
        "a-b": [
          "A",
          "B"
        ]
      },
      "noteEvenTpl": "{heads} {low} e {tails} {lowTails}. Empate exato em {n} jogadas ocorre só em {pct}% das vezes.",
      "noteUnevenTpl": "{heads} {low}, {tails} {lowTails}. Um resultado tão desigual quanto este aparece em {pct}% das séries de {n} jogadas."
    }
  },
  "fields": {
    "flips": {
      "label": "Quantas jogadas"
    },
    "faces": {
      "label": "Lados",
      "options": {
        "heads-tails": "Cara e Coroa",
        "yes-no": "Sim e Não",
        "true-false": "Verdadeiro e Falso",
        "a-b": "A e B"
      }
    }
  }
};
