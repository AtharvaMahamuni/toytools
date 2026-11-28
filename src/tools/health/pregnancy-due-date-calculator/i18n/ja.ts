import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "pregnancy-due-date-calculator",
  "name": "出産予定日・妊娠週数計算",
  "seoTitle": "出産予定日・現在の妊娠週数計算ツール",
  "description": "最終月経の開始日と生理周期からネーゲレの概算法で出産予定日・現在の妊娠週数・妊娠初期〜後期の目安日をブラウザ内で算出。",
  "tagline": "最終月経と周期から出産予定日・妊娠週数をローカル算出。",
  "knowledge": {
    "primaryConcepts": [
      "出産予定日（ネーゲレの概算法）"
    ],
    "realWorldUseCases": [
      "28日基準および周期補正ありの出産予定日試算",
      "現在の妊娠週数（何週何日）と妊娠期の確認",
      "妊娠中期・妊娠後期の開始予定日を把握",
      "センシティブな日付をサーバーに送らずデバイス内で算出"
    ],
    "commonMistakes": [
      "周期を長く入力すると現在の妊娠週数も一緒に変わると誤解すること",
      "医師による超音波（エコー）計測の修正予定日よりも暦計算を優先すること"
    ]
  },
  "faqs": [
    {
      "id": "pregnancy-due-date-calculator-faq-1",
      "question": "今、妊娠何週目ですか？",
      "answer": "最終月経開始日から基準日までの総日数を7で割って算出します（例: 59日目＝8週3日）。周期の長さを変えても週数は最終月経日を起点とします。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-2",
      "question": "ネーゲレの概算法（Naegele法）とは？",
      "answer": "28日周期の場合に最終月経開始日＋280日（40週0日）を出産予定日とする標準計算法です。うるう年も正確な日数加算で扱います。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-3",
      "question": "生理周期が28日でない場合はどうなりますか？",
      "answer": "28日より長い場合はその日数分だけ予定日が後ろへずれ、短い場合はその日数分前倒しになります（妊娠週数自体は最終月経日基準のままです）。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-4",
      "question": "妊娠中期・後期の開始日はいつですか？",
      "answer": "本ツールでは最終月経開始日から98日目（14週0日）を中期（第2トリメスター）、196日目（28週0日）を後期（第3トリメスター）として表示します。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-5",
      "question": "推定受精日はいつと計算されますか？",
      "answer": "「周期の長さ − 14日」を最終月経開始日に足した日（28日周期なら14日目）を目安として表示しています。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-6",
      "question": "予定日を過ぎた基準日でも計算できますか？",
      "answer": "はい。「計算基準日」を予定日以降にすると予定日からの超過日数と現在週数（例: 40週2日）を表示します。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-7",
      "question": "妊婦健診や超音波検査の代わりになりますか？",
      "answer": "いいえ。日付だけの算術的な目安であり、エコー検査に基づく医師の出産予定日と異なる場合は医師の診断が優先されます。"
    },
    {
      "id": "pregnancy-due-date-calculator-faq-8",
      "question": "入力した妊娠週数や月経日はアップロードされませんか？",
      "answer": "はい。すべての計算はデバイス内のブラウザだけで完結し、外部へ送信されることはありません。"
    }
  ],
  "guide": {
    "title": "最終月経から出産予定日が決まる仕組み",
    "description": "ネーゲレの概算法による出産予定日280日加算ルール、生理周期による補正方法、各妊娠期（トリメスター）の区切りを解説。"
  },
  "ui": {
    "emptyText": "最終月経の開始日を入力してください。",
    "resultNote": "日付のみに基づく目安です。正確な予定日は産婦人科・助産師にご確認ください。",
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
      "fieldAsOf": "基準日",
      "fieldCycle": "生理周期",
      "errLmpAfterRef": "最終月経開始日が基準日より後の日付になっています。確認してください。",
      "errOver44Weeks": "最終月経から44週を超えています。年または最新の月経日をご確認ください。",
      "errEnterLabelTpl": "{label}を入力してください。",
      "errWholeTpl": "{label}は整数で入力してください。",
      "errRangeTpl": "{label}は {min} から {max} の間で指定してください。",
      "dirLater": "遅く",
      "dirEarlier": "早く",
      "cycleShiftTpl": "{cycle}日周期では、28日周期より出産予定日が{days}{dir}なります。",
      "triFirst": "第1期（初期）",
      "triFirstLow": "第1期",
      "triSecond": "第2期（中期）",
      "triSecondLow": "第2期",
      "triThird": "第3期（後期）",
      "triThirdLow": "第3期",
      "heroLabel": "出産予定日",
      "cardGestAge": "妊娠週数",
      "cardTrimester": "妊娠期間（期別）",
      "triValueTpl": "{name}（第2期開始 {second} ／ 第3期開始 {third}）",
      "triNoteTpl": "第2期（14週）{second}〜 ／ 第3期（28週）{third}〜",
      "cardUntilDue": "予定日まであと",
      "cardPastDue": "予定日超過",
      "cardDue": "出産予定日",
      "valToday": "今日",
      "cardConception": "推定受精日",
      "noteConception": "最終月経開始日から「周期−14日」後。",
      "insDueTpl": "出産予定日は {lmp} の {days} 日後です。妊娠週数は常に最終月経開始日から数えます。",
      "asmLmp": "最終月経開始日",
      "asmCycle": "生理周期",
      "asmCounted": "基準日",
      "asmRule": "計算ルール",
      "ruleValTpl": "最終月経開始日の {days} 日後",
      "msSecondTpl": "妊娠中期入り {date}",
      "msThirdTpl": "妊娠後期入り {date}",
      "msDueTpl": "出産予定日 {date}",
      "decDiff": "2つの日付の正確な日数を数える",
      "decAge": "生年月日から正確な年齢・月齢を計算する",
      "explanationTpl": "出産予定日は {lmp} の{dueDays}日後の {due} です。{ref}時点で {gest}（{trimester}）にあたり、第2期は{second}、第3期は{third}から始まります。推定受精日は{conception}です。日付計算の目安であり超音波診断に代わるものではありません。"
    }
  },
  "fields": {
    "lmp": {
      "label": "最終月経の開始日"
    },
    "cycle": {
      "label": "生理周期（日）",
      "help": "28日が標準です。長い周期ではその日数分だけ予定日が後ろへ移動します。"
    },
    "asOf": {
      "label": "妊娠週数を調べる日",
      "help": "空欄の場合は今日の日付で計算します。"
    }
  }
};
