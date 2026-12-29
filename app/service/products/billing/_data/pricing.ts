/**
 * 定期請求の価格・期間・解約条件。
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
  /** 月額に含まれないもの */
  monthlyExcludes: string;
  /** 月額・初期費用のどちらにも含まれないもの */
  extra: string;
  /** 最低利用期間なし */
  minimumTerm: { provisional: boolean };
  /** 初期費用は役務の提供後は返金しない */
  refund: { provisional: boolean };
};

/** 生徒・契約の件数で3段階。料金表は本文案のまま */
export const billingOffer: YenOffer = {
  plans: [
    {
      id: "light",
      name: "ライト",
      priceYen: 98000,
      provisional: true,
      includes: ["生徒・契約・月額の登録", "基本の請求計算と請求書作成", "既存名簿（Excel）1回の取り込み"],
    },
    {
      id: "standard",
      name: "スタンダード",
      priceYen: 198000,
      provisional: true,
      includes: [
        "回数割り・振替繰越・兄弟割など請求ルールの設定",
        "未入金通知",
        "口座振替データ／CSVの出力を貴社形式に合わせる",
      ],
    },
    {
      id: "premium",
      name: "プレミアム",
      priceYen: 298000,
      provisional: true,
      includes: ["年間回数制の定額・教材／発表会費のスポット請求など業務に合わせた画面・ルール追加", "運用開始の伴走"],
    },
  ],
  tiers: [
    { label: "〜50件", yen: 3000, provisional: true },
    { label: "51〜150件", yen: 6000, provisional: true },
    { label: "151件〜", yen: 9000, provisional: true },
  ],
  monthlyIncludes: "サーバー・保守・軽微な修正",
  monthlyExcludes: "決済・集金の代行（行っていません）",
  extra: "範囲外の追加開発（事前にお見積りします。承諾前に費用は発生しません）",
  minimumTerm: { provisional: true },
  refund: { provisional: true },
};

/** 未確定（provisional）の項目が残っているか */
export function hasProvisional(): boolean {
  return (
    offer.period.provisional ||
    offer.cancellation.provisional ||
    offer.terms.provisional ||
    billingOffer.plans.some((p) => p.provisional) ||
    billingOffer.tiers.some((t) => t.provisional) ||
    billingOffer.minimumTerm.provisional ||
    billingOffer.refund.provisional
  );
}
