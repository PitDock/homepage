import { offer, periodText } from "./offer";
import type { LpFaq } from "./types";
import { deadline } from "./deadline";
import { shift } from "./shift";
import { attendance } from "./attendance";
import type { LpId } from "../config";
import type { LpContent } from "./types";

export const LP_CONTENT: Record<LpId, LpContent> = { shift, deadline, attendance };

export const CTA_LABEL = "無料で相談する（30分・オンライン）";
export const RISK_LINE = "相談は無料です。その場で契約を迫ることはありません。";

/** ファーストビューの構造図（3LP共通。機能名は書かない） */
export const DIAGRAM_BOXES = ["ベース（最小限）", "貴社のルールを設定", "貴社専用の仕組み"] as const;

export const FLOW_STEPS = [
  {
    title: "無料相談（30分・オンライン）",
    body: "今の管理方法と、困っていることをお聞きします。その場で契約を迫ることはありません。",
  },
  { title: "要件整理", body: "設定したいルールと、必要な項目を一緒に整理します。" },
  { title: "設定・開発", body: "ベースに、整理した内容を設定します。必要に応じて、画面や帳票を調整します。" },
  { title: "運用開始", body: "動作を確認してから、運用を始めます。" },
  { title: "月額で保守", body: "サーバーの運用と保守、軽微な修正を、月額で行います。" },
] as const;

/** フォームの選択肢（API の許可値と共有する） */
export const EMPLOYEE_OPTIONS = ["1〜5名", "6〜20名", "21〜50名", "51名以上"] as const;
export const METHOD_OPTIONS = ["Excel・スプレッドシート", "紙", "他のツール", "LINE・メール", "その他"] as const;

/** 共通FAQ。期間・解約条件は offer.ts から作る（仮の間は、呼び出し側が印を付ける） */
export function commonFaqs(opts: { provisionalMark: boolean }): LpFaq[] {
  const mark = (provisional: boolean) => (opts.provisionalMark && provisional ? "（仮）" : "");
  return [
    {
      q: "導入までの期間は？",
      a: `相談から運用開始まで、目安は${periodText}${mark(offer.period.provisional)}です。内容によって変わります。`,
    },
    {
      q: "データはどう扱われますか？",
      a: "お預かりする範囲・保管場所・削除方法を、契約前に書面でお伝えします。",
    },
    {
      q: "解約はできますか？",
      a: `月額は、${offer.cancellation.noticeMonths}か月前までのご連絡で解約できます${mark(offer.cancellation.provisional)}。解約時のデータの返却方法も、契約時にご説明します。`,
    },
    {
      q: "範囲外の依頼はどうなりますか？",
      a: "別途お見積りします。お見積りを承諾いただくまで、費用は発生しません。",
    },
    {
      q: "相談だけでもいいですか？",
      a: "はい。相談は無料で、その後に必ず契約が必要になるわけではありません。",
    },
  ];
}
