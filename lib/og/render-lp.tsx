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

/** shift: 人のアイコン（最終確認は人）。左下 */
const SHIFT_HUMAN = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 32 32" fill="none">' +
    '<circle cx="16" cy="16" r="14.75" fill="#FFFFFF" stroke="#1F5E7A" stroke-width="1.5"/>' +
    '<circle cx="14" cy="12" r="4" stroke="#1F5E7A" stroke-width="2"/>' +
    '<path d="M7 24c1.2-4 4-6 7-6s5.8 2 7 6" stroke="#1F5E7A" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="24" cy="22" r="6" fill="#1F5E7A"/>' +
    '<path d="M21.3 22.2l1.8 1.8 3.4-3.6" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
);

/** shift: 右上の方眼（4行×5列）。a/b は勤務の塗り、. は空き（ルール違反の警告は図に載せない） */
const SHIFT_GRID = ["aa.ba", "b.aa.", "abbaa", ".a.bb"] as const;

/** shift: 方眼のシートに重ねるラベルの文字（装飾の文字もフォントのサブセットの検査に含める） */
const SHIFT_DRAFT_LABEL = "案";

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
    const cell = 28;
    const step = 38;
    return (
      <>
        {/* 右上: 方眼を載せる白いシート（AIが作る「案」）。方眼より先に描いて後ろに置く */}
        {box({ left: 925, top: 60, width: 220, height: 182, borderRadius: 16, background: "#FFFFFF", border: "2px solid #E4DCD0" })}
        {/* 右上: 方眼（4行×5列） */}
        {SHIFT_GRID.flatMap((row, r) =>
          Array.from(row).map((c, i) => (
            <div
              key={`${r}-${i}`}
              style={{
                position: "absolute",
                display: "flex",
                left: 945 + i * step,
                top: 80 + r * step,
                width: cell,
                height: cell,
                borderRadius: 7,
                background: c === "b" ? "#F6D3B8" : c === "." ? "#FFFFFF" : "#CFE2EA",
                // satori は undefined の値を解釈できないため、空きのマスだけに枠を付ける
                ...(c === "." ? { border: "2px solid #E4DCD0" } : {}),
              }}
            />
          )),
        )}
        {/* シートの右上の角に「案」のラベル（枠だけ。承認済みの判子に見せない） */}
        <div
          style={{
            position: "absolute",
            left: 1121,
            top: 42,
            width: 44,
            height: 44,
            borderRadius: 10,
            background: "#FFFFFF",
            border: "3px solid #1F5E7A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            fontWeight: 700,
            color: "#1B5570",
            fontFamily: FONT_MIXED,
          }}
        >
          {SHIFT_DRAFT_LABEL}
        </div>
        {/* 左上: ルールのチップ（文字なし） */}
        {box({ left: 80, top: 92, width: 150, height: 34, borderRadius: 17, background: "#FFFFFF", border: "3px solid #1F5E7A" })}
        {box({ left: 94, top: 103, width: 12, height: 12, borderRadius: 3, background: "#1F5E7A" })}
        {box({ left: 110, top: 140, width: 110, height: 34, borderRadius: 17, background: "#FFFFFF", border: "3px solid #1F5E7A" })}
        {box({ left: 124, top: 151, width: 12, height: 12, borderRadius: 3, background: "#1F5E7A" })}
        {/* 左下: 人のアイコン（最終確認は人） */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SHIFT_HUMAN} width={128} height={128} alt="" style={{ position: "absolute", left: 86, top: 448 }} />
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
      ...(theme === "shift" ? [SHIFT_DRAFT_LABEL] : []),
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
