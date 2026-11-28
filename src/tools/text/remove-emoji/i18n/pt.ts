import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "pt",
  "slug": "remove-emoji",
  "name": "Remover Emojis",
  "seoTitle": "Remover Emojis de Textos Online Grátis",
  "description": "Remova todos os emojis, bandeiras, tons de pele e junções invisíveis no navegador preservando acentos, palavras e pontuação.",
  "tagline": "Apaga emojis e rastros invisíveis mantendo o texto intacto.",
  "knowledge": {
    "primaryConcepts": [
      "remover emojis (Unicode)"
    ],
    "realWorldUseCases": [
      "Limpar mensagens e avaliações antes de gravar em SQL antigo",
      "Preparar textos formais ou materiais impressos sem ícones",
      "Eliminar seletores de variação e ZWJ ocultos em CSVs",
      "Reduzir ruído antes de contagens ou análise textual"
    ],
    "commonMistakes": [
      "Rodar filtro ASCII genérico e apagar também letras acentuadas",
      "Esquecer espaços duplos ao redor de onde o emoji estava"
    ]
  },
  "faqs": [
    {
      "id": "re-faq-1",
      "question": "O que exatamente a ferramenta remove?",
      "answer": "Tudo que renderiza como emoji: rostos, objetos, bandeiras, tons de pele e sequências ligadas (ZWJ) junto de seus caracteres invisíveis."
    },
    {
      "id": "re-faq-2",
      "question": "Por que remover emojis é mais difícil que apagar uma letra?",
      "answer": "Um único emoji composto pode unir sete códigos via junções ZWJ invisíveis que quebram CSVs e buscas se forem apagados pela metade."
    },
    {
      "id": "re-faq-3",
      "question": "Símbolos como © ou ™ são removidos?",
      "answer": "Não. Símbolos tipográficos comuns como ©, ™ e setas simples permanecem preservados."
    },
    {
      "id": "re-faq-4",
      "question": "Acentuação ou outros idiomas são afetados?",
      "answer": "Não. Letras acentuadas e alfabetos como japonês ou árabe passam intactos; para tirar acentos use Remover Acentos à parte."
    },
    {
      "id": "re-faq-5",
      "question": "O que acontece com emojis de tecla como 1️⃣?",
      "answer": "O dígito continua intacto: apenas os marcadores invisíveis da caixa são removidos, mantendo o sentido numérico."
    },
    {
      "id": "re-faq-6",
      "question": "Por que remover emojis de textos?",
      "answer": "Para compatibilidade com bancos antigos, documentos formais, deduplicação exata e análise textual limpa."
    },
    {
      "id": "re-faq-7",
      "question": "A remoção deixa espaços duplos?",
      "answer": "Como apaga somente o caractere emoji, espaços vizinhos permanecem. Se precisar compactar lacunas use Remover Espaços Extras."
    },
    {
      "id": "re-faq-8",
      "question": "Meu texto é enviado a algum servidor?",
      "answer": "Nunca. Todo processamento Unicode acontece localmente no navegador, funcionando inclusive offline após carregado."
    }
  ],
  "guide": {
    "title": "Como remover emojis de textos",
    "description": "Entenda por que sequências ZWJ e bandeiras deixam resíduos ocultos e como excluí-los sem perder acentos."
  },
  "ui": {
    "placeholder": "Cole mensagens, comentários ou textos com emojis",
    "outputPlaceholder": "O texto limpo sem emojis aparecerá aqui",
    "sampleText": "Grande lançamento 🚀🎉! Café ☕ para o time 👩‍💻👨‍💻 - edição #1.",
    "handoff": {
      "msg": "Nenhum emoji encontrado: os caracteres não-ASCII deste texto são letras comuns, não pictogramas.",
      "siblings": {
        "remove-accents": "Remover Acentos"
      }
    }
  }
};
