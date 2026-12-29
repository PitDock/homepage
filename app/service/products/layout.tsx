import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "プロダクト",
  description:
    "PitDock株式会社が開発・運営するプロダクト一覧。Kumeru（シフト自動作成）、Duosub（英語学習）、Gentle Diary（見守り）など。",
  path: "/service/products",
  keywords: ["Kumeru", "Duosub", "Gentle Diary", "PitDock", "アプリ"],
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
