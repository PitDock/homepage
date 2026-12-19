import type { CSSProperties } from "react";
import type { LpId } from "../config";
import billingTheme from "./theme-billing.module.css";
import deadlineTheme from "./theme-deadline.module.css";
import shiftTheme from "./theme-shift.module.css";

/**
 * ヒーローの図（仕様: design-spec.md §18.10・§19・§20・§23）。
 * すべて装飾の抽象図（aria-hidden）。実在しない製品の画面イメージ・氏名・日付・実データは描かない。
 * 画像ファイルは使わず、SVG・CSS・文字だけで描く。
 */

/* ===== shift: バラバラの条件 → 「自動で作成」 → きれいに組まれたシフト（ロゴの「組める」と同じ考え方） =====
 * 画面に見えないよう、曜日・行の見出し・氏名などのラベルは描かない。抽象的なイラストとして描く。
 * 動きは読み込み時に1回だけ（マスが順に収まる）＋矢印のゆっくりした回転。prefers-reduced-motion では止める。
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

function ShiftAutoVisual() {
  const t = shiftTheme;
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

/* ===== deadline: 工程表の3本の線。期限の前に鈴（お知らせ）、線の先に期限の四角。手続きは貴社で ===== */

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

function DeadlineTimelineVisual() {
  const t = deadlineTheme;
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

/* ===== billing: 材料 → お手伝いする範囲（実線）→ 集金は今の方法のまま（点線） ===== */

const BILLING_INPUTS = [
  { title: "生徒・契約" },
  { title: "請求ルール", sub: "日割り・振替・割引" },
  { title: "今月の開講回数" },
] as const;

/** 名簿の抽象。名前・金額の代わりの棒の幅（%）と、入金済みかどうか（形で区別する） */
const BILLING_ROSTER = [
  { w: 62, paid: true },
  { w: 48, paid: true },
  { w: 70, paid: false },
  { w: 54, paid: true },
  { w: 60, paid: true },
] as const;

function BillingArrow({ dashed }: { dashed?: boolean }) {
  const t = billingTheme;
  return (
    <span className={t.bfArrow}>
      <svg width="16" height="36" viewBox="0 0 16 36" fill="none" focusable="false">
        <path d="M8 2v28" stroke="#7D7465" strokeWidth="2" strokeDasharray={dashed ? "3 4" : undefined} />
        <path d="M3 25l5 6 5-6" stroke="#7D7465" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function BillingFlowVisual() {
  const t = billingTheme;
  return (
    <div className={t.bf} aria-hidden="true">
      <ul className={t.bfInputs}>
        {BILLING_INPUTS.map((input) => (
          <li key={input.title} className={t.bfInput}>
            <span className={t.bfDot} />
            <span className={t.bfInputTitle}>{input.title}</span>
            {"sub" in input && <span className={t.bfInputSub}>{input.sub}</span>}
          </li>
        ))}
      </ul>
      <BillingArrow />
      <div className={t.bfScope}>
        <span className={t.bfScopeTab}>お手伝いする範囲</span>
        <div className={t.bfCalc}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E6B52" strokeWidth="1.75" focusable="false">
            <rect x="4" y="3" width="16" height="18" rx="2.5" />
            <path d="M7.5 7h9" />
            {[8.5, 12, 15.5].flatMap((cx) =>
              [12, 16.5].map((cy) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r=".9" fill="#1E6B52" stroke="none" />),
            )}
          </svg>
          <span className={t.bfCalcLabel}>請求額を計算</span>
          <span className={t.bfCalcYen}>¥ ―</span>
        </div>
        <span className={t.bfChevron}>
          <svg width="12" height="8" viewBox="0 0 12 8" focusable="false">
            <path d="M1 1l5 5 5-5" stroke="#1E6B52" strokeWidth="2" fill="none" />
          </svg>
        </span>
        <div className={t.bfOutputs}>
          <span className={t.bfOut}>
            <svg width="40" height="28" viewBox="0 0 40 28" focusable="false">
              <rect x="1" y="1" width="38" height="26" rx="3" fill="#F6EBDA" stroke="#7A4E14" strokeWidth="1.5" />
              <path d="M2 2.5 20 15 38 2.5" fill="none" stroke="#7A4E14" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            請求書
          </span>
          <span className={t.bfOut}>
            <svg width="28" height="34" viewBox="0 0 28 34" focusable="false">
              <path d="M3 1h15l7 7v25H3z" fill="#FFFFFF" stroke="#7D7465" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M18 1v7h7" fill="none" stroke="#7D7465" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M8 15h12M8 20h12M8 25h8" stroke="#CFE3D9" strokeWidth="2" strokeLinecap="round" />
            </svg>
            振替データ・CSV
          </span>
        </div>
        <ul className={t.bfRoster}>
          {BILLING_ROSTER.map((row, i) => (
            <li key={i} className={t.bfRosterRow}>
              <span className={row.paid ? t.bfPaid : t.bfUnpaid} />
              <span className={t.bfName} style={{ flexBasis: `${row.w}%` }} />
              <span className={t.bfAmount} />
            </li>
          ))}
        </ul>
        <p className={t.bfLegend}>
          <span className={t.bfLegendItem}>
            <span className={t.bfPaid} />
            入金済み
          </span>
          <span className={t.bfLegendItem}>
            <span className={t.bfUnpaid} />
            未入金
          </span>
        </p>
      </div>
      <BillingArrow dashed />
      <div className={t.bfOutside}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#7D7465" strokeWidth="1.75" focusable="false">
          <ellipse cx="14" cy="8" rx="9" ry="3.5" />
          <path d="M5 8v6c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8" />
          <path d="M5 14v6c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-6" />
        </svg>
        <span>
          <span className={t.bfOutsideTitle}>集金：今の方法のまま</span>
          <span className={t.bfOutsideSub}>口座振替・現金など</span>
        </span>
      </div>
      <p className={t.bfNote}>集金・決済の代行は行いません</p>
    </div>
  );
}

export function HeroVisual({ id }: { id: LpId }) {
  switch (id) {
    case "shift":
      return <ShiftAutoVisual />;
    case "deadline":
      return <DeadlineTimelineVisual />;
    case "billing":
      return <BillingFlowVisual />;
  }
}
