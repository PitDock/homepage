/**
 * 価格・期間・解約条件。
 * - offer: 全LP（shift / deadline / billing）で共通の期間・解約通知・範囲外の扱い・取引条件
 * - shiftOffer / deadlineOffer / billingOffer: LPごとの料金（円単位・初期3プラン＋月額3段階）
 *
 * ここの数値は【仮】。ユーザーが確定したら、該当項目の provisional を false にする。
 * provisional が1つでも残っている間は、Production では公開できない（app/service/products/_lp/access.ts）。
 */

export const offer = {
  /** 範囲外の追加開発（月額・初期費用のどちらにも含まれないもの） */
  extra: "範囲外の追加開発（事前にお見積りします。承諾前に費用は発生しません）",

  /** 相談から運用開始までの期間の目安（週） */
  period: { minWeeks: 2, maxWeeks: 6, provisional: true },

  /** 月額の解約（何か月前に通知すれば解約できるか） */
  cancellation: { noticeMonths: 1, provisional: true },

  /** 取引条件ページ（特定商取引法に基づく表記に相当）の記載内容。弁護士確認前は true */
  terms: { provisional: true },
} as const;

export const formatYen = (n: number): string => n.toLocaleString("ja-JP");

export const periodText = `${offer.period.minWeeks}〜${offer.period.maxWeeks}週間`;

/* ===== 円単位・月額3段階の価格（shift / deadline / billing） ===== */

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
  plans: YenPlan[];
  /** 月額（全プラン共通・税別）。3段階 */
  tiers: YenTier[];
  monthlyIncludes: string;
  /** 月額に含まれないもの（billing のみ） */
  monthlyExcludes?: string;
  extra: string;
  /** 最低利用期間なし（billing のみ） */
  minimumTerm?: { provisional: boolean };
  /** 初期費用は役務の提供後は返金しない（billing のみ） */
  refund?: { provisional: boolean };
};

/** billing（月謝・継続請求の管理）。生徒・契約の件数で3段階。料金表は本文案のまま */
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
  extra: offer.extra,
  minimumTerm: { provisional: true },
  refund: { provisional: true },
};

/** shift（シフト作成支援）。スタッフ数で3段階。料金表は本文案のまま */
export const shiftOffer: YenOffer = {
  plans: [
    {
      id: "light",
      name: "ライト",
      priceYen: 98000,
      provisional: true,
      includes: ["勤務区分・スタッフ・希望休の設定", "シフト表の作成・共有", "基本のルール違反チェック（AIなし）"],
    },
    {
      id: "standard",
      name: "スタンダード",
      priceYen: 198000,
      provisional: true,
      includes: ["資格要件・連勤／休憩・必要人数などのルール設定と違反チェックの作り込み", "通知"],
    },
    {
      id: "premium",
      name: "プレミアム",
      priceYen: 298000,
      provisional: true,
      includes: ["複雑なルール向けのAIシフト案作成の導入", "業務に合わせた画面・ルール追加", "運用開始の伴走"],
    },
  ],
  tiers: [
    { label: "〜20名", yen: 3000, provisional: true },
    { label: "21〜60名", yen: 6000, provisional: true },
    { label: "61名〜", yen: 9000, provisional: true },
  ],
  monthlyIncludes: "サーバー・保守・軽微な修正",
  extra: offer.extra,
};

/** deadline（許認可・資格の期限管理）。管理する許可・資格の件数で3段階。料金表は本文案のまま */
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
  extra: offer.extra,
};

const YEN_OFFERS: YenOffer[] = [shiftOffer, deadlineOffer, billingOffer];

function yenOfferHasProvisional(o: YenOffer): boolean {
  return (
    o.plans.some((p) => p.provisional) ||
    o.tiers.some((t) => t.provisional) ||
    o.minimumTerm?.provisional === true ||
    o.refund?.provisional === true
  );
}

/** 未確定（provisional）の項目が残っているか（共通の期間・解約・取引条件と、shift / deadline / billing の価格・条件） */
export function hasProvisional(): boolean {
  return (
    offer.period.provisional ||
    offer.cancellation.provisional ||
    offer.terms.provisional ||
    YEN_OFFERS.some(yenOfferHasProvisional)
  );
}
