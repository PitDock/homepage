/** 相談フォームの項目名と選択肢。画面・受信API・Slack通知・自動返信メールで同じものを使う */

export const INDUSTRIES = [
  "学習塾",
  "音楽教室",
  "そろばん・書道などの教室",
  "バレエ・ダンス",
  "スイミング・スポーツ",
  "フィットネス",
  "継続契約のサービス（保守・清掃・警備・配送など）",
  "その他",
] as const;

/** 生徒・契約件数の選択肢（API の許可値と共有する） */
export const SIZE_OPTIONS = ["〜30件", "31〜50件", "51〜150件", "151件〜"] as const;

/** 規模の項目。ラベルは画面・通知・自動返信で共通 */
export const SIZE_FIELD = {
  label: "生徒・契約件数の目安",
  help: "在籍の生徒数、または継続契約の件数でお選びください。",
  options: SIZE_OPTIONS,
  error: "生徒・契約件数の目安を選んでください。",
} as const;

export const METHOD_OPTIONS = ["Excel・スプレッドシート", "紙", "他のツール", "LINE・メール", "その他"] as const;

export const CONCERN_LABEL = "一番困っていること";

/** フォームの任意チェック「AIオプションにも関心がある」の表示名（完了画面・Slack通知・自動返信で共通） */
export const AI_INTEREST_LABEL = "AIオプションへの関心";

/**
 * 「希望の連絡方法」（任意・1つ選ぶ）。表示名は完了画面・Slack通知・自動返信で共通、選択肢は API の許可値と共有する。
 * 日程のご相談は、どれを選んでもまずメールでお送りする（電話の番号は、そのメールでうかがう）。
 */
export const CONTACT_METHOD_LABEL = "希望の連絡方法";
export const CONTACT_METHOD_OPTIONS = ["メール", "電話", "オンライン（ビデオ通話）"] as const;
export const PREFERRED_DATE_LABEL = "希望の日時（第3希望まで）";
