import type { LpId } from "../config";
import { lpTermsPath } from "../config";
import { LP_CONTENT } from "../data/common";
import { themeFontVars } from "../fonts";
import { themeRootClass } from "../themes";
import { LpFooter, LpHeader } from "./LpChrome";
import lp from "./lp.module.css";

/**
 * 検証用LP共通の外枠（簡易ヘッダー・本文・簡易フッター）。グローバルナビ・パンくずは使わない。
 * トークンはこのルート要素に閉じる（globals.css の :root は変えない）。使うテーマのフォントだけを付ける。
 */
export default function LpShell({ id, children }: { id: LpId; children: React.ReactNode }) {
  // deadline はヘッダーを明るく、フッターだけ紺（data-dark はフォーカス色を暗い地向けにする印）
  const footerDark = id === "deadline";
  return (
    <div className={`${lp.lpRoot} ${themeRootClass[id]} ${themeFontVars[id]}`} data-lp-theme={id}>
      <a className={lp.skip} href="#main">
        本文へ移動
      </a>
      <LpHeader label={LP_CONTENT[id].brand.label} logo={LP_CONTENT[id].brand.logo} />
      <main id="main" className={lp.main}>
        {children}
      </main>
      <LpFooter termsHref={lpTermsPath(id)} dark={footerDark} />
      <div className={lp.stickySpacer} aria-hidden="true" />
    </div>
  );
}
