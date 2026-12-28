/** お問い合わせフォームの項目名と選択肢。画面・受信API・Slack通知・自動返信メールで同じものを使う */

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

export const SHIFT_TOOL_OPTION = "シフト作成ツール";
export const METHOD_OPTIONS = ["Excel・スプレッドシート", "紙", "LINE・メール", SHIFT_TOOL_OPTION, "その他"] as const;
/** 「シフト作成ツール」を選んだときに出す入力欄 */
export const TOOL_NAME_LABEL = "使っているツール名";
export const TOOL_NAME_MAX = 100;

export const MESSAGE_LABEL = "お問い合わせ内容";

/** 送信後の画面と自動返信メールに出す案内 */
export const ONLINE_NOTE = "ご希望の場合は、オンライン（30分ほど・無料）でのご説明も承ります。";
