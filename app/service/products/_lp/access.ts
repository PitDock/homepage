import { LP_IDS, LP_SLUGS } from "./config";
import { hasProvisional } from "./data/offer";

/**
 * 検証用LPの公開状態。
 *
 * - off     : 環境変数 LP_ENABLED が "true" でない。ページ・OGP画像・取引条件ページはすべて 404（生成しない）
 * - preview : LP_ENABLED=true で、未確定（provisional）の項目が残っている。Production 以外でのみ表示する。
 *             画面に「確認用」バナーと「仮」の印を出す
 * - public  : LP_ENABLED=true で、未確定の項目がない。通常表示
 *
 * Production（VERCEL_ENV=production）で LP_ENABLED=true なのに未確定の項目が残っている場合は、
 * 【仮】の価格が本番に出る事故を防ぐため、ここで throw してビルドを失敗させる。
 * LP_ENABLED が未設定なら 404 になるだけなので、サイト全体のビルドは止まらない。
 */
export type LpAccess = "off" | "preview" | "public";

export function getLpAccess(): LpAccess {
  if (process.env.LP_ENABLED !== "true") return "off";
  if (!hasProvisional()) return "public";
  if (process.env.VERCEL_ENV === "production") {
    throw new Error(
      "[lp] Production で LP_ENABLED=true ですが、価格・期間・解約条件・取引条件に未確定（provisional: true）の項目が残っています。" +
        "app/service/products/_lp/data/offer.ts を確定してから公開してください。",
    );
  }
  return "preview";
}

/** [lp] ルートの generateStaticParams 用。off のときは空にして、dynamicParams=false と合わせて全URLを 404 にする */
export function lpStaticParams(): { lp: string }[] {
  if (getLpAccess() === "off") return [];
  return LP_IDS.map((id) => ({ lp: LP_SLUGS[id] }));
}
