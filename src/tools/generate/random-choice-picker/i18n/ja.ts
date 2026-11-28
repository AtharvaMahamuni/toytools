import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "random-choice-picker",
  "name": "ランダム選択・順番シャッフルツール",
  "seoTitle": "ランダム抽選・順番決めルーレット オンライン",
  "description": "候補リストを1行ずつ貼り付けてランダムに1つ選出、または全体をシャッフルして公平な発表順や当番表をブラウザ内で作成します。",
  "tagline": "候補から公平に抽選、またはリスト全体をランダム並び替え。",
  "knowledge": {
    "primaryConcepts": [
      "ランダム選択（Fisher-Yatesシャッフル）"
    ],
    "realWorldUseCases": [
      "今日の食事や映画、ゲームの順番などを迷わず決定",
      "プレゼンやLTの発表順を重複なしでシャッフル決定",
      "スプレッドシートの列から最大2000件の候補を一括抽選",
      "1行にカンマ区切りで貼られた選択肢をワンタップで分割"
    ],
    "commonMistakes": [
      "候補を改行せず1行にカンマで繋げて1個扱いにしてしまうこと",
      "同じ項目が2行重複して当選確率が2倍になっているのに気づかないこと"
    ]
  },
  "faqs": [
    {
      "id": "choicepick-faq-1",
      "question": "リスト全体が1つの選択肢として扱われたのはなぜ？",
      "answer": "1行＝1候補として読むためです。1行内にカンマやセミコロンがある場合は自動で気づいてワンタップ分割ボタンを表示します。"
    },
    {
      "id": "choicepick-faq-2",
      "question": "リスト全体をランダムな順番に並べ替えるには？",
      "answer": "モードを「すべてランダム順に並べる」に切り替えると、全候補に重複なく1番から順位が付きます。"
    },
    {
      "id": "choicepick-faq-3",
      "question": "選出方法は本当に公平なランダムですか？",
      "answer": "はい。暗号論的乱数に基づく偏りのないFisher-Yatesシャッフルアルゴリズムで全並び順が等確率で選ばれます。"
    },
    {
      "id": "choicepick-faq-4",
      "question": "気に入った答えが出るまで引き直してしまいます",
      "answer": "1回目に出た結果へのガッカリ感で、実はすでに心の内で選びたかった答えに気づけることも多いです。"
    },
    {
      "id": "choicepick-faq-5",
      "question": "同じ選択肢が重複していると確率が変わりますか？",
      "answer": "はい、2行書かれた候補は2倍選ばれやすくなります。意図しない重複は重複行削除で事前に取り除いてください。"
    },
    {
      "id": "choicepick-faq-6",
      "question": "最大何件まで候補を貼り付けられますか？",
      "answer": "最大2000行・1回あたり50件まで抽選でき、ブラウザ内のみで動作しサーバー保存やアップロードはありません。"
    }
  ],
  "guide": {
    "title": "ランダム抽選で迷った決断を公平に決める方法",
    "description": "1つ選ぶモードと全体シャッフルの使い分け、1行カンマ入力で起きるミスと修正方法、確率の公平性について解説します。"
  },
  "ui": {
    "engine": {
      "separators": {
        "commas": "カンマ",
        "semicolons": "セミコロン",
        "\"or\"": "または区切り",
        "pipes": "パイプ(|)"
      },
      "noteCompoundTpl": "{separator}を含む1行だけの入力になっているため、比較して選ぶ候補が1つしかありません。",
      "fixSplitTpl": "{n}個の選択肢に分割する",
      "errEmpty": "1行につき1つ以上の選択肢を入力してください。",
      "metaOptions": "候補数",
      "metaOrder": "並び順",
      "valAllShuffled": "全件シャッフル",
      "metaEach": "1件あたりの確率",
      "valRatioTpl": "{n}分の1"
    }
  },
  "fields": {
    "options": {
      "label": "選択肢",
      "placeholder": "1行に1つずつ選択肢を入力",
      "help": "1行1項目。空行は自動で無視されます。"
    },
    "mode": {
      "label": "動作モード",
      "options": {
        "pick": "当選を選ぶ",
        "order": "すべてランダム順に並べる"
      }
    },
    "count": {
      "label": "選ぶ個数"
    }
  }
};
