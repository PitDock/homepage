import type { LpAccess } from "../_data/access";
import { content } from "../_data/content";
import { BoundarySection, PricingSection, ReasonCards, TargetSection } from "./parts";
import LpForm from "./LpForm";
import LpShell from "./LpShell";
import LpTracker from "./LpTracker";
import { ProvisionalBanner } from "./Provisional";
import {
  CustomItems,
  DataHandling,
  FitColumns,
  FlowList,
  FormSection,
  LayerTable,
  LpCtaBand,
  LpFaq,
  LpHero,
  LpSectionHeading,
  PainCards,
} from "./sections";
import lp from "./lp.module.css";

/** 定期請求のLP。文言は ../_data/content.ts、金額は ../_data/pricing.ts */
export default function LpPage({ access }: { access: Exclude<LpAccess, "off"> }) {
  const showMarks = access === "preview";

  return (
    <LpShell>
      {showMarks && (
        <ProvisionalBanner>
          確認用の表示です。価格・期間・解約条件は未確定の仮の数値で、公開できません。
        </ProvisionalBanner>
      )}
      <LpTracker />

      <LpHero />
      {/* 追従CTAの表示判定用センチネル（ファーストビューを過ぎたら表示する） */}
      <div id="lp-hero-end" aria-hidden="true" />

      <PainCards />
      <ReasonCards reasons={content.reasons} />
      <LayerTable />
      <BoundarySection boundary={content.boundary} />
      <TargetSection target={content.target} />
      <CustomItems />
      <FlowList showMarks={showMarks} />
      <PricingSection showMarks={showMarks} />
      <FitColumns />
      <DataHandling />
      <LpFaq showMarks={showMarks} />

      <LpCtaBand />

      <FormSection>
        <LpSectionHeading>無料相談のお申し込み</LpSectionHeading>
        <p className={lp.formLead}>
          入力は1分ほどで完了します。必須は6項目です。詳しい内容は、当日お話しいただければ大丈夫です。
        </p>
        <LpForm />
      </FormSection>
    </LpShell>
  );
}
