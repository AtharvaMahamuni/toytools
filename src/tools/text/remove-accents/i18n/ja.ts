import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "remove-accents",
  "name": "アクセント記号削除（ASCII化）",
  "seoTitle": "アクセント記号・発音区別符号を削除 オンライン",
  "description": "フランス語やスペイン語等のアクセント記号・ウムラウト・セディーユを大文字小文字と空白を保ったままブラウザ内でプレーン英字へ変換。",
  "tagline": "大文字・空白を保ったままアクセント記号を除去。",
  "knowledge": {
    "primaryConcepts": [
      "アクセント記号除去（NFD正規化）"
    ],
    "realWorldUseCases": [
      "CSVデータや顧客名簿をASCII限定データベースへ登録する前処理",
      "検索インデックス用の名寄せ（São PauloとSao Paulo等）",
      "文章の書式や大文字小文字を保ったままアクセントのみ除去",
      "プログラミング変数変換前の文字正規化"
    ],
    "commonMistakes": [
      "ドイツ語のßや北欧語のøなども変換されると期待すること",
      "すべて小文字ハイフン化されるスラッグ作成（Slugify）と混同すること"
    ]
  },
  "faqs": [
    {
      "id": "remove-accents-faq-1",
      "question": "アクセント削除とは何をするツールですか？",
      "answer": "éやüなどの発音区別符号（ダイアクリティカルマーク）だけを取り除き、\"café\"を\"cafe\"にします。大文字・空白・記号はそのまま残ります。"
    },
    {
      "id": "remove-accents-faq-2",
      "question": "内部ではどのような仕組みで動きますか？",
      "answer": "UnicodeのNFD正規化を用いて「基本文字＋結合用アクセント記号（U+0300〜U+036F）」へ分解したあと、記号側だけを削除します。"
    },
    {
      "id": "remove-accents-faq-3",
      "question": "ドイツ語のßやポーランド語のłも変わりますか？",
      "answer": "いいえ。基本文字＋結合記号に分解できない独立した文字はそのまま残ります（音訳変換は行いません）。"
    },
    {
      "id": "remove-accents-faq-4",
      "question": "プレーンなASCII文字が必要な場面は？",
      "answer": "レガシーデータベース、厳格なファイル名、海外名簿のCSVインポート、アクセント非対応の検索処理などです。"
    },
    {
      "id": "remove-accents-faq-5",
      "question": "Unicode正規化（NFD）とは何ですか？",
      "answer": "等価な文字を統一表現へ展開する規格で、NFDでは「é」が「e」と結合鋭アクセントU+0301の2コードに分解されます。"
    },
    {
      "id": "remove-accents-faq-6",
      "question": "CSVインポート前にアクセントを安全に消すには？",
      "answer": "列データを貼り付けて結果をコピーするだけで、カンマや引用符、大文字小文字を壊さずにアクセントだけを落とせます。"
    },
    {
      "id": "remove-accents-faq-7",
      "question": "スラッグ生成（Slugify）との違いは何ですか？",
      "answer": "本ツールは空白・大文字・句読点を維持します（\"Crème Brûlée!\" -> \"Creme Brulee!\"）が、SlugifyはURL用の小文字ハイフン区切りに書き換えます。"
    },
    {
      "id": "remove-accents-faq-8",
      "question": "ø・ß・æが変換されなかったのはなぜですか？",
      "answer": "これらはU+0300〜U+036Fの結合記号を持たない固有文字のためNFDで分解されません。必要に応じて個別に置換してください。"
    }
  ],
  "guide": {
    "title": "テキストからアクセント記号を削除する方法",
    "description": "Unicode NFD正規化によるダイアクリティカルマーク除去の仕組み、ß/ø/æの例外、Slugifyとの違いを解説。"
  },
  "ui": {
    "placeholder": "アクセント記号やウムラウトを含む文字を貼り付け",
    "outputPlaceholder": "アクセント除去後のテキストがここに表示されます",
    "sampleText": "José García, Crème brûlée, São Paulo, naïve résumé",
    "handoff": {
      "msg": "分解できるアクセント記号は見当たらず、既存の非ASCII文字はそのまま保持されました。",
      "siblings": {
        "remove-emoji": "絵文字削除"
      }
    }
  }
};
