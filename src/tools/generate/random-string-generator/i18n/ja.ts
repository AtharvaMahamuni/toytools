import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "random-string-generator",
  "name": "ランダム文字列・トークン生成",
  "seoTitle": "ランダム文字列・APIキー・トークン生成ツール",
  "description": "指定した長さやカスタム文字セットから暗号論的乱数でAPIキー・トークン・Nonce用文字列を生成しエントロピーを即表示します。",
  "tagline": "カスタム文字セットとエントロピー計算付きローカル生成。",
  "knowledge": {
    "primaryConcepts": [
      "ランダム文字列とエントロピー"
    ],
    "realWorldUseCases": [
      "APIキー、セッショントークン、使い捨てNonceの安全な発行",
      "16進数専用など特定文字セットだけを使った文字列生成",
      "128ビット以上の十分なエントロピーがあるか即時確認",
      "ファイル名やURL用の短いランダムID作成"
    ],
    "commonMistakes": [
      "セキュリティトークンなのに文字数を短くしすぎて128ビット未満にすること",
      "URLや設定ファイルで弾かれる記号をオンのまま生成すること"
    ]
  },
  "faqs": [
    {
      "id": "random-string-generator-faq-1",
      "question": "ランダム文字列ジェネレーターとは何ですか？",
      "answer": "APIキー、認証トークン、Nonce、一時識別子などに向けて任意の文字セット・長さの無作為文字列を生成するツールです。"
    },
    {
      "id": "random-string-generator-faq-2",
      "question": "パスワード生成ツールとの違いは？",
      "answer": "同じ暗号乱数エンジンですが、人間向けの紛らわしい文字除外ではなくプログラム用カスタム文字セットに特化しています。"
    },
    {
      "id": "random-string-generator-faq-3",
      "question": "好きな文字セットだけを指定できますか？",
      "answer": "はい。「カスタム文字セット」欄に ABCDEF0123456789 等を入力すると上のチェック設定に優先してその文字のみ使います。"
    },
    {
      "id": "random-string-generator-faq-4",
      "question": "生成した文字列は送信・保存されませんか？",
      "answer": "一切されません。完全にブラウザ内だけで生成され、ブラウザ保存されるのは文字数などの設定値だけです。"
    },
    {
      "id": "random-string-generator-faq-5",
      "question": "使い方を教えてください",
      "answer": "文字数と大文字・小文字・数字・記号を選ぶかカスタム文字列を入力すると即座に出力され、コピーや再生成が可能です。"
    },
    {
      "id": "random-string-generator-faq-6",
      "question": "トークンやシークレットキーに使って安全ですか？",
      "answer": "はい。ブラウザの暗号論的乱数源（Web Crypto API）から偏りなく抽出され、エントロピーもビット数で確認できます。"
    },
    {
      "id": "random-string-generator-faq-7",
      "question": "オフライン環境でも動作しますか？",
      "answer": "はい、一度ページを開いた後はインターネット接続が切れてもローカルJavaScriptだけで動作します。"
    },
    {
      "id": "random-string-generator-faq-8",
      "question": "セキュリティトークンは何文字くらいにすべき？",
      "answer": "最低128ビットのエントロピーが目安です。英大小＋数字（62文字種）なら約22文字以上を目安にしてください。"
    },
    {
      "id": "random-string-generator-faq-9",
      "question": "エントロピーとは何でなぜ重要ですか？",
      "answer": "総当たり攻撃に対する推測困難性をビット数で表す指標（長さ×log2(文字数)）です。1ビット増えるごとに解読試行数が倍になります。"
    },
    {
      "id": "random-string-generator-faq-10",
      "question": "文字列は本当にランダムですか？",
      "answer": "通常の擬似乱数ではなくブラウザのWeb Crypto APIを使用し、剰余による偏りも除去して生成しています。"
    },
    {
      "id": "random-string-generator-faq-11",
      "question": "16進数（HEX）文字列も作れますか？",
      "answer": "はい。カスタム欄に 0123456789abcdef（大文字なら ABCDEF）を指定してください。"
    },
    {
      "id": "random-string-generator-faq-12",
      "question": "記号を除外して英数字だけにできますか？",
      "answer": "はい。記号のチェックを外せばシステムやURLでエラーになりにくい英数字のみの文字列になります。"
    },
    {
      "id": "random-string-generator-faq-13",
      "question": "Nonce（ナンス）とは何ですか？",
      "answer": "リプレイ攻撃を防ぐため1回限り使われるランダム値です。十分な長さで重複の恐れがほぼない文字列を生成できます。"
    },
    {
      "id": "random-string-generator-faq-14",
      "question": "2回の生成結果が偶然一致することはありますか？",
      "answer": "24文字の英数字では10の42乗通り以上の組み合わせがあるため、実用上一致する確率は無視できるほど極小です。"
    },
    {
      "id": "random-string-generator-faq-15",
      "question": "ランダムなスラッグやファイル名にも使えますか？",
      "answer": "はい。小文字と数字だけで8〜12文字に設定すると便利です。システム間の一意性規格が必要ならUUIDも推奨します。"
    },
    {
      "id": "random-string-generator-faq-16",
      "question": "外部システムに入力したら拒否された理由は？",
      "answer": "使用できない記号が含まれていたか最大文字数超過が原因です。記号を外すか許容文字だけをカスタム欄へ指定してください。"
    },
    {
      "id": "random-string-generator-faq-17",
      "question": "最大何文字まで生成できますか？",
      "answer": "1回あたり最大256文字まで生成できます。通常のセキュリティトークン（20〜40文字）には十分すぎる上限です。"
    },
    {
      "id": "random-string-generator-faq-18",
      "question": "ランダム文字列をそのままパスワードに使えますか？",
      "answer": "長さが十分ありパスワードマネージャーに保存する運用であれば強力なパスワードとして利用可能です。"
    },
    {
      "id": "random-string-generator-faq-19",
      "question": "生成履歴はブラウザに残りますか？",
      "answer": "生成された値自体はどこにも保存されません。長さやチェック状態のみが利便性のため端末に記憶されます。"
    },
    {
      "id": "random-string-generator-faq-20",
      "question": "対応ブラウザを教えてください",
      "answer": "Web Crypto APIに対応したすべての最新デスクトップ・モバイルブラウザ（Chrome、Safari、Firefox、Edge）で動作します。"
    },
    {
      "id": "random-string-generator-faq-21",
      "question": "ワンクリックでコピーできますか？",
      "answer": "はい。「コピー」ボタンでクリップボードへコピーできます。機密鍵を貼った後は無害な文字で上書きするとより安全です。"
    },
    {
      "id": "random-string-generator-faq-22",
      "question": "UUIDではなくランダム文字列を選ぶべき場面は？",
      "answer": "文字数や使用可能文字を柔軟に決めたい時はランダム文字列、標準規格の128ビット固定フォーマットが欲しい時はUUIDをお使いください。"
    }
  ],
  "guide": {
    "title": "ランダム文字列・トークンを生成する方法",
    "description": "APIキーやNonceでの用途、長さと文字種によるエントロピー（ビット数）計算、Web Cryptoの安全性を解説。"
  },
  "ui": {
    "emptyText": "文字数と文字セットを設定して生成します。",
    "engine": {
      "errNoSet": "1つ以上の文字セットを有効にするかカスタム文字を入力してください。",
      "metaEntropy": "エントロピー",
      "metaLength": "文字数",
      "metaPool": "文字種数",
      "bitsTpl": "{bits} bits",
      "charsTpl": "{n} 文字",
      "strength": {
        "veryWeak": "非常に弱い",
        "weak": "弱い",
        "fair": "普通",
        "strong": "強い",
        "veryStrong": "非常に強い"
      }
    }
  },
  "fields": {
    "length": {
      "label": "文字数",
      "help": "生成する文字列の長さです。"
    },
    "uppercase": {
      "label": "英大文字 (A-Z)",
      "group": "文字セット"
    },
    "lowercase": {
      "label": "英小文字 (a-z)",
      "group": "文字セット"
    },
    "numbers": {
      "label": "数字 (0-9)",
      "group": "文字セット"
    },
    "symbols": {
      "label": "記号 (!@#$)",
      "group": "文字セット"
    },
    "custom": {
      "label": "カスタム文字セット（上の設定を上書き）",
      "placeholder": "例: ABCDEF0123456789"
    }
  }
};
