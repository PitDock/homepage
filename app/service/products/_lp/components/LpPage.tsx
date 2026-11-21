import type { LpAccess } from "../access";
import type { LpId } from "../config";
import { commonFaqs, LP_CONTENT } from "../data/common";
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
  PricePlans,
} from "./sections";
import lp from "./lp.module.css";

/** 検証用LP 1枚分。3LPとも同じ構成で、差は LP_CONTENT のデータと、テーマ別の見た目だけ */
export default function LpPage({ id, access }: { id: LpId; access: Exclude<LpAccess, "off"> }) {
  const content = LP_CONTENT[id];
  const showMarks = access === "preview";
  const faqs = [...commonFaqs({ provisionalMark: showMarks }), ...content.faq];

  return (
    <LpShell id={id}>
      {showMarks && (
        <ProvisionalBanner>
          確認用の表示です。価格・期間・解約条件は未確定の仮の数値で、公開できません。
        </ProvisionalBanner>
      )}
      <LpTracker lp={id} />

      <LpHero content={content} />
      {/* 追従CTAの表示判定用センチネル（ファーストビューを過ぎたら表示する） */}
      <div id="lp-hero-end" aria-hidden="true" />

      <PainCards pains={content.pains} />
      <LayerTable content={content} />
      <CustomItems items={content.customItems} />
      <FlowList showMarks={showMarks} />
      <PricePlans showMarks={showMarks} />
      <FitColumns fit={content.fit} />
      <DataHandling content={content} />
      <LpFaq faqs={faqs} />

      <LpCtaBand heading="まずは、30分の無料相談から" body="その場で契約を迫ることはありません。" />

      <FormSection id={id}>
        <LpSectionHeading>無料相談のお申し込み</LpSectionHeading>
        <p className={lp.formLead}>
          入力は2分ほどで完了します。必須は6項目です。詳しい内容は、当日お話しいただければ大丈夫です。
        </p>
        <LpForm lp={id} industries={content.industries} />
      </FormSection>
    </LpShell>
  );
}
