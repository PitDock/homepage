/** 相談フォームの項目名と選択肢。画面・受信API・Slack通知・自動返信メールで同じものを使う */

export const INDUSTRIES = [
  "飲食",
  "ホテル・旅館",
  "学習塾・教室",
  "クリニック・薬局",
  "介護",
  "放課後等デイサービス・児童発達支援",
  "警備",
  "学童・保育",
  "美容・サロン",
  "小売・販売店",
  "清掃・ビル管理",
  "コールセンター",
  "その他",
] as const;

export const OTHER_TOOL_OPTION = "他のツール";
export const METHOD_OPTIONS = ["Excel・スプレッドシート", "紙", OTHER_TOOL_OPTION, "LINE・メール", "その他"] as const;
/** 「他のツール」を選んだときに出す入力欄 */
export const TOOL_NAME_LABEL = "使っているツール名";
export const TOOL_NAME_MAX = 100;

export const CONCERN_LABEL = "困っていること";
