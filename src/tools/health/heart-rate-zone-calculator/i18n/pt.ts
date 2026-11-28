import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Zonas Cardíacas",
  "seoTitle": "Calculadora de Zonas Cardíacas - FC Máx e Karvonen",
  "description": "Calcule sua frequência cardíaca máxima e cinco zonas de treino pela idade, com método de Karvonen ao informar o batimento de repouso.",
  "tagline": "Sua FC máxima e cinco zonas de treino a partir da idade.",
  "craft": {
    "solves": "Fórmulas por idade variam cerca de dez batimentos para mais ou menos, deslocando a Zona 2 em até sete bpm. Mostramos essa margem claramente."
  },
  "guide": {
    "title": "Como calcular e treinar por zonas cardíacas",
    "description": "Entenda as cinco zonas de frequência cardíaca, a diferença entre 220 menos idade e Tanaka e como usar o método de Karvonen."
  },
  "fields": {
    "age": {
      "label": "Idade",
      "suffix": "anos"
    },
    "method": {
      "label": "Fórmula de FC máx.",
      "options": {
        "simple": "220 - idade (clássica)",
        "tanaka": "208 - 0,7 x idade (Tanaka)"
      }
    },
    "resting": {
      "label": "FC de repouso (opcional)",
      "suffix": "bpm",
      "help": "Adicione para personalizar as zonas com o método de Karvonen."
    }
  },
  "ui": {
    "emptyText": "Informe sua idade para ver sua frequência cardíaca máxima e cinco zonas de treino. Adicione o batimento em repouso para personalizar.",
    "engine": {
      "errEnterTpl": "Informe {label} para calcular.",
      "errNotNumberTpl": "{label} deve ser um número.",
      "errMinTpl": "{label} não pode ser menor que {min}.",
      "errMaxTpl": "{label} não pode ser maior que {max}.",
      "errPositiveTpl": "{label} deve ser maior que zero.",
      "errChooseTpl": "Escolha {label}.",
      "fieldMethod": "uma fórmula de frequência cardíaca máxima",
      "fieldAge": "sua idade",
      "errAgeZero": "Informe uma idade maior que zero para estimar suas zonas cardíacas.",
      "fieldResting": "sua frequência cardíaca de repouso",
      "errRestHigh": "Sua FC de repouso deve ser bem menor que a máxima estimada. Confira o valor.",
      "zones": {
        "zone1": {
          "name": "Zona 1 - Muito leve (aquecimento)",
          "short": "Z1 Aquecimento"
        },
        "zone2": {
          "name": "Zona 2 - Leve (queima de gordura, base)",
          "short": "Z2 Base"
        },
        "zone3": {
          "name": "Zona 3 - Moderada (aeróbica)",
          "short": "Z3 Aeróbica"
        },
        "zone4": {
          "name": "Zona 4 - Intensa (limiar anaeróbico)",
          "short": "Z4 Intensa"
        },
        "zone5": {
          "name": "Zona 5 - Máxima (VO2 máx.)",
          "short": "Z5 Máxima"
        }
      },
      "heroLabel": "Frequência cardíaca máxima",
      "noteKarvonen": "zonas personalizadas com FC de repouso",
      "noteTanaka": "estimativa de Tanaka",
      "zoneNoteTpl": "{lo}-{hi}% de intensidade",
      "vizTitle": "Suas cinco zonas em batimentos por minuto",
      "vizDescKarvonen": "Personalizadas com sua FC de repouso (método de Karvonen).",
      "vizDescPct": "Percentual do máximo estimado. Adicione a FC de repouso para personalizar.",
      "insMaxTpl": "Sua máxima estimada fica perto de {maxHr} bpm. O trabalho leve de base aeróbica ocorre na Zona 2, por volta de {z2}.",
      "insKarvonen": "Como você informou a FC de repouso, as zonas usam Karvonen e refletem sua reserva cardíaca individual.",
      "insAddRest": "Adicione sua FC de repouso para ativar o método de Karvonen em vez de usar apenas percentuais fixos.",
      "insSpread": "Fórmulas de FC máxima variam cerca de dez bpm. Para precisão real, prefira cinta peitoral ou teste ergométrico.",
      "decTdee": "Estimar gasto calórico diário",
      "decMove": "Registrar seu movimento diário",
      "asmFormula": "Fórmula FC máx.",
      "asmZoneMethod": "Método de zonas",
      "valKarvonen": "Karvonen (reserva cardíaca)",
      "valPctMax": "percentual do máximo",
      "asmResting": "FC de repouso",
      "q1": "Qual é minha zona de queima de gordura?",
      "q2": "Quão precisa é a fórmula 220 menos idade?",
      "q3": "O que é o método de Karvonen?",
      "explanation": "As zonas dividem o esforço em cinco faixas a partir da FC máxima estimada por 220 menos idade ou Tanaka. Informando a FC de repouso, a calculadora adota Karvonen usando sua reserva cardíaca."
    }
  },
  "knowledge": {
    "summary": "Estima sua frequência cardíaca máxima e cinco zonas de treino pela idade, com método Karvonen ao informar repouso.",
    "useCases": [
      "Definir o ritmo leve de Zona 2 para base aeróbica na corrida ou bike.",
      "Controlar o teto cardíaco em treinos intervalados intensos.",
      "Ajustar as faixas ao condicionamento com a FC matinal de repouso."
    ],
    "mistakes": [
      "Tratar a estimativa pela idade como valor exato de laboratório.",
      "Deixar o repouso em branco e perder a personalização de Karvonen.",
      "Transformar rodagens leves de Zona 2 em treinos moderados cansativos."
    ]
  },
  "faqs": [
    {
      "id": "heart-rate-zone-calculator-faq-1",
      "question": "Quais são as cinco zonas de frequência cardíaca?",
      "answer": "São faixas sobre a FC máxima. Zona 1 (50-60%) é aquecimento leve. Zona 2 (60-70%) constrói base aeróbica. Zona 3 (70-80%) é esforço moderado firme. Zona 4 (80-90%) fica próxima ao limiar. Zona 5 (90-100%) é esforço máximo curto."
    },
    {
      "id": "heart-rate-zone-calculator-faq-2",
      "question": "Qual é a zona de queima de gordura?",
      "answer": "É a Zona 2, cerca de 60 a 70% da FC máxima. Nesse ritmo confortável, o corpo usa proporção maior de gordura sem acumular fadiga excessiva."
    },
    {
      "id": "heart-rate-zone-calculator-faq-3",
      "question": "A regra 220 menos idade é precisa?",
      "answer": "É apenas uma regra prática aproximada. Os batimentos máximos reais variam em torno de dez bpm. Tanaka (208 - 0,7 x idade) costuma ajustar melhor para adultos."
    },
    {
      "id": "heart-rate-zone-calculator-faq-4",
      "question": "O que é o método de Karvonen?",
      "answer": "Calcula as zonas usando a reserva cardíaca (máxima menos repouso), aplicando o percentual sobre essa reserva e somando o repouso de volta."
    },
    {
      "id": "heart-rate-zone-calculator-faq-5",
      "question": "Como medir a frequência cardíaca de repouso?",
      "answer": "Meça logo ao acordar, antes de levantar e em calma, contando um minuto ou vendo a média noturna do relógio. Adultos ficam em geral entre 50 e 80 bpm."
    },
    {
      "id": "heart-rate-zone-calculator-faq-6",
      "question": "Meus dados são privados?",
      "answer": "Sim. Todo o cálculo roda localmente no navegador. Idade e batimentos não são enviados nem guardados."
    }
  ]
};
