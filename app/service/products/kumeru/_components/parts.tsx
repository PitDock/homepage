import { content } from "../_data/content";
import { formatYen } from "../_data/pricing";
import type { LpCompareMark, LpComparison, LpReasonIcon } from "../_data/types";
import lp from "./lp.module.css";
import b from "./parts.module.css";
import { ProvisionalMark } from "./Provisional";
import { LpSectionHeading, Section } from "./sections";

const iconProps = {
  width: 32,
  height: 32,
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  focusable: "false",
} as const;

export function ReasonIcon({ icon, size = 32 }: { icon: LpReasonIcon; size?: number }) {
  const props = { ...iconProps, width: size, height: size };
  switch (icon) {
    case "settings":
      return (
        <svg {...props}>
          <path d="M5 9h22M5 16h22M5 23h22" />
          <circle cx="11" cy="9" r="2.5" fill="var(--icon-knock)" />
          <circle cx="21" cy="16" r="2.5" fill="var(--icon-knock)" />
          <circle cx="14" cy="23" r="2.5" fill="var(--icon-knock)" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <rect x="3" y="7" width="22" height="19" rx="3" />
          <path d="M3 13.5h22M3 19.8h22M10.3 7v19M17.7 7v19" />
          <path d="M24 3.2 30 13.5H18z" fill="var(--icon-knock)" />
          <path d="M24 7.2v2.6M24 11.9v.01" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="24" height="22" rx="3" />
          <path d="M4 12h24M10 3v6M22 3v6" />
          <rect x="18" y="17" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "handover":
      return (
        <svg {...props}>
          <path d="M5 5h11l4 4v18H5z" />
          <path d="M16 5v4h4M9 15h7M9 20h5" />
          <path d="M21 18h8M26 15l3 3-3 3" />
        </svg>
      );
    case "sheet":
      return (
        <svg {...props}>
          <rect x="4" y="5" width="24" height="22" rx="3" />
          <path d="M4 11.5h24M4 19h24M12 5v22M20 5v22" />
        </svg>
      );
    case "blueprint":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="24" height="24" rx="3" />
          <path d="M4 11h24M12 11v17" />
          <path d="M16.5 17h7M16.5 22h5" />
        </svg>
      );
    case "link":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="11" height="11" rx="2.5" />
          <rect x="18" y="17" width="11" height="11" rx="2.5" />
          <path d="M18.5 9.5H21a2.5 2.5 0 0 1 2.5 2.5v1M13.5 22.5H11A2.5 2.5 0 0 1 8.5 20v-1" />
        </svg>
      );
  }
}

const MARK_LABEL: Record<LpCompareMark, string> = {
  "◎": "特に強い",
  "◯": "対応している",
  "△": "制約がある",
  "×": "対応していない",
};

/** 記号は太さをそろえるため、文字ではなく図形で描く */
const MARK_SHAPE: Record<LpCompareMark, React.ReactNode> = {
  "◎": (
    <>
      <circle cx="16" cy="16" r="13" />
      <circle cx="16" cy="16" r="6.5" />
    </>
  ),
  "◯": <circle cx="16" cy="16" r="12" />,
  "△": <path d="M16 5 28 26H4z" />,
  "×": <path d="M7 7l18 18M25 7 7 25" />,
};

function CompareCell({ cell }: { cell: { mark: LpCompareMark; text: string } }) {
  return (
    <>
      <svg className={b.compareMark} data-mark={cell.mark} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        {MARK_SHAPE[cell.mark]}
      </svg>
      <span className={b.srOnly}>{MARK_LABEL[cell.mark]}：</span>
      <span className={b.compareText}>{cell.text}</span>
    </>
  );
}

/**
 * 比較表。先頭の列（このサービス）を強調する。SP では表ごと横スクロール（項目の列は左に固定）。
 * 出典と時点の注記を必ず表の下に出す。
 */
