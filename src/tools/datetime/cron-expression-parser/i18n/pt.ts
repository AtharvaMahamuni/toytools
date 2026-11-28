import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "cron-expression-parser",
  "name": "Analisador de Expressão Cron",
  "seoTitle": "Explicar Expressão Cron e Próximas Execuções",
  "description": "Traduza qualquer expressão cron de 5 campos em texto simples, veja quantas vezes roda por dia e as próximas 5 execuções UTC no navegador.",
  "tagline": "Explica linhas crontab e calcula próximas execuções UTC.",
  "knowledge": {
    "primaryConcepts": [
      "expressão cron (crontab)"
    ],
    "realWorldUseCases": [
      "Validar linhas crontab de 5 campos antes de colocar em produção",
      "Visualizar as próximas 5 datas e horários exatos em UTC",
      "Entender a lógica OU ao combinar dia do mês e dia da semana",
      "Testar intervalos, listas e passos (*/15, 1-5) localmente"
    ],
    "commonMistakes": [
      "Informar expressão com 6 campos incluindo segundos",
      "Esquecer que limitar dia do mês e dia da semana juntos funciona como OU"
    ]
  },
  "faqs": [
    {
      "id": "cron-expression-parser-faq-1",
      "question": "O que significa esta expressão cron?",
      "answer": "A ferramenta traduz os cinco campos (minuto, hora, dia do mês, mês, dia da semana) com suporte a *, listas, faixas e passos como */15 * * * *."
    },
    {
      "id": "cron-expression-parser-faq-2",
      "question": "Quando esse job cron executa a próxima vez?",
      "answer": "Lista os próximos cinco horários em UTC a partir de agora, avançando minuto a minuto. Se nada bater em quatro anos, avisa claramente."
    },
    {
      "id": "cron-expression-parser-faq-3",
      "question": "Quais são os cinco campos do cron?",
      "answer": "Na ordem: minuto (0-59), hora (0-23), dia do mês (1-31), mês (1-12) e dia da semana (0-6, aceitando 0 e 7 como domingo). Formatos de 6 campos não são suportados."
    },
    {
      "id": "cron-expression-parser-faq-4",
      "question": "Como funcionam passos e intervalos?",
      "answer": "1-5 abrange de 1 a 5; */15 dispara a cada 15 valores desde o mínimo (0, 15, 30, 45); vírgulas juntam listas específicas como 0,30."
    },
    {
      "id": "cron-expression-parser-faq-5",
      "question": "Por que meu cron roda em dias inesperados?",
      "answer": "Quando dia do mês e dia da semana estão restritos juntos, o cron executa quando QUALQUER um deles coincide (regra OU)."
    }
  ],
  "guide": {
    "title": "Como ler uma expressão cron",
    "description": "Entenda os cinco campos crontab, faixas, intervalos */n e a lógica OU clássica entre dia do mês e semana."
  },
  "ui": {
    "emptyText": "Digite uma expressão cron como */15 * * * * para ver quando ela roda.",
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
      "cronFieldNames": [
        "minuto",
        "hora",
        "dia do mês",
        "mês",
        "dia da semana"
      ],
      "errEmpty": "Digite uma expressão cron.",
      "errFieldsTpl": "Uma expressão cron tem 5 campos; esta possui {n}.",
      "errFieldTpl": "O campo \"{field}\" não é válido.",
      "errEnterExpr": "Digite uma expressão cron para analisar.",
      "cronEveryMinute": "A cada minuto",
      "cronEveryMinStepTpl": "A cada {step} minutos",
      "cronEveryMinHourTpl": "A cada minuto durante {hh}:00",
      "cronEveryHourStepTpl": "A cada {step} horas no minuto {m}",
      "cronAtMinEveryHourTpl": "No minuto {m} de cada hora",
      "cronAtTimeTpl": "Às {hh}:{mm}",
      "cronAtMinsPastTpl": "Nos minutos {mins} após {hh}:00",
      "cronAtMinHourTpl": "No minuto {mins} da hora {hours}",
      "cronOnDowTpl": "em {list}",
      "cronOnDomTpl": "no dia {list} do mês",
      "cronInMonthTpl": "em {list}",
      "heroLabel": "Agendamento",
      "notePerDayTpl": "{n} vezes por dia",
      "noteVaries": "Frequência varia por dia",
      "cardPerDay": "Execuções / dia",
      "valVaries": "Varia",
      "noteRestricted": "Dia da semana ou do mês restrito",
      "noteUnrestricted": "Em dias sem restrição",
      "cardNextRun": "Próxima execução",
      "valNone4y": "Nenhuma em 4 anos",
      "cardAfterThat": "Em seguida",
      "cardMinHours": "Minutos / horas",
      "noteDistinct": "Valores distintos correspondentes",
      "insPlainTpl": "Em texto claro: {desc}.",
      "insNextTpl": "Próxima execução em {time}.",
      "insNoRun": "Nenhuma execução cai nos próximos quatro anos.",
      "insBothDays": "Dia do mês e dia da semana foram definidos: roda quando qualquer um dos dois coincidir.",
      "insUtc": "Todos os horários são exibidos em UTC.",
      "msOnceDay": "Roda ao menos uma vez por dia",
      "msMoreHourly": "Roda mais de uma vez por hora",
      "decTimezone": "Converter horário para outro fuso",
      "decUnix": "Converter horário para timestamp Unix",
      "q1": "Quando este cron roda em seguida?",
      "q2": "Quantas vezes por dia executa?",
      "runsBlockTpl": "Próximas execuções (UTC):\n{list}",
      "noRunsBlock": "Nenhuma execução encontrada nos próximos quatro anos.",
      "explanationTpl": "A expressão \"{expr}\" significa: {desc}. {runs}",
      "asmUtc": "Horários calculados em UTC."
    }
  },
  "fields": {
    "expression": {
      "label": "Expressão cron",
      "help": "Cinco campos: minuto hora dia-do-mês mês dia-da-semana."
    }
  }
};
