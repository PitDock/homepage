import { notFound } from "next/navigation";
import { renderLpOgImage } from "../../../../lib/og/render-lp";
import { OG_ALT, OG_CONTENT_TYPE, OG_SIZE } from "../../../../lib/og/render";
import { lpStaticParams } from "../_lp/access";
import { lpIdFromSlug } from "../_lp/config";
import { LP_CONTENT } from "../_lp/data/common";

// 検証用LPごとの個別OGP。見出し・サブコピーは _lp/data/{shift,deadline,attendance}.ts の ogp、
// 色と装飾はLPのテーマに合わせる（lib/og/render-lp.tsx）
export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export function generateStaticParams() {
  return lpStaticParams();
}

export default async function Image({ params }: { params: Promise<{ lp: string }> }) {
  const id = lpIdFromSlug((await params).lp);
  if (!id) notFound();
  return renderLpOgImage(LP_CONTENT[id].ogp, id);
}
