/**
 * 期限管理の価格・期間・解約条件。
 * ここの数値は【仮】。確定したら、該当項目の provisional を false にする。
 * provisional が1つでも残っている間は、Production では公開できない（./access.ts）。
 */

export const offer = {
  /** 相談から運用開始までの期間の目安（週） */
  period: { minWeeks: 2, maxWeeks: 6, provisional: true },

  /** 月額の解約（何か月前に通知すれば解約できるか） */
  cancellation: { noticeMonths: 1, provisional: true },

  /** 取引条件ページ（特定商取引法に基づく表記に相当）の記載内容。弁護士確認前は true */
  terms: { provisional: true },
} as const;

export const formatYen = (n: number): string => n.toLocaleString("ja-JP");

export const periodText = `${offer.period.minWeeks}〜${offer.period.maxWeeks}週間`;

export type YenPlan = {
  id: "light" | "standard" | "premium";
  name: string;
  /** 初期費用（円・税別） */
  priceYen: number;
  provisional: boolean;
  includes: string[];
};

export type YenTier = { label: string; yen: number; provisional: boolean };

export type YenOffer = {
  /** 初期費用のプラン */
  plans: YenPlan[];
  /** 月額（全プラン共通・税別）。3段階 */
  tiers: YenTier[];
  monthlyIncludes: string;
  /** 月額・初期費用のどちらにも含まれないもの */
  extra: string;
};

/** 管理する許可・資格の件数で3段階。料金表は本文案のまま */
export const deadlineOffer: YenOffer = {
  plans: [
    {
      id: "light",
      name: "ライト",
      priceYen: 98000,
      provisional: true,
      includes: ["期限項目の登録", "一覧・通知の設定", "既存台帳（Excel）1回の取り込み"],
    },
    {
      id: "standard",
      name: "スタンダード",
      priceYen: 198000,
      provisional: true,
      includes: ["業種別の期限テンプレ設定", "通知先・通知日数", "書類添付と閲覧権限"],
    },
    {
      id: "premium",
      name: "プレミアム",
      priceYen: 298000,
      provisional: true,
      includes: ["複数拠点・複数許可の管理など業務に合わせた項目・画面の追加", "運用開始の伴走"],
    },
  ],
  tiers: [
    { label: "〜30件", yen: 3000, provisional: true },
    { label: "31〜100件", yen: 6000, provisional: true },
    { label: "101件〜", yen: 9000, provisional: true },
  ],
  monthlyIncludes: "サーバー・保守・軽微な修正",
  extra: "範囲外の追加開発（事前にお見積りします。承諾前に費用は発生しません）",
};

/** 未確定（provisional）の項目が残っているか */
export function hasProvisional(): boolean {
  return (
    offer.period.provisional ||
    offer.cancellation.provisional ||
    offer.terms.provisional ||
    deadlineOffer.plans.some((p) => p.provisional) ||
    deadlineOffer.tiers.some((t) => t.provisional)
  );
}
