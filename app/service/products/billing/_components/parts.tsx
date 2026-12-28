import { content } from "../_data/content";
import { formatYen, offer } from "../_data/pricing";
import type { LpAiOption, LpBoundary, LpContent, LpReasonIcon, LpTarget } from "../_data/types";
import lp from "./lp.module.css";
import b from "./parts.module.css";
import { withPlanNote } from "./parts-base";
import { ProvisionalMark } from "./Provisional";
import { CtaRow, LpSectionHeading, NoticeBox, Section } from "./sections";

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
    case "keep":
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="6" />
          <path d="M16 13v6" />
          <path d="M27 16a11 11 0 1 1-3.2-7.8" />
          <path d="M24 4v4.5h-4.5" />
        </svg>
      );
    case "steps":
      return (
        <svg {...props}>
          <path d="M4 26h8v-6h8v-6h8" />
          <path d="M4 8h24" strokeDasharray="2 3" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <path d="M5 9h22M5 16h22M5 23h22" />
          <circle cx="11" cy="9" r="2.5" fill="#fff" />
          <circle cx="21" cy="16" r="2.5" fill="#fff" />
          <circle cx="14" cy="23" r="2.5" fill="#fff" />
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
      <LpSectionHeading>{boundary.heading}</LpSectionHeading>
      {/* 実線の枠＝お手伝いする範囲、点線の枠＝範囲の外（約束しない・行わない） */}
      <ul className={b.boundaryGrid} role="list" data-lp-part="boundary-grid">
        {boundary.statements.map((st) => (
          <li
            key={st.title}
            className={`${b.boundaryCol} ${b.boundaryStatement}`}
            data-lp-part="boundary-col"
            data-kind={st.kind}
          >
            <h3 className={b.boundaryTitle}>
              <BoundaryBox />
              {st.title}
            </h3>
            <p className={b.boundaryStatementBody} data-lp-part="boundary-statement-body">
              {st.body}
            </p>
          </li>
        ))}
      </ul>
      <CtaRow position="solution" />
    </Section>
  );
}

export function TargetSection({ target }: { target: LpTarget }) {
  const cut = target.heading.indexOf("：");
  const eyebrow = cut >= 0 ? target.heading.slice(0, cut + 1) : "";
  const rest = cut >= 0 ? target.heading.slice(cut + 1) : target.heading;
  const { chips } = target;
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

        <div className={b.targetChips} data-lp-part="target-chips">
          <p className={b.targetChipsLabel} data-lp-part="target-chips-label">
            {chips.label}
          </p>
          <ul className={b.targetChipList} role="list">
            {chips.items.map((chip) => (
              <li key={chip.text} className={b.targetChip} data-lp-part="target-chip">
                <span>{chip.text}</span>
              </li>
            ))}
          </ul>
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
      <p className={b.aiItemNote} data-lp-part="ai-item-note">
        {ai.itemNote}
      </p>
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
          <div className={b.monthlyRow} data-boundary="outside">
            <dt>月額に含まれないもの</dt>
            <dd>{o.monthlyExcludes}</dd>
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
          <li key={c.text}>
            {c.text}
            <ProvisionalMark show={showMarks && c.provisional} />
          </li>
        ))}
      </ul>

      <div className={b.priceNotice}>
        <NoticeBox notice={copy.notice} />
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

/** 取引条件ページの「解約・返金」の行 */
export function pricingRefundRow(showMarks: boolean): React.ReactNode {
  const { offer: o } = content.pricing;
  const mark = (provisional: boolean) => <ProvisionalMark show={showMarks && provisional} />;
  return (
    <>
      最低利用期間はありません。
      {mark(o.minimumTerm.provisional)}
      月額は、{offer.cancellation.noticeMonths}か月前までのご連絡で解約できます。
      {mark(offer.cancellation.provisional)}
      初期費用は、役務の提供後は返金できません。
      {mark(o.refund.provisional)}
      解約時のデータの返却・削除は、ご契約前に書面でご説明します。
      {mark(offer.terms.provisional)}
    </>
  );
}
