import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "16進数 (Hex) エンコーダ・デコーダ",
  "seoTitle": "Hex エンコーダ / デコーダ - テキスト 16進数変換",
  "description": "UTF-8テキストを16進数 (Hex) バイト列へ変換、またはHex文字列をテキストへデコード。ブラウザ上で完結し外部送信なし。",
  "tagline": "テキストと16進数 (Hex) 文字列を双方向に即時変換。",
  "craft": {
    "solves": "パケットダンプ等からコピーしたHex列にはコロンや0x接頭辞が含まれ、そのままではデコード失敗しやすくなります。"
  },
  "guide": {
    "title": "Hex (16進数) エンコード・デコード完全ガイド",
    "description": "1バイトが2桁の16進数になる仕組み、Base64や2進数との使い分け、デコード時の典型的なエラー対策を解説します。"
  },
  "ui": {
    "forwardLabel": "エンコード →",
    "inverseLabel": "デコード ←",
    "outputLabel": "出力",
    "outputPlaceholder": "変換結果がここに表示されます…",
    "modeAriaLabel": "変換方向",
    "inputAriaLabel": "入力",
    "outputAriaLabel": "変換結果",
    "swapLabel": "入れ替え",
    "swapAriaLabel": "入力と出力を入れ替え",
    "displayName": "Hex (16進数)",
    "placeholder": "エンコードするテキスト、またはデコードする16進数を入力。",
    "insight": "16進数はUTF-8テキストの各バイトを2桁の16進数字 (00-ff) で表します。デバッグやカラーコード、バイナリ確認に広く使われます。",
    "technical": [
      {
        "term": "基数",
        "detail": "16進法 (1バイト＝Hex 2桁 00-ff)"
      },
      {
        "term": "文字コード",
        "detail": "変換前にUTF-8でバイト列化"
      },
      {
        "term": "デコード入力",
        "detail": "空白や 0x 接頭辞は無視、大小文字を区別せず対応"
      },
      {
        "term": "出力形式",
        "detail": "スペース区切りの小文字バイトペア"
      }
    ],
    "engine": {
      "detHex": "Hex",
      "detText": "テキスト",
      "errBadCharTpl": "位置 {pos} 付近に無効なHex文字 \"{ch}\" があります: 0-9 と a-f のみ有効です。",
      "errEvenDigits": "1バイトは2桁のHexで構成されるため、総桁数は偶数である必要があります。",
      "byteOneTpl": "{n} バイト",
      "byteManyTpl": "{n} バイト",
      "metaBytes": "バイト",
      "metaDigits": "Hex桁数",
      "metaTextBytes": "テキストバイト数",
      "recDelimiters": "カンマ・コロン区切りを除去",
      "recStrip0x": "0x 接頭辞を除去"
    }
  },
  "knowledge": {
    "summary": "UTF-8テキストを16進数バイト列へ変換し、Hex文字列を元のテキストへ戻すデバッグ向けツールです。",
    "useCases": [
      "デバッグ時に文字列の正確な生バイト値を確認する。",
      "バイナリファイルのHexダンプを読み書きする。",
      "CSSカラーコードや文字コードを16進数で扱う。",
      "ネットワークプロトコルやパケットを検証する。",
      "ハッシュ値の16進数表記を確認する。"
    ],
    "mistakes": [
      "16進数化するとバイト数の2倍の文字数になる点を見落とすこと。",
      "厳格なツールへ0xやコロン付きのまま入力すること。",
      "16進数表示を暗号化と混同すること。"
    ]
  },
  "faqs": [
    {
      "id": "hed-faq-1",
      "question": "Hexエンコードとは何ですか？",
      "answer": "データの各バイト (0〜255) を0-9とA-Fの2文字の16進数で表す形式です。\"A\" (65) は \"41\" になります。"
    },
    {
      "id": "hed-faq-2",
      "question": "テキストを16進数にするには？",
      "answer": "テキストを入力するだけで各UTF-8バイトが \"48 65 6c 6c 6f\" のように即座に変換されます。"
    },
    {
      "id": "hed-faq-3",
      "question": "16進数をテキストにデコードするには？",
      "answer": "16進数文字列を貼り付けてデコード方向に切り替えます。2桁ずつUTF-8バイトとして復元されます。"
    },
    {
      "id": "hed-faq-4",
      "question": "なぜ1バイトにつき2桁の16進数が必要ですか？",
      "answer": "1桁は16通りまでしか表せないため、1バイト全256通り (00〜FF) を表現するには常に2桁が必要です。"
    },
    {
      "id": "hed-faq-5",
      "question": "有効なHex文字は何ですか？",
      "answer": "偶数個の 0-9 および A-F (a-f) です。空白や 0x は見やすくするための装飾であり必須ではありません。"
    },
    {
      "id": "hed-faq-6",
      "question": "HexとBase64の違いは何ですか？",
      "answer": "Hexはサイズが2倍になりますが1バイト単位で読みやすく、Base64は約33%増に抑えられデータ転送向きです。"
    },
    {
      "id": "hed-faq-7",
      "question": "なぜ \"A\" は Hex で 41 になるのですか？",
      "answer": "ASCIIコード65を16で割ると4余り1となるため、16進表記で \"41\" になります。"
    },
    {
      "id": "hed-faq-8",
      "question": "Hex の 41 はデコードすると何ですか？",
      "answer": "10進の65すなわち大文字 \"A\" です (小文字 \"a\" は61)。\"41 42 43\" は \"ABC\" に戻ります。"
    },
    {
      "id": "hed-faq-9",
      "question": "日本語や絵文字もエンコードできますか？",
      "answer": "はい。UTF-8対応のため日本語は主に6桁 (3バイト)、絵文字は8桁 (4バイト) のHexになります。"
    },
    {
      "id": "hed-faq-10",
      "question": "Hexエンコードは暗号化ですか？",
      "answer": "いいえ。秘密鍵がなく誰でも一瞬で元に戻せる単なる表記変換です。"
    },
    {
      "id": "hed-faq-11",
      "question": "入力テキストは送信されますか？",
      "answer": "いいえ。ブラウザ内のJavaScriptだけで動作し、サーバーへ送信されません。"
    }
  ]
};
