/**
 * 検証用LP（ベース+カスタマイズ）のURL設定。
 *
 * URL は /service/products/{slug}。slug は仮名なので、変更するときはこのファイルの LP_SLUGS だけを直す
 * （ページ・フォームAPI・OGP・取引条件ページ・計測は、すべてここから URL を作る）。
 */

export const LP_IDS = ["shift", "deadline", "billing"] as const;
export type LpId = (typeof LP_IDS)[number];

/** URL に使う slug（仮名）。LpId（内部キー）とは別にして、URL だけを後から変えられるようにしている */
export const LP_SLUGS: Record<LpId, string> = {
  // 内部キーは shift のまま（計測の variant lp:shift・フォームAPIの値を変えない）。URL だけプロダクト名に
  shift: "kumeru",
  deadline: "deadline",
  billing: "billing",
};

export const LP_BASE_PATH = "/service/products";

/** app/service/products 配下の既存ページ。slug がこれらと衝突すると、静的ページが優先されて LP が表示されなくなる */
const RESERVED_SLUGS = ["dinder", "duosub", "gentle-diary", "safepage"];

for (const id of LP_IDS) {
  const slug = LP_SLUGS[id];
  if (RESERVED_SLUGS.includes(slug)) {
    throw new Error(`[lp] slug "${slug}" は既存の自社プロダクトのURLと衝突します（app/service/products/_lp/config.ts）`);
  }
}
if (new Set(Object.values(LP_SLUGS)).size !== LP_IDS.length) {
  throw new Error("[lp] LP_SLUGS に重複があります（app/service/products/_lp/config.ts）");
}

export function lpPath(id: LpId): string {
  return `${LP_BASE_PATH}/${LP_SLUGS[id]}`;
}

export function lpTermsPath(id: LpId): string {
  return `${lpPath(id)}/terms`;
}

export function lpIdFromSlug(slug: string): LpId | null {
  return LP_IDS.find((id) => LP_SLUGS[id] === slug) ?? null;
}

export function isLpId(value: unknown): value is LpId {
  return typeof value === "string" && (LP_IDS as readonly string[]).includes(value);
}
