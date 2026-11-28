import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "camel-case-converter",
  "name": "キャメルケース変換",
  "seoTitle": "camelCase変換ツール オンライン",
  "description": "テキストや変数候補をJavaScript、Java、JSONキー向けのcamelCase形式へブラウザ内で即座に変換します。",
  "tagline": "変数名やJSONキーをcamelCaseへローカル変換。",
  "knowledge": {
    "primaryConcepts": [
      "camelCase"
    ],
    "realWorldUseCases": [
      "JavaScriptやTypeScriptの変数名と関数名の作成",
      "英語ラベルからJSONプロパティキーを生成",
      "スネークケースやケバブケースの一括変換",
      "複数行のリストを識別子一覧へ整形"
    ],
    "commonMistakes": [
      "先頭を大文字にしてPascalCaseと混同すること",
      "先頭が数字の識別子をそのままJSで使うこと"
    ]
  },
  "faqs": [
    {
      "id": "cml-faq-1",
      "question": "camelCaseとは何ですか？",
      "answer": "先頭の単語を小文字、2語目以降の頭文字を大文字にして空白なしで連結する記法（例: \"userProfileImage\"）です。JavaScriptやJavaで標準的に使われます。"
    },
    {
      "id": "cml-faq-2",
      "question": "PascalCaseとの違いは何ですか？",
      "answer": "camelCaseは先頭が小文字（\"myValue\"）、PascalCaseは先頭も含め全単語の頭文字が大文字（\"MyValue\"）になります。"
    },
    {
      "id": "cml-faq-3",
      "question": "どのように単語を分割しますか？",
      "answer": "空白、ハイフン、アンダースコア、記号および既存のキャメル境界を区切りとして認識します。\"first_name\"も\"First Name\"も\"firstName\"になります。"
    },
    {
      "id": "cml-faq-4",
      "question": "複数行をまとめて変換できますか？",
      "answer": "はい。1行ごとに独立して処理されるため、ラベル一覧を貼り付けてそのまま識別子リストを得られます。"
    },
    {
      "id": "cml-faq-5",
      "question": "どのプログラミング言語で使われますか？",
      "answer": "JavaScript、TypeScript、Java、Kotlin、SwiftやJSON APIのキー名で主流です。PythonやSQLでは主にsnake_caseが使われます。"
    },
    {
      "id": "cml-faq-6",
      "question": "フレーズからJSONキーを作る方法は？",
      "answer": "ラベルを1行ずつ入力して出力をコピーするだけです。\"date of birth\"は\"dateOfBirth\"になります。"
    },
    {
      "id": "cml-faq-7",
      "question": "userIdとuserIDのどちらが適切ですか？",
      "answer": "主要な規約（Googleスタイルガイド等）では略語も通常語と同様に扱い、userIdやapiUrlのように変換します。"
    },
    {
      "id": "cml-faq-8",
      "question": "数字が含まれるとどう処理されますか？",
      "answer": "直前の語に結合しつつ、数字の後の大文字から新しい単語になります（\"top 10 list\" -> \"top10List\"）。先頭が数字の識別子はJS構文エラーになるため注意してください。"
    },
    {
      "id": "cml-faq-9",
      "question": "HTMLがHtmlになるのはなぜですか？",
      "answer": "すべての単語を一度小文字化してから頭文字のみ大文字にするルール（\"parse HTML\" -> \"parseHtml\"）を採用しているためです。"
    }
  ],
  "guide": {
    "title": "テキストをcamelCaseに変換する方法",
    "description": "camelCaseの基本構造、PascalCaseやsnake_caseとの違い、略語やJSONキーを作成する際の注意点を詳しく解説します。"
  },
  "ui": {
    "placeholder": "単語やフレーズを1行ずつ入力",
    "outputPlaceholder": "camelCaseの変換結果がここに表示されます",
    "sampleText": "user full name\nshipping_postal_code\nCreated At Date",
    "handoff": {
      "msg": "アクセント付き文字などはそのまま残るため、ASCII限定環境では事前に除去してください。",
      "siblings": {
        "remove-accents": "アクセント削除"
      }
    }
  }
};
