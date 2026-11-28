import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "数値・英語スペル変換ツール",
  "seoTitle": "数字 英語表記 (スペル) 変換ツール - Number to Words",
  "description": "数字を英語のスペル (twenty-one 等) へ変換、または英語の数詞から数字へ復元。小数・負数・小切手金額や通貨記号の整形にも対応。",
  "tagline": "数値を英語表記へ、英語スペルを数字へ即座に変換。",
  "craft": {
    "solves": "表計算や請求書からコピーした金額には通貨記号や桁区切りコンマが含まれ解析失敗しやすいため、ワンクリック整形を備えています。"
  },
  "guide": {
    "title": "英語での数字の書き方 (ハイフン・小数・Short Scale)",
    "description": "twenty-oneにハイフンが付く規則、米国式でandを省く理由、小数を1桁ずつ読む理由、小切手金額とShort Scaleを解説。"
  },
  "ui": {
    "forwardLabel": "英語表記へ →",
    "inverseLabel": "数字へ ←",
    "outputLabel": "結果",
    "outputPlaceholder": "変換結果がここに表示されます…",
    "modeAriaLabel": "変換方向",
    "inputAriaLabel": "入力",
    "outputAriaLabel": "変換結果",
    "swapLabel": "入れ替え",
    "swapAriaLabel": "入力と出力を入れ替え",
    "displayName": "英語数詞",
    "placeholder": "数値 (例: 4213.75) または英語の数詞を入力。",
    "insight": [
      "英語圏現行のショートスケールを採用しています (1 billion = 10億)。欧州一部のロングスケールとは1000倍異なる点に注意が必要です。",
      "ハイフンは1の位を含む十の位 (twenty-one, ninety-nine) のみに付き、hundredやthousandには付きません。",
      "小数点以下は曖昧さを避けるため \"point seven five\" のように1桁ずつ読みます。"
    ],
    "technical": [
      {
        "term": "位取り",
        "detail": "ショートスケール (最大 999,999,999,999,999)"
      },
      {
        "term": "ハイフン",
        "detail": "複合十の位のみ: twenty-one (four-thousandは不可)"
      },
      {
        "term": "\"and\"",
        "detail": "出力では省略 (米国式); 入力時は有無どちらも受理"
      },
      {
        "term": "小数",
        "detail": "\"point\" 以降は1桁ずつ表記"
      },
      {
        "term": "負数",
        "detail": "出力は \"negative\"; 入力は \"minus\" も受理"
      }
    ],
    "engine": {
      "detNumber": "数値",
      "detWords": "英語表記",
      "errFormatting": "書式記号が含まれています。数字と小数点1つのみ入力してください。",
      "errDigitsOnly": "半角数字のみで数値を入力してください。",
      "errTooLarge": "大きすぎて正確に出力できません (上限 999,999,999,999,999)。",
      "errBadWords": "数値として読み取れませんでした。",
      "metaGrouped": "桁区切り",
      "metaWords": "単語数",
      "metaCharacters": "文字数",
      "recUseTpl": "{val} を使用"
    }
  },
  "knowledge": {
    "summary": "数値を正確な英語スペル (ショートスケール) へ変換し、英語表記から数字へ戻すこともできます。",
    "useCases": [
      "英文契約書や小切手 (Cheque) 用の金額スペルを正確に作成する。",
      "大きな数値の英語表現をゼロの数を間違えずに読み上げる。",
      "請求書からコピーした「$4,213.75」等を自動整形して変換する。",
      "契約文中の twenty-one 等のハイフン表記をチェックする。"
    ],
    "mistakes": [
      "four-thousand のように百・千の単位にハイフンを付けてしまうこと。",
      "英語の billion (10^9) を昔の英国式や仏独語の 10^12 と取り違えること。",
      "通貨記号やコンマを消さずに入力すること。"
    ]
  },
  "faqs": [
    {
      "id": "numwords-faq-1",
      "question": "英語の数詞でハイフンはどこに付きますか？",
      "answer": "21〜99の十の位と一の位の間だけです (twenty-one, ninety-nine)。hundredやthousandには付けません。"
    },
    {
      "id": "numwords-faq-2",
      "question": "\"one hundred and five\" と \"one hundred five\" のどちらを書くべきですか？",
      "answer": "米国式・小切手ソフト標準では \"and\" を省いた \"one hundred five\" を出力します。逆変換では両方とも105として受け付けます。"
    },
    {
      "id": "numwords-faq-3",
      "question": "英文小切手の金額はどう書きますか？",
      "answer": "整数部を英語スペルにし、セントを 75/100 の分数にします: \"Four thousand two hundred thirteen and 75/100\"。"
    },
    {
      "id": "numwords-faq-4",
      "question": "なぜ 4.75 を \"four point seven five\" と読むのですか？",
      "answer": "3桁以上の小数 (例 .125) でも誤読が起きないよう、小数点以下は1桁ずつ読むのが国際標準です。"
    },
    {
      "id": "numwords-faq-5",
      "question": "ショートスケール (Short scale) とは？",
      "answer": "千倍ごとに単位が上がる現行英語圏の体系です (million=10^6, billion=10^9, trillion=10^12)。"
    },
    {
      "id": "numwords-faq-6",
      "question": "ドル記号やコンマを含む金額を入れたらどうなりますか？",
      "answer": "通貨記号や桁区切りを自動検出し、ワンタップで \"4213.75\" に整形して変換するボタンを表示します。"
    }
  ]
};
