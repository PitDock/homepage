import { notFound } from "next/navigation";
import LpPage from "../_lp/components/LpPage";
import { getLpAccess, lpStaticParams } from "../_lp/access";
import { lpIdFromSlug } from "../_lp/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return lpStaticParams();
}

export default async function ValidationLpPage({ params }: { params: Promise<{ lp: string }> }) {
  const id = lpIdFromSlug((await params).lp);
  const access = getLpAccess();
  if (!id || access === "off") notFound();
  return <LpPage id={id} access={access} />;
}