export function ComparisonTable({ comparison }: { comparison: LpComparison }) {
  const [own, ...others] = comparison.columns;
  return (
    <Section part="comparison">
      <LpSectionHeading lead={comparison.lead}>{comparison.heading}</LpSectionHeading>
      <div className={b.compareScroll} role="region" aria-label={`${comparison.heading}（横にスクロールできます）`} tabIndex={0}>
        <table className={b.compare} data-lp-part="compare">
          <thead>
            <tr>
              <td className={b.compareCorner} />
              <th scope="col" className={b.compareOwnHead} data-lp-part="compare-own">
                {own}
              </th>
              {others.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => {
              const [ownCell, ...otherCells] = row.cells;
              return (
                <tr key={row.label}>
                  <th scope="row" className={b.compareLabel}>
                    {row.label}
                  </th>
                  <td className={b.compareOwn} data-lp-part="compare-own">
                    <CompareCell cell={ownCell} />
                  </td>
                  {otherCells.map((c, i) => (
                    <td key={`${row.label}-${i}`}>
                      <CompareCell cell={c} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className={`${lp.note} ${b.compareNote}`} data-lp-part="compare-note">
        {comparison.note}
      </p>
    </Section>
  );
}

/** 料金: 初期費用・月額とも「〜円から」の1つで出す */
export function PricingSection({ showMarks }: { showMarks: boolean }) {
  const { offer: o, copy } = content.pricing;

  return (
    <Section part="price">
      <LpSectionHeading>料金</LpSectionHeading>

      <div className={b.plans}>
        <section className={b.plan} aria-labelledby="lp-price-initial">
          <h3 className={b.planTitle} id="lp-price-initial">
            {copy.initialHeading}
          </h3>
          <p className={b.priceAmount}>
            <span className={b.priceYen}>¥</span>
            <span className={b.priceNum}>{formatYen(o.startingPrice.yen)}</span>
            <span className={b.priceFrom}>〜</span>
            <ProvisionalMark show={showMarks && o.startingPrice.provisional} />
          </p>
          <p className={b.startingNote}>{copy.startingNote}</p>
          <div className={b.includes}>
            <p className={b.includesLabel}>{copy.includesLabel}</p>
            <ul className={b.planList} role="list">
              {o.startingPrice.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className={b.plan} aria-labelledby="lp-price-monthly">
          <h3 className={b.planTitle} id="lp-price-monthly">
            {copy.monthlyHeading}
          </h3>
          <p className={b.priceAmount}>
            <span className={b.priceYen}>¥</span>
            <span className={b.priceNum}>{formatYen(o.startingMonthly.yen)}</span>
            <span className={b.priceFrom}>〜</span>
            <ProvisionalMark show={showMarks && o.startingMonthly.provisional} />
          </p>
          <p className={b.startingNote}>{copy.startingMonthlyNote}</p>
          <div className={b.includes}>
            <p className={b.includesLabel}>月額に含まれるもの</p>
            <p>{o.monthlyIncludes}</p>
          </div>
        </section>
      </div>

    </Section>
  );
}

/** 取引条件ページの料金の行 */
export function pricingRows(showMarks: boolean): { label: string; value: React.ReactNode }[] {
  const { offer: o, terms } = content.pricing;
  const mark = (provisional: boolean) => <ProvisionalMark show={showMarks && provisional} />;
  return [
    {
      label: "役務の内容",
      value: terms.service,
    },
    {
      label: "初期費用",
      value: (
        <>
          <span className={b.termsNum}>¥{formatYen(o.startingPrice.yen)}</span>〜（税別。要件に応じて、ご契約前にお見積りします）
          {mark(o.startingPrice.provisional)}
        </>
      ),
    },
    {
      label: "月額",
      value: (
        <>
          <span className={b.termsNum}>¥{formatYen(o.startingMonthly.yen)}</span>〜（税別。{terms.monthlyPrefix}ご契約前にお見積りします）
          {mark(o.startingMonthly.provisional)}
          。{o.monthlyIncludes}を含みます。
        </>
      ),
    },
  ];
}
