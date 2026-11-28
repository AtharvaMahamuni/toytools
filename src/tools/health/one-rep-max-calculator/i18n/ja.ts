import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "1RM計算ツール (最大挙上重量)",
  "seoTitle": "1RM計算ツール - Epley・Brzycki式と重量％早見表",
  "description": "挙げた重量と回数からEpley・Brzycki・Lombardi・O'Connerの4式で1RMを推定し、トレーニング用％重量表も同時出力。",
  "tagline": "挙げたセットから4つの式で1RMと％重量を算出。",
  "craft": {
    "solves": "5回を超えると筋持久力の影響で4式の値が離れ始めます。単一の数字でなく幅もそのまま表示します。"
  },
  "guide": {
    "title": "1RM (最大挙上重量) の推定と活用法",
    "description": "Epley式とBrzycki式の仕組み、10回以上で誤差が広がる理由、％表を普段のセット重量に落とす方法を解説。"
  },
  "fields": {
    "unit": {
      "label": "単位",
      "options": {
        "kg": "キログラム (kg)",
        "lb": "ポンド (lb)"
      }
    },
    "weight": {
      "label": "挙上重量",
      "help": "そのセットで実際に扱った総重量。"
    },
    "reps": {
      "label": "反復回数",
      "suffix": "回",
      "help": "限界付近のセットを基準にしてください。余裕を残したセットでは低めに出ます。"
    }
  },
  "ui": {
    "emptyText": "挙上した重量と回数を入力すると1RMの推定値とトレーニング％表が表示されます。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "単位",
      "fieldWeight": "挙上重量",
      "fieldReps": "反復回数",
      "errWeightZero": "1RMを推定するため0より大きい重量を入力してください。",
      "errRepsRange": "計算式の範囲外です。15回以下のセットを入力してください。",
      "heroLabel": "推定 1RM",
      "noteSingleRep": "1回挙げた重量のため実測値そのものです",
      "noteFromSetTpl": "{w} {u} x {reps}回からの推定",
      "cardSpread": "計算式間の幅",
      "spreadValTpl": "{lo}〜{hi} {u}",
      "formulaTpl": "{name}式",
      "pctRowTpl": "{pct}% (約 {reps}回)",
      "bandEndurance": "筋持久力 (65〜75%)",
      "bandHypertrophy": "筋肥大 (75〜85%)",
      "bandStrength": "最大筋力 (85〜100%)",
      "insSingleRep": "1回の挙上では推定の必要がなく、入力した重量自体が1RMとなります。",
      "insSummaryTpl": "{w} {u} を {reps}回挙げた場合、1RMは約 {avg} と推定されます (4式範囲: {lo}〜{hi} {u})。",
      "insLowReps": "5回以下のセットからの算出が最も信頼性の高い目安になります。",
      "insHighRepsTpl": "{reps}回では筋持久力の影響が増し式ごとの差が開きます。より正確には3〜5回での設定が適しています。",
      "insCaution": "あくまで計算上の目安です。最大重量に挑む際はセーフティバーや補助者を付け段階的に上げてください。",
      "vizTitleTpl": "最大 {max} に対するトレーニング重量帯",
      "vizValTpl": "80% で {load}",
      "vizDescTpl": "筋肥大狙いの実用帯は主に {lo}〜{hi} {u}、最大筋力強化はその上に位置します。",
      "vizHighlight": "標準的な実用ゾーン",
      "asmUnit": "単位",
      "valKg": "キログラム",
      "valLb": "ポンド",
      "asmFormulas": "計算式",
      "asmSet": "セット条件",
      "valFailure": "限界近くまで実施",
      "q1": "1RMはどう計算しますか？",
      "q2": "どの1RM計算式が一番正確ですか？",
      "q3": "最大値の何％で鍛えるべきですか？",
      "explanation": "1RMは正しいフォームで1回だけ挙げられる最大重量です。Epley、Brzycki、Lombardi、O'Connerの4式は3〜5回ではほぼ一致し、10回を超えると持久力差により離れていきます。"
    }
  },
  "knowledge": {
    "summary": "サブマックスのセット重量と回数から4つの式で1RMを推定し、各パーセントの目標重量を即座に算出します。",
    "useCases": [
      "前回のトップセットから％ベース計画のセット重量を決める。",
      "毎回1RMテストをせずに筋力の伸びを追跡する。",
      "休養明けのビッグスリー開始重量の目安をつける。"
    ],
    "mistakes": [
      "まだ数回残せる軽いセットで1RMを見積もること。",
      "12〜15回以上の高回数セットで最大値を推定すること。",
      "推定値を段階的アップなしでいきなり担ぐこと。"
    ]
  },
  "faqs": [
    {
      "id": "one-rep-max-calculator-faq-1",
      "question": "1RMはどう計算しますか？",
      "answer": "限界に近いセットの重量と回数を使います。例えばEpley式は 重量 x (1 + 回数/30) のため100kg×5回で約117kgとなり、本ツールは4式の平均を表示します。"
    },
    {
      "id": "one-rep-max-calculator-faq-2",
      "question": "どの1RM式が最も正確ですか？",
      "answer": "3〜5回ならどの式も2%以内で一致します。12回以上では10%ほど差が開くため、単一数値より範囲全体で判断します。"
    },
    {
      "id": "one-rep-max-calculator-faq-3",
      "question": "何％の重量でトレーニングすべきですか？",
      "answer": "筋力重視は85%以上 (1〜5回)、筋肥大は70〜85% (6〜12回)、筋持久力は70%未満が一般的です。結果の％表でそのまま重量を確認できます。"
    },
    {
      "id": "one-rep-max-calculator-faq-4",
      "question": "推定には何回くらいのセットが最適ですか？",
      "answer": "限界付近の3〜5回が最適です。過度な外挿がなく、純粋な筋力を素直に反映します。"
    },
    {
      "id": "one-rep-max-calculator-faq-5",
      "question": "算出された1RMにすぐ挑戦してもよいですか？",
      "answer": "いきなり挑むのは危険です。複数セットかけて徐々に重量を上げ、必ずセーフティラックや補助者を用意してください。"
    },
    {
      "id": "one-rep-max-calculator-faq-6",
      "question": "どの種目でも使えますか？",
      "answer": "スクワット、ベンチプレス、デッドリフトなどの多関節コンパウンド種目で最も安定します。単関節種目ではばらつきが大きくなります。"
    }
  ]
};
