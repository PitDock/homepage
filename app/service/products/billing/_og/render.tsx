import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "../../../../../lib/og/fonts";
import type { OgPageContent } from "../../../../../lib/og/pages";
import { OG_SIZE, validatePage } from "../../../../../lib/og/render";

/**
 * 定期請求のLPのOGP画像（SNSなどで共有したときの画像）。
 * フォント（assets/fonts/og/）と、中央630×630で切り抜かれても欠けない配置は、サイトのほかのOGPと同じ。
 */

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

const COLORS = { bg: "#FBF9F4", title: "#1E2A27", sub: "#1A5C46", domain: "#5B6661" } as const;

const LOGO_SRC = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public", "brand", "logo.svg"),
).toString("base64")}`;

const LINE: CSSProperties = { display: "flex", justifyContent: "center", whiteSpace: "nowrap" };

const BODY_BLOCK: CSSProperties = {
  position: "absolute",
  left: 315,
  top: 110,
  width: 570,
  height: 360,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

function svgSrc(svg: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** 月謝袋（左下） */
const BILLING_ENVELOPE = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="104" viewBox="0 0 150 104">' +
  '<rect x="2" y="2" width="146" height="100" rx="8" fill="#F6EBDA" stroke="#7A4E14" stroke-width="3"/>' +
  '<path d="M5 6 75 56 145 6" fill="none" stroke="#7A4E14" stroke-width="3" stroke-linejoin="round"/></svg>',
);

/** 実線の四角（お手伝いする範囲）と点線の四角（今の方法のまま）。左上 */
const BILLING_BOUNDARY = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none">' +
  '<rect x="7.5" y="7.5" width="64" height="64" rx="11" fill="#FFFFFF" stroke="#1E6B52" stroke-width="4"/>' +
  '<rect x="48.5" y="48.5" width="64" height="64" rx="11" stroke="#7D7465" stroke-width="3.5" stroke-dasharray="11 9"/></svg>',
);

function box(style: CSSProperties, key?: string): React.ReactElement {
  return <div key={key} style={{ position: "absolute", display: "flex", ...style }} />;
}

/** 装飾。中央630×630の外側に置く（切り抜かれても本文に干渉しない） */
function Decoration() {
  return (
    <>
      {/* 右上: 台帳の罫線と、締めの二重線 */}
      {[92, 128, 164, 200].map((top) => (
        <div key={top} style={{ position: "absolute", display: "flex", left: 950, top, width: 180, height: 2, background: "#E2DCCF" }} />
      ))}
      {box({ left: 950, top: 224, width: 180, height: 3, background: "#1E6B52" })}
      {box({ left: 950, top: 232, width: 180, height: 3, background: "#1E6B52" })}
      {/* 左上: 境界の記号 / 左下: 月謝袋 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BILLING_BOUNDARY} width={120} height={120} alt="" style={{ position: "absolute", left: 90, top: 90 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BILLING_ENVELOPE} width={150} height={104} alt="" style={{ position: "absolute", left: 80, top: 440 }} />
      {/* 下端: 濃い緑の帯 */}
      {box({ left: 0, top: 610, width: 1200, height: 20, background: "#173F33" })}
    </>
  );
}

export function renderLpOgImage(content: OgPageContent): ImageResponse {
  validatePage(content);
  assertGlyphsAvailable(
    [
      ...content.titleLines.map((line) => (typeof line === "string" ? line : line.map((seg) => seg.text).join(""))),
      ...(content.subLines ?? []),
      DOMAIN_LABEL,
    ],
    content.path,
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: COLORS.bg,
          fontFamily: FONT_MIXED,
        }}
      >
        <Decoration />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_SRC} width={240} height={38} alt="" style={{ position: "absolute", left: 480, top: 60 }} />
        <div style={BODY_BLOCK}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: content.titleSize,
              fontWeight: 700,
              lineHeight: 1.35,
              color: COLORS.title,
            }}
          >
            {content.titleLines.map((line) => {
              const text = typeof line === "string" ? line : line.map((seg) => seg.text).join("");
              return (
                <div key={text} style={LINE}>
                  {text}
                </div>
              );
            })}
          </div>
          {content.subLines && content.subLines.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 28,
                fontSize: 20,
                fontWeight: 700,
                lineHeight: 1.7,
                color: COLORS.sub,
              }}
            >
              {content.subLines.map((line) => (
                <div key={line} style={LINE}>
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            left: 315,
            top: 478,
            width: 570,
            display: "flex",
            justifyContent: "center",
            fontFamily: FONT_LATIN,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.domain,
          }}
        >
          {DOMAIN_LABEL}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: OG_FONTS.map((font) => ({ ...font })),
    },
  );
}
