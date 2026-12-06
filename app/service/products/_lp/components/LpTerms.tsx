import { INQUIRY_URL } from "../../../../components/site/links";
import type { LpAccess } from "../access";
import { lpPath, type LpId } from "../config";
import { LP_CONTENT } from "../data/common";
import { offer, periodText } from "../data/offer";
import { pricingRefundRow, pricingRows } from "./parts";
import lp from "./lp.module.css";
import LpShell from "./LpShell";
import { ProvisionalBanner, ProvisionalMark } from "./Provisional";
import { LpSectionHeading } from "./sections";

/**
 * 取引条件（特定商取引法に基づく表記に相当）。
 * 記載内容は弁護士確認前の草案。確定するまでは（offer.terms.provisional）、Production では公開されない。
 */
export default function LpTerms({ id, access }: { id: LpId; access: Exclude<LpAccess, "off"> }) {
  const showMarks = access === "preview";
  const content = LP_CONTENT[id];

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "事業者名", value: "PitDock株式会社" },
    { label: "代表者", value: "代表取締役　小山 望海" },
    {
      label: "所在地",
      value: (
        <>
          〒150-0045
          <br />
          東京都渋谷区神泉町10-15-301
        </>
      ),
    },
    {
      label: "連絡先",
      value: (
        <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer" className={lp.textLink}>
          お問い合わせフォーム
        </a>
      ),
    },
    // 役務の内容・初期費用・月額は、LPごとの料金（pricing）から作る
    ...pricingRows(content.pricing, showMarks),
    { label: "別途費用", value: offer.extra },
    {
      label: "支払方法・時期",
      value: (
        <>
          ご契約前に、お見積書・契約書でお示しします。
          <ProvisionalMark show={showMarks && offer.terms.provisional} />
        </>
      ),
    },
    {
      label: "提供時期",
      value: (
        <>
          相談から運用開始まで、目安は{periodText}です。内容によって変わります。
          <ProvisionalMark show={showMarks && offer.period.provisional} />
        </>
      ),
    },
    {
      label: "解約・返金",
      value: (
        <>
          月額は、{offer.cancellation.noticeMonths}か月前までのご連絡で解約できます。
          <ProvisionalMark show={showMarks && offer.cancellation.provisional} />
          <br />
          返金の条件と、解約時のデータの返却・削除は、ご契約前に書面でご説明します。
          <ProvisionalMark show={showMarks && offer.terms.provisional} />
        </>
      ),
    },
    {
      label: "個人情報の取り扱い",
      value: (
        <>
          <a href="/privacy" className={lp.textLink}>
            プライバシーポリシー
          </a>
          および
          <a href="/personal-info" className={lp.textLink}>
            個人情報の取り扱いについて
          </a>
          に沿って取り扱います。
        </>
      ),
    },
  ];

  // 解約・返金は、最低利用期間・返金の条件を持つ料金（billing）だけ差し替える（shift / deadline は共通の条件のまま）
  const refundRow = pricingRefundRow(content.pricing, showMarks);
  const shownRows = rows.map((row) => (refundRow && row.label === "解約・返金" ? { ...row, value: refundRow } : row));

  return (
    <LpShell id={id}>
      {showMarks && (
        <ProvisionalBanner>
          確認用の表示です。取引条件の内容は弁護士確認前の草案で、公開できません。
        </ProvisionalBanner>
      )}
      <section className={lp.section} data-lp-part="terms">
        <div className={lp.inner}>
          <LpSectionHeading lead={<>対象：{content.meta.title}</>}>取引条件</LpSectionHeading>
          <div className={lp.termsWrap}>
            <dl className={lp.dl} data-lp-part="data-table">
              {shownRows.map((row) => (
                <div key={row.label} className={lp.dlRow}>
                  <dt className={lp.dt}>{row.label}</dt>
                  <dd className={lp.dd}>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className={lp.note}>
            <a href={lpPath(id)} className={lp.textLink}>
              ← ページに戻る
            </a>
          </p>
        </div>
      </section>
    </LpShell>
  );
}
