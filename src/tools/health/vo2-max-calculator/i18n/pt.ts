import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de VO2 Máx",
  "seoTitle": "Calculadora de VO2 Máx - Teste de Cooper e Repouso",
  "description": "Estime seu VO2 máx pelo teste de Cooper de 12 minutos ou pela frequência cardíaca de repouso (Uth), mantendo ambos os resultados separados.",
  "tagline": "Distância no Cooper ou pulso em repouso mantidos distintos.",
  "craft": {
    "solves": "Cooper e pulso em repouso costumam divergir em 5 ml/kg/min ou mais, e exibir um número sem rótulo esconde qual método o gerou."
  },
  "citation": {
    "problem": "Calcule uma estimativa de VO2 máx por corrida de 12 minutos ou por idade e pulso em repouso.",
    "nonGoal": "diagnosticar condicionamento clínico, substituir ergoespirometria ou calcular idade fitness."
  },
  "guide": {
    "title": "Como estimar o VO2 máx no teste de campo",
    "description": "O teste de Cooper em 2,4 km e a fórmula de Uth por frequência de repouso explicados em separado e por que diferem."
  },
  "fields": {
    "unit": {
      "label": "Unidade de distância",
      "options": {
        "km": "Quilômetros",
        "mi": "Milhas"
      }
    },
    "distance": {
      "label": "Distância em 12 min",
      "help": "Quanto correu em 12 minutos. Deixe vazio para usar só o pulso."
    },
    "age": {
      "label": "Idade",
      "help": "Anos. Usada apenas com o pulso de repouso."
    },
    "resting": {
      "label": "Pulso em repouso",
      "help": "Batimentos por minuto em descanso."
    }
  },
  "ui": {
    "emptyText": "Informe uma distância em doze minutos ou sua idade e pulso em repouso.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "uma unidade de distância",
      "fieldDistance": "distância",
      "fieldAge": "idade",
      "fieldResting": "pulso em repouso",
      "errAgeMin": "A idade deve ter ao menos 10 anos, ou ficar vazia.",
      "errRestMin": "O pulso em repouso deve ser ao menos 30 bpm, ou ficar vazio.",
      "errMetresKm": "O campo usa quilômetros (ex. 2,4 km), não metros como 2400.",
      "errMetresMi": "O campo usa milhas (ex. 1,5 mi), não jardas nem metros.",
      "errRecordKm": "Essa distância supera recordes mundiais em 12 minutos. Um teste de Cooper costuma ficar perto de 2,4 km.",
      "errRecordMi": "Essa distância supera recordes mundiais em 12 minutos. Um Cooper fica perto de 1,5 milha.",
      "errShortKm": "Distância em quilômetros: valores baixos como 0,5 km não caracterizam um teste válido de 12 minutos.",
      "errShortMi": "Distância em milhas: valores baixos como 0,3 mi não caracterizam um teste válido de 12 minutos.",
      "errMissing": "Informe uma distância de 12 minutos ou idade e pulso de repouso.",
      "heroLabel": "VO2 máx",
      "noteCooper": "Teste de Cooper (12 min)",
      "noteUth": "Pulso em repouso (Uth)",
      "cardPulseEst": "Estimativa pelo repouso",
      "notePulseTanaka": "Uth com FC máx de Tanaka",
      "cardHrMax": "FC máxima estimada",
      "noteTanaka": "Tanaka: 208 menos 0,7 x idade",
      "insCooperTpl": "{d} {u} em doze minutos correspondem a {vo2} pelo teste de Cooper.",
      "insPulseTpl": "Pulso de repouso de {rest} bpm aos {age} anos resulta em {vo2} por Uth (máxima Tanaka de {hrMax}).",
      "insCaution": "São estimativas de campo. Não substituem teste cardiopulmonar em laboratório nem calculam idade biológica.",
      "asmUnit": "Unidade de distância",
      "valKm": "quilômetros",
      "valMi": "milhas",
      "valCooper": "distância em 12 minutos, 1968",
      "asmPulse": "Pulso em repouso",
      "valPulse": "Uth 2004 com Tanaka 2001",
      "decHr": "Definir zonas cardíacas a partir da idade",
      "decPace": "Transformar distância e tempo em ritmo",
      "q1": "O que é VO2 máx?",
      "q2": "Como o teste de Cooper estima o VO2 máx?",
      "q3": "Esta página calcula idade fitness?",
      "explanation": "VO2 máx é a taxa máxima de uso de oxigênio em esforço intenso (ml/kg/min). Cooper (1968) usa metros corridos em 12 minutos; Uth (2004) combina a FC máx de Tanaka com o repouso. Os dois valores permanecem sempre separados."
    }
  },
  "knowledge": {
    "summary": "Estima o VO2 máx pelo teste de Cooper de 12 minutos ou pela fórmula de Uth por pulso em repouso sem misturar resultados.",
    "useCases": [
      "Obter estimativa pelo Cooper a partir de uma corrida de 2,4 km em 12 minutos.",
      "Comparar esse desempenho com um cálculo via pulso de repouso de 60 bpm.",
      "Preencher apenas um método para consultar a estimativa isolada."
    ],
    "mistakes": [
      "Digitar metros (2400) no lugar de quilômetros (2,4).",
      "Tratar Cooper e pulso em repouso como uma única medida igual.",
      "Esperar cálculo de idade fitness em vez de ml/kg/min."
    ]
  },
  "faqs": [
    {
      "id": "vo2-max-calculator-faq-1",
      "question": "O que é VO2 máx?",
      "answer": "É a capacidade máxima de captação e uso de oxigênio no exercício intenso, em ml/kg/min. Aqui estimamos por dois modelos de campo consagrados."
    },
    {
      "id": "vo2-max-calculator-faq-2",
      "question": "Como o teste de Cooper calcula o VO2 máx?",
      "answer": "Pela fórmula de Cooper (1968): (metros em 12 minutos - 504,9) / 44,73. Correr 2,4 km equivale a 42,4 ml/kg/min."
    },
    {
      "id": "vo2-max-calculator-faq-3",
      "question": "Como o batimento de repouso estima VO2 máx?",
      "answer": "Uth et al. (2004) calculam 15,3 x (FC máx Tanaka / FC repouso). Aos 30 anos e 60 bpm resulta em cerca de 47,7."
    },
    {
      "id": "vo2-max-calculator-faq-4",
      "question": "Qual a diferença entre Cooper e o pulso de repouso?",
      "answer": "Medem aspectos distintos: esforço máximo corrido em 12 minutos contra razão cardíaca em repouso. Diferenças de 5 pontos ou mais são normais."
    },
    {
      "id": "vo2-max-calculator-faq-5",
      "question": "Isso calcula idade fitness?",
      "answer": "Não. A página exibe apenas ml/kg/min vinculados explicitamente ao método usado."
    },
    {
      "id": "vo2-max-calculator-faq-6",
      "question": "Qual distância conta para o teste de 12 minutos?",
      "answer": "Informe quilômetros (0,8 a 6 km, ex. 2,4) ou milhas (ex. 1,5). Valores em metros como 2400 são recusados."
    }
  ]
};
