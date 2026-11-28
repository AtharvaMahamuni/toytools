import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "除脂肪体重 (LBM) 計算ツール",
  "seoTitle": "除脂肪体重計算ツール - Boer・James・Hume式比較",
  "description": "身長・体重・性別からBoer、James、Humeの3式で除脂肪体重 (LBM) を同時に算出し、計算式間の差 (kg) も表示します。",
  "tagline": "Boer・James・Humeの3式を並列表示し、差を比較。",
  "craft": {
    "solves": "体重が大きいほどBoer式とHume式の差が数kg開きます。1式だけ示すと、どの式か分からないまま数値が使われてしまいます。"
  },
  "citation": {
    "problem": "身長・体重・性別からBoer・James・Hume式の除脂肪体重を並列比較したいときに使います。",
    "nonGoal": "投薬量の決定、体脂肪の実測、外部サーバーへのデータ送信を行うものではありません。"
  },
  "guide": {
    "title": "除脂肪体重 (LBM) の推定方法ガイド",
    "description": "除脂肪体重の定義、80kg・180cmにおけるBoer・James・Hume式の違い、なぜ医療用投与量ではないかを解説します。"
  },
  "fields": {
    "unit": {
      "label": "単位",
      "options": {
        "metric": "メートル法 (kg, cm)",
        "imperial": "ヤード・ポンド法 (lb, in)"
      }
    },
    "sex": {
      "label": "性別",
      "options": {
        "male": "男性",
        "female": "女性"
      }
    },
    "weight": {
      "label": "体重",
      "help": "メートル法はkg、ヤード・ポンド法はlbで入力。"
    },
    "height": {
      "label": "身長",
      "help": "メートル法はcm (mではなく)、ヤード・ポンド法は総インチ。"
    }
  },
  "ui": {
    "emptyText": "身長・体重・性別を入力するとBoer、James、Humeの3式による除脂肪体重を比較表示します。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "単位系",
      "fieldSex": "計算式の性別",
      "fieldWeight": "体重",
      "fieldHeight": "身長",
      "errHeightCmTpl": "身長は {min} cm 以上にしてください。メートルではなくセンチ (例: 180) で入力します。",
      "errHeightInTpl": "身長は {min} in 以上にしてください。合計インチで入力します。",
      "heroLabel": "除脂肪体重 (LBM)",
      "heroNote": "Boer式",
      "cardJames": "James式",
      "cardHume": "Hume式",
      "cardSpread": "計算式間の幅",
      "noteRawGap": "上限調整前の生の差",
      "noteMaxMin": "最大値マイナス最小値",
      "cardImpliedFat": "Boer式からの推定体脂肪",
      "insCompareTpl": "Boer式は {boer}、James式は {james}、Hume式は {hume} です。式間の差は {spread} です。",
      "insFatTpl": "Boer式に基づく推定体脂肪率は {fat}% です。体組成計の実測値ではありません。",
      "insCaution": "これらは身長・体重・性別からの統計的推定値であり、実測値や薬剤投与量の根拠にはなりません。",
      "insClampedTpl": "{names} の計算値が体重範囲外となったため表示を制限しています。{spread} の幅は調整前の差です。",
      "wordAnd": "と",
      "decBodyFat": "周囲径から体脂肪率を推定する",
      "decIdealWeight": "身長と性別から標準体重を確認する",
      "decBmi": "同じ身長・体重でBMIを確認する",
      "asmUnits": "単位",
      "valMetric": "メートル法 (kg, cm)",
      "valImperial": "ヤード・ポンド法 (lb, in)",
      "asmSex": "性別",
      "valMale": "男性",
      "valFemale": "女性",
      "asmFormulas": "計算式",
      "asmHero": "基準式",
      "valHero": "Boer式 (臨床の標準目安)",
      "q1": "除脂肪体重とは何ですか？",
      "q2": "なぜ3つの式で数値が違うのですか？",
      "q3": "投薬量の計算に使えますか？",
      "explanation": "除脂肪体重は総体重から体脂肪を除いた重量です。Boer (1984)、James (1976)、Hume (1966) の3式を同時に並べて差を明示しています。いずれも統計的推定値であり、体脂肪の実測値や薬剤投与量ではありません。"
    }
  },
  "knowledge": {
    "summary": "身長・体重・性別からBoer・James・Hume式の除脂肪体重を並べて算出し、式間の差を把握できます。",
    "useCases": [
      "数値を記録する前にBoer・James・Humeの3式を見比べる。",
      "体重のうち脂肪以外の組織量がおよそ何kgか目安をつかむ。",
      "体格によって計算式間で生じる数kgの差を確認する。"
    ],
    "mistakes": [
      "身長をセンチ (180) ではなくメートル (1.8) で入力すること。",
      "1つの推定値をそのまま投薬量計算に流用すること。",
      "計算式名を付けずに数値だけメモすること。"
    ]
  },
  "faqs": [
    {
      "id": "lean-body-mass-calculator-faq-1",
      "question": "除脂肪体重とは何ですか？",
      "answer": "体重から体脂肪を差し引いた筋肉・骨・臓器・水分の合計です。身長180cm・体重80kgの男性ではBoer式で約61.4kgと推定されます。"
    },
    {
      "id": "lean-body-mass-calculator-faq-2",
      "question": "Boer・James・Hume式の違いは何ですか？",
      "answer": "統計的フィッティング式の違いです。Boer (1984) は線形、James (1976) は体重÷身長の二乗項を使い、Hume (1966) は別集団の線形係数を用います。"
    },
    {
      "id": "lean-body-mass-calculator-faq-3",
      "question": "なぜ3つの式の答えが違うのですか？",
      "answer": "各研究が対象とした被験者集団が異なるためです。80kg・180cmで約4.9kg、120kg・170cmでは約7.5kgの開きが出ます。"
    },
    {
      "id": "lean-body-mass-calculator-faq-4",
      "question": "体脂肪率から除脂肪体重を計算するには？",
      "answer": "「体重 x (1 - 体脂肪率)」で求まります。例えば80kgで体脂肪20%なら64kgです。本ツールは体脂肪計を使わず身長・体重から推定します。"
    },
    {
      "id": "lean-body-mass-calculator-faq-5",
      "question": "どの式を使うべきですか？",
      "answer": "臨床でよく用いられるBoer式を主表示としつつ、JamesとHumeも並べて推定の揺らぎを確認することをおすすめします。"
    },
    {
      "id": "lean-body-mass-calculator-faq-6",
      "question": "医療用の薬剤投与量に使えますか？",
      "answer": "いいえ。重い体格では式間で7kg以上差が出ることがあり、本計算は投薬量決定を目的としていません。"
    },
    {
      "id": "lean-body-mass-calculator-faq-7",
      "question": "非常に重い体重でJames式が下がるのはなぜですか？",
      "answer": "James式は「(体重÷身長)²」に比例する項を引く構造のため、高BMI領域で逆に推定値が低下します。その場合はBoerとHumeを参照してください。"
    }
  ]
};
