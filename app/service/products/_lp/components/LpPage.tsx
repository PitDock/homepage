import type { LpAccess } from "../access";
import type { LpId } from "../config";
import { commonFaqs, LP_CONTENT, sizeFieldFor } from "../data/common";
import {
  AiOptionBox,
  BespokeSection,
  BoundarySection,
  ComparisonTable,
  ReasonCards,
  SolutionSteps,
  TargetSection,
  TierPricing,
} from "./parts";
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

/**
 * 検証用LP 1枚分。各LPとも同じ構成で、差は LP_CONTENT のデータと、テーマ別の見た目だけ。
 * 線引き（お手伝いする範囲）・最初の対象・AIオプションなどの任意のブロックは、データにあるLPだけに出る。
 * AIオプションは、カスタマイズの例があればその末尾、なければ料金の中（ご契約の条件の下）に置く。
 */
export default function LpPage({ id, access }: { id: LpId; access: Exclude<LpAccess, "off"> }) {
  const content = LP_CONTENT[id];
  const showMarks = access === "preview";
  const faqs = [...commonFaqs({ provisionalMark: showMarks }), ...content.faq];
  const aiBox = content.aiOption ? <AiOptionBox ai={content.aiOption} /> : undefined;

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
      {/* 手順（どう解決するか）があるLPは、手順 → 違い の順（shift）。ないLPは お悩みの直後に違い（deadline / billing） */}
      {content.steps && <SolutionSteps steps={content.steps} />}
      {content.reasons && <ReasonCards reasons={content.reasons} />}
      {content.comparison && <ComparisonTable comparison={content.comparison} />}
      <LayerTable content={content} />
      {content.boundary && <BoundarySection boundary={content.boundary} />}
      {content.target && <TargetSection target={content.target} />}
      {content.customItems && <CustomItems items={content.customItems} after={aiBox} />}
      <FlowList showMarks={showMarks} overrides={content.flowOverrides} />
      <TierPricing pricing={content.pricing} showMarks={showMarks} after={content.customItems ? undefined : aiBox} />
      {content.fit && <FitColumns fit={content.fit} />}
      <DataHandling content={content} />
      {content.bespoke && <BespokeSection bespoke={content.bespoke} />}
      <LpFaq faqs={faqs} />

      <LpCtaBand heading="まずは、30分の無料相談から" body="その場で契約を迫ることはありません。" />

      <FormSection id={id}>
        <LpSectionHeading>無料相談のお申し込み</LpSectionHeading>
        <p className={lp.formLead}>
          入力は2分ほどで完了します。必須は6項目です。詳しい内容は、当日お話しいただければ大丈夫です。
        </p>
        <LpForm
          lp={id}
          industries={content.industries}
          sizeField={sizeFieldFor(content)}
          aiInterest={hasAiInterest(content)}
          aiInterestHelp={content.form?.aiInterestHelp}
        />
      </FormSection>
    </LpShell>
  );
}

function hasAiInterest(content: (typeof LP_CONTENT)[LpId]): boolean {
  return content.aiOption !== undefined;
}
