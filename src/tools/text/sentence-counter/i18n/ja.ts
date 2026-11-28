import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "sentence-counter",
  "name": "文数（センテンス）カウンター",
  "seoTitle": "文の数・平均文長カウントツール オンライン",
  "description": "英文などのピリオド・感嘆符・疑問符から文数と1文あたりの平均単語数をブラウザ上で即集計。読解性やリズムの調整に便利です。",
  "tagline": "文末記号から文数と平均語数をローカル集計。",
  "knowledge": {
    "primaryConcepts": [
      "文数カウント"
    ],
    "realWorldUseCases": [
      "Web記事の1文が長くなりすぎていないか平均語数を点検",
      "Flesch読みやすさ指数の算出に必要な文数チェック",
      "論文や技術文書の長い複文の見直し",
      "未公開原稿をオフライン感覚で安全に計測"
    ],
    "commonMistakes": [
      "Dr. や etc. などの略語ピリオドによる過剰カウントを見逃すこと",
      "文数と段落数を混同して構成を測ること"
    ]
  },
  "faqs": [
    {
      "id": "sc-faq-1",
      "question": "文数カウンターはどのように文を判定しますか？",
      "answer": "文末のピリオド（.）、感嘆符（!）、疑問符（?）の後に空白またはテキスト末尾が続く箇所を文の境界として数え、平均語数を算出します。"
    },
    {
      "id": "sc-faq-2",
      "question": "何が1文としてカウントされますか？",
      "answer": "意味のある語に続き . ! ? で閉じられる一連の文が対象です。「?!」のような連続記号は1つの文末として扱われます。"
    },
    {
      "id": "sc-faq-3",
      "question": "略語のピリオドはカウントに影響しますか？",
      "answer": "はい。\"Dr.\"、\"e.g.\"、\"U.S.A.\" などのピリオドも文末と誤認されやすく数が増える場合があるため、略語が多い場合は目視確認をおすすめします。"
    },
    {
      "id": "sc-faq-4",
      "question": "1文あたりの理想的な平均単語数は？",
      "answer": "英語Webコピーでは12〜18語、一般文章は15〜20語、学術文は20〜25語が目安です。短い文と長い文のリズムの緩急が重要です。"
    },
    {
      "id": "sc-faq-5",
      "question": "1段落あたり何文くらいが目安ですか？",
      "answer": "厳密な決まりはありませんがWeb記事では3〜5文が目安です。新しい論点に移ったタイミングで段落を分けましょう。"
    },
    {
      "id": "sc-faq-6",
      "question": "読みやすさ（リーダビリティ）分析に使えますか？",
      "answer": "はい。Flesch Reading Easeなどの読みやすさスコアでは1文の平均単語数が重要な入力値となります。"
    },
    {
      "id": "sc-faq-7",
      "question": "入力した文章がアップロードされませんか？",
      "answer": "いいえ。カウント処理はすべてブラウザ内JavaScriptで完結し、アカウント登録や外部送信は一切ありません。"
    },
    {
      "id": "sc-faq-8",
      "question": "機密の原稿や論文を貼っても安全ですか？",
      "answer": "はい。ブラウザ上のローカルメモリ内だけで処理され、タブを閉じれば破棄されるため外部サーバーに残りません。"
    },
    {
      "id": "sc-faq-9",
      "question": "AIを使ったツールですか？",
      "answer": "いいえ。句読点の位置に基づく決定論的なルールのみを用いており、生成AIモデル等へ送信することはありません。"
    }
  ],
  "guide": {
    "title": "文数カウンター：文の境界検出の仕組み",
    "description": "文末記号による文数の検出方法、記事や論文など用途別の適正な文長目安、略語ピリオドが数値に与える影響を詳しく解説します。"
  },
  "ui": {
    "emptyMessage": "テキストを貼り付けるか入力して文数をカウントします。",
    "sampleText": "The quick brown fox jumped over the dog. A cool wind blew through the trees. Did you hear the birds? Dusk settled quietly over the hill.",
    "statSentences": "文数",
    "statWords": "単語数",
    "statParagraphs": "段落数",
    "statAvgSentence": "平均語数",
    "engine": {
      "sentenceAbbrevOneTpl": "{n}個の略語ピリオドが文末として数えられている可能性があります",
      "sentenceAbbrevManyTpl": "{n}個の略語ピリオドが文末として数えられている可能性があります"
    }
  }
};
