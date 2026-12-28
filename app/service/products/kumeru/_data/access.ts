import { hasProvisional } from "./pricing";

/**
 * このLP（Kumeru）の公開状態。ほかのLPの状態には影響されない。
 *
 * - off     : LP_ENABLED_KUMERU が "false"（公開を止めるとき）。ページ・取引条件ページ・フォームAPIは 404
 * - preview : 未確定（provisional）の項目が残っている。Production 以外でのみ表示する。
 *             画面に「確認用」バナーと「仮」の印を出す
 * - public  : 未確定の項目がない。通常表示
 *
 * 環境変数がなくても公開する（CEO 決定・2026-12-28）。LP_ENABLED は見ない。
 * 一時的に止めるときは LP_ENABLED_KUMERU=false にして再デプロイし、一覧（../../page.tsx）と app/sitemap.ts からも外す。
 *
 * Production（VERCEL_ENV=production）で公開の設定なのに未確定の項目が残っている場合は、
 * 【仮】の価格が本番に出る事故を防ぐため、ここで throw してビルドを失敗させる。
 */
export type LpAccess = "off" | "preview" | "public";

export function getLpAccess(): LpAccess {
  if (process.env.LP_ENABLED_KUMERU === "false") return "off";
  if (!hasProvisional()) return "public";
  if (process.env.VERCEL_ENV === "production") {
    throw new Error(
      "[lp:kumeru] Production で公開の設定ですが、価格・取引条件に未確定（provisional: true）の項目が残っています。" +
        "app/service/products/kumeru/_data/pricing.ts を確定してから公開してください。",
    );
  }
  return "preview";
}
