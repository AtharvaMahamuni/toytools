import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "emergency-fund-calculator",
  "name": "Calculadora Reserva de Emergência",
  "seoTitle": "Calcular Reserva de Emergência Online",
  "description": "Calcule o valor ideal da sua reserva de emergência pelos gastos mensais essenciais e acompanhe o progresso direto no navegador.",
  "tagline": "Dimensione seu colchão financeiro pelos gastos reais.",
  "knowledge": {
    "primaryConcepts": [
      "reserva de emergência"
    ],
    "realWorldUseCases": [
      "Calcular colchão financeiro de 3 a 6 meses de gastos básicos",
      "Estimar reserva de 9 a 12 meses para autônomos",
      "Acompanhar quanto já foi poupado e quanto falta",
      "Garantir liquidez segura antes de investir em renda variável"
    ],
    "commonMistakes": [
      "Basear a reserva na renda bruta em vez das despesas essenciais",
      "Aplicar a reserva em investimentos sem liquidez ou com risco de queda"
    ]
  },
  "faqs": [
    {
      "id": "ef-faq-1",
      "question": "De quanto preciso na reserva de emergência?",
      "answer": "A referência comum é de três a seis meses de despesas essenciais. Multiplique seu gasto mensal pelo prazo desejado; rendas variáveis pedem margem maior."
    },
    {
      "id": "ef-faq-2",
      "question": "Posso definir 8 meses de cobertura?",
      "answer": "Sim. Você escolhe qualquer prazo entre 1 e 24 meses (3, 6, 8 ou 12 meses) de acordo com seu perfil de risco."
    },
    {
      "id": "ef-faq-3",
      "question": "A base deve ser a renda ou os gastos?",
      "answer": "Sempre os gastos essenciais (moradia, alimentação, contas básicas, dívidas mínimas), pois a reserva existe para pagar suas contas caso a renda pare."
    },
    {
      "id": "ef-faq-4",
      "question": "Meus valores são enviados pela rede?",
      "answer": "Não. Tudo é calculado localmente no navegador e nenhuma cifra sai do seu dispositivo."
    },
    {
      "id": "ef-faq-5",
      "question": "Quantos meses de gastos devo cobrir?",
      "answer": "Três meses atendem quem tem emprego estável e poucos dependentes; seis meses é o padrão; nove a doze meses para autônomos e renda única."
    },
    {
      "id": "ef-faq-6",
      "question": "Onde deixar a reserva de emergência?",
      "answer": "Em aplicação segura com liquidez diária imediata e baixa volatilidade, nunca presa em ativos que podem cair ou demorar a resgatar."
    },
    {
      "id": "ef-faq-7",
      "question": "O que entra como despesa mensal?",
      "answer": "Aluguel/prestação, contas de casa, mercado, transporte, saúde e parcelas mínimas, deixando de fora gastos supérfluos cortáveis."
    },
    {
      "id": "ef-faq-8",
      "question": "Como construir a reserva aos poucos?",
      "answer": "Defina um depósito mensal automático usando a calculadora de meta de poupança para saber quanto poupar por mês."
    },
    {
      "id": "ef-faq-9",
      "question": "Devo investir a reserva em ações?",
      "answer": "Não. O papel dela é estar integralmente disponível na emergência sem risco de mercado; invista apenas o excedente após completá-la."
    }
  ],
  "guide": {
    "title": "Quanto guardar na reserva de emergência?",
    "description": "Aprenda a calcular sua reserva pelos gastos mensais essenciais, onde deixá-la segura e quando começar a investir."
  },
  "ui": {
    "scenarios": {
      "Student": "Estudante",
      "Family": "Família",
      "Freelancer": "Autônomo"
    },
    "engine": {
      "fieldExpenses": "suas despesas mensais",
      "fieldMonths": "o número de meses",
      "fieldSaved": "sua reserva atual",
      "heroLabel": "Reserva recomendada",
      "heroNoteTpl": "{months} meses de despesas",
      "cardProgress": "Progresso",
      "cardRemaining": "Ainda falta juntar",
      "cardSaved": "Guardado até aqui",
      "partSaved": "Guardado",
      "partRemaining": "Falta",
      "insComplete": "Sua reserva de emergência está completa. Você tem uma proteção financeira sólida.",
      "insProgressTpl": "Você já atingiu {pct} da meta, faltando {remaining}.",
      "insGuideline": "Uma regra clássica é manter de três a seis meses de gastos, ou mais se sua renda varia.",
      "msComplete": "Reserva concluída",
      "msHalf": "Metade atingida",
      "asmExpenses": "Despesas mensais",
      "asmCover": "Cobertura alvo",
      "coverTpl": "{months} meses",
      "decSavingsGoal": "Planejar aporte mensal para completar a diferença",
      "decCompound": "Projetar o excedente com juros compostos",
      "q1": "Quanto poupar por mês para concluir?",
      "q2": "Onde manter a reserva de emergência?",
      "vizTitle": "Progresso da reserva de emergência",
      "explanationMetTpl": "Com {expenses} em gastos mensais, uma reserva de {months} meses equivale a {recommended}, valor que você já alcançou.",
      "explanationTpl": "Com {expenses} por mês, {months} meses somam {recommended}. Você já tem {saved} guardados e faltam {remaining}."
    }
  },
  "fields": {
    "expenses": {
      "label": "Despesas mensais essenciais"
    },
    "months": {
      "label": "Meses de cobertura"
    },
    "saved": {
      "label": "Reserva já acumulada"
    }
  }
};
