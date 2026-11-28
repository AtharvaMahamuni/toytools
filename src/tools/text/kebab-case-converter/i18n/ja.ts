import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "kebab-case-converter",
  "name": "ケバブケース変換",
  "seoTitle": "kebab-case変換ツール オンライン",
  "description": "テキストをCSSクラス名、HTML属性、CLIフラグ、URLスラッグ向けの小文字ハイフン区切り（kebab-case）へ即変換。",
  "tagline": "小文字とハイフンで繋ぐkebab-caseをローカル生成。",
  "knowledge": {
    "primaryConcepts": [
      "kebab-case"
    ],
    "realWorldUseCases": [
      "CSSクラス名やHTML IDの命名統一",
      "コマンドライン引数やファイル名の整形",
      "camelCaseやsnake_caseのハイフン形式への一括変換",
      "連続したハイフンや記号のクリーンアップ"
    ],
    "commonMistakes": [
      "JSやPythonの変数名にハイフンを使ってしまうこと",
      "アクセント記号も自動で消えると誤解すること"
    ]
  },
  "faqs": [
    {
      "id": "kbb-faq-1",
      "question": "kebab-caseとは何ですか？",
      "answer": "全文字を小文字にして単語をハイフン（-）でつなぐ記法（例: \"user-profile-image\"）です。CSSやHTML属性、URLで標準的です。"
    },
    {
      "id": "kbb-faq-2",
      "question": "なぜURLに適していますか？",
      "answer": "検索エンジンはハイフンを単語区切りと認識し、小文字統一によってサーバー上の大文字小文字エラーを防げるためです。"
    },
    {
      "id": "kbb-faq-3",
      "question": "プログラムの変数名に使えますか？",
      "answer": "ほとんどの言語ではハイフンが引き算（マイナス）と解釈されるため使えません。変数にはcamelCaseやsnake_caseをお使いください。"
    },
    {
      "id": "kbb-faq-4",
      "question": "記号や空白はどう処理されますか？",
      "answer": "空白、アンダースコア、大文字の境界で単語を分割し、不要な記号は取り除いて1つのハイフンにまとめます。"
    },
    {
      "id": "kbb-faq-5",
      "question": "スラッグ生成（Slugify）との違いは？",
      "answer": "kebab-caseは発音区別符号を残しますが、SlugifyはそれらをASCII文字へ変換・除去する点です。"
    },
    {
      "id": "kbb-faq-6",
      "question": "CSSクラス名を安全に作れますか？",
      "answer": "はい。\"Primary Button Large\"は\"primary-button-large\"になります。先頭が数字にならない点だけご注意ください。"
    },
    {
      "id": "kbb-faq-7",
      "question": "アクセント付き文字が残るのはなぜですか？",
      "answer": "CSSやモダンなファイル名ではUnicode文字が有効なため意図的に残しています。純粋なASCIIが必要ならアクセント削除をご利用ください。"
    },
    {
      "id": "kbb-faq-8",
      "question": "ハイフンが連続することはありますか？",
      "answer": "ありません。連続した区切り文字や記号は単一のハイフンに集約され、先頭や末尾にも残りません。"
    }
  ],
  "guide": {
    "title": "テキストをkebab-caseに変換する方法",
    "description": "kebab-caseの特徴と命名ルール、CSSクラスやHTML属性・URLでの活用方法、他の命名規則との使い分けを解説します。"
  },
  "ui": {
    "placeholder": "フレーズやCSSクラス候補を1行ずつ入力",
    "outputPlaceholder": "kebab-caseの結果がここに表示されます",
    "sampleText": "Primary Button Large\nnav_menu_item\nheroBannerTitle",
    "handoff": {
      "msg": "アクセント記号などは保持されるため、純粋なASCII識別子にはアクセント削除を併用してください。",
      "siblings": {
        "remove-accents": "アクセント削除"
      }
    }
  }
};
