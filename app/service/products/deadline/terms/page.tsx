import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "../../../../../lib/seo/metadata";
import { SITE_NAME } from "../../../../../lib/seo/site";
import LpTerms from "../_components/LpTerms";
import { getLpAccess } from "../_data/access";
import { LP_PATH, LP_TERMS_PATH } from "../_data/config";

export function generateMetadata(): Metadata {
  if (getLpAccess() === "off") return {};
  return createPageMetadata({
    title: `取引条件 | ${SITE_NAME}`,
    absoluteTitle: true,
    description: "PitDock株式会社の無料相談・導入サービスの取引条件（事業者情報、料金、支払、解約など）。",
    path: LP_TERMS_PATH,
    // 親ページの個別OGP画像を使う（子のページには自動では引き継がれない）
    image: `${LP_PATH}/opengraph-image`,
    imageAlt: SITE_NAME,
    noIndex: true,
  });
}

export default function TermsPage() {
  const access = getLpAccess();
  if (access === "off") notFound();
  return <LpTerms access={access} />;
}
