import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "ウエスト・ヒップ比 (WHR) 計算ツール",
  "seoTitle": "ウエスト・ヒップ比 (WHR) 計算ツール - WHO基準判定",
  "description": "ウエスト周囲径とヒップ周囲径からウエスト・ヒップ比 (WHR) と男女別のWHO 2008基準値を算出します。身長比 (WHtR) は扱いません。",
  "tagline": "ウエスト÷ヒップの比率と男女別WHO基準を一目で確認。",
  "craft": {
    "solves": "ウエストをインチ、ヒップをセンチで入れても割り算自体は動いて誤った数値が出ます。単位統一の重要性を明示します。"
  },
  "citation": {
    "problem": "ウエストとヒップの周囲径からWHRと男女別のWHO 2008基準区分を確認したいときに使います。",
    "nonGoal": "肥満症の医療診断、体脂肪計測、ウエスト・身長比の算出を行うものではありません。"
  },
  "guide": {
    "title": "ウエスト・ヒップ比 (WHR) の読み方ガイド",
    "description": "WHO 2008基準 (男性0.90・女性0.85) の意味、ウエスト身長比との違い、単位混在による誤計算の防ぎ方を解説。"
  },
  "fields": {
    "unit": {
      "label": "単位",
      "options": {
        "metric": "メートル法 (cm)",
        "imperial": "ヤード・ポンド法 (in)"
      }
    },
    "sex": {
      "label": "性別",
      "options": {
        "male": "男性",
        "female": "女性"
      }
    },
    "waist": {
      "label": "ウエスト",
      "help": "メートル法はcm、インペリアルはインチ。へそではなく最も細いくびれ部分。"
    },
    "hip": {
      "label": "ヒップ",
      "help": "ウエストと同じ単位で、お尻の最も太い部分。"
    }
  },
  "ui": {
    "emptyText": "ウエストとヒップの周囲径を入力してください。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "単位系",
      "fieldSex": "基準判定用の性別",
      "fieldWaist": "ウエスト周囲径",
      "fieldHip": "ヒップ周囲径",
      "errWaistMinTpl": "ウエストは {min} {u} 以上にしてください。",
      "errHipMinTpl": "ヒップは {min} {u} 以上にしてください。",
      "bandHighTpl": "{cut} 以上",
      "bandLowTpl": "{cut} 未満",
      "heroLabel": "ウエスト・ヒップ比 (WHR)",
      "valMen": "男性",
      "valWomen": "女性",
      "decBmi": "同じ体格でBMIを確認する",
      "decBodyFat": "周囲径から体脂肪率を推定する",
      "decLeanMass": "除脂肪体重 (LBM) の3式を比較する",
      "cardBand": "WHO 2008 基準",
      "noteMen": "男性 0.90",
      "noteWomen": "女性 0.85",
      "insSummaryTpl": "ウエスト {waist} {u} ÷ ヒップ {hip} {u} = {ratio} です。WHO基準における {sex} のリスク上昇目安は {cut} です。",
      "insCaution": "これはWHO 2008報告書に基づくスクリーニング目安であり、医学的診断や体脂肪測定ではありません。",
      "asmUnits": "単位",
      "valCm": "センチメートル",
      "valIn": "インチ",
      "asmSex": "性別",
      "valMale": "男性",
      "valFemale": "女性",
      "asmCut": "基準線",
      "valCutTpl": "WHO 2008 ({sex}は {cut})",
      "q1": "ウエスト・ヒップ比 (WHR) とは何ですか？",
      "q2": "男女で高いとされる数値はいくつですか？",
      "q3": "ウエスト・身長比も計算されますか？",
      "explanation": "ウエスト・ヒップ比はウエスト周囲径を同じ単位のヒップ周囲径で割った無次元の値です。WHO 2008基準では男性0.90以上、女性0.85以上が高リスク目安とされます。身長との比率や診断は行いません。"
    }
  },
  "knowledge": {
    "summary": "ウエスト÷ヒップを算出し、男女別のWHO 2008基準と照合して単位混在を防ぎます。",
    "useCases": [
      "ウエストとヒップの実測値から男女別のWHO区分を確認する。",
      "0.80という結果が男性基準0.90以下かを確認する。",
      "インチとセンチの混同による異常値をチェックする。"
    ],
    "mistakes": [
      "片方をインチ、もう片方をセンチで入力すること。",
      "スクリーニング基準をそのまま診断名とみなすこと。",
      "このツールでウエスト対身長比が出ると想定すること。"
    ]
  },
  "faqs": [
    {
      "id": "waist-to-hip-ratio-calculator-faq-1",
      "question": "ウエスト・ヒップ比とは何ですか？",
      "answer": "ウエスト周囲径をヒップ周囲径で割った比率です。80cmと100cmなら0.80となり、両方が同じ単位なら単位は付きません。"
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-2",
      "question": "男女で高いとされる基準値は？",
      "answer": "WHO (2008) によれば男性は0.90以上、女性は0.85以上がリスク上昇目安です。0.80は両方の基準を下回ります。"
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-3",
      "question": "ウエスト・身長比も出ますか？",
      "answer": "いいえ。本ツールは身長を使わないため、ウエスト÷ヒップのみを計算します。"
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-4",
      "question": "片方がインチ、もう片方がcmだとどうなりますか？",
      "answer": "32と102で割ると0.31のような極端な数値になります。必ず両側とも同じ単位 (両方cmまたは両方in) を使ってください。"
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-5",
      "question": "基準以上なら中心性肥満と診断されますか？",
      "answer": "いいえ。スクリーニング用の統計的目安に過ぎず、診断や体脂肪率測定ではありません。"
    },
    {
      "id": "waist-to-hip-ratio-calculator-faq-6",
      "question": "メジャーはどこに当てますか？",
      "answer": "ウエストの最も細い部分 (必ずしもへそ位置ではない) とヒップの最も張り出した部分を同じ単位で測ります。"
    }
  ]
};
