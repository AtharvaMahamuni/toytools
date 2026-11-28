import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "locale": "ja",
  "slug": "cron-expression-parser",
  "name": "Cron式解析・次回実行時刻ツール",
  "seoTitle": "Cron式パーサー・スケジュール日本語解説",
  "description": "5項目のCron式をわかりやすい言葉へ翻訳し、1日の実行回数と次回以降5回分のUTC実行時刻をブラウザ内で即算出します。",
  "tagline": "5フィールドのCron式を読み解き次回実行時刻を計算。",
  "knowledge": {
    "primaryConcepts": [
      "Cron式（crontabスケジュール）"
    ],
    "realWorldUseCases": [
      "設定前の5フィールドCrontab式の意味を視覚的に検証",
      "今後5回分の実行日時（UTC）と実行頻度のチェック",
      "日と曜日の両方を指定した際のOR条件の落とし穴確認",
      "ステップ（*/15）や範囲指定（1-5）の動作確認"
    ],
    "commonMistakes": [
      "秒を含む6フィールド形式のCron式を入力すること",
      "日付と曜日の両方を指定するとANDではなくORになる点を見落とすこと"
    ]
  },
  "faqs": [
    {
      "id": "cron-expression-parser-faq-1",
      "question": "このCron式はどういう意味ですか？",
      "answer": "5つの項目（分・時・日・月・曜日）を読み取り、「15分ごと」のように自然な言葉へ翻訳します。*, カンマ区切り, 範囲, ステップ（*/15）, 月・曜日英名に対応。"
    },
    {
      "id": "cron-expression-parser-faq-2",
      "question": "次回のCron実行時刻はいつですか？",
      "answer": "タイムゾーンに左右されないUTC基準で現在時刻から1分刻みに判定し、次の5回分を表示します。4年以内に該当しない場合はその旨を表示します。"
    },
    {
      "id": "cron-expression-parser-faq-3",
      "question": "Cronの5つのフィールドとは何ですか？",
      "answer": "左から順に 分(0-59)、時(0-23)、日(1-31)、月(1-12)、曜日(0-6、0と7は日曜) です。秒を含む6フィールド拡張形式には対応していません。"
    },
    {
      "id": "cron-expression-parser-faq-4",
      "question": "ステップ（/）や範囲（-）はどう機能しますか？",
      "answer": "「1-5」は1〜5の全値、「*/15」は最小値から15間隔（分なら0,15,30,45）、「0,30」のようにカンマで複数列挙も可能です。"
    },
    {
      "id": "cron-expression-parser-faq-5",
      "question": "想定していない日にも実行されるのはなぜですか？",
      "answer": "標準Cronでは「日」と「曜日」の両方を * 以外に制限した場合、どちらか一方でも一致すると実行されるOR条件になるためです。"
    }
  ],
  "guide": {
    "title": "Cron式（Crontab）の読み方とルール",
    "description": "5つのフィールドの意味、範囲・ステップ記法、日と曜日を併用した時のOR条件の挙動までわかりやすく解説します。"
  },
  "ui": {
    "emptyText": "*/15 * * * * のようなCron式を入力すると意味と実行時刻を表示します。",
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
      "cronFieldNames": [
        "分",
        "時",
        "日",
        "月",
        "曜日"
      ],
      "errEmpty": "Cron式を入力してください。",
      "errFieldsTpl": "Cron式は5つのフィールドが必要です（現在は{n}個）。",
      "errFieldTpl": "「{field}」フィールドの指定が正しくありません。",
      "errEnterExpr": "解析するCron式を入力してください。",
      "cronEveryMinute": "毎分実行",
      "cronEveryMinStepTpl": "{step}分おき",
      "cronEveryMinHourTpl": "{hh}時台の毎分",
      "cronEveryHourStepTpl": "{step}時間おきの{m}分",
      "cronAtMinEveryHourTpl": "毎時{m}分",
      "cronAtTimeTpl": "{hh}:{mm}に実行",
      "cronAtMinsPastTpl": "{hh}時 {mins}分",
      "cronAtMinHourTpl": "{hours}時の{mins}分",
      "cronOnDowTpl": "({list})",
      "cronOnDomTpl": "毎月{list}日",
      "cronInMonthTpl": "{list}",
      "heroLabel": "スケジュール",
      "notePerDayTpl": "1日 {n} 回",
      "noteVaries": "曜日・日付により回数が変動",
      "cardPerDay": "1日の実行回数",
      "valVaries": "日により変動",
      "noteRestricted": "日または曜日が指定されています",
      "noteUnrestricted": "制限のない日の回数",
      "cardNextRun": "次回実行 (UTC)",
      "valNone4y": "4年以内に予定なし",
      "cardAfterThat": "その次",
      "cardMinHours": "一致する 分 / 時",
      "noteDistinct": "該当する個数",
      "insPlainTpl": "意味: {desc}。",
      "insNextTpl": "次回の実行は {time} です。",
      "insNoRun": "今後4年以内に条件を満たす実行時刻が見つかりませんでした。",
      "insBothDays": "「日」と「曜日」の両方が指定されているため、どちらか片方が一致した日に実行されます。",
      "insUtc": "時刻はすべて協定世界時（UTC）で表示されます。",
      "msOnceDay": "少なくとも1日1回実行",
      "msMoreHourly": "1時間あたり2回以上実行",
      "decTimezone": "実行時刻をローカルタイムゾーンへ変換する",
      "decUnix": "実行時刻をUnixタイムスタンプに変換する",
      "q1": "次の実行はいつですか？",
      "q2": "1日に何回動作しますか？",
      "runsBlockTpl": "次回以降の実行時刻（UTC）:\n{list}",
      "noRunsBlock": "4年以内に実行される予定が見つかりません。",
      "explanationTpl": "式 \"{expr}\" の意味: {desc}。{runs}",
      "asmUtc": "実行時刻はすべてUTC基準で計算されています。"
    }
  },
  "fields": {
    "expression": {
      "label": "Cron式",
      "help": "5フィールド：分 時 日 月 曜日（例: */15 * * * *）。"
    }
  }
};
