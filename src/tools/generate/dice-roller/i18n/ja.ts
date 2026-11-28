import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "dice-roller",
  "name": "サイコロ（ダイスロール）ツール",
  "seoTitle": "TRPG用ダイスロール (2d6 / d20 / 4d6+2) オンライン",
  "description": "2d6・d20・4d8+3などTRPGやボードゲームのダイス記法に対応し、各出目・合計値・達成確率をブラウザ内で正確に計算します。",
  "tagline": "ダイス記法で振り、合計と達成確率をブラウザ内で即算出。",
  "knowledge": {
    "primaryConcepts": [
      "ダイス記法（XdY+Z）"
    ],
    "realWorldUseCases": [
      "D&Dやクトゥルフ等のTRPGでのd20・2d6・4d6+2判定",
      "今回の出目以上が出る厳密な確率をその場で確認",
      "1d12と2d6の確率分布の違いを比較・学習",
      "最大100個のダイスを20回まで連続ロール"
    ],
    "commonMistakes": [
      "最大値が近い1d12と2d6を同じ感覚で使ってしまうこと",
      "低い出目が続いた後に高い出目が来やすくなると思い込むこと"
    ]
  },
  "faqs": [
    {
      "id": "dice-faq-1",
      "question": "4d6+2 とはどういう意味ですか？",
      "answer": "6面ダイスを4個振って合計し、最後に定数2を1回足す記法です（最小6〜最大26）。単体の「d20」は20面ダイス1個を意味します。"
    },
    {
      "id": "dice-faq-2",
      "question": "オンラインのサイコロは本当に公平ですか？",
      "answer": "ブラウザの暗号論的乱数生成機能を用い偏りを排除しているため物理サイコロの重心の偏りがなく、理論確率も明示します。"
    },
    {
      "id": "dice-faq-3",
      "question": "2d6+3 で合計15以上が出る確率は？",
      "answer": "約17%（36通り中6通り）です。2個のサイコロは合計7付近に集中し端の出目は稀になり、ツール下で正確な確率を算出します。"
    },
    {
      "id": "dice-faq-4",
      "question": "なぜ 2d6 と 1d12 は全く違う挙動になりますか？",
      "answer": "1d12は1〜12が全て1/12で均等ですが、2d6は平均値の7になる組み合わせが6通りある一方、12は1通りしかないため安定して真ん中が出ます。"
    },
    {
      "id": "dice-faq-5",
      "question": "6回連続で低い目が出ましたが次は高い目が出ますか？",
      "answer": "いいえ。サイコロに記憶はないため、次の1回の確率分布は常に最初と同じです。"
    },
    {
      "id": "dice-faq-6",
      "question": "一度に何個のサイコロを振れますか？",
      "answer": "最大1000面ダイスを100個・20回連続まで振れます。厳密確率表示は実用負荷を抑えるため20個・100面以下のプールで自動表示されます。"
    }
  ],
  "guide": {
    "title": "ダイス記法と出目の確率の見方",
    "description": "4d6+2等のダイス表記の読み方、2d6と1d12の決定的な分布の違い、判定目標値を超える確率の考え方を解説。"
  },
  "ui": {
    "engine": {
      "errNotationTpl": "ダイス記法として認識できませんでした。2d6、d20、4d8+3 等をお試しください（最大 {maxDice} 個・{maxSides} 面）。",
      "metaPool": "ダイス構成",
      "metaRange": "理論範囲",
      "rangeTpl": "{min} 〜 {max}",
      "metaAverage": "期待値",
      "metaSum": "全ロール合計",
      "noteSingleTpl": "{label} で {best}。1回振って {best} 以上が出る確率は約 {share}% です。",
      "noteBestTpl": "{rolls}回の最大値: {best}。単発の {label} でその値以上が出る確率は約 {share}% です。"
    }
  },
  "fields": {
    "notation": {
      "label": "ダイス記法",
      "help": "標準記法: d20, 3d8, 4d6+2, 2d10-1"
    },
    "rolls": {
      "label": "振る回数"
    },
    "breakdown": {
      "label": "各ダイスの出目を表示"
    }
  }
};
