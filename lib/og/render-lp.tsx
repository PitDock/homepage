import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "./fonts";
import type { OgPageContent } from "./pages";
import { OG_SIZE, validatePage } from "./render";

/**
 * 検証用LP（app/service/products/_lp）のOGP画像。LPごとに色と装飾をテーマに合わせる（design-spec.md §18.11・§19.4・§20・§21）。
 * 文字の流し込み・フォント（assets/fonts/og/）・中央630×630で切り抜かれても欠けない配置は、既存のOGPと同じ。
 * テーマ専用のフォント（Zen Maru Gothic など）はOGP用のサブセットがないため使わず、色と装飾だけをテーマに合わせる。
 */

export type LpOgTheme = "shift" | "deadline" | "billing";

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

const LOGO_SRC = `data:image/svg+xml;base64,${readFileSync(
  join(process.cwd(), "public", "brand", "logo.svg"),
).toString("base64")}`;

/** shift はプロダクト（Kumeru）のロゴを上部に出す。ほかのLPは PitDock のロゴ */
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

const THEMES = {
  shift: { bg: "#FBF8F3", title: "#1F2A33", sub: "#1B5570", domain: "#59656F" },
  deadline: { bg: "#F7F8FA", title: "#172231", sub: "#1B4775", domain: "#55637A" },
  billing: { bg: "#FBF9F4", title: "#1E2A27", sub: "#1A5C46", domain: "#5B6661" },
} as const;

function svgSrc(svg: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** billing: 月謝袋（左下） */
const BILLING_ENVELOPE = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="104" viewBox="0 0 150 104">' +
    '<rect x="2" y="2" width="146" height="100" rx="8" fill="#F6EBDA" stroke="#7A4E14" stroke-width="3"/>' +
    '<path d="M5 6 75 56 145 6" fill="none" stroke="#7A4E14" stroke-width="3" stroke-linejoin="round"/></svg>',
);

/** billing: 実線の四角（お手伝いする範囲）と点線の四角（今の方法のまま）。左上 */
const BILLING_BOUNDARY = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none">' +
    '<rect x="7.5" y="7.5" width="64" height="64" rx="11" fill="#FFFFFF" stroke="#1E6B52" stroke-width="4"/>' +
    '<rect x="48.5" y="48.5" width="64" height="64" rx="11" stroke="#7D7465" stroke-width="3.5" stroke-dasharray="11 9"/></svg>',
);

/** shift: 左＝バラバラの条件（散らばったマスと文字なしのチップ）。LPのヒーローのイラストと同じ考え方 */
const SHIFT_SCATTER = svgSrc(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='340' viewBox='0 0 240 340'><rect x='12' y='18' width='44' height='44' rx='10' fill='#B9D4DF' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(-14 34 40)'/><rect x='176' y='4' width='44' height='44' rx='10' fill='#F2B48A' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(12 198 26)'/><rect x='18' y='262' width='44' height='44' rx='10' fill='#F2B48A' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(10 40 284)'/><rect x='180' y='276' width='44' height='44' rx='10' fill='#B9D4DF' stroke='rgba(31,94,122,0.35)' stroke-width='2' transform='rotate(-10 202 298)'/><g transform='rotate(-6 114.0 110)'><rect x='44' y='92' width='140' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='58' y='104' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='78' y='107' width='84' height='6' rx='3' fill='#CFE2EA'/></g><g transform='rotate(5 138.0 170)'><rect x='76' y='152' width='124' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='90' y='164' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='110' y='167' width='68' height='6' rx='3' fill='#CFE2EA'/></g><g transform='rotate(-3 105.0 226)'><rect x='30' y='208' width='150' height='36' rx='18' fill='#FFFFFF' stroke='#1F5E7A' stroke-width='3'/><rect x='44' y='220' width='12' height='12' rx='3' fill='#1F5E7A'/><rect x='64' y='223' width='94' height='6' rx='3' fill='#CFE2EA'/></g></svg>",
);

/** shift: 右＝「自動」の印（回る矢印）→ 組み上がったシフト（最後にあんずのマスが収まる） */
const SHIFT_AUTO = svgSrc(
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='340' viewBox='0 0 240 340'><circle cx='120' cy='44' r='42' fill='#1F5E7A'/><g transform='translate(93.6 17.6) scale(2.2)' fill='none' stroke='#FFFFFF' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12a7 7 0 0 1 12-4.9'/><path d='M17.5 3.5v4h-4'/><path d='M19 12a7 7 0 0 1-12 4.9'/><path d='M6.5 20.5v-4h4'/></g><path d='M120 96v30M111 117l9 11 9-11' fill='none' stroke='#1F5E7A' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'/><rect x='4' y='140' width='232' height='182' rx='18' fill='#FFFFFF' stroke='#E4DCD0' stroke-width='2'/><rect x='17' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='60' y='162' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='103' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='146' y='162' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='189' y='162' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='17' y='198' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='60' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='146' y='198' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='189' y='198' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='17' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='60' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='234' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='146' y='234' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='189' y='234' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='17' y='270' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='60' y='270' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='103' y='270' width='34' height='26' rx='6' fill='#F6D3B8'/><rect x='146' y='270' width='34' height='26' rx='6' fill='#CFE2EA'/><rect x='189' y='270' width='34' height='26' rx='6' fill='#F2B48A' stroke='#1F5E7A' stroke-width='3'/></svg>",
);

