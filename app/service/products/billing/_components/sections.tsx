import { LP_ID } from "../_data/config";
import { content, CTA_LABEL, faqs, RISK_LINE } from "../_data/content";
import { offer, periodText } from "../_data/pricing";
import type { LpNotice } from "../_data/types";
import { HeroVisual } from "./HeroVisual";
import lp from "./lp.module.css";
import { AiOptionBox } from "./parts";
import { LayerRows, NoticeGroup, withPlanNote } from "./parts-base";
import { ProvisionalMark } from "./Provisional";

/*
 * ページの各セクション。
 * 余白・骨格は lp.module.css、色や装飾は theme.module.css（data-lp-part 属性で指定）が持つ。
 * 装飾用の番号・マーカーは aria-hidden の <span> にしている。
 */

/** CtaRow で使う計測の位置名。追加するときは app/api/lp-event/route.ts の許可値にも足す */
export type CtaPosition = "solution" | "pricing";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** セクションの外枠。alt は背景を交互にするための印 */
export function Section({
  part,
  alt,
  children,
}: {
  part: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={lp.section} data-alt={alt ? "true" : undefined} data-lp-part={part}>
      <div className={lp.inner}>{children}</div>
    </section>
  );
}

export function LpSectionHeading({
  children,
  lead,
}: {
  children: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <>
      <div className={lp.h2Wrap} data-lp-part="h2-wrap">
        <span data-lp-part="h2-mark" aria-hidden="true" />
        <h2 className={lp.h2}>{children}</h2>
      </div>
      {lead && <p className={lp.lead}>{lead}</p>}
    </>
  );
}

/** 本文中のCTA。位置は data-lp-cta で計測する */
export function CtaRow({ position }: { position: CtaPosition }) {
  return (
    <div className={lp.ctaRow}>
      <a href="#form" className={lp.btn} data-lp-part="btn" data-lp-cta={position}>
        {CTA_LABEL}
      </a>
      <p className={lp.risk}>{RISK_LINE}</p>
    </div>
  );
}

export function NoticeBox({ notice }: { notice: Pick<LpNotice, "label" | "body"> }) {
  return (
    <div className={lp.noticeBox} role="note" data-lp-part="notice">
      <p className={lp.noticeLabel} data-lp-part="notice-label">
        {notice.label}
      </p>
      <p className={lp.noticeBody} data-lp-part="notice-body">
        {notice.body}
      </p>
    </div>
  );
}

function noticesAt(placement: LpNotice["placement"]) {
  return content.notices.filter((n) => n.placement === placement);
}

