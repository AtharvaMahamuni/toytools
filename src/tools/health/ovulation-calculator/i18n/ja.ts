import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "ovulation-calculator",
  "name": "排卵日・妊娠しやすい期間計算",
  "seoTitle": "排卵日・受胎可能期間の計算ツール オンライン",
  "description": "最終月経開始日、生理周期、黄体期の日数から排卵予定日・妊娠しやすい時期・次回生理予定日をブラウザ上でローカル算出します。",
  "tagline": "生理周期と黄体期から排卵日と次回予定をブラウザ試算。",
  "knowledge": {
    "primaryConcepts": [
      "排卵日と黄体期"
    ],
    "realWorldUseCases": [
      "生理周期21〜45日の範囲での排卵予定日と妊娠しやすい時期の把握",
      "黄体期（通常14日）が異なる場合の排卵日ズレ確認",
      "次回生理開始予定日の確認",
      "プライバシーを守りつつデバイス内のみで周期を計算"
    ],
    "commonMistakes": [
      "どの周期でも一律に生理開始14日目が排卵日だと思い込むこと",
      "カレンダー予測を確実な避妊法として使用すること"
    ]
  },
  "faqs": [
    {
      "id": "ovulation-calculator-faq-1",
      "question": "排卵日はいつと予測されますか？",
      "answer": "最終月経開始日から「生理周期 − 黄体期日数」日後に算出されます（例: 28日周期で黄体期14日なら14日後）。前後5日＋排卵日が目安期間です。"
    },
    {
      "id": "ovulation-calculator-faq-2",
      "question": "妊娠しやすい期間（受胎可能期間）とは？",
      "answer": "排卵予定日の5日前から排卵予定日当日までの合計6日間です。精子の生存期間を考慮し排卵前から設定されています。"
    },
    {
      "id": "ovulation-calculator-faq-3",
      "question": "黄体期が14日ではない場合はどうなりますか？",
      "answer": "黄体期が14日より1日短いごとに排卵日は1日遅くなり、1日長いごとに1日早まります。一方、次回生理予定日は黄体期によって動きません。"
    },
    {
      "id": "ovulation-calculator-faq-4",
      "question": "次回の生理予定日はいつになりますか？",
      "answer": "最終月経開始日からぴったり1周期分（例: 28日または32日）後になります。黄体期の日数を変えても周期全体の終わりは変わりません。"
    },
    {
      "id": "ovulation-calculator-faq-5",
      "question": "排卵予定日はそのまま受精日ですか？",
      "answer": "受精の可能性が最も高いのは妊娠しやすい期間全体であり、本ツールはカレンダー上の目安日付を示すもので検査確定ではありません。"
    },
    {
      "id": "ovulation-calculator-faq-6",
      "question": "すでに期間を過ぎた基準日で確認できますか？",
      "answer": "はい。「計算基準日」を指定すると、期間開始前または終了後から何日経過したかを表示できます（最終月経日以降である必要があります）。"
    },
    {
      "id": "ovulation-calculator-faq-7",
      "question": "排卵検査薬や医師の診断の代わりになりますか？",
      "answer": "いいえ。日付計算に基づく一般的な目安であり避妊用途には使えません。検査薬で判定するか不規則な場合は医療機関にご相談ください。"
    },
    {
      "id": "ovulation-calculator-faq-8",
      "question": "生理日や健康情報が外部に送信されませんか？",
      "answer": "はい。すべての入力と計算はブラウザ内のメモリ上でのみ処理され、サーバー送信やトラッキングは一切行われません。"
    }
  ],
  "guide": {
    "title": "黄体期と周期から排卵日が決まる仕組み",
    "description": "生理周期と黄体期の日数を用いて排卵日・受胎可能期間・次回生理予定日を算出する計算ルールと注意点を詳しく解説。"
  },
  "ui": {
    "emptyText": "最終月経の開始日を入力してください。",
    "resultNote": "カレンダー上の目安であり避妊目的には使用できません。周期や体調の相談は医師等へご確認ください。",
    "engine": {
      "months": [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月"
      ],
      "weekdays": [
        "日曜日",
        "月曜日",
        "火曜日",
        "水曜日",
        "木曜日",
        "金曜日",
        "土曜日"
      ],
      "dateTpl": "{y}年{m}{d}日",
      "listSep": "・",
      "wordAnd": "と",
      "units": {
        "day": [
          "日",
          "日"
        ],
        "week": [
          "週間",
          "週間"
        ],
        "cycle": [
          "周期",
          "周期"
        ]
      },
      "errEnterCalcTpl": "計算するため{label}を入力してください。",
      "errInvalidDateTpl": "{label}は正しい日付ではありません。",
      "fieldLmp": "最終月経開始日",
      "fieldAsOf": "計算基準日",
      "fieldCycle": "生理周期",
      "fieldLuteal": "黄体期",
      "errLmpAfterRef": "最終月経開始日が計算基準日より後の日付になっています。確認してください。",
      "errOverYear": "最終月経開始日が基準日から1年以上前です。直近の月経開始日を入力してください。",
      "errEnterLabelTpl": "{label}を入力してください。",
      "errWholeTpl": "{label}は整数で入力してください。",
      "errRangeTpl": "{label}は {min} から {max} の間で指定してください。",
      "dirLater": "遅く",
      "dirEarlier": "早く",
      "lutealShiftTpl": "黄体期が{luteal}日の場合、14日の場合と比べて排卵日は{days}{dir}なります。",
      "statusThisDate": "基準日の状態",
      "statusInsideWindow": "妊娠しやすい期間内",
      "statusBeforeWindow": "期間開始まで",
      "statusAfterWindow": "期間終了後の経過",
      "heroLabel": "排卵予定日",
      "rangeTpl": "{start} 〜 {end}",
      "cardFertileWindow": "妊娠しやすい期間",
      "noteFertile": "排卵予定日の5日前から当日まで。",
      "cardNextPeriod": "次回生理予定日",
      "noteNextRolled": "繰り上げ後の開始日から1周期後（黄体期では移動しません）。",
      "noteNextDirect": "最終月経開始日から1周期後（黄体期では移動しません）。",
      "caveat": "カレンダー上の概算であり、避妊手段として確実に妊娠を防ぐ用途には利用できません。排卵時期は周期ごとに変動します。",
      "insRolledTpl": "入力日が基準日の{since}前だったため、{rolled}進めた {start} 開始の周期として算出しました。",
      "insSummaryTpl": "排卵日は {start} の{offset}日後です。受胎可能期間は {windowStart}〜{ovulation}、次回生理予定日は {next} です。",
      "asmLmp": "最終月経開始日",
      "asmProjected": "繰り上げ開始日",
      "asmCycle": "生理周期",
      "asmLuteal": "黄体期",
      "asmCounted": "計算基準日",
      "msWindowTpl": "受胎可能期間 {date}",
      "msOvulationTpl": "排卵予定日 {date}",
      "msNextTpl": "次回生理予定 {date}",
      "decDue": "同じ最終月経日から出産予定日を計算する",
      "decDiff": "2つの日付の日数差を数える",
      "explanationTpl": "周期{cycle}日・黄体期{luteal}日の場合、{start}の{offset}日後（{ovulation}）が排卵予定日、{windowStart}〜{ovulation}が目安期間、{next}が次回生理予定です。{caveat}"
    }
  },
  "fields": {
    "lmp": {
      "label": "最終月経の開始日"
    },
    "cycle": {
      "label": "生理周期（日）",
      "help": "月経初日から次回月経の前日までの日数です。"
    },
    "luteal": {
      "label": "黄体期（日）",
      "help": "通常は14日です。短いと排卵予定日がその日数分だけ後ろにずれます。"
    },
    "asOf": {
      "label": "計算基準日",
      "help": "空欄の場合は今日の日付を使用します。"
    }
  }
};
