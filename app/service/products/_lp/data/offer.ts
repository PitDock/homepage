/**
 * 価格・期間・解約条件（検証用LP 3種と取引条件ページで共通）。
 *
 * ここの数値は【仮】。ユーザーが確定したら、該当項目の provisional を false にする。
 * provisional が1つでも残っている間は、Production では公開できない（app/service/products/_lp/access.ts）。
 */

export type OfferPlan = {
  id: "light" | "standard" | "premium";
  name: string;
  /** 初期費用（万円・税別） */
  priceMan: number;
  provisional: boolean;
  includes: string[];
};

export const offer = {
  consultMinutes: 30,

  plans: [
    {
      id: "light",
      name: "ライト",
      priceMan: 10,
      provisional: true,
      includes: ["要件整理1回", "項目と通知の設定", "ロゴ・色の変更"],
    },
    {
      id: "standard",
      name: "スタンダード",
      priceMan: 20,
      provisional: true,
      includes: ["要件整理2回", "帳票・通知条件のカスタマイズ", "データ移行（Excel等）"],
    },
    {
      id: "premium",
      name: "プレミアム",
      priceMan: 30,
      provisional: true,
      includes: ["要件整理3回", "業務に合わせた画面・ルールの追加", "運用開始の支援"],
    },
  ] satisfies OfferPlan[],

  /** 月額（全プラン共通・円・税別） */
  monthly: {
    minYen: 3000,
    maxYen: 10000,
    provisional: true,
    includes: "サーバー・保守・軽微な修正（人数・データ量で段階があります）",
    extra: "範囲外の追加開発（事前にお見積りします。承諾前に費用は発生しません）",
  },

  /** 相談から運用開始までの期間の目安（週） */
  period: { minWeeks: 2, maxWeeks: 6, provisional: true },

  /** 月額の解約（何か月前に通知すれば解約できるか） */
  cancellation: { noticeMonths: 1, provisional: true },

  /** 取引条件ページ（特定商取引法に基づく表記に相当）の記載内容。弁護士確認前は true */
  terms: { provisional: true },
} as const;

export const formatYen = (n: number): string => n.toLocaleString("ja-JP");

export const periodText = `${offer.period.minWeeks}〜${offer.period.maxWeeks}週間`;
export const monthlyText = `${formatYen(offer.monthly.minYen)}〜${formatYen(offer.monthly.maxYen)}円`;

/** 未確定（provisional）の項目が残っているか */
export function hasProvisional(): boolean {
  return (
    offer.plans.some((p) => p.provisional) ||
    offer.monthly.provisional ||
    offer.period.provisional ||
    offer.cancellation.provisional ||
    offer.terms.provisional
  );
}
