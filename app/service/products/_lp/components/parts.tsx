import { formatYen, offer } from "../data/offer";
import type {
  LpAiOption,
  LpCompareMark,
  LpBespoke,
  LpBoundary,
  LpComparison,
  LpContent,
  LpPricing,
  LpReason,
  LpSteps,
  LpTarget,
} from "../data/types";
import { withPlanNote } from "./parts-base";
import b from "./parts.module.css";
import lp from "./lp.module.css";
import { ProvisionalMark } from "./Provisional";
import { CtaRow, LpSectionHeading, NoticeBox, Section } from "./sections";

/*
 * データ駆動の共通部品（shift / deadline / billing）。任意の項目は、データにあるときだけ出す。
 * 骨格（グリッド・余白）は parts.module.css、色・線・角丸は各テーマCSS（data-lp-part で上書き）。
 */

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/* ===== 既存サービス・他のツールとの違い（3〜4点） ===== */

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

export function ReasonIcon({ icon, size = 32 }: { icon: LpReason["icon"]; size?: number }) {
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
    case "sheet":
      return (
        <svg {...props}>
          <rect x="4" y="5" width="24" height="22" rx="3" />
          <path d="M4 11.5h24M4 19h24M12 5v22M20 5v22" />
        </svg>
      );
    case "decide":
      return (
        <svg {...props}>
          <circle cx="13" cy="10.5" r="4.5" />
          <path d="M4.5 26.5c.8-4.8 4.1-7.8 8.5-7.8 1.9 0 3.6.5 5 1.5" />
          <path d="M19.5 23.5l3 3 6-6.5" />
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
  }
}

export function ReasonCards({ reasons }: { reasons: NonNullable<LpContent["reasons"]> }) {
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

/* ===== 他のツールとの比較表（shift） ===== */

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

/* ===== お手伝いする範囲・設計上の線引き ===== */

function BoundaryBox() {
  return <span className={b.boundaryBox} data-lp-part="boundary-icon" aria-hidden="true" />;
}

export function BoundarySection({ boundary }: { boundary: LpBoundary }) {
  return (
    <Section part="boundary">
      <LpSectionHeading lead={boundary.lead}>{boundary.heading}</LpSectionHeading>
      {boundary.kind === "columns" ? (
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
      ) : (
          // 線引きの文。実線の枠＝お手伝いする範囲、点線の枠＝範囲の外（約束しない・行わない）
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
      )}
      {boundary.note && (
        <p className={b.boundaryNote} data-lp-part="boundary-note">
          <span className={b.boundaryNoteIcon} data-lp-part="boundary-note-icon" aria-hidden="true" />
          <span>{boundary.note}</span>
        </p>
      )}
      <CtaRow position="solution" />
    </Section>
  );
}

/* ===== 最初の対象 ===== */

const chipIconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  focusable: "false",
  "aria-hidden": true,
} as const;

function ChipIcon({ icon }: { icon: NonNullable<NonNullable<LpTarget["chips"]>["items"][number]["icon"]> }) {
  switch (icon) {
    case "people":
      return (
        <svg {...chipIconProps}>
          <circle cx="7" cy="6.5" r="2.5" />
          <circle cx="14" cy="6.5" r="2.5" />
          <path d="M2.5 16c.6-2.8 2.4-4.5 4.5-4.5s3.9 1.7 4.5 4.5M11.2 12.3c.8-.5 1.7-.8 2.8-.8 2.1 0 3.9 1.7 4.5 4.5" />
        </svg>
      );
    case "license":
      return (
        <svg {...chipIconProps}>
          <rect x="2.5" y="4" width="15" height="12" rx="2" />
          <circle cx="7.5" cy="9" r="2" />
          <path d="M11.5 8h3.5M11.5 11h3.5M5 13.5h5" />
        </svg>
      );
    case "van":
      return (
        <svg {...chipIconProps}>
          <path d="M2.5 13.5V7a1.5 1.5 0 0 1 1.5-1.5h8.5l4 3.5v4.5" />
          <path d="M2.5 13.5h1M8 13.5h3.5M16.5 13.5h1" />
          <circle cx="5.75" cy="14" r="1.75" />
          <circle cx="14" cy="14" r="1.75" />
          <path d="M5 9h5" />
        </svg>
      );
    case "doc":
      return (
        <svg {...chipIconProps}>
          <path d="M5 2.5h7l3.5 3.5v11.5H5z" />
          <path d="M12 2.5V6h3.5" />
          <path d="M10.25 9.5v5M7.75 12h5" />
        </svg>
      );
  }
}

