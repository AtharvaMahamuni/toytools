import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "remove-line-breaks",
  "name": "改行削除ツール",
  "seoTitle": "テキストの改行を一括削除・連結 オンライン",
  "description": "PDFやメールからコピーした文章の不要な改行を取り除き、ブラウザ上で自然な1つの段落へ滑らかに結合します。",
  "tagline": "PDFの途切れた行を1つの段落へスムーズに結合。",
  "knowledge": {
    "primaryConcepts": [
      "改行削除"
    ],
    "realWorldUseCases": [
      "PDFからコピーして途中で改行された英文・解説文の修復",
      "72文字折り返しメールの強制改行の解消",
      "翻訳ツールや要約AIへ渡す前の複数行プロンプト整形",
      "改行コード（LF/CRLF）の単一スペース置換"
    ],
    "commonMistakes": [
      "空行だけが消えると誤解して箇条書きリストを潰してしまうこと",
      "段落間の空行も同時に1つへ結合される点を見落とすこと"
    ]
  },
  "faqs": [
    {
      "id": "remove-line-breaks-faq-1",
      "question": "改行削除はどのような処理をしますか？",
      "answer": "テキスト内の改行コードと前後の余白を単一のスペースへ置き換え、途中で切れた複数行を連続した1つの段落へ繋ぎます。"
    },
    {
      "id": "remove-line-breaks-faq-2",
      "question": "改行があった場所にスペースが2個残りませんか？",
      "answer": "残りません。改行前後にあったスペースやタブも含めてすべて厳密に1つのスペースへと集約されます。"
    },
    {
      "id": "remove-line-breaks-faq-3",
      "question": "「空行削除」との違いは何ですか？",
      "answer": "改行削除は全行を1つの塊に結合しますが、空行削除は空白行だけを除いて各行の独立した改行を残します。"
    },
    {
      "id": "remove-line-breaks-faq-4",
      "question": "コピーした文章が変な位置で改行されるのはなぜ？",
      "answer": "PDFやメールソフト、エディタが画面幅に合わせて行末に強制改行（LF/CRLF）を埋め込んでいるためです。"
    },
    {
      "id": "remove-line-breaks-faq-5",
      "question": "空行だけを削除する機能ですか？",
      "answer": "いいえ、すべての行を結合します。リストの各行を分けたまま空行だけ消したい時は空行削除をお使いください。"
    },
    {
      "id": "remove-line-breaks-faq-6",
      "question": "単語同士がスペースなしで繋がりませんか？",
      "answer": "本ツールでは必ずスペースが1つ入るため、\"brown\\ncat\"が\"browncat\"のようにくっつくことはありません。"
    },
    {
      "id": "remove-line-breaks-faq-7",
      "question": "なぜ段落の区切りも消えてしまったのですか？",
      "answer": "ツール側では文中の折り返しと意図した段落分けを区別できないためです。段落を残したい場合は1段落ずつ貼って整形してください。"
    },
    {
      "id": "remove-line-breaks-faq-8",
      "question": "PDF結合後に変なハイフンが残るのはなぜ？",
      "answer": "PDF右端の単語分割ハイフン（\"informa-\\ntion\"）は文字として存在するため、\"informa- tion\"のように残ります。検索置換で調整してください。"
    }
  ],
  "guide": {
    "title": "コピーしたテキストから改行を削除する方法",
    "description": "PDFやメールの強制改行（LF・CRLF）を1つの半角スペースで綺麗に連結する方法と空行削除との違いをわかりやすく解説。"
  },
  "ui": {
    "placeholder": "PDFやメールからコピーした改行入りの文章を貼り付け",
    "outputPlaceholder": "1つに結合された段落がここに表示されます",
    "sampleText": "PDFファイルから文章を\nコピーするとこの位置で\n改行が入ってしまいます。",
    "handoff": {
      "msgTpl": "{n}個の段落が1つの連続したテキストブロックに結合されました。",
      "siblings": {
        "remove-blank-lines": "空行削除"
      }
    }
  }
};
