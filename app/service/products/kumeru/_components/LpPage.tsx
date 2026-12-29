import type { LpAccess } from "../_data/access";
import { content } from "../_data/content";
import { ComparisonTable, PricingSection } from "./parts";
import { AboutSection, FeaturesSection, MechanismSection, ScenesSection } from "./parts-product";
import LpForm from "./LpForm";
import LpShell from "./LpShell";
import LpTracker from "./LpTracker";
import { ProvisionalBanner } from "./Provisional";
import {
  FlowList,
  FormSection,
  LpHero,
  LpSectionHeading,
} from "./sections";
import lp from "./lp.module.css";

/** KumeruのLP。文言は ../_data/content.ts、金額は ../_data/pricing.ts */
export default function LpPage({ access }: { access: Exclude<LpAccess, "off"> }) {
  const showMarks = access === "preview";

  return (
    <LpShell overHero>
      {showMarks && (
        <ProvisionalBanner>
          確認用の表示です。価格に未確定の項目があり、公開できません。
        </ProvisionalBanner>
      )}
      <LpTracker />

      <LpHero />
      {/* 追従CTAの表示判定用センチネル（ファーストビューを過ぎたら表示する） */}
      <div id="lp-hero-end" aria-hidden="true" />

      <AboutSection about={content.about} />
      <MechanismSection mechanism={content.mechanism} />
      <ScenesSection scenes={content.scenes} />
      <ComparisonTable comparison={content.comparison} />
      <FeaturesSection features={content.features} />
      <FlowList />
      <PricingSection showMarks={showMarks} />

      <FormSection>
        <LpSectionHeading>お問い合わせ・資料請求</LpSectionHeading>
        <p className={lp.formLead}>
          お気軽にお問い合わせください。
        </p>
        <LpForm />
      </FormSection>
    </LpShell>
  );
}
