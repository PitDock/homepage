import theme from "./theme.module.css";

/*
 * ヒーローの図。装飾の抽象図（aria-hidden）で、実在しない製品の画面イメージ・氏名・日付・実データは描かない。
 * 画像ファイルは使わず、SVG・CSS・文字だけで描く。
 */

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
  const t = theme;
  return (
    <span className={t.bfArrow}>
      <svg width="16" height="36" viewBox="0 0 16 36" fill="none" focusable="false">
        <path d="M8 2v28" stroke="#7D7465" strokeWidth="2" strokeDasharray={dashed ? "3 4" : undefined} />
        <path d="M3 25l5 6 5-6" stroke="#7D7465" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function HeroVisual() {
  const t = theme;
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
