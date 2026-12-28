import { content } from "../_data/content";
import { formatYen } from "../_data/pricing";
import type { LpAiOption, LpBoundary, LpContent, LpReasonIcon, LpTarget, LpTargetRowIcon } from "../_data/types";
import lp from "./lp.module.css";
import b from "./parts.module.css";
import { withPlanNote } from "./parts-base";
import { ProvisionalMark } from "./Provisional";
import { CtaRow, LpSectionHeading, Section } from "./sections";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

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
    case "calendar":
      return (
        <svg {...props}>
          <rect x="4" y="6" width="24" height="22" rx="3" />
          <path d="M4 12h24M10 3v6M22 3v6" />
          <rect x="18" y="17" width="6" height="6" rx="1" fill="#F28C28" stroke="#172231" strokeWidth="1.5" />
        </svg>
      );
    case "person":
      return (
        <svg {...props}>
          <circle cx="16" cy="11" r="5" />
          <path d="M6.5 27c.8-5.2 4.6-8.5 9.5-8.5s8.7 3.3 9.5 8.5" />
          <path d="M25 4.5a2.6 2.6 0 0 0-2.6 2.6v1.8l-1 1.6h7.2l-1-1.6V7.1A2.6 2.6 0 0 0 25 4.5z" strokeWidth="1.5" />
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
  }
}

