import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "../../../../../lib/og/fonts";
import type { OgPageContent } from "../../../../../lib/og/pages";
import { OG_SIZE, validatePage } from "../../../../../lib/og/render";

/**
 * KumeruのLPのOGP画像（SNSなどで共有したときの画像）。
 * フォント（assets/fonts/og/）と、中央630×630で切り抜かれても欠けない配置は、サイトのほかのOGPと同じ。
 */

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

const COLORS = { bg: "#FBF8F3", title: "#1F2A33", sub: "#1B5570", domain: "#59656F" } as const;

/** 上部に出す Kumeru のロゴ */
const KUMERU_LOGO_SRC = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public", "brand", "kumeru", "kumeru-logo-horizontal.svg"),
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

/** 左＝バラバラの条件（散らばったマスと文字なしのチップ）。LPのヒーローのイラストと同じ考え方 */
const KUMERU_SCATTER = svgSrc(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='340' viewBox='0 0 240 340'><rect x='12' y='18' width='44' height='44' rx='10' fill='#B9D4DF' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(-14 34 40)'/><rect x='176' y='4' width='44' height='44' rx='10' fill='#F2B48A' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(12 198 26)'/><rect x='18' y='262' width='44' height='44' rx='10' fill='#F2B48A' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(10 40 284)'/><rect x='180' y='276' width='44' height='44' rx='10' fill='#B9D4DF' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(-10 202 298)'/><g transform='rotate(-6 114.0 110)'><rect x='44' y='92' width='140' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='58' y='104' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='78' y='107' width='84' height='6' rx='3' fill='#CFE2EA'/></g><g transform='rotate(5 138.0 170)'><rect x='76' y='152' width='124' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='90' y='164' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='110' y='167' width='68' height='6' rx='3' fill='#CFE2EA'/></g><g transform='rotate(-3 105.0 226)'><rect x='30' y='208' width='150' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='44' y='220' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='64' y='223' width='94' height='6' rx='3' fill='#CFE2EA'/></g></svg>",
);

/** 右＝「自動」の印（回る矢印）→ 組み上がったシフト（最後にあんずのマスが収まる） */
const KUMERU_AUTO = svgSrc(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='340' viewBox='0 0 240 340'><circle cx='120' cy='44' r='42' fill='#1F5E7A'/><g transform='translate(93.6 17.6) scale(2.2)' fill='none' stroke='#FFFFFF' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12a7 7 0 0 1 12-4.9'/><path d='M17.5 3.5v4h-4'/><path d='M19 12a7 7 0 0 1-12 4.9'/><path d='M6.5 20.5v-4h4'/></g><path d='M120 96v30M111 117l9 11 9-11' fill='none' stroke='#1F5E7A' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/><rect x='4' y='140' width='232' height='182' rx='18' fill='#FFFFFF' stroke='#E4DCD0' stroke-width='2'/><rect x='17' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='60' y='162' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='103' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='146' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='189' y='162' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='17' y='198' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='60' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='146' y='198' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='189' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='17' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='60' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='234' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='146' y='234' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='189' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='17' y='270' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='60' y='270' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='270' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='146' y='270' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='189' y='270' width='34' height='26' rx='6' fill='#F2B48A' stroke='#1F5E7A' stroke-width='3'/></svg>",
);

function box(style: CSSProperties, key?: string): React.ReactElement {
  return <div key={key} style={{ position: "absolute", display: "flex", ...style }} />;
}

/** 装飾。中央630×630の外側に置く（切り抜かれても本文に干渉しない） */
function Decoration() {
  return (
    <>
      {/* 左: バラバラの条件 / 右: 自動で作成 → 組み上がったシフト（LPのヒーローのイラストに合わせる） */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={KUMERU_SCATTER} width={240} height={340} alt="" style={{ position: "absolute", left: 36, top: 140 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={KUMERU_AUTO} width={240} height={340} alt="" style={{ position: "absolute", left: 924, top: 140 }} />
      {/* 下端: 濃い青緑の帯 */}
      {box({ left: 0, top: 610, width: 1200, height: 20, background: "#17465B" })}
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
        <img src={KUMERU_LOGO_SRC} width={238} height={56} alt="" style={{ position: "absolute", left: 481, top: 50 }} />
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
