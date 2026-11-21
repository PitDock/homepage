import { BIZ_UDPGothic, IBM_Plex_Mono, IBM_Plex_Sans_JP, Roboto_Mono, Zen_Maru_Gothic } from "next/font/google";
import type { LpId } from "./config";

/**
 * 検証用LPのテーマ別フォント（仕様: design-spec.md §18.6）。すべて Google Fonts（SIL OFL）。
 * 日本語フォントは容量が大きいため、既存の app/fonts.ts と同じく preload しない（使う文字の分だけ読み込まれる）。
 * 使うテーマの分だけを、そのLPのルート要素に付ける。
 *
 * 太さは使うものだけに絞っている（日本語フォントは1太さあたり @font-face の CSS が約30〜35KB増えるため）。
 * - Zen Maru Gothic: 見出し・数字は 700 だけ（500 は使わない。本文は Noto Sans JP）
 * - IBM Plex Sans JP: 400 と 700 だけ（500 の指定は 400 で描画される）
 * 3テーマ分を動的 import で分けても、ルート単位でCSSが載るため削減できなかった（実測）。
 */

const zenMaru = Zen_Maru_Gothic({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-zen-maru",
});

const bizUd = BIZ_UDPGothic({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-biz-ud",
});

const robotoMono = Roboto_Mono({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-roboto-mono",
});

const plexJp = IBM_Plex_Sans_JP({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-plex-jp",
});

const plexMono = IBM_Plex_Mono({
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-plex-mono",
});

export const themeFontVars: Record<LpId, string> = {
  shift: zenMaru.variable,
  deadline: `${bizUd.variable} ${robotoMono.variable}`,
  attendance: `${plexJp.variable} ${plexMono.variable}`,
};
