import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "./fonts";
import type { OgPageContent } from "./pages";
import { OG_SIZE, validatePage } from "./render";

/**
 * 検証用LP（app/service/products/_lp）のOGP画像。LPごとに色と装飾をテーマに合わせる（design-spec.md §18.11）。
 * 文字の流し込み・フォント（assets/fonts/og/）・中央630×630で切り抜かれても欠けない配置は、既存のOGPと同じ。
 * テーマ専用のフォント（Zen Maru Gothic など）はOGP用のサブセットがないため使わず、色と装飾だけをテーマに合わせる。
 */

export type LpOgTheme = "shift" | "deadline" | "attendance";

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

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

/** 黄と黒のハザード帯（SVGのパターン。satori の gradient に頼らない） */
function stripesSrc(height: number): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}">` +
    '<defs><pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">' +
    '<rect width="14" height="28" fill="#17202A"/><rect x="14" width="14" height="28" fill="#FFC400"/></pattern></defs>' +
    `<rect width="1200" height="${height}" fill="url(#p)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const THEMES = {
  shift: { bg: "#FFF9F1", title: "#2A2033", sub: "#4C3394", domain: "#6B5F73" },
  deadline: { bg: "#F5F6F7", title: "#17202A", sub: "#364250", domain: "#55616F" },
  attendance: { bg: "#FFFFFF", title: "#111111", sub: "#333333", domain: "#5C5C5C" },
} as const;

function box(style: CSSProperties): React.ReactElement {
  return <div style={{ position: "absolute", display: "flex", ...style }} />;
}

/** テーマごとの装飾。中央630×630の外側に置く（切り抜かれても本文に干渉しない） */
function Decoration({ theme }: { theme: LpOgTheme }) {
  if (theme === "shift") {
    return (
      <>
        {/* 右上: 勤務区分の色の丸いバー */}
        {box({ left: 960, top: 70, width: 150, height: 34, borderRadius: 17, background: "#F5B83D" })}
        {box({ left: 1010, top: 118, width: 150, height: 34, borderRadius: 17, background: "#6DB3F2" })}
        {box({ left: 930, top: 166, width: 150, height: 34, borderRadius: 17, background: "#34407A" })}
        {box({ left: 60, top: 470, width: 120, height: 34, borderRadius: 17, background: "#E9DCCB" })}
        {/* 下端: 濃いグレープの帯 */}
        {box({ left: 0, top: 606, width: 1200, height: 24, background: "#3E2A7E" })}
      </>
    );
  }
  if (theme === "deadline") {
    return (
      <>
        {/* 上端: ハザード帯 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={stripesSrc(8)} width={1200} height={8} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
        {/* 左: 黄の縦帯 */}
        {box({ left: 0, top: 8, width: 12, height: 622, background: "#FFC400" })}
        {/* 右下: 3本の細い横線と黄の四角 */}
        {box({ left: 930, top: 470, width: 200, height: 2, background: "#6B7785" })}
        {box({ left: 930, top: 510, width: 200, height: 2, background: "#6B7785" })}
        {box({ left: 930, top: 550, width: 200, height: 2, background: "#6B7785" })}
        {box({ left: 1090, top: 462, width: 18, height: 18, background: "#FFC400", border: "2px solid #17202A" })}
      </>
    );
  }
  return (
    <>
      {/* 右下: 朱の打刻印（外周の輪） */}
      {box({
        left: 960,
        top: 400,
        width: 150,
        height: 150,
        borderRadius: 75,
        border: "4px solid #C73A12",
        transform: "rotate(-8deg)",
      })}
      {box({
        left: 972,
        top: 412,
        width: 126,
        height: 126,
        borderRadius: 63,
        border: "1.5px solid #C73A12",
        transform: "rotate(-8deg)",
      })}
      {/* 下端: 1px の黒線 */}
      {box({ left: 0, top: 629, width: 1200, height: 1, background: "#111111" })}
    </>
  );
}

export function renderLpOgImage(content: OgPageContent, theme: LpOgTheme): ImageResponse {
  validatePage(content);
  assertGlyphsAvailable(
    [
      ...content.titleLines.map((line) => (typeof line === "string" ? line : line.map((seg) => seg.text).join(""))),
      ...(content.subLines ?? []),
      DOMAIN_LABEL,
    ],
    content.path,
  );
  const c = THEMES[theme];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: c.bg,
          fontFamily: FONT_MIXED,
        }}
      >
        <Decoration theme={theme} />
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
              color: c.title,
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
                color: c.sub,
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
            color: c.domain,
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
