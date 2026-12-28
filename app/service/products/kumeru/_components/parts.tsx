import { content } from "../_data/content";
import { formatYen } from "../_data/pricing";
import type { LpCompareMark, LpComparison, LpReasonIcon } from "../_data/types";
import lp from "./lp.module.css";
import b from "./parts.module.css";
import { ProvisionalMark } from "./Provisional";
import { CtaRow, LpSectionHeading, Section } from "./sections";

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
          <circle cx="11" cy="9" r="2.5" fill="#fff" />
          <circle cx="21" cy="16" r="2.5" fill="#fff" />
          <circle cx="14" cy="23" r="2.5" fill="#fff" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <rect x="3" y="7" width="22" height="19" rx="3" />
          <path d="M3 13.5h22M3 19.8h22M10.3 7v19M17.7 7v19" />
          <path d="M24 3.2 30 13.5H18z" fill="#fff" />
          <path d="M24 7.2v2.6M24 11.9v.01" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="24" height="22" rx="3" />
          <path d="M4 12h24M10 3v6M22 3v6" />
          <rect x="18" y="17" width="6" height="6" rx="1" fill="#F28C28" stroke="#172231" strokeWidth="1.5" />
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

function CompareCell({ cell }: { cell: { mark: LpCompareMark; text: string } }) {
  return (
    <>
      <span className={b.compareMark} data-mark={cell.mark} data-lp-part="compare-mark" aria-hidden="true">
        {cell.mark}
      </span>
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
      <LpSectionHeading lead={copy.lead}>料金</LpSectionHeading>

      {/* 初期費用 */}
      <div className={`${b.priceSub} ${b.priceSubFirst}`}>
        <h3 className={b.priceSubTitle} id="lp-price-initial">
          {copy.initialHeading}
        </h3>
      </div>
      <div className={`${b.plan} ${b.planSingle}`} data-lp-part="plan" aria-labelledby="lp-price-initial">
        <div>
          <p className={b.priceAmount} data-lp-part="price-amount">
            <span className={b.priceYen} data-lp-part="price-unit">
              ¥
            </span>
            <span className={b.priceNum} data-lp-part="price-num">
              {formatYen(o.startingPrice.yen)}
            </span>
            <span className={b.priceFrom}>〜</span>
            <span className={b.priceTax}>（税別）</span>
            <ProvisionalMark show={showMarks && o.startingPrice.provisional} />
          </p>
          <p className={b.startingNote}>{copy.startingNote}</p>
        </div>
        <div>
          <p className={b.includesLabel} data-lp-part="plan-label">
            {copy.includesLabel}
          </p>
          <ul className={b.planList} role="list" data-lp-part="plan-list">
            {o.startingPrice.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 月額 */}
      <div className={b.priceSub}>
        <h3 className={b.priceSubTitle} id="lp-price-monthly">
          {copy.monthlyHeading}
        </h3>
      </div>
      <div className={b.monthlyGrid}>
        <div className={b.monthlyCol}>
          <div className={`${b.plan} ${b.monthlySingle}`} data-lp-part="plan" aria-labelledby="lp-price-monthly">
            <p className={b.priceAmount} data-lp-part="price-amount">
              <span className={b.priceYen} data-lp-part="price-unit">
                ¥
              </span>
              <span className={b.priceNum} data-lp-part="price-num">
                {formatYen(o.startingMonthly.yen)}
              </span>
              <span className={b.priceFrom}>〜</span>
              <span className={b.priceTax}>（税別）</span>
              <ProvisionalMark show={showMarks && o.startingMonthly.provisional} />
            </p>
            <p className={b.startingNote}>{copy.startingMonthlyNote}</p>
          </div>
        </div>
        <dl className={b.monthlyDl} data-lp-part="monthly">
          <div className={b.monthlyRow} data-boundary="inside">
            <dt>月額に含まれるもの</dt>
            <dd>{o.monthlyIncludes}</dd>
          </div>
        </dl>
      </div>

      <CtaRow position="pricing" />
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