export function ReasonCards({ reasons }: { reasons: LpContent["reasons"] }) {
  return (
    <Section part="reasons">
      <LpSectionHeading lead={reasons.lead}>{reasons.heading}</LpSectionHeading>
      <ol className={b.reasonList} data-lp-part="reason-list">
        {reasons.items.map((item, i) => (
          <li key={item.title} className={b.reasonItem} data-lp-part="reason-item">
            <span className={b.reasonIcon} data-lp-part="reason-icon" aria-hidden="true">
              <ReasonIcon icon={item.icon} />
            </span>
            <div className={b.reasonBody}>
              <span className={b.reasonMark} data-lp-part="reason-mark" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <h3 className={b.reasonTitle}>{item.title}</h3>
              <p className={b.reasonText}>{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function BoundaryBox() {
  return <span className={b.boundaryBox} data-lp-part="boundary-icon" aria-hidden="true" />;
}

export function BoundarySection({ boundary }: { boundary: LpBoundary }) {
  return (
    <Section part="boundary">
      <LpSectionHeading lead={boundary.lead}>{boundary.heading}</LpSectionHeading>
      <div className={b.boundaryGrid} data-lp-part="boundary-grid">
        {(
          [
            ["can", boundary.can],
            ["cannot", boundary.cannot],
          ] as const
        ).map(([kind, col]) => (
          <div key={kind} className={b.boundaryCol} data-lp-part="boundary-col" data-kind={kind}>
            <h3 className={b.boundaryTitle}>
              <BoundaryBox />
              {col.title}
            </h3>
            <ul className={b.boundaryList} role="list">
              {col.items.map((item) => (
                <li key={item}>
                  <span className={b.boundaryMark} data-lp-part="boundary-mark" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={b.boundaryNote} data-lp-part="boundary-note">
        <span className={b.boundaryNoteIcon} data-lp-part="boundary-note-icon" aria-hidden="true" />
        <span>{boundary.note}</span>
      </p>
      <CtaRow position="solution" />
    </Section>
  );
}

const rowIconProps = { ...iconProps, width: 24, height: 24, viewBox: "0 0 24 24", strokeWidth: 1.75, "aria-hidden": true } as const;

function RowIcon({ icon }: { icon: LpTargetRowIcon }) {
  switch (icon) {
    case "renew":
      return (
        <svg {...rowIconProps}>
          <path d="M19.5 8.5A8 8 0 1 0 20 14" />
          <path d="M20 4v4.5h-4.5" />
        </svg>
      );
    case "report":
      return (
        <svg {...rowIconProps}>
          <path d="M5 3h10l4 4v14H5z" />
          <path d="M9 17v-3M12 17v-5M15 17v-2" />
        </svg>
      );
    case "change":
      return (
        <svg {...rowIconProps}>
          <path d="M5 3h9l4 4v6" />
          <path d="M5 3v18h7" />
          <path d="M14.5 20.5l5-5 1.5 1.5-5 5H14.5z" />
        </svg>
      );
  }
}

export function TargetSection({ target }: { target: LpTarget }) {
  const cut = target.heading.indexOf("：");
  const eyebrow = cut >= 0 ? target.heading.slice(0, cut + 1) : "";
  const rest = cut >= 0 ? target.heading.slice(cut + 1) : target.heading;
  const { table } = target;
  return (
    <Section part="target" alt>
      <div className={b.targetGrid} data-lp-part="target-grid">
        <div className={b.targetMain} data-lp-part="target-main">
          <LpSectionHeading>
            {eyebrow && (
              <span className={b.targetEyebrow} data-lp-part="target-eyebrow">
                {eyebrow}
              </span>
            )}
            {rest}
          </LpSectionHeading>
          <p className={b.targetBody} data-lp-part="target-body">
            {target.body}
          </p>
        </div>

        <div className={b.targetCard} data-lp-part="target-card">
          <table className={b.targetTable} data-lp-part="target-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">
                  {table.columns[0]}
                </th>
                <th scope="col" role="columnheader">
                  {table.columns[1]}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {table.rows.map((row) => (
                <tr key={row.label} role="row">
                  <th scope="row" role="rowheader" className={b.targetRowHead}>
                    <RowIcon icon={row.icon} />
                    <span>{row.label}</span>
                  </th>
                  <td role="cell" className={b.targetPeriodCell} data-label={table.columns[1]}>
                    <span className={b.targetDue} data-lp-part="due-mark" aria-hidden="true" />
                    <span className={b.targetPeriod}>{row.period}</span>
                    {row.detail && <span className={b.targetDetail}>{row.detail}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* 期限の数字と同じ枠に免責を置く（数字だけを「保証された期限」と読ませない） */}
          <p className={b.targetNote} data-lp-part="target-note">
            <span className={b.targetNoteIcon} aria-hidden="true" />
            <span>{table.note}</span>
          </p>
        </div>

        <p className={b.targetSecondary} data-lp-part="target-secondary">
          {target.secondary}
        </p>
      </div>
    </Section>
  );
}

export function AiOptionBox({ ai }: { ai: LpAiOption }) {
  return (
    <aside className={b.aiOption} data-lp-part="ai-option" aria-labelledby="lp-ai-option-title">
      <div className={b.aiHead} data-lp-part="ai-head">
        <h3 className={b.aiTitle} id="lp-ai-option-title">
          {ai.heading}
        </h3>
        <span className={b.aiTag} data-lp-part="ai-tag">
          {ai.tag}
        </span>
      </div>
      <p className={b.aiLead} data-lp-part="ai-lead">
        {ai.lead}
      </p>
      <ul className={b.aiItems} role="list" data-lp-part="ai-items">
        {ai.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ul className={b.aiTerms} role="list" data-lp-part="ai-terms">
        <li className={b.aiBoundary} data-lp-part="ai-boundary">
          {ai.boundary}
        </li>
        <li className={b.aiPrice} data-lp-part="ai-price">
          {ai.price}
        </li>
      </ul>
      <p className={b.aiClosing} data-lp-part="ai-closing">
        {ai.closing}
      </p>
    </aside>
  );
}

function TierBars({ level }: { level: number }) {
  return (
    <span className={b.tierBars} data-lp-part="tier-bars" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={b.tierBar} data-on={n <= level ? "true" : undefined} />
      ))}
    </span>
  );
}

/** 料金: 初期費用3プラン＋月額3段階。各プランは内容だけを出す（包含の印・おすすめは出さない） */
export function PricingSection({ showMarks }: { showMarks: boolean }) {
  const { offer: o, copy, conditions } = content.pricing;

  return (
    <Section part="price">
      <LpSectionHeading lead={copy.lead}>料金</LpSectionHeading>

      {/* 初期費用 */}
      <div className={`${b.priceSub} ${b.priceSubFirst}`}>
        <h3 className={b.priceSubTitle} id="lp-price-initial">
          {copy.initialHeading}
        </h3>
        <span className={b.priceSubAside}>{copy.initialAside}</span>
      </div>
      <div className={b.planHead} data-lp-part="plan-head" aria-hidden="true">
        {copy.planHead.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
      <ul className={b.planGrid} role="list" aria-labelledby="lp-price-initial" data-lp-part="plan-grid">
        {o.plans.map((plan) => (
          <li key={plan.id} className={b.plan} data-lp-part="plan">
            <h3 className={b.planName} data-lp-part="plan-title">
              {plan.name}
            </h3>
            <p className={b.priceAmount} data-lp-part="price-amount">
              <span className={b.priceYen} data-lp-part="price-unit">
                ¥
              </span>
              <span className={b.priceNum} data-lp-part="price-num">
                {formatYen(plan.priceYen)}
              </span>
              <span className={b.priceTax}>（税別）</span>
              <ProvisionalMark show={showMarks && plan.provisional} />
            </p>
            <hr className={b.planRule} data-lp-part="plan-rule" />
            <p className={b.includesLabel} data-lp-part="plan-label">
              {copy.includesLabel}
            </p>
            <ul className={b.planList} role="list" data-lp-part="plan-list">
              {plan.includes.map((item) => (
                <li key={item}>{withPlanNote(item)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* 月額 */}
      <div className={b.priceSub}>
        <h3 className={b.priceSubTitle} id="lp-price-monthly">
          {copy.monthlyHeading}
        </h3>
      </div>
      <div className={b.monthlyGrid}>
        <div className={b.monthlyCol}>
          <table className={b.tiers} data-lp-part="tiers" aria-labelledby="lp-price-monthly">
            <thead>
              <tr>
                <th scope="col">{copy.tierColLabel}</th>
                <th scope="col" className={b.tierAmountHead}>
                  {copy.tierColAmount}
                </th>
              </tr>
            </thead>
            <tbody>
              {o.tiers.map((tier, i) => (
                <tr key={tier.label}>
                  <th scope="row" className={b.tierLabel}>
                    <TierBars level={i + 1} />
                    {tier.label}
                  </th>
                  <td className={b.tierAmountCell}>
                    <span className={b.tierAmount} data-lp-part="tier-amount">
                      <span className={b.tierYen} data-lp-part="tier-unit">
                        ¥
                      </span>
                      <span className={b.tierNum} data-lp-part="tier-num">
                        {formatYen(tier.yen)}
                      </span>
                    </span>
                    <ProvisionalMark show={showMarks && tier.provisional} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={lp.note}>{copy.tierNote}</p>
        </div>
        <dl className={b.monthlyDl} data-lp-part="monthly">
          <div className={b.monthlyRow} data-boundary="inside">
            <dt>月額に含まれるもの</dt>
            <dd>{o.monthlyIncludes}</dd>
          </div>
          <div className={b.monthlyRow}>
            <dt>別料金になるもの</dt>
            <dd>{o.extra}</dd>
          </div>
        </dl>
      </div>

      {/* ご契約の条件 */}
      <div className={b.priceSub}>
        <h3 className={b.priceSubTitle}>{copy.conditionsHeading}</h3>
      </div>
      <ul className={b.conditions} role="list" data-lp-part="conditions">
        {conditions.map((c) => (
          <li key={c.text} data-kind={c.kind}>
            {c.text}
            <ProvisionalMark show={showMarks && c.provisional} />
          </li>
        ))}
      </ul>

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
      value: (
        <>
          {terms.service}
          <br />
          <strong className={b.termsStrong}>{terms.serviceStrong}</strong>
        </>
      ),
    },
    {
      label: "初期費用",
      value: (
        <ul>
          {o.plans.map((plan) => (
            <li key={plan.id}>
              {plan.name}：<span className={b.termsNum}>¥{formatYen(plan.priceYen)}</span>（税別）
              {mark(plan.provisional)}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: "月額",
      value: (
        <>
          {terms.monthlyPrefix}
          {o.tiers.map((tier, i) => (
            <span key={tier.label}>
              {i > 0 && "／"}
              {tier.label} <span className={b.termsNum}>¥{formatYen(tier.yen)}</span>
            </span>
          ))}
          （いずれも税別）
          {mark(o.tiers.some((t) => t.provisional))}
          。{o.monthlyIncludes}を含みます。
        </>
      ),
    },
  ];
}
