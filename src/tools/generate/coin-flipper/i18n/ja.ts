import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "coin-flipper",
  "name": "コイントス（表・裏）オンライン",
  "seoTitle": "公平なコイントス・表裏ツール オンライン",
  "description": "表/裏・はい/いいえ等を1回から最大500回まで暗号論的乱数で公平にコイントスし、偏り確率の解説もブラウザ内で表示します。",
  "tagline": "最大500回の公平なコイントスと偏りの確率を即算出。",
  "knowledge": {
    "primaryConcepts": [
      "公平なコイントス（Web Crypto）"
    ],
    "realWorldUseCases": [
      "表・裏や Yes/No で迷った決断を即座に決める",
      "最大500回の連続試行で確率・統計授業の実験を行う",
      "10回投げて8回表が出る確率が約11%であることを実感する",
      "物理的な偏りのない暗号論的乱数による抽選"
    ],
    "commonMistakes": [
      "4回連続で表が出た後は裏が出やすくなると考えること（ギャンブラーの誤謬）",
      "10回中8回同じ面が出ただけでツールが壊れていると思うこと"
    ]
  },
  "faqs": [
    {
      "id": "coin-faq-1",
      "question": "デジタルのコイントスは本当に50%対50%ですか？",
      "answer": "はい。ブラウザの暗号論的乱数（Web Crypto API）を使用し剰余バイアスも排除しているため、重心の偏る物理コインより均等です。"
    },
    {
      "id": "coin-faq-2",
      "question": "10回投げて8回も表が出たのはなぜですか？",
      "answer": "10回中8:2以上に偏る確率は約11%（9回に1回程度）あるため珍しくありません。少数試行では自然な偏りが生じます。"
    },
    {
      "id": "coin-faq-3",
      "question": "4回連続で表が出たら次は裏が出やすいですか？",
      "answer": "いいえ。各回は完全に独立しているため5回目も厳密に50%です。連続するからといって裏への補正は働きません。"
    },
    {
      "id": "coin-faq-4",
      "question": "何回投げれば50:50に近づいて見えますか？",
      "answer": "およそ1,000回投げると95%のケースで表の割合が47%〜53%の範囲に収まり、割合が安定して見えます。"
    },
    {
      "id": "coin-faq-5",
      "question": "表と裏の代わりに「はい・いいえ」で投げられますか？",
      "answer": "はい。「はい / いいえ」「True / False」「A / B」に切り替えられ、集計や確率コメントも連動します。"
    },
    {
      "id": "coin-faq-6",
      "question": "一度に最大何回まで投げられますか？",
      "answer": "1回から500回まで一気に投げられ、10個ずつ見やすく並んで集計されます。データは送信されず完全にローカル動作です。"
    }
  ],
  "guide": {
    "title": "コイントスの確率と偏りが普通に起きる理由",
    "description": "10回投げて8回表が出ても不思議ではない統計的理由、ギャンブラーの誤謬、迷いを断ち切る活用法を解説します。"
  },
  "ui": {
    "engine": {
      "pctUnder1": "1%未満",
      "pctOver99": "99%超",
      "metaFlips": "回数",
      "faces": {
        "heads-tails": [
          "表",
          "裏"
        ],
        "yes-no": [
          "はい",
          "いいえ"
        ],
        "true-false": [
          "True",
          "False"
        ],
        "a-b": [
          "A",
          "B"
        ]
      },
      "noteEvenTpl": "{low} {heads}回、{lowTails} {tails}回。{n}回でぴったりの同数になるのは最も起こりやすいケースでも約{pct}%です。",
      "noteUnevenTpl": "{low} {heads}回、{lowTails} {tails}回。{n}回の試行でこれ以上の偏りが生じる確率は{pct}%であり、公平な結果です。"
    }
  },
  "fields": {
    "flips": {
      "label": "投げる回数"
    },
    "faces": {
      "label": "コインの面",
      "options": {
        "heads-tails": "表 と 裏",
        "yes-no": "はい と いいえ",
        "true-false": "True と False",
        "a-b": "A と B"
      }
    }
  }
};