const rowIconProps = { ...chipIconProps, width: 24, height: 24, viewBox: "0 0 24 24" } as const;

function RowIcon({ icon }: { icon: NonNullable<LpTarget["table"]>["rows"][number]["icon"] }) {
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
  const { chips, table } = target;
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

        {chips && (
          <div className={b.targetChips} data-lp-part="target-chips">
            {chips.label && (
              <p className={b.targetChipsLabel} data-lp-part="target-chips-label">
                {chips.label}
              </p>
            )}
            <ul className={b.targetChipList} role="list">
              {chips.items.map((chip) => (
                <li key={chip.text} className={b.targetChip} data-lp-part="target-chip">
                  {chip.icon && <ChipIcon icon={chip.icon} />}
                  <span>{chip.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {table && (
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
        )}

        {target.secondary && (
          <p className={b.targetSecondary} data-lp-part="target-secondary">
            {target.secondary}
          </p>
        )}
        {target.cta && (
          <div className={b.targetCta} data-lp-part="target-cta">
            <CtaRow position="solution" />
          </div>
        )}
      </div>
    </Section>
  );
}

/* ===== どう解決するか（手順。ヒーロー図と同じ順序・記号を文章で示す） ===== */

/** lead の中の1語句だけを太字にする（本文案の強調）。見つからなければそのまま */
function withStrong(text: string, strong?: string): React.ReactNode {
  const at = strong ? text.indexOf(strong) : -1;
  if (!strong || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <strong className={b.stepsLeadStrong} data-lp-part="steps-lead-strong">
        {strong}
      </strong>
      {text.slice(at + strong.length)}
    </>
  );
}

export function SolutionSteps({ steps }: { steps: LpSteps }) {
  return (
    <Section part="steps">
      <LpSectionHeading sub={steps.sub} lead={withStrong(steps.lead, steps.leadStrong)}>
        {steps.heading}
      </LpSectionHeading>
      <ol className={b.stepList} role="list" data-lp-part="step-list">
        {steps.items.map((item, i) => (
          <li
            key={item.title}
            className={b.stepItem}
            data-lp-part="step-item"
            data-last={i === steps.items.length - 1 ? "true" : undefined}
          >
            <span className={b.stepIcon} data-lp-part="step-icon" aria-hidden="true">
              <ReasonIcon icon={item.icon} />
            </span>
            <div className={b.stepMain}>
              <h3 className={b.stepTitle} data-lp-part="step-title">
                <span className={b.stepNum} data-lp-part="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                {item.title}
              </h3>
              {item.body && (
                <p className={b.stepBody} data-lp-part="step-body">
                  {withPlanNote(item.body)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className={b.stepsClosing} data-lp-part="steps-closing">
        {steps.closing}
      </p>
      {steps.note && (
        <p className={b.stepsNote} data-lp-part="steps-note">
          {steps.note}
        </p>
      )}
    </Section>
  );
}

/* ===== このサービスの範囲に収まらないとき（個別開発のご案内。実線の枠＝別の形でお受けできる） ===== */

export function BespokeSection({ bespoke }: { bespoke: LpBespoke }) {
  return (
    <Section part="bespoke">
      <div className={b.bespokeCard} data-lp-part="bespoke-card">
        <span className={b.bespokeIcon} data-lp-part="bespoke-icon" aria-hidden="true">
          <ReasonIcon icon="blueprint" />
        </span>
        <div className={b.bespokeMain} data-lp-part="bespoke-main">
          <LpSectionHeading sub={bespoke.sub}>{bespoke.heading}</LpSectionHeading>
          <p className={b.bespokeBody} data-lp-part="bespoke-body">
            {bespoke.body}
          </p>
        </div>
        <div className={b.bespokeAction} data-lp-part="bespoke-action">
          <CtaRow position="bespoke" />
        </div>
      </div>
    </Section>
  );
}

/* ===== AIオプション（カスタマイズの例の末尾の控えめな箱。CTA は置かない） ===== */

export function AiOptionBox({ ai }: { ai: LpAiOption }) {
  return (
    <aside className={b.aiOption} data-lp-part="ai-option" aria-labelledby="lp-ai-option-title">
      <div className={b.aiHead} data-lp-part="ai-head">
        <h3 className={b.aiTitle} id="lp-ai-option-title">
          {ai.heading}
        </h3>
        {ai.tag && (
          <span className={b.aiTag} data-lp-part="ai-tag">
            {ai.tag}
          </span>
        )}
      </div>
      {ai.lead && (
        <p className={b.aiLead} data-lp-part="ai-lead">
          {ai.lead}
        </p>
      )}
      <ul className={b.aiItems} role="list" data-lp-part="ai-items">
        {ai.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {ai.itemNote && (
        <p className={b.aiItemNote} data-lp-part="ai-item-note">
          {ai.itemNote}
        </p>
      )}
      {(ai.boundary || ai.price) && (
        <ul className={b.aiTerms} role="list" data-lp-part="ai-terms">
          {ai.boundary && (
            <li className={b.aiBoundary} data-lp-part="ai-boundary">
              {ai.boundary}
            </li>
          )}
          {ai.price && (
            <li className={b.aiPrice} data-lp-part="ai-price">
              {ai.price}
            </li>
          )}
        </ul>
      )}
      <p className={b.aiClosing} data-lp-part="ai-closing">
        {ai.closing}
      </p>
    </aside>
  );
}

/* ===== 料金（円単位・初期3プラン＋月額3段階） ===== */

function TierBars({ level }: { level: number }) {
  return (
    <span className={b.tierBars} data-lp-part="tier-bars" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={b.tierBar} data-on={n <= level ? "true" : undefined} />
      ))}
    </span>
  );
}

/**
 * 料金ブロック。料金表は本文案の表のまま（各プランの内容だけ。包含の印・おすすめは出さない）。
 * 列名の見出し行・料金内の注意枠・月額に含まれないものは、データにあるときだけ出す。
 */
export function TierPricing({
  pricing,
  showMarks,
  after,
}: {
  pricing: LpPricing;
  showMarks: boolean;
  /** ご契約の条件の直後・料金の CTA の前に置く内容（任意） */
  after?: React.ReactNode;
}) {
  const { offer: o, copy, conditions } = pricing;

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
      {copy.planHead && (
        <div className={b.planHead} data-lp-part="plan-head" aria-hidden="true">
          {copy.planHead.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      )}
      {o.startingPrice ? (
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
            {copy.startingNote && <p className={b.startingNote}>{copy.startingNote}</p>}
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
      ) : (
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
      )}
      {copy.planNote && (
        <p className={lp.note} data-lp-part="plan-grid-note">
          {copy.planNote}
        </p>
      )}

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
          {o.monthlyExcludes && (
            <div className={b.monthlyRow} data-boundary="outside">
              <dt>月額に含まれないもの</dt>
              <dd>{o.monthlyExcludes}</dd>
            </div>
          )}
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
      {after}

      {copy.notice && (
        <div className={b.priceNotice}>
          <NoticeBox notice={copy.notice} />
        </div>
      )}
      <CtaRow position="pricing" />
    </Section>
  );
}

/* ===== 取引条件ページの料金の行（LpTerms から使う） ===== */

export function pricingRows(pricing: LpPricing, showMarks: boolean): { label: string; value: React.ReactNode }[] {
  const { offer: o, terms } = pricing;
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
      value: o.startingPrice ? (
        <>
          <span className={b.termsNum}>¥{formatYen(o.startingPrice.yen)}</span>〜（税別。要件に応じて、ご契約前にお見積りします）
          {mark(o.startingPrice.provisional)}
        </>
      ) : (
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
          {mark(o.tiers.some((t) => t.provisional))}。{o.monthlyIncludes}を含みます。
        </>
      ),
    },
  ];
}

/** 最低利用期間・返金の条件を持つ料金（billing）の「解約・返金」の行。持たない料金は null（共通の行のまま） */
export function pricingRefundRow(pricing: LpPricing, showMarks: boolean): React.ReactNode | null {
  const { offer: o } = pricing;
  if (!o.minimumTerm || !o.refund) return null;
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
