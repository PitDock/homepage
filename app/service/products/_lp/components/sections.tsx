import type { LpId } from "../config";
import { CTA_LABEL, FLOW_STEPS, RISK_LINE } from "../data/common";
import { offer, periodText } from "../data/offer";
import type { LpContent, LpNotice } from "../data/types";
import lp from "./lp.module.css";
import { LayerRows, NoticeGroup, withPlanNote } from "./parts-base";
import b from "./parts.module.css";
import { ProvisionalMark } from "./Provisional";
import { HeroVisual } from "./visuals";

/*
 * 検証用LPのセクション部品（全LP共通のマークアップ）。
 * 見た目の違いは、テーマ別CSS（theme-*.module.css）が data-lp-part 属性で与える。
 * 装飾用の番号・マーカーは aria-hidden の <span> にして、テーマによって表示を切り替える。
 */

/** 計測の位置名。追加するときは app/api/lp-event/route.ts の許可値にも足す */
export type CtaPosition = "header" | "hero" | "solution" | "pricing" | "band" | "sticky" | "bespoke";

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
  sub,
}: {
  children: React.ReactNode;
  lead?: React.ReactNode;
  /** 見出しの2行目の小さな補足（同じ H2 の中。なければ今までと同じ HTML） */
  sub?: string;
}) {
  return (
    <>
      <div className={lp.h2Wrap} data-lp-part="h2-wrap">
        <span data-lp-part="h2-mark" aria-hidden="true" />
        <h2 className={lp.h2}>
          {children}
          {sub && (
            <span className={b.h2Sub} data-lp-part="h2-sub">
              {sub}
            </span>
          )}
        </h2>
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

function noticesAt(content: LpContent, placement: LpNotice["placement"]) {
  return content.notices.filter((n) => n.placement === placement);
}

/* ===== 1. ファーストビュー ===== */

export function LpHero({ content }: { content: LpContent }) {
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
          {noticesAt(content, "hero").map((n) => (
            <div key={n.label} className={lp.heroNotice}>
              <NoticeBox notice={n} />
            </div>
          ))}
        </div>

        {/* 装飾の抽象図。製品の画面イメージではない（同じ内容は「解決のしかた」で文章でも説明する） */}
        <div className={lp.visual} data-lp-part="hero-visual">
          <figure className={lp.visualFigure}>
            <HeroVisual id={content.id} />
            <figcaption className={lp.visualCaption}>{content.visual.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ===== 2. お悩み ===== */

export function PainCards({ pains }: { pains: readonly string[] }) {
  return (
    <Section part="pain">
      <LpSectionHeading>よくある悩み</LpSectionHeading>
      <ul className={lp.painList} role="list" data-lp-part="pain-list">
        {pains.map((pain, i) => (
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

/* ===== 3. 解決のしかた ===== */

export function LayerTable({ content }: { content: LpContent }) {
  const { solution } = content;
  return (
    <Section part="solution" alt>
      <LpSectionHeading lead={solution.lead} sub={solution.sub}>
        {solution.heading ?? "解決のしかた"}
      </LpSectionHeading>
      <LayerRows base={solution.base} custom={solution.custom} rows={solution.rows} />
      {solution.note && <p className={lp.note}>{solution.note}</p>}
      {noticesAt(content, "afterSolution").map((n) => (
        <NoticeBox key={n.label} notice={n} />
      ))}
      {/* 「お手伝いする範囲」や「こんな現場に」の CTA があるLPでは、解決直後のCTAはその下に出す（計測の位置名は solution のまま） */}
      {!content.boundary && !content.target?.cta && <CtaRow position="solution" />}
    </Section>
  );
}

/* ===== 4. カスタマイズの例 ===== */

export function CustomItems({ items, after }: { items: readonly string[]; after?: React.ReactNode }) {
  return (
    <Section part="custom">
      <LpSectionHeading>ご用意できるカスタマイズの例</LpSectionHeading>
      <ul className={lp.customList} role="list" data-lp-part="custom-list">
        {items.map((item, i) => (
          <li key={item} className={lp.customItem} data-lp-part="custom-item">
            <span className={lp.customMark} data-lp-part="custom-mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <span>{withPlanNote(item)}</span>
          </li>
        ))}
      </ul>
      {after}
    </Section>
  );
}

/* ===== 5. 導入の流れ ===== */

export function FlowList({
  showMarks,
  overrides,
}: {
  showMarks: boolean;
  /** 見出し・本文の差し替え（キーはステップ番号。1始まり） */
  overrides?: LpContent["flowOverrides"];
}) {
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
        導入の流れ
      </LpSectionHeading>
      <ol className={lp.flowList} data-lp-part="flow-list">
        {FLOW_STEPS.map((step, i) => (
          <li key={i} className={lp.flowStep} data-lp-part="flow-step">
            <span className={lp.flowMark} data-lp-part="flow-mark" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <div data-lp-part="flow-body">
              <h3 className={lp.flowTitle}>{overrides?.[i + 1]?.title ?? step.title}</h3>
              <p className={lp.flowText}>{overrides?.[i + 1]?.body ?? step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ===== 6. 料金（TierPricing・parts.tsx） ===== */

/* ===== 7. 向いている方・向いていない方 ===== */

export function FitColumns({ fit }: { fit: NonNullable<LpContent["fit"]> }) {
  return (
    <Section part="fit" alt>
      <LpSectionHeading>向いている方・向いていない方</LpSectionHeading>
      <div className={lp.fitGrid}>
        {(
          [
            ["yes", "向いている方", "○", fit.yes],
            ["no", "向いていない方", "×", fit.no],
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

/* ===== 8. データの扱いと安心のために ===== */

export function DataHandling({ content }: { content: LpContent }) {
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
        {content.dataNoticeTitle ? (
          <NoticeGroup title={content.dataNoticeTitle} notices={noticesAt(content, "data")} />
        ) : (
          noticesAt(content, "data").map((n) => <NoticeBox key={n.label} notice={n} />)
        )}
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

/* ===== 9. よくある質問（<details> ベース。キーボードで開閉できる） ===== */

export function LpFaq({ faqs }: { faqs: { q: string; a: React.ReactNode }[] }) {
  return (
    <Section part="faq" alt>
      <LpSectionHeading>よくあるご質問</LpSectionHeading>
      <div className={lp.faqList} data-lp-part="faq-list">
        {faqs.map((faq) => (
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

/* ===== 10. CTA帯 ===== */

export function LpCtaBand({ heading, body }: { heading: string; body: string }) {
  return (
    <section className={lp.band} data-lp-part="band">
      <div className={lp.bandInner} data-lp-part="band-inner">
        <h2 className={lp.bandHeading}>{heading}</h2>
        <p className={lp.bandBody}>{body}</p>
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
export function FormSection({ id, children }: { id: LpId; children: React.ReactNode }) {
  return (
    <section id="form" className={lp.section} data-lp-part="form" data-lp-form-for={id}>
      <div className={lp.inner}>{children}</div>
    </section>
  );
}
