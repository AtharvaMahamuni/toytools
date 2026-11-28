import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "ovulation-calculator",
  "name": "Calculadora de Ovulação",
  "seoTitle": "Calculadora de Ovulação e Período Fértil Online",
  "description": "Estime o dia da ovulação, período fértil e próxima menstruação pela última menstruação e fase lútea direto no navegador.",
  "tagline": "Calcule ovulação, período fértil e próxima menstruação em privado.",
  "knowledge": {
    "primaryConcepts": [
      "ovulação e janela fértil"
    ],
    "realWorldUseCases": [
      "Estimar ovulação considerando ciclos de 21 a 45 dias",
      "Avaliar como a duração da fase lútea desloca a ovulação",
      "Prever o início do próximo ciclo menstrual",
      "Manter datas pessoais exclusivamente no próprio dispositivo"
    ],
    "commonMistakes": [
      "Assumir que a ovulação acontece sempre no 14º dia do ciclo",
      "Usar cálculo de calendário como método contraceptivo"
    ]
  },
  "faqs": [
    {
      "id": "ovulation-calculator-faq-1",
      "question": "Quando ocorre minha ovulação?",
      "answer": "É a duração do ciclo menos a fase lútea (em dias após o 1º dia da última menstruação). A janela fértil começa cinco dias antes e vai até o dia da ovulação."
    },
    {
      "id": "ovulation-calculator-faq-2",
      "question": "O que é o período fértil?",
      "answer": "São os cinco dias anteriores à ovulação mais o próprio dia ovulatório (seis dias no total)."
    },
    {
      "id": "ovulation-calculator-faq-3",
      "question": "E se minha fase lútea não for de 14 dias?",
      "answer": "Cada dia a menos empurra a ovulação um dia mais tarde; cada dia a mais antecipa um dia. A próxima menstruação não muda com a fase lútea."
    },
    {
      "id": "ovulation-calculator-faq-4",
      "question": "Quando chega a próxima menstruação?",
      "answer": "Um ciclo completo após o início da última menstruação, independentemente da duração da fase lútea."
    },
    {
      "id": "ovulation-calculator-faq-5",
      "question": "O dia da ovulação é o dia exato da concepção?",
      "answer": "O período mais provável engloba toda a janela fértil; a data calculada é estimativa estatística de calendário, não exame clínico."
    },
    {
      "id": "ovulation-calculator-faq-6",
      "question": "Posso consultar uma data após o período fértil?",
      "answer": "Sim, informe a data no campo de referência para saber quantos dias faltam ou já se passaram."
    },
    {
      "id": "ovulation-calculator-faq-7",
      "question": "Isso substitui um teste de ovulação?",
      "answer": "Não. É uma conta de datas e não contracepção nem exame hormonal; em ciclos irregulares consulte um médico."
    },
    {
      "id": "ovulation-calculator-faq-8",
      "question": "Minhas datas menstruais ficam salvas em servidores?",
      "answer": "Não. Todo o cálculo ocorre localmente na memória do navegador sem envio externo."
    }
  ],
  "guide": {
    "title": "Como a fase lútea define a ovulação",
    "description": "Como duração do ciclo e fase lútea determinam a ovulação, janela fértil e data da próxima menstruação."
  },
  "ui": {
    "emptyText": "Informe o primeiro dia da última menstruação.",
    "resultNote": "Estimativa de calendário, não é anticoncepcional. Converse com seu médico sobre seu ciclo.",
    "engine": {
      "months": [
        "janeiro",
        "fevereiro",
        "março",
        "abril",
        "maio",
        "junho",
        "julho",
        "agosto",
        "setembro",
        "outubro",
        "novembro",
        "dezembro"
      ],
      "weekdays": [
        "domingo",
        "segunda-feira",
        "terça-feira",
        "quarta-feira",
        "quinta-feira",
        "sexta-feira",
        "sábado"
      ],
      "dateTpl": "{d} de {m} de {y}",
      "listSep": ", ",
      "wordAnd": "e",
      "units": {
        "day": [
          "dia",
          "dias"
        ],
        "week": [
          "semana",
          "semanas"
        ],
        "cycle": [
          "ciclo",
          "ciclos"
        ]
      },
      "errEnterCalcTpl": "Informe {label} para calcular.",
      "errInvalidDateTpl": "{label} não é uma data válida.",
      "fieldLmp": "o primeiro dia da última menstruação",
      "fieldAsOf": "a data de referência",
      "fieldCycle": "a duração do ciclo",
      "fieldLuteal": "a fase lútea",
      "errLmpAfterRef": "A última menstruação é posterior à data informada. Confira as datas.",
      "errOverYear": "Essa data está há mais de um ano. Informe a menstruação mais recente.",
      "errEnterLabelTpl": "Informe {label}.",
      "errWholeTpl": "{label} deve ser um número inteiro.",
      "errRangeTpl": "{label} deve estar entre {min} e {max}.",
      "dirLater": "mais tarde",
      "dirEarlier": "mais cedo",
      "lutealShiftTpl": "Uma fase lútea de {luteal} dias move a ovulação {days} {dir} que uma fase de 14 dias.",
      "statusThisDate": "Nesta data",
      "statusInsideWindow": "Dentro da janela fértil",
      "statusBeforeWindow": "Antes da janela",
      "statusAfterWindow": "Após a janela",
      "heroLabel": "Data prevista de ovulação",
      "rangeTpl": "{start} a {end}",
      "cardFertileWindow": "Período fértil",
      "noteFertile": "Cinco dias antes da ovulação até o próprio dia da ovulação.",
      "cardNextPeriod": "Próxima menstruação",
      "noteNextRolled": "Um ciclo após o início projetado. A fase lútea não altera esta data.",
      "noteNextDirect": "Um ciclo após a última menstruação. A fase lútea não altera esta data.",
      "caveat": "Estimativa de calendário e não um método contraceptivo; o momento da ovulação varia de ciclo para ciclo.",
      "insRolledTpl": "A data estava {since} atrás, projetando {rolled} à frente para início em {start}.",
      "insSummaryTpl": "Ovulação ocorre {offset} dias após {start}. Janela fértil de {windowStart} a {ovulation}. Próxima menstruação em {next}.",
      "asmLmp": "Última menstruação",
      "asmProjected": "Início projetado",
      "asmCycle": "Duração do ciclo",
      "asmLuteal": "Fase lútea",
      "asmCounted": "Data base",
      "msWindowTpl": "Período fértil {date}",
      "msOvulationTpl": "Ovulação {date}",
      "msNextTpl": "Próxima menstruação {date}",
      "decDue": "Estimar data provável do parto pela mesma data",
      "decDiff": "Contar dias exatos entre duas datas",
      "explanationTpl": "Ovulação prevista em {ovulation} ({offset} dias após {start}) com ciclo de {cycle} dias e fase lútea de {luteal}. Janela de {windowStart} a {ovulation}; próxima menstruação em {next}. {caveat}"
    }
  },
  "fields": {
    "lmp": {
      "label": "Primeiro dia da última menstruação"
    },
    "cycle": {
      "label": "Duração do ciclo (dias)",
      "help": "Dias do início de uma menstruação até a seguinte."
    },
    "luteal": {
      "label": "Fase lútea (dias)",
      "help": "Média padrão de 14 dias. Fases mais curtas atrasam a ovulação."
    },
    "asOf": {
      "label": "Calcular na data",
      "help": "Deixe vazio para usar a data de hoje."
    }
  }
};
