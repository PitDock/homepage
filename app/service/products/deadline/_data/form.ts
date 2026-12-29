/** 相談フォームの項目名と選択肢。画面・受信API・Slack通知・自動返信メールで同じものを使う */

export const INDUSTRIES = ["建設業", "産業廃棄物", "古物商", "不動産（宅地建物取引業）", "飲食", "運送", "その他"] as const;

/** 管理する許可・資格の件数の選択肢（月額の3段階と境界をそろえる。API の許可値と共有する） */
export const SIZE_OPTIONS = ["〜30件", "31〜100件", "101件〜"] as const;

/** 規模の項目。ラベルは画面・通知・自動返信で共通 */
export const SIZE_FIELD = {
  label: "管理する許可・資格の件数の目安",
  help: "会社の許可と、社員の資格・免許を合わせた件数の目安でお選びください。",
  options: SIZE_OPTIONS,
  error: "管理する許可・資格の件数の目安を選んでください。",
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
