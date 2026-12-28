import type { CSSProperties } from "react";
import theme from "./theme.module.css";

/*
 * ヒーローの図。装飾の抽象図（aria-hidden）で、実在しない製品の画面イメージ・氏名・日付・実データは描かない。
 * 画像ファイルは使わず、SVG・CSS・文字だけで描く。
 * 動きは読み込み時に1回だけ＋矢印のゆっくりした回転。prefers-reduced-motion では止める。
 */

/** 上部に散らばるマス（x, y, 回転, 色）。色に意味はない */
const AF_PIECES = [
  { x: 20, y: 24, r: -14, c: "a" },
  { x: 414, y: 20, r: 14, c: "b" },
  { x: 24, y: 112, r: 10, c: "b" },
  { x: 424, y: 106, r: -10, c: "a" },
] as const;

/** 上部に散らばる条件のチップ（文字・x・y・幅・回転） */
const AF_CHIPS = [
  { text: "社員・アルバイト", x: 118, y: 18, w: 136, r: -4 },
  { text: "連勤・休憩", x: 276, y: 26, w: 100, r: 6 },
  { text: "スキル", x: 70, y: 68, w: 72, r: 7 },
  { text: "資格要件", x: 158, y: 92, w: 86, r: -5 },
  { text: "希望休", x: 262, y: 94, w: 72, r: -3 },
  { text: "繁忙期", x: 346, y: 70, w: 72, r: 5 },
] as const;

/** 下部の組み上がったシフト（4行×7列）。a/b は勤務の塗り、f は最後に収まるマス（あんず） */
const AF_TABLE = ["abaabab", "baabaab", "aabbaba", "babaabf"] as const;

const AF_CELL_W = 40;
const AF_CELL_H = 22;
const AF_GAP_X = 10;
const AF_GAP_Y = 9;
const AF_GRID_X = 70;
const AF_GRID_Y = 296;

export function HeroVisual() {
  const t = theme;
  let order = 0;
  return (
    <div className={t.af} aria-hidden="true">
      <svg className={t.afSvg} viewBox="0 0 480 450" focusable="false">
        {/* 上: バラバラの条件 */}
        {AF_PIECES.map((p, i) => (
          <g key={`p${i}`} className={t.afFloat} style={{ animationDelay: `${i * -0.7}s` } as CSSProperties}>
            <rect
              x={p.x}
              y={p.y}
              width={38}
              height={38}
              rx={9}
              transform={`rotate(${p.r} ${p.x + 19} ${p.y + 19})`}
              className={p.c === "a" ? t.afPieceA : t.afPieceB}
            />
          </g>
        ))}
        {AF_CHIPS.map((c, i) => (
          <g key={c.text} className={t.afFloat} style={{ animationDelay: `${-0.4 - i * 0.9}s` } as CSSProperties}>
            <g transform={`rotate(${c.r} ${c.x + c.w / 2} ${c.y + 15})`}>
              <rect x={c.x} y={c.y} width={c.w} height={30} rx={15} className={t.afChip} />
              <text x={c.x + c.w / 2} y={c.y + 20} textAnchor="middle" className={t.afChipText}>
                {c.text}
              </text>
            </g>
          </g>
        ))}

        {/* 中: 集まる点線と「自動で作成」 */}
        <path d="M120 140 Q 200 150 228 170 M360 140 Q 280 150 252 170" className={t.afDash} />
        <g className={t.afBadge}>
          <rect x={110} y={168} width={260} height={64} rx={32} className={t.afBadgeBg} />
          <g transform="translate(140 182) scale(1.5)">
            <g className={t.afSpin}>
              <path d="M5 12a7 7 0 0 1 12-4.9" />
              <path d="M17.5 3.5v4h-4" />
              <path d="M19 12a7 7 0 0 1-12 4.9" />
              <path d="M6.5 20.5v-4h4" />
            </g>
          </g>
          <text x={258} y={209} textAnchor="middle" className={t.afBadgeText}>
            自動で作成
          </text>
        </g>
        <path d="M240 240 V 268" className={t.afArrow} />
        <path d="M232 260 L240 270 L248 260" className={t.afArrow} />

        {/* 下: きれいに組まれたシフト */}
        <rect x={44} y={278} width={392} height={156} rx={20} className={t.afCard} />
        {AF_TABLE.flatMap((row, r) =>
          Array.from(row).map((c, i) => {
            const x = AF_GRID_X + i * (AF_CELL_W + AF_GAP_X);
            const y = AF_GRID_Y + r * (AF_CELL_H + AF_GAP_Y);
            const delay = 0.3 + order++ * 0.035;
            return (
              <rect
                key={`${r}-${i}`}
                x={x}
                y={y}
                width={AF_CELL_W}
                height={AF_CELL_H}
                rx={6}
                className={`${t.afCell} ${c === "a" ? t.afFillA : c === "b" ? t.afFillB : t.afFit}`}
                style={{ animationDelay: `${c === "f" ? delay + 0.35 : delay}s` } as CSSProperties}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
}
