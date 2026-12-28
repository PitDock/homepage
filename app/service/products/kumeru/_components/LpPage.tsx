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
  LpCtaBand,
  LpHero,
  LpSectionHeading,
} from "./sections";
import lp from "./lp.module.css";

/** KumeruのLP。文言は ../_data/content.ts、金額は ../_data/pricing.ts */
export default function LpPage({ access }: { access: Exclude<LpAccess, "off"> }) {
  const showMarks = access === "preview";

  return (
    <LpShell>
      {showMarks && (
        <ProvisionalBanner>
          確認用の表示です。価格や取引条件に未確定の項目があり、公開できません。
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

      <LpCtaBand />

      <FormSection>
        <LpSectionHeading>無料相談のお申し込み</LpSectionHeading>
        <p className={lp.formLead}>
          入力は1分ほどで完了します。詳しい内容は、当日お話しいただければ大丈夫です。
        </p>
        <LpForm />
      </FormSection>
    </LpShell>
  );
}
