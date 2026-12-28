import { notFound } from "next/navigation";
import LpPage from "./_components/LpPage";
import { getLpAccess } from "./_data/access";

export default function Page() {
  const access = getLpAccess();
  if (access === "off") notFound();
  return <LpPage access={access} />;
}
