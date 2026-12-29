import { hasProvisional } from "./pricing";

/**
 * このLP（期限管理）の公開状態。ほかのLPの状態には影響されない。
 *
 * - off     : 公開の環境変数が "true" でない。ページ・取引条件ページ・フォームAPIは 404
 * - preview : 公開の設定で、未確定（provisional）の項目が残っている。Production 以外でのみ表示する。
 *             画面に「確認用」バナーと「仮」の印を出す
 * - public  : 公開の設定で、未確定の項目がない。通常表示
 *
 * 環境変数は LP_ENABLED_DEADLINE（このLPだけ）を優先し、なければ LP_ENABLED（期限管理・定期請求の2つをまとめて切り替える）を見る。
 * Kumeru は LP_ENABLED を見ない（LP_ENABLED_KUMERU で切り替える）。
 *
 * Production（VERCEL_ENV=production）で公開の設定なのに未確定の項目が残っている場合は、
 * 【仮】の価格が本番に出る事故を防ぐため、ここで throw してビルドを失敗させる。
 */
export type LpAccess = "off" | "preview" | "public";

export function getLpAccess(): LpAccess {
  if ((process.env.LP_ENABLED_DEADLINE ?? process.env.LP_ENABLED) !== "true") return "off";
  if (!hasProvisional()) return "public";
  if (process.env.VERCEL_ENV === "production") {
    throw new Error(
      "[lp:deadline] Production で公開の設定ですが、価格・期間・解約条件・取引条件に未確定（provisional: true）の項目が残っています。" +
        "app/service/products/deadline/_data/pricing.ts を確定してから公開してください。",
    );
  }
  return "preview";
}
