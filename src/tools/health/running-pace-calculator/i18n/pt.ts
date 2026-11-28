import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Ritmo de Corrida",
  "seoTitle": "Calculadora de Ritmo (Pace) - Min/km e Tempos de Prova",
  "description": "Converta distância e tempo em pace por km e milha, velocidade e previsões de 5K, 10K, meia maratona e maratona pelo modelo de Riegel.",
  "tagline": "Pace por km e milha além de previsões de tempo para provas.",
  "craft": {
    "solves": "Prever uma maratona a partir de 5 km extrapola oito vezes a distância corrida; destacamos claramente os limites do modelo de Riegel."
  },
  "guide": {
    "title": "Como funciona o cálculo de pace e previsão Riegel",
    "description": "Diferença entre ritmo e velocidade, como Riegel estima provas mais longas e até qual distância confiar na projeção."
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
      "label": "Distância",
      "help": "Quanto você correu na unidade escolhida."
    },
    "hours": {
      "label": "Horas"
    },
    "minutes": {
      "label": "Minutos"
    },
    "seconds": {
      "label": "Segundos"
    }
  },
  "ui": {
    "emptyText": "Informe a distância corrida e o tempo gasto para ver seu pace, velocidade e previsões de prova.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldUnit": "uma unidade de distância",
      "fieldDistance": "a distância",
      "fieldHours": "as horas",
      "fieldMinutes": "os minutos",
      "fieldSeconds": "os segundos",
      "errDistZero": "Informe uma distância maior que zero para calcular o ritmo.",
      "errTimeZero": "Informe o tempo gasto em horas, minutos e segundos.",
      "raceLabels": {
        "5k": "5K",
        "10k": "10K",
        "half": "Meia maratona",
        "full": "Maratona"
      },
      "heroLabel": "Pace (ritmo)",
      "heroNoteTpl": "{d} {u} em {dur}",
      "cardPaceMi": "Pace por milha",
      "cardPaceKm": "Pace por quilômetro",
      "cardSpeed": "Velocidade",
      "predRaceTpl": "Previsão {race}",
      "insSummaryTpl": "Correr {d} {u} em {dur} dá {perKm}/km ou {perMi}/mi a {kmh} km/h.",
      "insMarathonTpl": "Pelo modelo de Riegel, uma maratona ficaria perto de {marathon}, supondo treino específico para essa distância.",
      "insRiegelTpl": "A fórmula aplica o expoente {exp}, reduzindo o ritmo em provas longas. É mais confiável até cerca de três vezes a distância original.",
      "decHr": "Definir zonas cardíacas para esses ritmos",
      "decTdee": "Conferir calorias gastas nos treinos",
      "decMove": "Registrar seu movimento hoje",
      "vizTitle": "Tempos previstos de prova em minutos",
      "vizDescTpl": "Com base em {d} {u} em {dur}, usando o modelo de Riegel.",
      "asmUnit": "Unidade de distância",
      "valKm": "quilômetros",
      "valMi": "milhas",
      "asmModel": "Modelo preditivo",
      "valModelTpl": "Riegel, expoente {exp}",
      "asmTerrain": "Terreno",
      "valTerrain": "plano e ritmo constante",
      "q1": "Como calcular meu ritmo de corrida?",
      "q2": "O que é um bom pace nos 5K?",
      "q3": "Um tempo de 5K prevê minha maratona?",
      "explanation": "Pace é tempo por distância (min/km), e velocidade é o inverso (km/h). As projeções aplicam o expoente 1,06 de Riegel supondo terreno plano, ritmo uniforme e preparo específico."
    }
  },
  "knowledge": {
    "summary": "Converte distância e tempo em pace por km e milha, velocidade e previsões de 5K, 10K, meia maratona e maratona.",
    "useCases": [
      "Definir ritmo-alvo para uma prova a partir de um teste recente.",
      "Converter velocidade da esteira em minutos por quilômetro.",
      "Validar uma meta de maratona frente ao tempo atual nos 10K."
    ],
    "mistakes": [
      "Extrapolar maratona direto de um 5K sem base de longões.",
      "Usar prova em descida como referência para terreno plano.",
      "Assumir o pace de 1 km isolado como ritmo constante de prova."
    ]
  },
  "faqs": [
    {
      "id": "running-pace-calculator-faq-1",
      "question": "Como calculo o pace na corrida?",
      "answer": "Divida o tempo total pela distância. Por exemplo, 5 km em 25 min equivalem a 5:00/km (ou 8:03/milha). O cálculo exibe ambos na hora."
    },
    {
      "id": "running-pace-calculator-faq-2",
      "question": "Qual a diferença entre pace e velocidade?",
      "answer": "São inversos: pace mede tempo por distância (menor é mais rápido) e velocidade mede km/h na esteira (maior é mais rápido). 5:00/km equivale a 12 km/h."
    },
    {
      "id": "running-pace-calculator-faq-3",
      "question": "Meu tempo de 5K prevê a maratona?",
      "answer": "Apenas de modo aproximado. Riegel funciona bem até três vezes a distância corrida; os 42 km exigem resistência específica."
    },
    {
      "id": "running-pace-calculator-faq-4",
      "question": "O que é um bom pace nos 5K?",
      "answer": "30 min (6:00/km) já é ótimo marco recreativo; 25 min (5:00/km) destaca em provas amadoras; abaixo de 20 min (4:00/km) entra em nível competitivo."
    },
    {
      "id": "running-pace-calculator-faq-5",
      "question": "Por que o pace previsto cai em provas maiores?",
      "answer": "Porque sustentar velocidade reduz com a fadiga. O expoente 1,06 de Riegel embute essa queda real ao dobrar distâncias."
    },
    {
      "id": "running-pace-calculator-faq-6",
      "question": "Subidas e vento alteram a previsão?",
      "answer": "Sim. O modelo assume trajeto plano e uniforme; descidas deixam as projeções otimistas demais."
    }
  ]
};
