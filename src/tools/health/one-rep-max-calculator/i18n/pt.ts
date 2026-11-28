import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de 1RM",
  "seoTitle": "Calculadora de 1RM - Carga Máxima e Percentuais",
  "description": "Estime seu 1RM (uma repetição máxima) pelas fórmulas de Epley, Brzycki, Lombardi e O'Conner junto com a tabela completa de percentuais.",
  "tagline": "Seu 1RM por quatro fórmulas e tabela pronta de percentuais.",
  "craft": {
    "solves": "Acima de cinco repetições as quatro equações passam a divergir pela resistência muscular; exibimos a faixa inteira para evitar falsa precisão."
  },
  "guide": {
    "title": "Como estimar sua repetição máxima (1RM)",
    "description": "Entenda Epley e Brzycki, por que divergem acima de dez repetições e como transformar o 1RM em pesos de trabalho."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "kg": "Quilogramas",
        "lb": "Libras"
      }
    },
    "weight": {
      "label": "Peso levantado",
      "help": "A carga total da barra na série concluída."
    },
    "reps": {
      "label": "Repetições",
      "suffix": "reps",
      "help": "Considere séries levadas perto da falha; séries fáceis subestimam o máximo."
    }
  },
  "ui": {
    "emptyText": "Informe o peso levantado e as repetições realizadas para estimar sua repetição máxima (1RM).",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "sua unidade",
      "fieldWeight": "o peso levantado",
      "fieldReps": "as repetições realizadas",
      "errWeightZero": "Informe um peso maior que zero para estimar o 1RM.",
      "errRepsRange": "Essa quantidade de repetições sai da faixa confiável. Tente até 15 reps.",
      "heroLabel": "1RM estimado",
      "noteSingleRep": "levantado uma vez: este é o próprio máximo",
      "noteFromSetTpl": "com {w} {u} em {reps} reps",
      "cardSpread": "Amplitude das fórmulas",
      "spreadValTpl": "{lo} a {hi} {u}",
      "formulaTpl": "Fórmula {name}",
      "pctRowTpl": "{pct}% (cerca de {reps} reps)",
      "bandEndurance": "Resistência (65 a 75%)",
      "bandHypertrophy": "Hipertrofia (75 a 85%)",
      "bandStrength": "Força (85 a 100%)",
      "insSingleRep": "Uma única repetição dispensa estimativa: o peso levantado já é seu 1RM.",
      "insSummaryTpl": "{w} {u} para {reps} repetições aponta um 1RM perto de {avg}. As quatro equações ficam entre {lo} e {hi} {u}.",
      "insLowReps": "Séries de cinco repetições ou menos geram a estimativa mais confiável.",
      "insHighRepsTpl": "Com {reps} repetições as equações se afastam porque entra resistência muscular. Prefira 3 a 5 reps para mais precisão.",
      "insCaution": "É uma estimativa matemática, não um aval direto. Suba progressivamente com barras de segurança ou ajudante.",
      "vizTitleTpl": "Cargas de treino sobre seu máximo de {max}",
      "vizValTpl": "{load} a 80%",
      "vizDescTpl": "Treinos de hipertrofia costumam ficar entre {lo} e {hi} {u}; força pura fica acima.",
      "vizHighlight": "faixa habitual de trabalho",
      "asmUnit": "Unidade",
      "valKg": "quilogramas",
      "valLb": "libras",
      "asmFormulas": "Fórmulas",
      "asmSet": "Qualidade da série",
      "valFailure": "executada perto da falha",
      "q1": "Como calcular meu 1RM?",
      "q2": "Qual fórmula de 1RM é mais exata?",
      "q3": "Com qual percentual devo treinar?",
      "explanation": "O 1RM é a carga máxima levantada uma vez com boa forma. Epley, Brzycki, Lombardi e O'Conner calculam esse teto por séries submáximas, convergindo entre 3 e 5 reps e afastando-se acima de 10."
    }
  },
  "knowledge": {
    "summary": "Estima seu máximo para uma repetição usando quatro fórmulas consagradas e entrega toda a tabela de percentuais de carga.",
    "useCases": [
      "Converter o último treino pesado em cargas percentuais para a semana seguinte.",
      "Acompanhar ganhos de força sem testar cargas máximas perigosas toda hora.",
      "Definir pesos iniciais ao retornar a agachamento, supino ou levantamento terra."
    ],
    "mistakes": [
      "Calcular com base em série confortável longe da falha.",
      "Usar séries de 12-15 repetições esperando alta exatidão de força máxima.",
      "Tentar levantar o 1RM estimado sem aquecimento progressivo."
    ]
  },
  "faqs": [
    {
      "id": "one-rep-max-calculator-faq-1",
      "question": "Como calculo meu 1RM?",
      "answer": "Use uma série pesada perto da falha. Epley calcula peso x (1 + reps/30): 100 kg para 5 reps dá ~117 kg. Aqui tiramos a média de quatro fórmulas."
    },
    {
      "id": "one-rep-max-calculator-faq-2",
      "question": "Qual fórmula de 1RM é mais precisa?",
      "answer": "Entre 3 e 5 reps elas quase empatam dentro de 2%. Acima de 12 reps diferem em 10% ou mais, por isso a faixa completa é o dado honesto."
    },
    {
      "id": "one-rep-max-calculator-faq-3",
      "question": "Em qual percentual do máximo treinar?",
      "answer": "Força acima de 85% (1-5 reps), hipertrofia de 70 a 85% (6-12 reps) e resistência abaixo de 70%. A tabela converte tudo direto em carga."
    },
    {
      "id": "one-rep-max-calculator-faq-4",
      "question": "Quantas repetições são ideais para estimar?",
      "answer": "De 3 a 5 repetições perto da falha, com pouca extrapolação e alta segurança."
    },
    {
      "id": "one-rep-max-calculator-faq-5",
      "question": "Posso tentar imediatamente a carga máxima calculada?",
      "answer": "Não direto. Progrida com séries de aquecimento, use travas de segurança ou parceiro e interrompa se a técnica falhar."
    },
    {
      "id": "one-rep-max-calculator-faq-6",
      "question": "Funciona em qualquer exercício?",
      "answer": "Rende melhor nos básicos compostos (agachamento, supino, terra, desenvolvimento). Em exercícios isolados o ruído é bem maior."
    }
  ]
};
