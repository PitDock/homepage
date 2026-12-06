import type { LpId } from "./config";
import shiftTheme from "./components/theme-shift.module.css";
import deadlineTheme from "./components/theme-deadline.module.css";
import billingTheme from "./components/theme-billing.module.css";

/**
 * テーマ別のルートクラス（トークン --lx-* と data-lp-part 向けの見た目の定義を持つ）。
 * 仕様: design-spec.md §18。構造（TSX）は各LPで共通で（データがあるLPだけに出る部品は parts.tsx）、見た目はこのクラスで切り替える。
 */
export const themeRootClass: Record<LpId, string> = {
  shift: shiftTheme.root,
  deadline: deadlineTheme.root,
  billing: billingTheme.root,
};
