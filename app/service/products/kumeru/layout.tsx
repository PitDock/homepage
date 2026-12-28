import type { Metadata } from "next";
import { createPageMetadata } from "../../../../lib/seo/metadata";
import { SITE_NAME } from "../../../../lib/seo/site";
import { getLpAccess } from "./_data/access";
import { LP_PATH } from "./_data/config";
import { content } from "./_data/content";

/** KumeruのLP。公開の設定は _data/access.ts（公開していない環境では 404） */
export function generateMetadata(): Metadata {
  if (getLpAccess() === "off") return {};
  const { meta, brand } = content;
  // 広告・SNS・DM経由の流入専用なので noindex。robots.txt では Disallow しない（noindex が読まれなくなるため）
  const base = createPageMetadata({
    // 親（/service/products）の layout が title を文字列で持つため、ルートの template が効かない。社名はここで付ける
    title: `${meta.title} | ${SITE_NAME}`,
    absoluteTitle: true,
    description: meta.description,
    path: LP_PATH,
    noIndex: true,
  });
  // サイト共通の代わりに、Kumeru の favicon を使う
  return {
    ...base,
    icons: {
      icon: [
        { url: brand.icons.svg, type: "image/svg+xml" },
        { url: brand.icons.png32, sizes: "32x32", type: "image/png" },
      ],
      shortcut: brand.icons.png32,
      apple: { url: brand.icons.apple, sizes: "180x180", type: "image/png" },
    },
  };
}

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return children;
}
