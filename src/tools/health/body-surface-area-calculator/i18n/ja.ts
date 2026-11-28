import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "体表面積 (BSA) 計算ツール",
  "seoTitle": "体表面積 (BSA) 計算ツール - Mosteller式とDu Bois式",
  "description": "身長と体重から体表面積 (BSA) をMosteller式とDu Bois式で同時に計算し差も表示します。抗がん剤投与量の計算ツールではありません。",
  "tagline": "Mosteller式・Du Bois式を並べ、m²の差も同時表示。",
  "craft": {
    "solves": "MostellerとDu Boisは体格により0.05 m²以上異なることがあり、式名なしの単一値ではどちらの数値か分かりません。"
  },
  "citation": {
    "problem": "身長・体重からMosteller式とDu Bois式の体表面積を並列で比較したいときに使います。",
    "nonGoal": "化学療法の投与量、心係数、小児用量を算出するものではありません。"
  },
  "guide": {
    "title": "体表面積 (BSA) の推定方法と式の違い",
    "description": "175cm・70kgでのMosteller式とDu Bois式の値、両式に差が開く条件、医療用投与計算に使わない理由を解説。"
  },
  "fields": {
    "unit": {
      "label": "単位",
      "options": {
        "metric": "メートル法 (kg, cm)",
        "imperial": "ヤード・ポンド法 (lb, in)"
      }
    },
    "height": {
      "label": "身長",
      "help": "メートル法はcm (mではなく)、ヤード・ポンド法は総インチ。"
    },
    "weight": {
      "label": "体重",
      "help": "メートル法はkg、ヤード・ポンド法はポンド。"
    }
  },
  "ui": {
    "emptyText": "身長と体重を入力してください。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "単位系",
      "fieldHeight": "身長",
      "fieldWeight": "体重",
      "errHeightCmTpl": "身長は {min} cm 以上にしてください。メートルではなくセンチ (例: 180) で入力します。",
      "errHeightInTpl": "身長は {min} in 以上にしてください。合計インチで入力します。",
      "heroLabel": "体表面積 (BSA)",
      "heroNote": "Mosteller式",
      "cardDubois": "Du Bois式",
      "cardSpread": "計算式間の差",
      "noteSpread": "Mosteller マイナス Du Bois",
      "decBmi": "同じ身長・体重でBMIを確認する",
      "decLeanMass": "除脂肪体重の計算式を比較する",
      "decIdealWeight": "身長と性別から標準体重を見る",
      "insCompareTpl": "Mosteller式は {mosteller}、Du Bois式は {dubois} です。差は {spread} です。",
      "insCaution": "両式とも身長・体重からの推定式です。抗がん剤投与量、心係数、小児用量の決定には使用できません。",
      "asmUnits": "単位",
      "valMetric": "メートル法 (kg, cm)",
      "valImperial": "ヤード・ポンド法 (lb, in)",
      "asmFormulas": "計算式",
      "valFormulas": "Mosteller (1987) と Du Bois (1916)",
      "asmHero": "基準表示",
      "q1": "体表面積 (BSA) とは何ですか？",
      "q2": "Mosteller式の計算方法は？",
      "q3": "抗がん剤投与量の計算に使えますか？",
      "explanation": "体表面積をMosteller式 (1987: √(身長cm x 体重kg / 3600)) とDu Bois式 (1916) の両方で計算します。差を確認できるよう常に並記しており、化学療法の投与量算出には対応していません。"
    }
  },
  "knowledge": {
    "summary": "Mosteller式とDu Bois式で体表面積 (m²) を同時に算出し、両者の差を確認できます。",
    "useCases": [
      "m²の値を参照する前にMosteller式とDu Bois式を比較する。",
      "175cm・70kgなど両式がほぼ一致する条件を確認する。",
      "160cm・90kgなどで0.07 m²の差が生じるケースを見る。"
    ],
    "mistakes": [
      "身長をセンチ (175) でなくメートル (1.75) で入力すること。",
      "一方の数値をそのまま化学療法の投与量計算に使うこと。",
      "計算式名を伏せて数値だけを転記すること。"
    ]
  },
  "faqs": [
    {
      "id": "body-surface-area-calculator-faq-1",
      "question": "体表面積 (BSA) とは何ですか？",
      "answer": "身長と体重から皮膚の総面積を平方メートル (m²) で推定した値です。175cm・70kgではMosteller式で約1.84 m²になります。"
    },
    {
      "id": "body-surface-area-calculator-faq-2",
      "question": "Mosteller式とは？",
      "answer": "1987年にNEJMで発表された √(身長cm x 体重kg ÷ 3600) の簡便な式で、本ツールの主表示に用いています。"
    },
    {
      "id": "body-surface-area-calculator-faq-3",
      "question": "MostellerとDu Boisの違いは？",
      "answer": "Du Bois (1916) は 0.007184 x 身長^0.725 x 体重^0.425 のべき乗式です。175cm・70kgでは差が約0.003 m²とごくわずかです。"
    },
    {
      "id": "body-surface-area-calculator-faq-4",
      "question": "抗がん剤投与量の計算ができますか？",
      "answer": "いいえ。本ツールは化学療法の用量、心係数、小児用量を計算しません。治療用量には必ず医療プロトコルが必要です。"
    },
    {
      "id": "body-surface-area-calculator-faq-5",
      "question": "なぜ2つの式で結果が変わるのですか？",
      "answer": "時代や対象データ、数式構造が異なるためです。例えば160cm・90kgでは約0.07 m²の差が出ます。"
    },
    {
      "id": "body-surface-area-calculator-faq-6",
      "question": "身長をメートルで入力するとどうなりますか？",
      "answer": "50cm未満 (または20インチ未満) はエラーで拒否され、センチ入力を促します。"
    }
  ]
};
