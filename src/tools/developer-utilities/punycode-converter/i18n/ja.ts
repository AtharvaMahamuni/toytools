import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Punycode 変換ツール",
  "seoTitle": "Punycode 変換 - 日本語ドメイン Unicode と xn-- 相互変換",
  "description": "日本語ドメインなど国際化ドメイン名 (IDN) をUnicodeとPunycode (xn--) 形式で相互変換します。ブラウザ内で即座に変換。",
  "tagline": "Unicodeドメインと Punycode (xn--) を相互変換。",
  "craft": {
    "solves": "xn-- 接頭辞なしのPunycodeラベルではデコードエラーになるため、ワンクリックで xn-- を補って変換できるようにします。"
  },
  "guide": {
    "title": "Punycode (ピュニコード) とは？xn-- の仕組み",
    "description": "ASCII文字しか扱えないDNSで日本語ドメインやウムラウト付きドメインを動かす仕組みと偽装ドメイン見破り方を解説。"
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
    "displayName": "Punycode",
    "placeholder": "Unicodeドメイン (例: 日本語.jp, münchen.de) または xn-- 形式を入力。",
    "insight": "Punycodeは日本語ドメイン等の国際化ドメイン (IDN) をDNS対応のASCII文字列に変換します。例えば münchen.de は xn--mnchen-3ya.de になります。",
    "technical": [
      {
        "term": "規格",
        "detail": "RFC 3492 (Bootstring)、IDNAで使用"
      },
      {
        "term": "接頭辞",
        "detail": "エンコード済みラベルは \"xn--\" で開始"
      },
      {
        "term": "範囲",
        "detail": "ドット区切りのラベル単位で変換 (ASCIIラベルは不変)"
      },
      {
        "term": "注記",
        "detail": "純粋なPunycode変換 (完全なIDNA正規化は含まず)"
      }
    ],
    "engine": {
      "detAscii": "ASCII",
      "errBadPunycodeTpl": "\"{bad}\" 付近のPunycodeラベルが無効です。",
      "recAddPrefix": "xn-- 接頭辞を付けてデコード"
    }
  },
  "knowledge": {
    "summary": "Unicodeドメインと Punycode (xn--) をラベル単位で相互変換し、IDN設定や不審リンクを確認します。",
    "useCases": [
      "日本語・国際化ドメイン登録前の xn-- 文字列確認。",
      "メールやリンクにある xn-- ドメインの本来の表記を確認。",
      "別文字を使った紛らわしい偽装 (ホモグラフ) ドメインの見抜き。",
      "DNS・TLS証明書・メール設定でのIDNトラブル調査。"
    ],
    "mistakes": [
      "ホスト名だけでなくURLパス全体までPunycode変換しようとすること。",
      "Punycodeを暗号化やセキュリティ保護と誤解すること。"
    ]
  },
  "faqs": [
    {
      "id": "puny-faq-1",
      "question": "Punycodeとは何ですか？",
      "answer": "DNSが許可するASCII英数字とハイフンのみでUnicodeを表す符号化規格 (RFC 3492) です。日本語ドメインや münchen.de を xn-- 形式へ変換します。"
    },
    {
      "id": "puny-faq-2",
      "question": "\"xn--\" の接頭辞は何を意味しますか？",
      "answer": "そのドメインラベルがPunycodeで符号化されていることを示すACEプレフィックスです。"
    },
    {
      "id": "puny-faq-3",
      "question": "ドメインの一部しか変換されなかったのはなぜ？",
      "answer": "ドットで区切られた各ラベルごとに処理されるため、\".jp\" や \".de\" など既にASCIIの部分は変わりません。"
    },
    {
      "id": "puny-faq-4",
      "question": "URLエンコードとの違いは何ですか？",
      "answer": "Punycodeはホスト名 (ドメイン) 専用、URLパーセントエンコード (%) はパスやクエリ文字列用です。"
    },
    {
      "id": "puny-faq-5",
      "question": "偽ドメインを見分けるのに使えますか？",
      "answer": "はい。キリル文字等で本物そっくりに見せるホモグラフ攻撃も、xn-- をここでデコードすれば実際の文字が判明します。"
    },
    {
      "id": "puny-faq-6",
      "question": "完全なIDNA正規化も行われますか？",
      "answer": "ラベル単位の純粋なRFC 3492 Punycode変換のみ行います。登録時はレジストラのIDNA規約も確認してください。"
    },
    {
      "id": "puny-faq-7",
      "question": "PunycodeとUTF-8の違いは？",
      "answer": "UTF-8はウェブページやURLパス全体をバイト化し、PunycodeはDNS制限に合うようドメイン名1ラベルだけをASCII文字に収めます。"
    },
    {
      "id": "puny-faq-8",
      "question": "Punycodeは暗号化ですか？",
      "answer": "いいえ。誰でも元に戻せる可逆な文字列表現です。"
    },
    {
      "id": "puny-faq-9",
      "question": "xn-- 文字列がデコードできない原因は？",
      "answer": "途中で切れているか、RFC 3492で許されない文字が xn-- 以降に含まれているためです。"
    }
  ]
};
