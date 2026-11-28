import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "JSON エスケープ・アンエスケープ",
  "seoTitle": "JSON エスケープ / アンエスケープ - 文字列変換オンライン",
  "description": "JSON文字列リテラル内で安全に使えるようテキストをエスケープ、またはエスケープ済みJSON文字列を元のテキストへ即時復元します。",
  "tagline": "JSON文字列用のエスケープとプレーンテキストへの復元。",
  "craft": {
    "solves": "複数行テキストに含まれる生の改行文字はJSON文字列構文に違反するため、1クリックで \\n へ修復できます。"
  },
  "guide": {
    "title": "JSON 文字列エスケープの仕様と手順",
    "description": "RFC 8259でエスケープ必須の文字一覧、URLエンコードとの違い、二重エスケープを防ぐポイントを解説します。"
  },
  "ui": {
    "forwardLabel": "エスケープ →",
    "inverseLabel": "アンエスケープ ←",
    "outputLabel": "出力",
    "outputPlaceholder": "変換結果がここに表示されます…",
    "modeAriaLabel": "変換方向",
    "inputAriaLabel": "入力",
    "outputAriaLabel": "変換結果",
    "swapLabel": "入れ替え",
    "swapAriaLabel": "入力と出力を入れ替え",
    "displayName": "JSON文字列",
    "placeholder": "エスケープしたい文字列、または復元するJSON文字列を入力。",
    "insight": "JSON文字列には生の二重引用符やバックスラッシュ、改行を含められません。\\\" \\\\ \\n \\t 等へ置き換えることでRFC 8259に準拠した安全な文字列になります。",
    "technical": [
      {
        "term": "対象",
        "detail": "\" \\ と制御文字 U+0000..U+001F (および U+2028/U+2029)"
      },
      {
        "term": "シーケンス",
        "detail": "\\\" \\\\ \\/ \\b \\f \\n \\r \\t と \\uXXXX"
      },
      {
        "term": "引用符",
        "detail": "出力に外側 \" は含まず、復元時は有無どちらも対応"
      },
      {
        "term": "準拠規格",
        "detail": "RFC 8259 文字列文法"
      }
    ],
    "engine": {
      "detEscaped": "エスケープ済みJSON",
      "detText": "テキスト",
      "errInvalidJsonStr": "有効なJSON文字列本体ではありません (未エスケープ引用符、制御文字、または不正な \\u 列)。",
      "metaCharsIn": "入力文字数",
      "metaEscapedLen": "エスケープ後長",
      "metaCharsOut": "出力文字数",
      "metaEscapes": "エスケープ箇所",
      "metaBytes": "UTF-8バイト数",
      "recNewlines": "生の改行を \\n にエスケープ",
      "recSingleQuotes": "シングルクォートを二重引用符へ変換"
    }
  },
  "knowledge": {
    "summary": "JSON文字列内の禁止文字をエスケープし、逆にエスケープ済み文字列を元のテキストへ戻すローカルツールです。",
    "useCases": [
      "複数行テキストをJSON設定値の中へ安全に貼り付ける。",
      "あるJSON文書を別JSON内の文字列値として埋め込む。",
      "ログやコード片をJSON APIペイロード用に整形する。",
      "ログ上のエスケープ済み文字列を元の改行付きで読む。"
    ],
    "mistakes": [
      "既にエスケープ済みの文字列を二重にエスケープしてバックスラッシュが増えること。",
      "生の改行を含む文字列をそのままダブルクォート内へ貼ること。"
    ]
  },
  "faqs": [
    {
      "id": "je-faq-1",
      "question": "JSON文字列をエスケープするとはどういう意味ですか？",
      "answer": "JSONの二重引用符内に置けない \" や \\ や改行などを \\\"、\\\\、\\n に置き換え、構文エラーを防ぐ処理です。"
    },
    {
      "id": "je-faq-2",
      "question": "JSONで必ずエスケープが必要な文字は？",
      "answer": "二重引用符 (\")、バックスラッシュ (\\)、制御文字 U+0000〜U+001F の3種です。日本語や絵文字はそのまま記述できます。"
    },
    {
      "id": "je-faq-3",
      "question": "出力に前後の二重引用符は付きますか？",
      "answer": "いいえ。既存の引用符の間に貼れるよう中身のみ出力します。アンエスケープ時は引用符付き・なし両方を解釈します。"
    },
    {
      "id": "je-faq-4",
      "question": "テキストを貼るとJSONパースに失敗する理由は？",
      "answer": "未エスケープの二重引用符や生の改行が含まれ、文字列の終端や構文壊れを起こしているためです。"
    },
    {
      "id": "je-faq-5",
      "question": "JSONエスケープとURLエンコードの違いは？",
      "answer": "JSONは \\ を使い、URLは %20 のようにパーセント記号を使います。クエリにJSONを入れる場合は先にJSONエスケープし、全体をURLエンコードします。"
    },
    {
      "id": "je-faq-6",
      "question": "エスケープ済みJSONを元に戻すには？",
      "answer": "アンエスケープ方向に切り替えて貼り付けると、\\n は改行に、\\\" は引用符に戻ります。"
    },
    {
      "id": "je-faq-7",
      "question": "JSONドキュメント丸ごとを1つの文字列として埋め込めますか？",
      "answer": "はい。内側のJSON全体をそのまま入力してエスケープできます。"
    },
    {
      "id": "je-faq-8",
      "question": "入力テキストがサーバーに送られることはありますか？",
      "answer": "ありません。すべてお使いのブラウザ内でローカル実行されます。"
    }
  ]
};