/** deadline: カレンダー（左上） */
const DEADLINE_CALENDAR = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none">' +
    '<rect x="10" y="20" width="100" height="90" rx="12" fill="#FFFFFF" stroke="#1F4E85" stroke-width="5"/>' +
    '<path d="M10 46h100M36 8v24M84 8v24" stroke="#1F4E85" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="72" y="66" width="24" height="24" rx="4" fill="#F28C28" stroke="#172231" stroke-width="4"/></svg>',
);

/** deadline: 点線の枠と人（手続きは貴社で）。左下 */
const DEADLINE_HANDOFF = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="100" viewBox="0 0 140 100" fill="none">' +
    '<rect x="3" y="3" width="134" height="94" rx="14" stroke="#6B7788" stroke-width="4" stroke-dasharray="12 9"/>' +
    '<circle cx="70" cy="38" r="13" stroke="#34445A" stroke-width="5"/>' +
    '<path d="M44 80c3-14 13-22 26-22s23 8 26 22" stroke="#34445A" stroke-width="5" stroke-linecap="round"/></svg>',
);

/** deadline: 工程表の3本（y・始点 x）と鈴の中心 x */
const DEADLINE_LINES = [
  { y: 436, x0: 950, bells: [1040, 1078] },
  { y: 486, x0: 990, bells: [1060, 1085] },
  { y: 536, x0: 1050, bells: [1082] },
] as const;

function box(style: CSSProperties, key?: string): React.ReactElement {
  return <div key={key} style={{ position: "absolute", display: "flex", ...style }} />;
}

/** テーマごとの装飾。中央630×630の外側に置く（切り抜かれても本文に干渉しない） */
function Decoration({ theme }: { theme: LpOgTheme }) {
  if (theme === "shift") {
    return (
      <>
        {/* 左: バラバラの条件 / 右: 自動で作成 → 組み上がったシフト（LPのヒーローのイラストに合わせる） */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SHIFT_SCATTER} width={240} height={340} alt="" style={{ position: "absolute", left: 36, top: 140 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SHIFT_AUTO} width={240} height={340} alt="" style={{ position: "absolute", left: 924, top: 140 }} />
        {/* 下端: 濃い青緑の帯 */}
        {box({ left: 0, top: 610, width: 1200, height: 20, background: "#17465B" })}
      </>
    );
  }
  if (theme === "deadline") {
    return (
      <>
        {/* 右上: 見出しの印（線の先の四角） */}
        {box({ left: 950, top: 118, width: 150, height: 4, background: "#1F4E85" })}
        {box({ left: 1104, top: 110, width: 20, height: 20, background: "#F28C28", border: "3px solid #172231", borderRadius: 3 })}
        {/* 右下: 工程表の3本（始点の円・鈴の代わりの円・期限の四角） */}
        {DEADLINE_LINES.map((l) => (
          <div key={l.y} style={{ position: "absolute", display: "flex", left: l.x0, top: l.y - 1, width: 1110 - l.x0, height: 2, background: "#6B7788" }} />
        ))}
        {DEADLINE_LINES.map((l) =>
          box({ left: l.x0 - 6, top: l.y - 6, width: 12, height: 12, borderRadius: 6, background: "#FFFFFF", border: "3px solid #6B7788" }, `s${l.y}`),
        )}
        {DEADLINE_LINES.flatMap((l) =>
          l.bells.map((x) =>
            box({ left: x - 10, top: l.y - 10, width: 20, height: 20, borderRadius: 10, background: "#FFFFFF", border: "3px solid #1F4E85" }, `b${l.y}-${x}`),
          ),
        )}
        {DEADLINE_LINES.map((l) =>
          box({ left: 1118 - 12, top: l.y - 12, width: 24, height: 24, borderRadius: 4, background: "#F28C28", border: "3px solid #172231" }, `d${l.y}`),
        )}
        {/* 左上: カレンダー / 左下: 点線の枠と人（手続きは貴社で） */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DEADLINE_CALENDAR} width={120} height={120} alt="" style={{ position: "absolute", left: 90, top: 90 }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DEADLINE_HANDOFF} width={140} height={100} alt="" style={{ position: "absolute", left: 80, top: 450 }} />
        {/* 下端: 紺の帯 */}
        {box({ left: 0, top: 610, width: 1200, height: 20, background: "#14263D" })}
      </>
    );
  }
  // billing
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
        {theme === "shift" ? (
          <img src={KUMERU_LOGO_SRC} width={238} height={56} alt="" style={{ position: "absolute", left: 481, top: 50 }} />
        ) : (
          <img src={LOGO_SRC} width={240} height={38} alt="" style={{ position: "absolute", left: 480, top: 60 }} />
        )}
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
