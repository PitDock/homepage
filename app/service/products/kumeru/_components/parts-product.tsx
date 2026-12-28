import type { LpAbout, LpFeatures, LpMechanism, LpScenes } from "../_data/types";
import lp from "./lp.module.css";
import { ReasonIcon } from "./parts";
import p from "./parts-product.module.css";
import { CtaRow, LpSectionHeading, Section } from "./sections";

/*
 * 製品紹介の部品。
 * 「何のサービスか → しくみ → 現場ごとの使い方 → 機能」の順に、製品サイトの並びで見せる。
 */

/** ○○とは: 定義の1文と、悩みに1対1で応える価値のカード */
export function AboutSection({ about }: { about: LpAbout }) {
  return (
    <Section part="about">
      <LpSectionHeading lead={about.lead}>{about.heading}</LpSectionHeading>
      <ul className={p.aboutList} role="list">
        {about.values.map((v) => (
          <li key={v.title} className={p.aboutItem}>
            <div className={p.aboutPain}>
              <p className={p.label}>{about.painLabel}</p>
              <p className={p.aboutPainText}>{v.pain}</p>
            </div>
            <div className={p.aboutValue}>
              <span className={p.icon} aria-hidden="true">
                <ReasonIcon icon={v.icon} />
              </span>
              <h3 className={p.cardTitle}>{v.title}</h3>
              <p className={p.cardText}>{v.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** しくみ: シフトができるまでの手順を番号つきで並べる。下に、設定する勤務ルールの例 */
export function MechanismSection({ mechanism }: { mechanism: LpMechanism }) {
  return (
    <Section part="mechanism">
      <LpSectionHeading lead={mechanism.lead}>{mechanism.heading}</LpSectionHeading>
      <ol className={p.mechList} role="list">
        {mechanism.steps.map((step, i) => (
          <li key={step.text} className={p.mechCol} data-own={step.own ? "true" : undefined}>
            <span className={p.mechNum}>{i + 1}</span>
            <p className={p.mechTitle}>{step.text}</p>
          </li>
        ))}
      </ol>
      <h3 className={p.subTitle}>{mechanism.rules.heading}</h3>
      <dl className={p.rules}>
        {mechanism.rules.items.map((rule) => (
          <div key={rule.name} className={p.rule}>
            <dt>{rule.name}</dt>
            <dd>{rule.example}</dd>
          </div>
        ))}
      </dl>
      <p className={lp.note}>{mechanism.rules.note}</p>
    </Section>
  );
}

/** 現場ごとの使い方: 業種 → 現場の事情 → 設定するルールの例 */
export function ScenesSection({ scenes }: { scenes: LpScenes }) {
  return (
    <Section part="scenes">
      <LpSectionHeading lead={scenes.lead}>{scenes.heading}</LpSectionHeading>
      <ul className={p.sceneList} role="list">
        {scenes.items.map((scene) => (
          <li key={scene.name} className={p.scene}>
            <h3 className={p.cardTitle}>{scene.name}</h3>
            <p className={p.cardText}>{scene.situation}</p>
            <div className={p.sceneRules}>
              <p className={p.label}>{scenes.rulesLabel}</p>
              <ul className={p.sceneRuleList} role="list">
                {scene.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <h3 className={p.subTitle}>{scenes.more.heading}</h3>
      <dl className={`${p.rules} ${p.moreScenes}`}>
        {scenes.more.items.map((item) => (
          <div key={item.name} className={p.rule}>
            <dt>{item.name}</dt>
            <dd>{item.rules}</dd>
          </div>
        ))}
      </dl>
      <p className={lp.note}>{scenes.note}</p>
    </Section>
  );
}

/** 機能: 区分ごとに「機能名＋1文」で並べる。末尾に中間の CTA（計測の位置名は solution） */
export function FeaturesSection({ features }: { features: LpFeatures }) {
  return (
    <Section part="features">
      <LpSectionHeading>{features.heading}</LpSectionHeading>
      {features.groups.map((group) => (
        <div key={group.title} className={p.featGroup}>
          <h3 className={p.subTitle}>{group.title}</h3>
          <ul className={p.featList} role="list">
            {group.items.map((item) => (
              <li key={item.title} className={p.feat}>
                <span className={p.icon} aria-hidden="true">
                  <ReasonIcon icon={item.icon} />
                </span>
                <div className={p.featMain}>
                  <h4 className={p.cardTitle}>{item.title}</h4>
                  <p className={p.cardText}>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <CtaRow position="solution" />
    </Section>
  );
}
