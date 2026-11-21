import type { Metadata } from "next";
import { createPageMetadata } from "../../../../lib/seo/metadata";
import { SITE_NAME } from "../../../../lib/seo/site";
import { lpStaticParams } from "../_lp/access";
import { lpIdFromSlug, lpPath } from "../_lp/config";
import { LP_CONTENT } from "../_lp/data/common";

/**
 * 検証用LP（ベース+カスタマイズ）の共通レイアウト。ページの実体は app/service/products/_lp/。
 * LP_ENABLED が "true" でない環境では、generateStaticParams が空になり、すべてのURLが 404 になる。
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return lpStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ lp: string }> }): Promise<Metadata> {
  const id = lpIdFromSlug((await params).lp);
  if (!id) return {};
  const { meta } = LP_CONTENT[id];
  // 広告・SNS・DM経由の流入専用なので noindex。robots.txt では Disallow しない（noindex が読まれなくなるため）
  return createPageMetadata({
    // 親（/service/products）の layout が title を文字列で持つため、ルートの template が効かない。社名はここで付ける
    title: `${meta.title} | ${SITE_NAME}`,
    absoluteTitle: true,
    description: meta.description,
    path: lpPath(id),
    noIndex: true,
  });
}

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
