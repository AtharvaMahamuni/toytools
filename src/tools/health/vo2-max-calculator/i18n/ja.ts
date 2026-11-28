import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "VO2 max 計算ツール",
  "seoTitle": "VO2 max計算ツール - クーパーテスト・安静時心拍推定",
  "description": "12分間走 (クーパーテスト) の距離または安静時心拍数 (Uth式) から最大酸素摂取量 VO2 max を推定し、両手法を明確に分けて表示します。",
  "tagline": "クーパーテストと安静時心拍数による2つのVO2 max推定値を比較。",
  "craft": {
    "solves": "クーパー法と安静時心拍法では5 ml/kg/min以上差が出ることが多く、手法名なしの1数値では根拠が不明になります。"
  },
  "citation": {
    "problem": "12分間走距離または年齢・安静時心拍数からVO2 maxの目安を算出したいときに使います。",
    "nonGoal": "心肺機能の診断、呼気ガス分析の代替、フィットネス年齢の算出を行うものではありません。"
  },
  "guide": {
    "title": "VO2 maxのフィールド推定 (Cooper式とUth式)",
    "description": "12分間走2.4kmのクーパーテストとUth安静時心拍推定の算出方法、両者の値が離れる理由を解説します。"
  },
  "fields": {
    "unit": {
      "label": "距離単位",
      "options": {
        "km": "キロメートル (km)",
        "mi": "マイル (mi)"
      }
    },
    "distance": {
      "label": "12分間走の距離",
      "help": "12分で進んだ距離。安静時心拍のみで出す場合は空欄にします。"
    },
    "age": {
      "label": "年齢",
      "help": "歳。安静時心拍推定と組み合わせてのみ使用します。"
    },
    "resting": {
      "label": "安静時心拍数",
      "help": "安静時のbpm値。距離単位ではありません。"
    }
  },
  "ui": {
    "emptyText": "12分間走の距離、または年齢と安静時心拍数を入力してください。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "距離単位",
      "fieldDistance": "距離",
      "fieldAge": "年齢",
      "fieldResting": "安静時心拍数",
      "errAgeMin": "年齢は10歳以上にするか、空欄にしてください。",
      "errRestMin": "安静時心拍数は30 bpm以上にするか、空欄にしてください。",
      "errMetresKm": "距離はキロメートル入力です。クーパーテストなら2400ではなく2.4 km前後を入力します。",
      "errMetresMi": "距離はマイル入力です。1.5マイル前後を入力してください。",
      "errRecordKm": "12分間走の世界記録ペースを超えています。クーパーテストは通常2.4 km前後です。",
      "errRecordMi": "12分間走の世界記録ペースを超えています。クーパーテストは通常1.5マイル前後です。",
      "errShortKm": "距離単位はキロメートルです。0.5のような小さい値では判定できません。",
      "errShortMi": "距離単位はマイルです。0.3のような小さい値では判定できません。",
      "errMissing": "12分間走の距離、または年齢と安静時心拍数を入力してください。",
      "heroLabel": "VO2 max",
      "noteCooper": "クーパー12分間走",
      "noteUth": "Uth 安静時心拍",
      "cardPulseEst": "安静時心拍による推定",
      "notePulseTanaka": "Uth式 + 田中式最大心拍数",
      "cardHrMax": "推定最大心拍数",
      "noteTanaka": "田中式: 208 - 0.7 x 年齢",
      "insCooperTpl": "12分間で {d} {u} の記録はクーパー式で {vo2} となります。",
      "insPulseTpl": "年齢 {age} 歳・安静時心拍 {rest} bpm の場合、Uth式 (田中式最大心拍 {hrMax}) で {vo2} となります。",
      "insCaution": "これらは簡易推定値であり、実験室での呼気ガス測定やフィットネス年齢の代わりにはなりません。",
      "asmUnit": "距離単位",
      "valKm": "キロメートル",
      "valMi": "マイル",
      "valCooper": "12分間走距離 (1968)",
      "asmPulse": "安静時心拍",
      "valPulse": "Uth 2004 + Tanaka 2001",
      "decHr": "年齢から心拍数ゾーンを設定する",
      "decPace": "距離とタイムをランニングペースへ変換",
      "q1": "VO2 max とは何ですか？",
      "q2": "クーパーテストではどう推定しますか？",
      "q3": "フィットネス年齢は出ますか？",
      "explanation": "VO2 maxは最大努力時に体が消費できる酸素量 (ml/kg/min) です。Cooper式 (1968) は12分間走の距離から、Uth式 (2004) は田中式最大心拍数と安静時心拍数の比から算出します。併用時も2つの値を混合せず別々に表示します。"
    }
  },
  "knowledge": {
    "summary": "12分間走クーパーテストまたは安静時心拍数 (Uth式) でVO2 maxを算出し、両手法の値を独立して提示します。",
    "useCases": [
      "12分間で2.4km走った記録からクーパー法で有酸素能力を把握する。",
      "ランニング結果と安静時心拍60 bpmからの推定値を並べて比較する。",
      "片方を空欄にして単一の方法だけを確認する。"
    ],
    "mistakes": [
      "km欄にメートル単位 (2400) を打ち込むこと。",
      "クーパー法と脈拍法の数値が完全一致すると思い込むこと。",
      "ml/kg/minではなくフィットネス年齢が出ると期待すること。"
    ]
  },
  "faqs": [
    {
      "id": "vo2-max-calculator-faq-1",
      "question": "VO2 max (最大酸素摂取量) とは？",
      "answer": "最大運動時に1分あたり体重1kgにつき体内に取り込める酸素量 (ml/kg/min) です。厳密にはマスク呼気測定が必要ですが、本ページでは2種のフィールド式で推定します。"
    },
    {
      "id": "vo2-max-calculator-faq-2",
      "question": "クーパーテストの計算式は？",
      "answer": "Cooper (1968) に基づき (12分間走のメートル - 504.9) ÷ 44.73 で算出します。2.4 kmなら 42.4 ml/kg/min です。"
    },
    {
      "id": "vo2-max-calculator-faq-3",
      "question": "安静時心拍数からはどう推定しますか？",
      "answer": "Uthら (2004) の 15.3 x (最大心拍数 ÷ 安静時心拍数) を使用し、最大心拍は田中式 (208 - 0.7 x 年齢) で求めます。30歳・60 bpmで約47.7になります。"
    },
    {
      "id": "vo2-max-calculator-faq-4",
      "question": "2つの方法で結果が違うのはなぜですか？",
      "answer": "実走テストと安静時脈拍という全く異なる入力を使うため、5 ml/kg/min以上差がつくのが自然です。"
    },
    {
      "id": "vo2-max-calculator-faq-5",
      "question": "フィットネス年齢は計算されますか？",
      "answer": "いいえ。本ツールはフィットネス年齢を算出せず、各手法に紐づくVO2 max値のみを返します。"
    },
    {
      "id": "vo2-max-calculator-faq-6",
      "question": "12分間走はどの範囲の距離に対応していますか？",
      "answer": "約0.8〜6.0 km (または0.5〜3.7マイル) の範囲です。2400のようにメートルで入力した場合はエラーとして案内します。"
    }
  ]
};
