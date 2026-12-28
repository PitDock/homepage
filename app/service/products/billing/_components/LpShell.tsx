import { Zen_Maru_Gothic } from "next/font/google";
import { LP_ID } from "../_data/config";
import { LpFooter, LpHeader } from "./LpChrome";
import lp from "./lp.module.css";
import theme from "./theme.module.css";

/**
 * 見出しだけに使うフォント（Google Fonts・SIL OFL）。本文はルート layout の Noto Sans JP、数字は Inter。
 * 日本語フォントは容量が大きいため preload せず、太さも 700 だけにしている。
 */
const zenMaru = Zen_Maru_Gothic({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-zen-maru",
});

/**
 * 外枠（簡易ヘッダー・本文・簡易フッター）。グローバルナビ・パンくずは使わない。
 * 色などのトークン（--lx-*）はこのルート要素に閉じる（globals.css の :root は変えない）。
 */
export default function LpShell({
  children,
  formHref = "#form",
}: {
  children: React.ReactNode;
  /** ヘッダーの相談ボタンのリンク先。フォームがないページ（取引条件）では LP のフォームを指定する */
  formHref?: string;
}) {
  return (
    <div className={`${lp.lpRoot} ${theme.root} ${zenMaru.variable}`} data-lp-theme={LP_ID}>
      <a className={lp.skip} href="#main">
        本文へ移動
      </a>
      <LpHeader formHref={formHref} />
      <main id="main" className={lp.main}>
        {children}
      </main>
      <LpFooter />
      <div className={lp.stickySpacer} aria-hidden="true" />
    </div>
  );
}
