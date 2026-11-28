import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON から JSON Schema 生成",
  "seoTitle": "JSON サンプルから JSON Schema 生成ツール",
  "description": "1つのJSONサンプルに含まれる型からJSON Schemaの下書きを作成。requiredや推測フォーマットは勝手に付けず、ブラウザ内で完結します。",
  "tagline": "サンプルJSONから実際の型のみを抽出したスキーマ雛形を作成。",
  "craft": {
    "solves": "末尾カンマや全角引用符でJSON構文エラーが出ても、文字位置を数える手間なくワンクリック修復候補を提示します。"
  },
  "citation": {
    "problem": "JSONを外部へアップロードせずサンプル値からJSON Schemaの雛形を作りたいときに使います。",
    "nonGoal": "required属性を勝手に決めたりAIモデルへ送信したりするものではありません。"
  },
  "guide": {
    "title": "JSON サンプルからわかるスキーマの境界",
    "description": "JSON例から型だけを正確に抽出し、なぜrequiredやemail等のフォーマットを勝手に推測しないのかを解説します。"
  },
  "ui": {
    "displayName": "JSON → JSON Schema",
    "inputLabel": "JSON 入力",
    "placeholder": "サンプルのJSONをここに貼り付け",
    "moreAboutHeading": "JSON → JSON Schema の仕組み",
    "insight": "サンプル内に現れたJSON型のみを記録します。文字列は名前やメール等と推測せず単純な string として扱い、required も付与しません。",
    "technical": [
      {
        "term": "入力",
        "detail": "1つのJSON値"
      },
      {
        "term": "判定型",
        "detail": "string, number, integer, boolean, null, object, array"
      },
      {
        "term": "非推測項目",
        "detail": "required, format, enum, additionalProperties"
      },
      {
        "term": "空配列",
        "detail": "items スキーマなしの type: array"
      }
    ]
  },
  "knowledge": {
    "summary": "1つのJSONサンプルから観測された型のみでJSON Schema雛形を生成します (requiredやフォーマット推測なし)。",
    "useCases": [
      "APIレスポンス例からスキーマの下書きを素早く起こす。",
      "一行のJSONデータの型構造を検証前に把握する。",
      "整数 (integer) と浮動小数 (number) や文字列の型を確認する。"
    ],
    "mistakes": [
      "生成された下書きをそのまま完成契約とみなすこと。",
      "文字列例から自動的に氏名・メール形式が推測されると期待すること。",
      "サンプルにキーがあるだけで required になると思うこと。"
    ]
  },
  "faqs": [
    {
      "id": "jts-faq-1",
      "question": "JSON から JSON Schema で何が推測されますか？",
      "answer": "JSONの型情報のみです。文字列はstring、整数はinteger、小数はnumber、真偽値はbooleanとなり、空配列にはitemsを付けません。"
    },
    {
      "id": "jts-faq-2",
      "question": "name項目は「人名」フォーマットとして判定されますか？",
      "answer": "いいえ。\"Atharva\" でも単なる string となり、format や enum、説明文は追加されません。"
    },
    {
      "id": "jts-faq-3",
      "question": "フィールドは必須 (required) になりますか？",
      "answer": "いいえ。1つのサンプルだけでは必須かどうか判定できないため required は未設定となります。"
    },
    {
      "id": "jts-faq-4",
      "question": "JSONはサーバーやAIモデルに送信されますか？",
      "answer": "いいえ。スキーマ生成はすべてブラウザ内で完結し、AIもサーバーも呼び出しません。"
    }
  ]
};
