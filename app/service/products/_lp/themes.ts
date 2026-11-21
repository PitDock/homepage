import type { LpId } from "./config";
import shiftTheme from "./components/theme-shift.module.css";
import deadlineTheme from "./components/theme-deadline.module.css";
import attendanceTheme from "./components/theme-attendance.module.css";

/**
 * テーマ別のルートクラス（トークン --lx-* と data-lp-part 向けの見た目の定義を持つ）。
 * 仕様: design-spec.md §18。構造（TSX）は3LPで共通で、見た目はこのクラスで切り替える。
 */
export const themeRootClass: Record<LpId, string> = {
  shift: shiftTheme.root,
  deadline: deadlineTheme.root,
  attendance: attendanceTheme.root,
};
