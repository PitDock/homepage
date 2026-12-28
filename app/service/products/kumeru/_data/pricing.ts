/**
 * Kumeruの価格と、取引条件の確定状況。
 * すべて確定済み（CEO 決定・2026-12-28）。
 * 未確定に戻す項目は provisional を true にする。1つでも true があると「仮」の印が出て、Production では公開できない（./access.ts）。
 */

export const offer = {
  /** 取引条件ページ（特定商取引法に基づく表記に相当）の記載内容 */
  terms: { provisional: false },
} as const;

export const formatYen = (n: number): string => n.toLocaleString("ja-JP");

export type YenOffer = {
  /** 初期費用（円・税別）。「〜円から」の1つで出す */
  startingPrice: { yen: number; provisional: boolean; /** 初期費用に含まれる主な内容 */ includes: string[] };
  /** 月額（円・税別）。「〜円から」の1つで出す */
  startingMonthly: { yen: number; provisional: boolean };
  monthlyIncludes: string;
};

/** 初期費用は「48,000円から」、月額は「2,000円から」（規模に応じて見積もり） */
export const kumeruOffer: YenOffer = {
  startingPrice: {
    yen: 48000,
    provisional: false,
    includes: [
      "勤務ルールの洗い出し（要件整理）",
      "貴社の勤務ルールに合わせた設定",
    ],
  },
  startingMonthly: { yen: 2000, provisional: false },
  monthlyIncludes: "サーバー・保守・軽微な修正",
  // 他システムとの連携と範囲外の追加開発は、どちらにも含まない別途見積り（CEO 決定・2026-12-28。ページには載せない）
};

/** 未確定（provisional）の項目が残っているか */
export function hasProvisional(): boolean {
  return (
    offer.terms.provisional ||
    kumeruOffer.startingPrice.provisional ||
    kumeruOffer.startingMonthly.provisional
  );
}
