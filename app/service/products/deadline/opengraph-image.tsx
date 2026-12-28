import { notFound } from "next/navigation";
import { OG_ALT, OG_CONTENT_TYPE, OG_SIZE } from "../../../../lib/og/render";
import { getLpAccess } from "./_data/access";
import { content } from "./_data/content";
import { renderLpOgImage } from "./_og/render";

// 見出し・サブコピーは _data/content.ts の ogp、色と装飾は _og/render.tsx
export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  if (getLpAccess() === "off") notFound();
  return renderLpOgImage(content.ogp);
}
