import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Massa Magra",
  "seoTitle": "Calculadora de Massa Magra - Boer, James e Hume",
  "description": "Estime sua massa corporal magra pelas fórmulas de Boer, James e Hume lado a lado, com a diferença em quilogramas entre elas.",
  "tagline": "Boer, James e Hume lado a lado com a diferença em quilos.",
  "craft": {
    "solves": "Em pesos mais altos, Boer e Hume diferem por vários quilos, e exibir um número isolado esconde qual fórmula foi copiada."
  },
  "citation": {
    "problem": "Use para comparar as estimativas de massa magra de Boer, James e Hume a partir de altura, peso e sexo.",
    "nonGoal": "definir dose de medicamento, medir gordura corporal diretamente ou enviar dados."
  },
  "guide": {
    "title": "Como estimar a massa corporal magra",
    "description": "O que é massa magra, como Boer, James e Hume variam em 80 kg e 180 cm e por que o resultado não serve como dose."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (kg, cm)",
        "imperial": "Imperial (lb, in)"
      }
    },
    "sex": {
      "label": "Sexo",
      "options": {
        "male": "Masculino",
        "female": "Feminino"
      }
    },
    "weight": {
      "label": "Peso",
      "help": "Quilogramas no métrico, libras no imperial."
    },
    "height": {
      "label": "Altura",
      "help": "Centímetros no métrico, polegadas totais no imperial. Não metros."
    }
  },
  "ui": {
    "emptyText": "Informe altura, peso e sexo para comparar as estimativas de massa corporal magra de Boer, James e Hume.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "seu sistema de unidades",
      "fieldSex": "o sexo para as fórmulas",
      "fieldWeight": "seu peso",
      "fieldHeight": "sua altura",
      "errHeightCmTpl": "A altura precisa ter ao menos {min} cm. Não use metros: informe centímetros (ex. 180).",
      "errHeightInTpl": "A altura precisa ter ao menos {min} in. Informe polegadas totais.",
      "heroLabel": "Massa corporal magra",
      "heroNote": "Fórmula de Boer",
      "cardJames": "Fórmula de James",
      "cardHume": "Fórmula de Hume",
      "cardSpread": "Diferença entre fórmulas",
      "noteRawGap": "diferença bruta antes do limite",
      "noteMaxMin": "máximo menos mínimo",
      "cardImpliedFat": "Gordura implícita (Boer)",
      "insCompareTpl": "Boer dá {boer}, James dá {james} e Hume dá {hume}. A diferença é de {spread}.",
      "insFatTpl": "A gordura implícita por Boer corresponde a {fat}% do peso corporal. Não é uma medição real.",
      "insCaution": "Essas fórmulas estimam massa magra por altura, peso e sexo. Não substituem exames nem definem dosagens médicas.",
      "insClampedTpl": "{names} ficou fora do peso corporal total e foi limitado. A diferença de {spread} mostra o valor bruto.",
      "wordAnd": "e",
      "decBodyFat": "Estimar gordura corporal por fita métrica",
      "decIdealWeight": "Ver peso ideal por altura e sexo",
      "decBmi": "Conferir IMC com a mesma altura e peso",
      "asmUnits": "Unidades",
      "valMetric": "métrico (kg, cm)",
      "valImperial": "imperial (lb, in)",
      "asmSex": "Sexo",
      "valMale": "masculino",
      "valFemale": "feminino",
      "asmFormulas": "Fórmulas",
      "asmHero": "Principal",
      "valHero": "Boer, referência clínica padrão",
      "q1": "O que é massa corporal magra?",
      "q2": "Por que as três fórmulas discordam?",
      "q3": "Isso serve como dose de remédio?",
      "explanation": "Massa magra é o peso corporal sem gordura. Boer (1984), James (1976) e Hume (1966) estimam esse valor a partir de altura, peso e sexo. Mostrar as três juntas revela a variação entre os modelos. Nenhuma substitui exame físico nem define dose clínica."
    }
  },
  "knowledge": {
    "summary": "Estima massa corporal magra a partir de altura, peso e sexo comparando Boer 1984, James 1976 e Hume 1966.",
    "useCases": [
      "Comparar Boer, James e Hume antes de anotar um número.",
      "Estimar quanto do peso na balança corresponde a massa livre de gordura.",
      "Verificar a diferença em quilos entre equações em pesos variados."
    ],
    "mistakes": [
      "Digitar altura em metros (1,8) em vez de centímetros (180).",
      "Usar uma única fórmula para dosagem clínica.",
      "Ler um valor sem o nome da equação correspondente."
    ]
  },
  "faqs": [
    {
      "id": "lean-body-mass-calculator-faq-1",
      "question": "O que é massa corporal magra?",
      "answer": "É o peso corporal sem a gordura: músculos, ossos, órgãos e água. Para um homem de 80 kg e 180 cm, Boer estima 61,4 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-2",
      "question": "Qual a diferença entre Boer, James e Hume?",
      "answer": "São ajustes matemáticos distintos. Boer (1984) é linear; James (1976) usa o quadrado do peso sobre a altura em cm; Hume (1966) retorna 57,8 kg para o mesmo exemplo."
    },
    {
      "id": "lean-body-mass-calculator-faq-3",
      "question": "Por que as três fórmulas divergem?",
      "answer": "Cada uma foi ajustada em uma amostra populacional diferente. A 80 kg e 180 cm variam cerca de 4,9 kg; a 120 kg e 170 cm chegam a 7,5 kg."
    },
    {
      "id": "lean-body-mass-calculator-faq-4",
      "question": "Como calcular com percentual de gordura?",
      "answer": "Use Massa Magra = peso x (1 - percentual de gordura). Com 80 kg e 20%, dá 64 kg. Aqui não medimos gordura diretamente."
    },
    {
      "id": "lean-body-mass-calculator-faq-5",
      "question": "Qual fórmula devo escolher?",
      "answer": "Boer é usada como padrão clínico principal, mantendo James e Hume visíveis para mostrar a margem da estimativa."
    },
    {
      "id": "lean-body-mass-calculator-faq-6",
      "question": "Isso calcula dose de medicamentos?",
      "answer": "Não. Em corpos mais pesados as fórmulas diferem em mais de 7 kg. Qualquer dosagem exige prescrição profissional."
    },
    {
      "id": "lean-body-mass-calculator-faq-7",
      "question": "Por que James cai em pesos muito altos?",
      "answer": "James subtrai um termo quadrático que reduz o resultado em IMCs elevados. Nesses casos observe Boer e Hume."
    }
  ]
};
