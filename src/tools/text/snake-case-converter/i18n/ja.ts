import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "snake-case-converter",
  "name": "スネークケース変換",
  "seoTitle": "snake_case変換ツール オンライン",
  "description": "テキストや見出しをPython、SQL列名、環境変数向けの小文字アンダースコア区切り（snake_case）へ即座に変換します。",
  "tagline": "PythonやSQLに最適なsnake_caseをローカル変換。",
  "knowledge": {
    "primaryConcepts": [
      "snake_case"
    ],
    "realWorldUseCases": [
      "Python・Ruby・Rustの変数名や関数名の作成",
      "表計算ソフトのヘッダーをSQLテーブル列名へ変換",
      "SCREAMING_SNAKE_CASE環境変数作成の前処理",
      "JSONのcamelCaseキーをバックエンド用スネーク形式へ統一"
    ],
    "commonMistakes": [
      "アクセント付き文字などASCII以外の文字を残したままSQLに使うこと",
      "同じプロジェクト内でcamelCaseと混在させること"
    ]
  },
  "faqs": [
    {
      "id": "snk-faq-1",
      "question": "snake_caseとは何ですか？",
      "answer": "単語をすべて小文字にしアンダースコア（_）でつなぐ記法（例: \"user_profile_image\"）です。PythonやSQLで広く標準となっています。"
    },
    {
      "id": "snk-faq-2",
      "question": "PythonやSQLでsnake_caseが好まれる理由は？",
      "answer": "複数語が視覚的に読みやすく、大文字小文字を区別しないSQLデータベースでも安全に比較・管理できるためです。"
    },
    {
      "id": "snk-faq-3",
      "question": "SCREAMING_SNAKE_CASEとは何ですか？",
      "answer": "定数や環境変数に使う全大文字版（例: MAX_RETRY_COUNT）です。本ツールでsnake_caseにした後、大文字変換へ通せば作れます。"
    },
    {
      "id": "snk-faq-4",
      "question": "ハイフンやcamelCaseも変換されますか？",
      "answer": "はい。\"firstName\"も\"first-name\"も単語境界として分解され、1行ずつ\"first_name\"へ変換されます。"
    },
    {
      "id": "snk-faq-5",
      "question": "Excelの列見出しをDB列名にする方法は？",
      "answer": "見出しを1行ずつ貼り付けるだけで、\"Order Date\"が\"order_date\"、\"Price (USD)\"が\"price_usd\"になり、そのままSQL文に使えます。"
    },
    {
      "id": "snk-faq-6",
      "question": "snake_caseとcamelCaseはどう使い分けますか？",
      "answer": "Python、SQL、Rust、Rubyではsnake_case、JavaScript、TypeScript、JavaではcamelCaseを使うのが一般的な規約です。"
    },
    {
      "id": "snk-faq-7",
      "question": "数字の前にアンダースコアが入るのはなぜですか？",
      "answer": "空白やハイフンに続く数字は独立単語として扱われるため（\"utf-8\" -> \"utf_8\"）です。\"base64\"のように文字と繋がっていれば分かれません。"
    },
    {
      "id": "snk-faq-8",
      "question": "環境変数（.env）名の作り方は？",
      "answer": "まずここでsnake_caseに変換し、次に大文字変換を行ってください。シェルの変数名にはハイフンが使えないためアンダースコアが必須です。"
    }
  ],
  "guide": {
    "title": "テキストをsnake_caseに変換する方法",
    "description": "Python変数やSQL列名、.env環境変数でのsnake_case活用法、数字の分割ルールと定数形式をわかりやすく解説します。"
  },
  "ui": {
    "placeholder": "ヘッダーやフレーズを1行ずつ入力",
    "outputPlaceholder": "snake_caseの変換結果がここに表示されます",
    "sampleText": "Order Created Date\nuserFirstName\nmax-retry-count",
    "handoff": {
      "msg": "アクセント記号などは保持されるため、ASCII限定システムでは事前に削除してください。",
      "siblings": {
        "remove-accents": "アクセント削除"
      }
    }
  }
};
