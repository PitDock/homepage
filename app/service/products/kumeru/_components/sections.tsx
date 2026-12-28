import { LP_ID } from "../_data/config";
import { content, CTA_LABEL, RISK_LINE } from "../_data/content";
import { HeroVisual } from "./HeroVisual";
import lp from "./lp.module.css";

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
        </div>

        {/* 装飾の抽象図。製品の画面イメージではない */}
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

export function FlowList() {
  return (
    <Section part="flow" alt>
      <LpSectionHeading lead={content.flow.lead}>{content.flow.heading}</LpSectionHeading>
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

export function LpCtaBand() {
  return (
    <section className={lp.band} data-lp-part="band">
      <div className={lp.bandInner} data-lp-part="band-inner">
        <h2 className={lp.bandHeading}>まずは、30分の無料相談から</h2>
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
