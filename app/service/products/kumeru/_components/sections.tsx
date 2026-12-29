import { LP_ID } from "../_data/config";
import { content, CTA_LABEL, RISK_LINE } from "../_data/content";
import { FlowIcon } from "./figures";
import { HeroBackground } from "./HeroBackground";
import h from "./hero.module.css";
import lp from "./lp.module.css";

/*
 * ページの各セクション。
 * 余白・骨格は lp.module.css、色や装飾は theme.module.css（data-lp-part 属性で指定）が持つ。
 * 装飾用の番号・マーカーは aria-hidden の <span> にしている。
 */

/** CtaRow で使う計測の位置名。追加するときは app/api/lp-event/route.ts の許可値にも足す */
export type CtaPosition = "solution";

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
      <h2 className={lp.h2}>{children}</h2>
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
      {RISK_LINE && <p className={lp.risk}>{RISK_LINE}</p>}
    </div>
  );
}

/** ファーストビュー: 全面の背景に、大きなロゴ・見出し・お問い合わせボタンを中央で重ねる */
export function LpHero() {
  return (
    <section className={h.hero} data-lp-part="hero" data-dark="true">
      <HeroBackground />
      <div className={h.center}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
        <img
          className={h.logo}
          src={content.brand.logoWhite}
          alt={content.brand.label}
          width={content.brand.logo.width}
          height={content.brand.logo.height}
        />
        <h1 className={h.title} data-lp-part="hero-title">
          {content.hero.titleChunks.map((line) => (
            <span key={line} className={h.chunk}>
              {line}
            </span>
          ))}
        </h1>
        <p className={h.sub} data-lp-part="hero-sub">
          {content.hero.sub}
        </p>
        <div className={h.actions}>
          <a href="#form" className={lp.btn} data-lp-part="btn" data-lp-cta="hero">
            {CTA_LABEL}
          </a>
          {RISK_LINE && <p className={lp.risk}>{RISK_LINE}</p>}
        </div>
      </div>
      <div className={h.tags} data-lp-part="hero-tags">
        <div className={h.tagsInner}>
          <p className={h.tagsLabel}>対象の例</p>
          <ul className={h.tagList} role="list">
            {content.hero.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FlowList() {
  return (
    <Section part="flow" alt>
      <LpSectionHeading lead={content.flow.lead}>{content.flow.heading}</LpSectionHeading>
      <ol className={lp.flowList}>
        {content.flow.steps.map((step, i) => (
          <li key={i} className={lp.flowStep}>
            <span className={lp.flowMark}>
              <FlowIcon index={i} />
            </span>
            <div>
              <p className={lp.flowNum} aria-hidden="true">
                {i + 1}
              </p>
              <h3 className={lp.flowTitle}>{step.title}</h3>
              <p className={lp.flowText}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** お問い合わせフォームのセクション外枠（フォーム本体は LpForm） */
export function FormSection({ children }: { children: React.ReactNode }) {
  return (
    <section id="form" className={lp.section} data-lp-part="form" data-lp-form-for={LP_ID}>
      <div className={lp.inner}>{children}</div>
    </section>
  );
}
