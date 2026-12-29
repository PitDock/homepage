import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "../../../../../lib/og/fonts";
import type { OgPageContent } from "../../../../../lib/og/pages";
import { OG_SIZE, validatePage } from "../../../../../lib/og/render";

/**
 * KumeruのLPのOGP画像（SNSなどで共有したときの画像）。LPのファーストビューと同じ、CG背景＋白いロゴ。
 * フォント（assets/fonts/og/）と、中央630×630で切り抜かれても欠けない配置は、サイトのほかのOGPと同じ。
 */

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

const COLORS = { bg: "#05121C", title: "#FFFFFF", sub: "#FFFFFF", domain: "#C9DBE3" } as const;

const LOGO_SRC = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public", "brand", "kumeru", "kumeru-logo-horizontal-white.svg"),
).toString("base64")}`;

/** LPのファーストビュー1枚目と同じCG（1200×630。中央を暗くして書き出したもの） */
const BACKGROUND_SRC = `data:image/jpeg;base64,${readFileSync(
  join(process.cwd(), "app", "service", "products", "kumeru", "_og", "background.jpg"),
).toString("base64")}`;

const LINE: CSSProperties = { display: "flex", justifyContent: "center", whiteSpace: "nowrap" };

const BODY_BLOCK: CSSProperties = {
  position: "absolute",
  left: 315,
  top: 250,
  width: 570,
  height: 230,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_SRC} width={1200} height={630} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_SRC} width={442} height={104} alt="" style={{ position: "absolute", left: 379, top: 118 }} />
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
                marginTop: 18,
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
            top: 520,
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
