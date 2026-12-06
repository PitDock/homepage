import { Zen_Maru_Gothic } from "next/font/google";
import type { LpId } from "./config";

/**
 * 検証用LPのテーマ別フォント（仕様: design-spec.md §18.6・§19.2・§20.2・§21.2）。すべて Google Fonts（SIL OFL）。
 * 日本語フォントは容量が大きいため、既存の app/fonts.ts と同じく preload しない（使う文字の分だけ読み込まれる）。
 * 使うテーマの分だけを、そのLPのルート要素に付ける。
 *
 * 太さは使うものだけに絞っている（日本語フォントは1太さあたり @font-face の CSS が約30〜35KB増えるため）。
 * - Zen Maru Gothic: 見出し・数字は 700 だけ（500 は使わない。本文は Noto Sans JP）
 */

const zenMaru = Zen_Maru_Gothic({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-zen-maru",
});

export const themeFontVars: Record<LpId, string> = {
  // shift は H1 だけ Zen Maru Gothic（H2 以下・本文はルート layout の Noto Sans JP）
  shift: zenMaru.variable,
  // deadline は新しいフォントを足さない（見出し・本文ともルート layout の Noto Sans JP、数字は Inter）
  deadline: "",
  // billing は見出しだけ Zen Maru Gothic（本文・数字はルート layout の Noto Sans JP / Inter）
  billing: zenMaru.variable,
};
