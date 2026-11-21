import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPageMetadata } from "../../../../../lib/seo/metadata";
import { SITE_NAME } from "../../../../../lib/seo/site";
import LpTerms from "../../_lp/components/LpTerms";
import { getLpAccess, lpStaticParams } from "../../_lp/access";
import { lpIdFromSlug, lpPath, lpTermsPath } from "../../_lp/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return lpStaticParams();
}

export async function generateMetadata({ params }: { params: Promise<{ lp: string }> }): Promise<Metadata> {
  const id = lpIdFromSlug((await params).lp);
  if (!id) return {};
  return createPageMetadata({
    title: `取引条件 | ${SITE_NAME}`,
    absoluteTitle: true,
    description: "PitDock株式会社の無料相談・導入サービスの取引条件（事業者情報、料金、支払、解約など）。",
    path: lpTermsPath(id),
    // 親ページの個別OGP画像を使う（子のページには自動では引き継がれない）
    image: `${lpPath(id)}/opengraph-image`,
    imageAlt: SITE_NAME,
    noIndex: true,
  });
}

export default async function ValidationLpTermsPage({ params }: { params: Promise<{ lp: string }> }) {
  const id = lpIdFromSlug((await params).lp);
  const access = getLpAccess();
  if (!id || access === "off") notFound();
  return <LpTerms id={id} access={access} />;
}