export function LpHero() {
  return (
    <section className={lp.hero} data-lp-part="hero">
      <div className={lp.heroInner}>
        <div>
          <h1 className={lp.heroTitle} data-lp-part="hero-title">
            {content.hero.titleChunks.map((chunk) => (
              <span key={chunk} className={lp.chunk}>
                {chunk}
              </span>
            ))}
          </h1>
          <p className={lp.heroSub} data-lp-part="hero-sub">
            {content.hero.sub}
          </p>
          <div className={lp.heroTags} data-lp-part="hero-tags">
            <p className={lp.heroTagsLabel}>対象の例</p>
            <ul className={lp.tags} role="list">
              {content.hero.tags.map((tag) => (
                <li key={tag} data-lp-part="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className={lp.heroActions}>
            <a href="#form" className={lp.btn} data-lp-part="btn" data-lp-cta="hero">
              {CTA_LABEL}
            </a>
            <p className={lp.risk}>{RISK_LINE}</p>
          </div>
          {noticesAt("hero").map((n) => (
            <div key={n.label} className={lp.heroNotice}>
              <NoticeBox notice={n} />
            </div>
          ))}
        </div>

        {/* 装飾の抽象図。製品の画面イメージではない（同じ内容は「解決のしかた」で文章でも説明する） */}
        <div className={lp.visual} data-lp-part="hero-visual">
          <figure className={lp.visualFigure}>
            <HeroVisual />
            <figcaption className={lp.visualCaption}>{content.visual.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function PainCards() {
  return (
    <Section part="pain">
      <LpSectionHeading>よくある悩み</LpSectionHeading>
      <ul className={lp.painList} role="list" data-lp-part="pain-list">
        {content.pains.map((pain, i) => (
          <li key={pain} className={lp.painItem} data-lp-part="pain-item">
            <span className={lp.painMark} data-lp-part="pain-mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <p className={lp.painText}>{pain}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function LayerTable() {
  const { solution } = content;
  return (
    <Section part="solution" alt>
      <LpSectionHeading lead={solution.lead}>
        解決のしかた
      </LpSectionHeading>
      <LayerRows base={solution.base} custom={solution.custom} rows={solution.rows} />
      <p className={lp.note}>{solution.note}</p>
      {noticesAt("afterSolution").map((n) => (
        <NoticeBox key={n.label} notice={n} />
      ))}
    </Section>
  );
}

export function CustomItems() {
  return (
    <Section part="custom">
      <LpSectionHeading>ご用意できるカスタマイズの例</LpSectionHeading>
      <ul className={lp.customList} role="list" data-lp-part="custom-list">
        {content.customItems.map((item, i) => (
          <li key={item} className={lp.customItem} data-lp-part="custom-item">
            <span className={lp.customMark} data-lp-part="custom-mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <span>{withPlanNote(item)}</span>
          </li>
        ))}
      </ul>
      <AiOptionBox ai={content.aiOption} />
    </Section>
  );
}

export function FlowList({ showMarks }: { showMarks: boolean }) {
  return (
    <Section part="flow" alt>
      <LpSectionHeading
        lead={
          <>
            相談から運用開始までの期間の目安は、{periodText}
            <ProvisionalMark show={showMarks && offer.period.provisional} />
            です。内容によって変わります。
          </>
        }
      >
        {content.flow.heading}
      </LpSectionHeading>
      <ol className={lp.flowList} data-lp-part="flow-list">
        {content.flow.steps.map((step, i) => (
          <li key={i} className={lp.flowStep} data-lp-part="flow-step">
            <span className={lp.flowMark} data-lp-part="flow-mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div data-lp-part="flow-body">
              <h3 className={lp.flowTitle}>{step.title}</h3>
              <p className={lp.flowText}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function FitColumns() {
  return (
    <Section part="fit" alt>
      <LpSectionHeading>向いている方・向いていない方</LpSectionHeading>
      <div className={lp.fitGrid}>
        {(
          [
            ["yes", "向いている方", "○", content.fit.yes],
            ["no", "向いていない方", "×", content.fit.no],
          ] as const
        ).map(([kind, title, mark, items]) => (
          <div key={kind} className={lp.fitCol} data-lp-part={`fit-${kind}`}>
            <h3 className={lp.fitTitle}>{title}</h3>
            <ul className={lp.fitList} role="list">
              {items.map((item) => (
                <li key={item}>
                  <span className={lp.fitMark} data-lp-part="fit-mark" aria-hidden="true">
                    {mark}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function DataHandling() {
  const rows: [string, string][] = [
    ["預かる情報", content.dataHeld],
    ["保管場所", "契約前に書面でお伝えします。"],
    ["解約時の返却・削除", "契約前に書面でお伝えします。"],
    [
      "個人情報の取り扱い",
      "プライバシーポリシーおよび個人情報の取り扱いについてに沿って取り扱います。詳細は、契約前に書面でご説明します。",
    ],
  ];
  return (
    <Section part="data">
      <LpSectionHeading>データの扱いと安心のために</LpSectionHeading>
      <div className={lp.dataStack}>
        <NoticeGroup title={content.dataNoticeTitle} notices={noticesAt("data")} />
        <dl className={lp.dl} data-lp-part="data-table">
          {rows.map(([label, value]) => (
            <div key={label} className={lp.dlRow}>
              <dt className={lp.dt}>{label}</dt>
              <dd className={lp.dd}>{value}</dd>
            </div>
          ))}
        </dl>
        <p className={lp.note}>
          <a href="/privacy" className={lp.textLink} target="_blank" rel="noopener noreferrer">
            プライバシーポリシー
          </a>
          ・
          <a href="/personal-info" className={lp.textLink} target="_blank" rel="noopener noreferrer">
            個人情報の取り扱いについて
          </a>
        </p>
      </div>
    </Section>
  );
}

export function LpFaq({ showMarks }: { showMarks: boolean }) {
  return (
    <Section part="faq" alt>
      <LpSectionHeading>よくあるご質問</LpSectionHeading>
      <div className={lp.faqList} data-lp-part="faq-list">
        {faqs({ provisionalMark: showMarks }).map((faq) => (
          <details key={faq.q} className={lp.faqItem} data-lp-part="faq-item">
            <summary className={lp.faqSummary}>
              <span className={lp.faqQ} data-lp-part="faq-q" aria-hidden="true">
                Q
              </span>
              <span className={lp.faqQuestion}>{faq.q}</span>
              <span className={lp.faqToggle} data-lp-part="faq-toggle" aria-hidden="true" />
            </summary>
            <div className={lp.faqBody}>{faq.a}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function LpCtaBand() {
  return (
    <section className={lp.band} data-lp-part="band">
      <div className={lp.bandInner} data-lp-part="band-inner">
        <h2 className={lp.bandHeading}>まずは、30分の無料相談から</h2>
        <p className={lp.bandBody}>その場で契約を迫ることはありません。</p>
        <div className={lp.bandAction}>
          <a href="#form" className={`${lp.btn} ${lp.btnBand}`} data-lp-part="btn-band" data-lp-cta="band">
            {CTA_LABEL}
          </a>
        </div>
      </div>
    </section>
  );
}

/** 相談フォームのセクション外枠（フォーム本体は LpForm） */
export function FormSection({ children }: { children: React.ReactNode }) {
  return (
    <section id="form" className={lp.section} data-lp-part="form" data-lp-form-for={LP_ID}>
      <div className={lp.inner}>{children}</div>
    </section>
  );
}
