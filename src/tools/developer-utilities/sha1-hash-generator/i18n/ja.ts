import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "SHA-1 ハッシュ生成ツール",
  "seoTitle": "SHA-1 ハッシュ生成ツール - 40桁16進ダイジェスト",
  "description": "テキストから160ビット (40文字16進数) のSHA-1ハッシュをブラウザ内で即時生成。非推奨理由と現在の利用場面も解説します。",
  "tagline": "任意のテキストから40桁のSHA-1ハッシュをブラウザで即生成。",
  "craft": {
    "solves": "40〜128文字の16進数ハッシュを目視で比べるのは見落としやすく、別アルゴリズムとの桁数違いにも気付きにくいため比較機能を備えています。"
  },
  "citation": {
    "problem": "入力テキストを外部へ送らず手元でSHA-1ハッシュを計算・検証したい場合に使います。",
    "nonGoal": "ハッシュを逆算したりAIモデルへ送信したりするものではありません。"
  },
  "guide": {
    "title": "SHA-1 とは？SHAttered衝突と現在の扱い",
    "description": "SHA-1の基本仕様、2017年の実用衝突攻撃でセキュリティ用途が廃止された背景、SHA-256への移行理由を解説します。"
  },
  "ui": {
    "displayName": "SHA-1",
    "inputAriaLabel": "SHA-1計算用テキスト",
    "comparePlaceholder": "照合したい40文字のSHA-1ハッシュを貼り付け",
    "historyTitle": "生成履歴",
    "insight": "SHA-1は160ビット (40文字16進数) のハッシュを出力します。実用的な衝突攻撃により現在は非推奨のため、新規の安全性検証にはSHA-256をご使用ください。",
    "technical": [
      {
        "term": "方式",
        "detail": "SHA-1 (FIPS 180-4)"
      },
      {
        "term": "出力",
        "detail": "160ビット、40文字の16進数"
      },
      {
        "term": "方向性",
        "detail": "一方向: ハッシュ値から元の入力へは戻せない"
      },
      {
        "term": "安全性",
        "detail": "非推奨: 衝突攻撃が実用化済み"
      }
    ]
  },
  "knowledge": {
    "summary": "40文字のSHA-1ダイジェストをローカル生成します。2017年の衝突実証以降はセキュリティ用途非推奨です。",
    "useCases": [
      "レガシーなGitオブジェクトID等の確認。",
      "TOTP二要素認証などで使われるHMAC-SHA1の検証。",
      "改ざん対策不要な旧配布物の簡易チェックサム照合。"
    ],
    "mistakes": [
      "新規のデジタル署名やSSL証明書にSHA-1を用いること。",
      "パスワード保存にSHA-1をそのまま使うこと。"
    ]
  },
  "faqs": [
    {
      "id": "sha1-faq-1",
      "question": "SHA-1とは何ですか？",
      "answer": "1995年に米国連邦標準となった160ビット (40文字16進数) のハッシュ関数です。2017年に実用衝突攻撃 (SHAttered) が実証され非推奨となりました。"
    },
    {
      "id": "sha1-faq-2",
      "question": "SHA-1ハッシュはどのような見た目ですか？",
      "answer": "常に40桁の小文字16進数です。\"hello\" は `aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d` になります。"
    },
    {
      "id": "sha1-faq-3",
      "question": "現在もSHA-1は安全に使えますか？",
      "answer": "セキュリティ目的では安全ではありません。署名や証明書には必ずSHA-256以上をお使いください。"
    },
    {
      "id": "sha1-faq-4",
      "question": "SHAttered攻撃とは何ですか？",
      "answer": "2017年にGoogle等の研究者が、異なる2つのPDFから同一SHA-1ハッシュを生成し実用衝突を初実証した攻撃です。"
    },
    {
      "id": "sha1-faq-5",
      "question": "SHA-1の代わりに何を使うべきですか？",
      "answer": "一般的な完全性検証にはSHA-256、パスワード保護にはArgon2、bcrypt、scryptを用います。"
    },
    {
      "id": "sha1-faq-6",
      "question": "GitはSHA-1を使っていますが問題ありませんか？",
      "answer": "Gitは衝突検知機構を加えつつSHA-256への移行を進めており、一般リポジトリでのリスクは限定的です。"
    },
    {
      "id": "sha1-faq-7",
      "question": "SHA-1ハッシュを元の文字列に戻せますか？",
      "answer": "いいえ。一方向関数のため逆算はできません。短い語句は虹テーブル等で照合され得るためパスワードには不適です。"
    },
    {
      "id": "sha1-faq-8",
      "question": "SHA-1とSHA-256の違いは？",
      "answer": "SHA-1は160ビット (40文字) で衝突あり、SHA-256は256ビット (64文字) で実用攻撃がありません。"
    },
    {
      "id": "sha1-faq-9",
      "question": "HMAC-SHA1はまだ安全ですか？",
      "answer": "秘密鍵を用いるHMACは衝突に強いですが、新規実装ではHMAC-SHA256が推奨されます。"
    },
    {
      "id": "sha1-faq-10",
      "question": "アップロードなしでSHA-1を計算できますか？",
      "answer": "はい。ブラウザのWeb Crypto APIを使って端末内のみで生成します。"
    },
    {
      "id": "sha1-faq-11",
      "question": "AIを使ってハッシュ計算していますか？",
      "answer": "いいえ。標準アルゴリズムの決定論的計算のみを行います。"
    }
  ]
};
