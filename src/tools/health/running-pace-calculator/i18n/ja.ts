import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "ランニングペース計算ツール",
  "seoTitle": "ランニングペース計算ツール - キロペース・時速・予想タイム",
  "description": "距離とタイムから1km・1マイルあたりのペース、時速、リーゲル式に基づく5km・10km・ハーフ・マラソンの予想タイムを算出。",
  "tagline": "km/マイルのペース換算とレース予想タイムを一括算出。",
  "craft": {
    "solves": "5kmの記録だけでフルマラソン (約8.4倍の距離) を予測すると過大評価になりがちです。リーゲル式の適用限界も明記します。"
  },
  "guide": {
    "title": "ランニングペース計算とリーゲル予想タイムの仕組み",
    "description": "ペースと時速の違い、リーゲル式 (指数1.06) で長距離タイムを予測する仕組みと信頼できる距離範囲を解説。"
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
      "label": "距離",
      "help": "上の単位で走った距離を入力。"
    },
    "hours": {
      "label": "時間"
    },
    "minutes": {
      "label": "分"
    },
    "seconds": {
      "label": "秒"
    }
  },
  "ui": {
    "emptyText": "走った距離とタイムを入力すると、キロペース・時速・主要距離の予想タイムが表示されます。",
    "engine": {
      "errEnterTpl": "{label}を入力してください。",
      "errNotNumberTpl": "{label}は数値で入力してください。",
      "errMinTpl": "{label}は {min} 以上である必要があります。",
      "errMaxTpl": "{label}は {max} 以下である必要があります。",
      "errPositiveTpl": "{label}は0より大きくしてください。",
      "errChooseTpl": "{label}を選択してください。",
      "fieldUnit": "距離単位",
      "fieldDistance": "距離",
      "fieldHours": "時間",
      "fieldMinutes": "分",
      "fieldSeconds": "秒",
      "errDistZero": "ペース計算のため0より大きい距離を入力してください。",
      "errTimeZero": "かかった時間 (時・分・秒) を入力してください。",
      "raceLabels": {
        "5k": "5km",
        "10k": "10km",
        "half": "ハーフマラソン",
        "full": "フルマラソン"
      },
      "heroLabel": "ペース",
      "heroNoteTpl": "{d} {u} / {dur}",
      "cardPaceMi": "マイルあたりペース",
      "cardPaceKm": "kmあたりペース",
      "cardSpeed": "速度",
      "predRaceTpl": "{race} 予想",
      "insSummaryTpl": "{d} {u} を {dur} で走ると、{perKm}/km ({perMi}/mi)、時速 {kmh} km/h です。",
      "insMarathonTpl": "リーゲル式では現在の走力からフルマラソンは約 {marathon} と算出されますが、長距離専用の走り込みが前提です。",
      "insRiegelTpl": "距離比を {exp} 乗して長距離ほどペース低下を見込みます。元距離の約3倍以内が最も信頼できます。",
      "decHr": "このペース向けの心拍数ゾーンを設定する",
      "decTdee": "トレーニング込みの消費カロリーを確認する",
      "decMove": "今日の運動ログを記録する",
      "vizTitle": "距離別 予想タイム (分)",
      "vizDescTpl": "{d} {u}・{dur} を基準としたリーゲル式による予想。",
      "asmUnit": "距離単位",
      "valKm": "キロメートル",
      "valMi": "マイル",
      "asmModel": "予測モデル",
      "valModelTpl": "リーゲル式 (指数 {exp})",
      "asmTerrain": "コース条件",
      "valTerrain": "平坦路・イーブンペース",
      "q1": "ランニングペースはどう計算しますか？",
      "q2": "5kmの平均的な良いペースは？",
      "q3": "5kmタイムからマラソンを予測できますか？",
      "explanation": "ペースは距離あたりの時間 (分/km)、速度は時間あたりの距離 (km/h) です。レース予測は平坦で均等ペースかつ対象距離向け練習を前提としたリーゲル式 (指数1.06) を用います。"
    }
  },
  "knowledge": {
    "summary": "距離とタイムからkm/マイル別ペース、時速、5km・10km・ハーフ・マラソンの予想フィニッシュタイムを算出します。",
    "useCases": [
      "直近のタイムトライアルから次戦の目標ペースを設定する。",
      "トレッドミルの時速 (km/h) をキロ何分かに換算する。",
      "現在の10km走力からマラソン目標タイムの妥当性を確認する。"
    ],
    "mistakes": [
      "5kmの記録だけで長距離練習なしにマラソン予想を鵜呑みにすること。",
      "下り坂や追い風の好記録を平坦標準の基準にすること。",
      "練習の速い1kmだけのラップを全距離のペースと勘違いすること。"
    ]
  },
  "faqs": [
    {
      "id": "running-pace-calculator-faq-1",
      "question": "ランニングペースはどう計算しますか？",
      "answer": "総時間を距離で割ります。例えば5kmを25分で走れば1kmあたり5:00 (マイル換算8:03) です。両方同時に出力します。"
    },
    {
      "id": "running-pace-calculator-faq-2",
      "question": "ペースと時速の違いは何ですか？",
      "answer": "逆数の関係です。ペースは「分/km」で数字が小さいほど速く、時速は「km/h」で数字が大きいほど速くなります。5:00/kmは時速12km/hです。"
    },
    {
      "id": "running-pace-calculator-faq-3",
      "question": "5kmタイムでマラソンタイムを予測できますか？",
      "answer": "大まかな上限目安にはなりますが、リーゲル式が安定するのは元距離の約3倍までです。8倍以上のフルマラソンには専用の持久力練習が不可欠です。"
    },
    {
      "id": "running-pace-calculator-faq-4",
      "question": "5kmの目標ペースの目安は？",
      "answer": "5km 30分 (6:00/km) は市民ランナーの堅実な水準、25分 (5:00/km) は上位層、20分切り (4:00/km) は競技レベルの一つの目標です。"
    },
    {
      "id": "running-pace-calculator-faq-5",
      "question": "距離が伸びると予想ペースが遅くなるのはなぜですか？",
      "answer": "長時間同じ速度を維持できないためです。リーゲル式の指数1.06は距離倍増でタイム約2.08倍になる減速を数式化しています。"
    },
    {
      "id": "running-pace-calculator-faq-6",
      "question": "坂道や風は結果に影響しますか？",
      "answer": "はい。この式は平坦無風の均等ペースを前提としているため、下り基調の記録からは楽観的な予想値が出ます。"
    }
  ]
};
