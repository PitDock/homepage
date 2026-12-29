import { LP_ID } from "../_data/config";
import { LpFooter, LpHeader } from "./LpChrome";
import lp from "./lp.module.css";
import theme from "./theme.module.css";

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
    <div className={`${lp.lpRoot} ${theme.root}`} data-lp-theme={LP_ID}>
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
