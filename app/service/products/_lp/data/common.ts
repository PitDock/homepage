import { offer, periodText } from "./offer";
import type { LpFaq } from "./types";
import { deadline } from "./deadline";
import { shift } from "./shift";
import { billing } from "./billing";
import type { LpId } from "../config";
import type { LpContent, LpSizeField } from "./types";

export const LP_CONTENT: Record<LpId, LpContent> = { shift, deadline, billing };

export const CTA_LABEL = "無料で相談する（30分）";
export const RISK_LINE = "相談は無料です。その場で契約を迫ることはありません。";

/** ファーストビューの構造図（共通。機能名は書かない） */
export const DIAGRAM_BOXES = ["ベース（最小限）", "貴社のルールを設定", "貴社専用の仕組み"] as const;

export const FLOW_STEPS = [
  {
    title: "無料相談（30分）",
    body: "今の管理方法と、困っていることをお聞きします。その場で契約を迫ることはありません。",
  },
  { title: "要件整理", body: "設定したいルールと、必要な項目を一緒に整理します。" },
  { title: "設定・開発", body: "ベースに、整理した内容を設定します。必要に応じて、画面や帳票を調整します。" },
  { title: "運用開始", body: "動作を確認してから、運用を始めます。" },
  { title: "月額で保守", body: "サーバーの運用と保守、軽微な修正を、月額で行います。" },
] as const;

/** フォームの任意チェック「AIオプションにも関心がある」の表示名（完了画面・Slack通知・自動返信で共通） */
export const AI_INTEREST_LABEL = "AIオプションへの関心";

/** フォームの選択肢（API の許可値と共有する） */
export const METHOD_OPTIONS = ["Excel・スプレッドシート", "紙", "他のツール", "LINE・メール", "その他"] as const;

/**
 * 「希望の連絡方法」（任意・1つ選ぶ）。表示名は完了画面・Slack通知・自動返信で共通、選択肢は API の許可値と共有する。
 * 日程のご相談は、どれを選んでもまずメールでお送りする（電話の番号は、そのメールでうかがう）。
 */
export const CONTACT_METHOD_LABEL = "希望の連絡方法";
export const CONTACT_METHOD_OPTIONS = ["メール", "電話", "オンライン（ビデオ通話）"] as const;
export const PREFERRED_DATE_LABEL = "希望の日時（第3希望まで）";

/** 共通の従業員数の選択肢（LPが規模の項目を差し替えないときに使う） */
export const EMPLOYEE_OPTIONS = ["1〜5名", "6〜20名", "21〜50名", "51名以上"] as const;

/** フォームの「規模」の項目。LPが差し替えていなければ従業員数（ラベル・許可値・通知・自動返信で同じものを使う） */
export const DEFAULT_SIZE_FIELD: LpSizeField = {
  label: "従業員数（目安）",
  options: EMPLOYEE_OPTIONS,
  error: "従業員数を選んでください。",
};

export function sizeFieldFor(content: LpContent): LpSizeField {
  return content.form?.sizeField ?? DEFAULT_SIZE_FIELD;
}

/** 共通FAQ（本文案の5問）。期間・解約条件は offer.ts から作る（仮の間は、呼び出し側が印を付ける） */
export function commonFaqs(opts: { provisionalMark: boolean }): LpFaq[] {
  const mark = (provisional: boolean) => (opts.provisionalMark && provisional ? "（仮）" : "");
  return [
    {
      q: "導入までの期間は？",
      a: `相談から運用開始まで、目安${periodText}${mark(offer.period.provisional)}です。内容によって変わります。`,
    },
    {
      q: "データはどう扱われますか？",
      a: "お預かりするデータの範囲、保管場所、削除方法を、ご契約前に書面でお伝えします。",
    },
    {
      q: "解約はできますか？",
      a: `月額は${offer.cancellation.noticeMonths}か月前の通知で解約できます${mark(offer.cancellation.provisional)}。解約時のデータの返却方法も、契約時にお伝えします。`,
    },
    {
      q: "範囲外の依頼はどうなりますか？",
      a: "別途お見積りします。見積もりの承諾前に費用が発生することはありません。",
    },
    {
      q: "まず相談だけでもいいですか？",
      a: "はい。相談は無料で、その後に必ず契約が必要になるわけではありません。",
    },
  ];
}
