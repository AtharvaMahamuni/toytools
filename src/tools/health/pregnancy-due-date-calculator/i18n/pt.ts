import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "pregnancy-due-date-calculator",
  "name": "Calculadora Data do Parto",
  "seoTitle": "Calculadora de Data Provável do Parto Online",
  "description": "Estime a data provável do parto (regra de Naegele), semanas de gestação e início dos trimestres no navegador em total privacidade.",
  "tagline": "Data prevista do parto, semanas e trimestres pela última menstruação.",
  "knowledge": {
    "primaryConcepts": [
      "data provável do parto (Naegele)"
    ],
    "realWorldUseCases": [
      "Estimar a data provável do parto ajustada pela duração do ciclo",
      "Calcular semanas e dias exatos de gestação hoje",
      "Conferir quando começam o 2º e 3º trimestres",
      "Calcular datas gestacionais sem cadastro nem envio de dados"
    ],
    "commonMistakes": [
      "Achar que mudar a duração do ciclo muda as semanas de gestação",
      "Substituir a datação do ultrassom pela estimativa do calendário"
    ]
  },
  "faqs": [
    {
      "id": "pregnancy-due-date-calculator-faq-1",
      "question": "De quantas semanas estou grávida?",
      "answer": "Conte os dias exatos desde o 1º dia da última menstruação até a data desejada e divida por 7. A idade gestacional permanece ancorada na última menstruação."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-2",
      "question": "O que é a regra de Naegele?",
      "answer": "Soma 280 dias (40 semanas) ao primeiro dia da última menstruação num ciclo de 28 dias, considerando anos bissextos com precisão."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-3",
      "question": "E se meu ciclo não tiver 28 dias?",
      "answer": "Cada dia além de 28 atrasa o parto em 1 dia; cada dia abaixo antecipa em 1 dia. As semanas de gestação continuam presas à última menstruação."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-4",
      "question": "Quando começam os trimestres?",
      "answer": "O 2º trimestre inicia em 98 dias (14 semanas) e o 3º em 196 dias (28 semanas) após a última menstruação."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-5",
      "question": "Qual é a data estimada da concepção?",
      "answer": "Calculada pela duração do ciclo menos 14 dias após o início da última menstruação (14º dia num ciclo padrão de 28 dias)."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-6",
      "question": "Posso calcular uma data posterior ao prazo?",
      "answer": "Sim: mostra os dias passados da data prevista e a contagem exata de semanas (desde que posterior à última menstruação)."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-7",
      "question": "Substitui o pré-natal ou ultrassom?",
      "answer": "Não. É uma conta matemática simples; caso haja divergência, o ultrassom e a avaliação médica sempre prevalecem."
    },
    {
      "id": "pregnancy-due-date-calculator-faq-8",
      "question": "Meus dados gestacionais são enviados pela internet?",
      "answer": "Não. Todo o cálculo permanece estritamente no navegador do seu dispositivo."
    }
  ],
  "guide": {
    "title": "Como a última menstruação define a data do parto",
    "description": "Entenda a regra de Naegele, cálculo de semanas gestacionais, trimestres e ajuste para ciclos curtos ou longos."
  },
  "ui": {
    "emptyText": "Informe o primeiro dia da última menstruação.",
    "resultNote": "Estimativa apenas por datas. Confirme o acompanhamento com seu médico ou obstetra.",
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
      "errLmpAfterRef": "A última menstruação é posterior à data informada.",
      "errOver44Weeks": "Passaram-se mais de 44 semanas dessa data. Verifique o ano ou informe a menstruação mais recente.",
      "errEnterLabelTpl": "Informe {label}.",
      "errWholeTpl": "{label} deve ser um inteiro.",
      "errRangeTpl": "{label} deve estar entre {min} e {max}.",
      "dirLater": "mais tarde",
      "dirEarlier": "mais cedo",
      "cycleShiftTpl": "Um ciclo de {cycle} dias desloca a data do parto {days} {dir} em relação a um ciclo de 28 dias.",
      "triFirst": "Primeiro",
      "triFirstLow": "primeiro",
      "triSecond": "Segundo",
      "triSecondLow": "segundo",
      "triThird": "Terceiro",
      "triThirdLow": "terceiro",
      "heroLabel": "Data provável do parto",
      "cardGestAge": "Semanas de gestação",
      "cardTrimester": "Trimestre",
      "triValueTpl": "{name}. O 2º começa em {second} e o 3º em {third}.",
      "triNoteTpl": "2º trimestre em {second}; 3º em {third}.",
      "cardUntilDue": "Dias até o parto",
      "cardPastDue": "Dias após o prazo",
      "cardDue": "Data prevista",
      "valToday": "Hoje",
      "cardConception": "Concepção estimada",
      "noteConception": "Duração do ciclo menos 14 dias após a última menstruação.",
      "insDueTpl": "A data prevista cai {days} dias após {lmp}. As semanas seguem contadas desde esse primeiro dia.",
      "asmLmp": "Última menstruação",
      "asmCycle": "Duração do ciclo",
      "asmCounted": "Data base",
      "asmRule": "Regra adotada",
      "ruleValTpl": "{days} dias após a última menstruação",
      "msSecondTpl": "2º trimestre {date}",
      "msThirdTpl": "3º trimestre {date}",
      "msDueTpl": "Data do parto {date}",
      "decDiff": "Contar os dias entre duas datas",
      "decAge": "Calcular idade exata após o nascimento",
      "explanationTpl": "Data prevista em {due} ({dueDays} dias após {lmp}). Em {ref}, são {gest} ({trimester} trimestre). 2º trimestre inicia em {second} e 3º em {third}. Concepção estimada em {conception}. Conta de calendário; não substitui o ultrassom."
    }
  },
  "fields": {
    "lmp": {
      "label": "Primeiro dia da última menstruação"
    },
    "cycle": {
      "label": "Duração do ciclo (dias)",
      "help": "28 dias é a média padrão. Ciclos mais longos adiam a data do parto."
    },
    "asOf": {
      "label": "Semanas de gestação em",
      "help": "Deixe vazio para calcular com a data de hoje."
    }
  }
};
