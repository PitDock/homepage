import type { CSSProperties } from "react";
import theme from "./theme.module.css";

/*
 * ヒーローの図。装飾の抽象図（aria-hidden）で、実在しない製品の画面イメージ・氏名・日付・実データは描かない。
 * 画像ファイルは使わず、SVG・CSS・文字だけで描く。
 */

const TIMELINE_ROWS = [
  { label: "許可の更新", start: 0, bells: [56, 78] },
  { label: "決算変更届", start: 22, bells: [62, 82] },
  { label: "変更届", start: 58, bells: [80] },
] as const;

function Bell({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" focusable="false">
      <path
        d="M8 2.2a3.6 3.6 0 0 0-3.6 3.6v2.6L3 10.6h10l-1.4-2.2V5.8A3.6 3.6 0 0 0 8 2.2z"
        fill="#fff"
        stroke="#1F4E85"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M6.6 12.4a1.5 1.5 0 0 0 2.8 0" fill="none" stroke="#1F4E85" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function HeroVisual() {
  const t = theme;
  return (
    <div className={t.tl} aria-hidden="true">
      <div className={t.tlBoard}>
        <p className={t.tlHead}>
          <Bell size={16} />
          期限の前に、担当者へお知らせ
        </p>
        <div className={t.tlRows}>
          {TIMELINE_ROWS.map((row) => (
            <div key={row.label} className={t.tlRow}>
              <span className={t.tlLabel}>{row.label}</span>
              <span className={t.tlTrack} style={{ "--start": `${row.start}%` } as CSSProperties}>
                <span className={t.tlLine} />
                <span className={t.tlStart} />
                {row.bells.map((pos) => (
                  <span key={pos} className={t.tlBell} style={{ left: `${pos}%` }}>
                    <Bell size={14} />
                  </span>
                ))}
                <span className={t.tlDue} />
              </span>
            </div>
          ))}
        </div>
        <p className={t.tlLegend}>
          <span className={t.tlLegendItem}>
            <span className={`${t.tlBell} ${t.tlBellLegend}`}>
              <Bell size={12} />
            </span>
            お知らせ（例：3か月前・1か月前）
          </span>
          <span className={t.tlLegendItem}>
            <span className={`${t.tlDue} ${t.tlDueLegend}`} />
            期限
          </span>
        </p>
      </div>
      <p className={t.tlHandoff}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#55637A" strokeWidth="1.5" strokeLinecap="round" focusable="false">
          <circle cx="10" cy="7" r="3.2" />
          <path d="M3.8 17.5c.6-3.3 3.1-5.4 6.2-5.4s5.6 2.1 6.2 5.4" />
        </svg>
        手続きは貴社で
      </p>
    </div>
  );
}
