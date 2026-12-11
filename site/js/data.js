/*
 * 東広島クラブ サイトデータ
 * 広報担当（koho）はこのファイルだけを編集して更新します。
 * 「【仮】」は未確定の情報です。
 */
var SITE_DATA = {
  team: {
    name: "東広島クラブ",
    nameEn: "HIGASHIHIROSHIMA CLUB",
    area: "広島県東広島市",
    category: "中学生 野球クラブ",
    catch: "白球を追う3年間が、一生の財産になる。",
    contact: "【仮】info@example.com",
  },

  // 会費ペイの申込フォームURL（決まったらここだけ差し替え）
  applyUrl: "#",

  news: [
    { date: "2026-12-11", tag: "お知らせ", title: "ホームページを開設しました" },
    { date: "2026-12-05", tag: "募集", title: "【仮】2027年度 新入団選手の募集を開始します" },
    { date: "2026-11-23", tag: "体験会", title: "【仮】12月の体験練習会の日程を掲載しました" },
  ],

  results: [
    { date: "2026-11-15", game: "【仮】秋季練習試合", opponent: "〇〇中学", score: "5 - 3", result: "win", comment: "終盤の粘りで逆転勝ち。守備の声かけが光りました。" },
    { date: "2026-11-08", game: "【仮】地区交流大会", opponent: "△△クラブ", score: "2 - 4", result: "lose", comment: "惜敗。課題の走塁を冬の練習で磨きます。" },
  ],

  schedule: [
    { date: "2026-12-12", time: "9:00 - 12:00", place: "【仮】〇〇グラウンド", note: "通常練習" },
    { date: "2026-12-13", time: "9:00 - 15:00", place: "【仮】〇〇グラウンド", note: "体験練習会（見学歓迎）" },
    { date: "2026-12-19", time: "9:00 - 12:00", place: "【仮】〇〇グラウンド", note: "通常練習" },
    { date: "2026-12-26", time: "9:00 - 12:00", place: "【仮】〇〇グラウンド", note: "練習納め" },
  ],

  regular: [
    { day: "土曜日", time: "【仮】9:00 - 12:00" },
    { day: "日曜日", time: "【仮】9:00 - 15:00（試合日あり）" },
    { day: "平日", time: "【仮】自主練習（任意）" },
  ],

  fees: [
    { item: "入団金", amount: "【仮】〇〇円" },
    { item: "月会費", amount: "【仮】〇〇円" },
    { item: "スポーツ保険", amount: "【仮】年額〇〇円" },
  ],

  ground: {
    name: "【仮】〇〇グラウンド",
    address: "【仮】広島県東広島市〇〇町",
    access: "【仮】駐車場あり／最寄りバス停から徒歩〇分",
  },
};

if (typeof module !== "undefined") module.exports = SITE_DATA;
