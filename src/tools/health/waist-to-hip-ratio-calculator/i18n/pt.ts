import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora Relação Cintura-Quadril",
  "seoTitle": "Relação Cintura-Quadril (RCQ) - Limites OMS 2008",
  "description": "Calcule sua relação cintura-quadril (RCQ / WHR) e confira os cortes da OMS 2008 para homens e mulheres. Não calcula cintura-estatura.",
  "tagline": "Cintura dividida por quadril com a faixa da OMS por sexo.",
  "craft": {
    "solves": "Informar cintura em polegadas junto a quadril em centímetros ainda divide normalmente e gera uma razão falsa sem aviso claro."
  },
  "citation": {
    "problem": "Divide circunferência da cintura pelo quadril e compara aos cortes da OMS 2008 segundo o sexo.",
    "nonGoal": "diagnosticar obesidade central, medir gordura corporal ou calcular relação cintura-estatura."
  },
  "guide": {
    "title": "Como interpretar a relação cintura-quadril",
    "description": "Os limites da OMS 2008 (0,90 e 0,85), por que não mede cintura-estatura e cuidados contra unidades misturadas."
  },
  "fields": {
    "unit": {
      "label": "Unidades",
      "options": {
        "metric": "Métrico (cm)",
        "imperial": "Imperial (in)"
      }
    },
    "sex": {
      "label": "Sexo",
      "options": {
        "male": "Masculino",
        "female": "Feminino"
      }
    },
    "waist": {
      "label": "Cintura",
      "help": "Centímetros no métrico, polegadas no imperial. Na parte mais estreita, não no umbigo."
    },
    "hip": {
      "label": "Quadril",
      "help": "Na parte mais larga dos quadris, na mesma unidade da cintura."
    }
  },
  "ui": {
    "emptyText": "Informe a circunferência da cintura e a do quadril.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "seu sistema de unidades",
      "fieldSex": "o sexo para o corte",
      "fieldWaist": "circunferência da cintura",
      "fieldHip": "circunferência do quadril",
      "errWaistMinTpl": "A cintura deve ter pelo menos {min} {u}.",
      "errHipMinTpl": "O quadril deve ter pelo menos {min} {u}.",
      "bandHighTpl": "Igual ou acima de {cut}",
      "bandLowTpl": "Abaixo de {cut}",
      "heroLabel": "Relação cintura-quadril",
      "valMen": "homens",
      "valWomen": "mulheres",
      "decBmi": "Conferir IMC para o mesmo corpo",
      "decBodyFat": "Estimar gordura corporal com fita",
      "decLeanMass": "Comparar fórmulas de massa magra",
      "cardBand": "Corte OMS 2008",
      "noteMen": "Homens, 0,90",
      "noteWomen": "Mulheres, 0,85",
      "insSummaryTpl": "Cintura {waist} {u} dividida por quadril {hip} {u} é {ratio}. O limite elevado da OMS para {sex} é {cut}.",
      "insCaution": "Este é um critério de triagem da consulta OMS 2008. Não é diagnóstico médico nem medição de gordura.",
      "asmUnits": "Unidades",
      "valCm": "centímetros",
      "valIn": "polegadas",
      "asmSex": "Sexo",
      "valMale": "masculino",
      "valFemale": "feminino",
      "asmCut": "Corte OMS",
      "valCutTpl": "OMS 2008, {cut} para {sex}",
      "q1": "O que é relação cintura-quadril?",
      "q2": "Qual valor é considerado elevado?",
      "q3": "Isso calcula relação cintura-estatura?",
      "explanation": "A relação cintura-quadril divide cintura por quadril na mesma unidade. A OMS (2008) define 0,90 ou mais para homens e 0,85 ou mais para mulheres como risco aumentado. Não calcula cintura-estatura nem dá diagnóstico."
    }
  },
  "knowledge": {
    "summary": "Divide cintura por quadril, compara aos limites da OMS 2008 por sexo e alerta contra mistura de unidades.",
    "useCases": [
      "Ler a faixa da OMS conforme o sexo a partir de medidas de cintura e quadril.",
      "Comparar uma razão 0,80 ao corte masculino de 0,90.",
      "Identificar rapidamente cintura em polegadas misturada com quadril em centímetros."
    ],
    "mistakes": [
      "Digitar uma medida em polegadas e outra em centímetros.",
      "Interpretar a faixa estatística como diagnóstico clínico fechado.",
      "Esperar cálculo de cintura pela altura nesta página."
    ]
  },
  "faqs": [
    {
      "id": "waist-to-hip-ratio-calculator-faq-1",
      "question": "O que é relação cintura-quadril?",
      "answer": "É a circunferência da cintura dividida pela do quadril. 80 cm e 100 cm resultam em 0,80, número adimensional quando ambas estão na mesma unidade."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-2",
      "question": "Qual relação cintura-quadril é alta?",
      "answer": "Pela consulta OMS 2008, valores iguais ou acima de 0,90 em homens e 0,85 em mulheres indicam risco substancialmente aumentado."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-3",
      "question": "Isso calcula relação cintura-estatura?",
      "answer": "Não. A altura não entra no cálculo; apenas cintura dividida pelo quadril."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-4",
      "question": "E se um lado estiver em polegadas e o outro em cm?",
      "answer": "32 sobre 102 resultará em 0,31. Use sempre a mesma unidade nos dois campos."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-5",
      "question": "Uma razão alta diagnostica obesidade central?",
      "answer": "Não. É apenas uma triagem simples e não substitui avaliação médica."
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-6",
      "question": "Onde passar a fita métrica?",
      "answer": "Na parte mais estreita da cintura (acima do umbigo) e na parte mais larga do quadril, na mesma unidade."
    }
  ]
};
