import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { assertGlyphsAvailable, OG_FONTS } from "../../../../../lib/og/fonts";
import type { OgPageContent } from "../../../../../lib/og/pages";
import { OG_SIZE, validatePage } from "../../../../../lib/og/render";

/**
 * 期限管理のLPのOGP画像（SNSなどで共有したときの画像）。
 * フォント（assets/fonts/og/）と、中央630×630で切り抜かれても欠けない配置は、サイトのほかのOGPと同じ。
 */

const FONT_MIXED = "Space Grotesk, Zen Kaku Gothic New";
const FONT_LATIN = "Space Grotesk";
const DOMAIN_LABEL = "pit-dock.com";

const COLORS = { bg: "#F7F8FA", title: "#172231", sub: "#1B4775", domain: "#55637A" } as const;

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

/** カレンダー（左上） */
const DEADLINE_CALENDAR = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" fill="none">' +
  '<rect x="10" y="20" width="100" height="90" rx="12" fill="#FFFFFF" stroke="#1F4E85" stroke-width="5"/>' +
  '<path d="M10 46h100M36 8v24M84 8v24" stroke="#1F4E85" stroke-width="5" stroke-linecap="round"/>' +
  '<rect x="72" y="66" width="24" height="24" rx="4" fill="#F28C28" stroke="#172231" stroke-width="4"/></svg>',
);

/** 点線の枠と人（手続きは貴社で）。左下 */
const DEADLINE_HANDOFF = svgSrc(
  '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="100" viewBox="0 0 140 100" fill="none">' +
  '<rect x="3" y="3" width="134" height="94" rx="14" stroke="#6B7788" stroke-width="4" stroke-dasharray="12 9"/>' +
  '<circle cx="70" cy="38" r="13" stroke="#34445A" stroke-width="5"/>' +
  '<path d="M44 80c3-14 13-22 26-22s23 8 26 22" stroke="#34445A" stroke-width="5" stroke-linecap="round"/></svg>',
);

/** 工程表の3本（y・始点 x）と鈴の中心 x */
const DEADLINE_LINES = [
  { y: 436, x0: 950, bells: [1040, 1078] },
  { y: 486, x0: 990, bells: [1060, 1085] },
  { y: 536, x0: 1050, bells: [1082] },
] as const;

function box(style: CSSProperties, key?: string): React.ReactElement {
  return <div key={key} style={{ position: "absolute", display: "flex", ...style }} />;
}

/** 装飾。中央630×630の外側に置く（切り抜かれても本文に干渉しない） */
function Decoration() {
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
