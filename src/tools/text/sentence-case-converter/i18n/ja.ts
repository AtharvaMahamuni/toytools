import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "sentence-case-converter",
  "name": "センテンスケース変換",
  "seoTitle": "英文センテンスケース変換 オンライン",
  "description": "すべて大文字（ALL CAPS）の英文などをブラウザ上で自然な文頭大文字（センテンスケース）へ即座に変換します。",
  "tagline": "文頭のみ大文字化するセンテンスケースをローカル処理。",
  "knowledge": {
    "primaryConcepts": [
      "センテンスケース"
    ],
    "realWorldUseCases": [
      "CapsLockで全て大文字になった英文メールの修正",
      "UIボタンやメニュー表記を自然な文体へ統一",
      "英語ニュース記事のTitle Case見出しの平文化",
      "下書きテキストの校正前の一次整形"
    ],
    "commonMistakes": [
      "固有名詞やブランド名も自動で維持されると期待すること",
      "文末にピリオドがない見出し列で先頭1文字しか大文字にならないこと"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "センテンスケースとは何ですか？",
      "answer": "英文の各文の先頭1文字だけを大文字にし、残りを小文字にする標準表記（例: \"The quick fox. It runs.\"）です。"
    },
    {
      "id": "sc-faq-2",
      "question": "文の始まりはどう判定されますか？",
      "answer": "テキスト先頭およびピリオド・感嘆符・疑問符（. ! ?）の直後に続く空白の次の文字を文頭として大文字化します。"
    },
    {
      "id": "sc-faq-3",
      "question": "なぜUIコピーでセンテンスケースが好まれますか？",
      "answer": "話し言葉に近く流し読みしやすいため、Google Material DesignやMicrosoftガイドラインでもUI標準に推奨されています。"
    },
    {
      "id": "sc-faq-4",
      "question": "すべて小文字にする変換との違いは？",
      "answer": "小文字変換は文頭も小文字のままですが、センテンスケースは各文の冒頭を大文字に戻して読める文章にします。"
    },
    {
      "id": "sc-faq-5",
      "question": "固有名詞の大文字は保たれますか？",
      "answer": "辞書を持たない機械的な変換のため、人名やブランド名、\"I\" なども一度小文字化されます。変換後に手動で直してください。"
    },
    {
      "id": "sc-faq-6",
      "question": "なぜ会社名や製品名が小文字になるのですか？",
      "answer": "全体を小文字化した後に文頭だけを戻す仕組みのためです。頻出語は検索置換ツールで戻すと効率的です。"
    },
    {
      "id": "sc-faq-7",
      "question": "Dr.やe.g.の後の単語が大文字になるのはなぜですか？",
      "answer": "ピリオドと空白の組み合わせを一律に文末とみなすためです。略語の後ろは必要に応じて小文字に調整してください。"
    },
    {
      "id": "sc-faq-8",
      "question": "ほとんどの文章ではTitle Caseより適していますか？",
      "answer": "はい。本文、通知メッセージ、ボタンラベルなどではTitle Caseよりも読みやすく自然です。"
    }
  ],
  "guide": {
    "title": "テキストをセンテンスケースに変換する方法",
    "description": "英文センテンスケースの基本仕様、UI文言での優位性、略語ピリオドや固有名詞に関する注意点をわかりやすく解説します。"
  },
  "ui": {
    "placeholder": "大文字や形式不揃いの英文をここに貼り付け",
    "outputPlaceholder": "文頭大文字の変換結果がここに表示されます",
    "sampleText": "URGENT: YOUR PACKAGE SHIPPED. CHECK YOUR INBOX NOW! thank you.",
    "handoff": {
      "msg": "文末記号（. ! ?）が見つからないため、テキスト全体の最初の1文字のみが大文字になりました。",
      "siblings": {
        "title-case-converter": "タイトルケース変換"
      }
    }
  }
};
