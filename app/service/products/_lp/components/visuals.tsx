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

/* ===== shift: ①貴社のルールを設定 → ②シフトを自動作成（2ステップのみ。違反チェック・人の確認は本文と注意事項で扱う） ===== */

/** 行（A〜D）× 曜日（月〜日）。a/b は勤務の塗り（色に意味はない）、. は空き */
const SHIFT_TABLE = ["aa.ba..", "b.aa.b.", "abb.aa.", ".a.bba."] as const;
const WEEKDAYS = ["月", "火", "水", "木", "金", "土", "日"] as const;
const SHIFT_RULES = ["勤務区分", "資格要件", "連勤・休憩", "必要人数"] as const;

function StepHead({ n, children }: { n: number; children: React.ReactNode }) {
  const t = shiftTheme;
  return (
    <p className={t.spStep}>
      <span className={t.spNum}>{n}</span>
      {children}
    </p>
  );
}

/** 流れは点線（矢じりなし）でつなぐ。「完成」「最適」を連想させる印は使わない */
function ShiftPlanVisual() {
  const t = shiftTheme;
  return (
    <div className={t.sp} aria-hidden="true">
      <StepHead n={1}>貴社のルールを設定</StepHead>
      <ul className={t.spRules}>
        {SHIFT_RULES.map((rule) => (
          <li key={rule} className={t.spRule}>
            {rule}
          </li>
        ))}
      </ul>
      <span className={t.spLink} />
      <StepHead n={2}>シフトを自動作成</StepHead>
      <div className={t.spCard}>
        <div className={t.spGrid}>
          <span />
          {WEEKDAYS.map((d) => (
            <span key={d} className={t.spDay}>
              {d}
            </span>
          ))}
          {SHIFT_TABLE.map((row, r) => [
            <span key={`h${r}`} className={t.spRowHead}>
              {"ABCD"[r]}
            </span>,
            ...Array.from(row).map((cell, c) => <span key={`${r}-${c}`} className={t.spCell} data-cell={cell} />),
          ])}
        </div>
      </div>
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
      return <ShiftPlanVisual />;
    case "deadline":
      return <DeadlineTimelineVisual />;
    case "billing":
      return <BillingFlowVisual />;
  }
}
