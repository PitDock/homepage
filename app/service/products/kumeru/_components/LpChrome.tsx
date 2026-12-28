import { LP_TERMS_PATH } from "../_data/config";
import { content, CTA_LABEL } from "../_data/content";
import { HeaderFrame } from "./HeaderFrame";
import lp from "./lp.module.css";

/**
 * 簡易ヘッダー。サービス名ラベルと「提供：PitDock株式会社」のクレジット、お問い合わせボタンだけ。
 * overHero のときは、ファーストビューの上にあるあいだ背景を透明にする。
 * PitDockのロゴ画像は使わない（Kumeru のロゴを出す）。ナビ・ハンバーガーは置かない。
 */
export function LpHeader({ overHero }: { overHero?: boolean }) {
  return (
    <HeaderFrame overHero={overHero}>
      <div className={lp.headerInner}>
        <div className={lp.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
          <img
            src={content.brand.logo.src}
            alt={content.brand.label}
            width={content.brand.logo.width}
            height={content.brand.logo.height}
            className={lp.brandLogo}
            data-lp-part="header-logo"
          />
          {overHero && (
            // eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要）
            <img
              src={content.brand.logoWhite}
              alt={content.brand.label}
              width={content.brand.logo.width}
              height={content.brand.logo.height}
              className={`${lp.brandLogo} ${lp.brandLogoWhite}`}
            />
          )}
          <a href="/" className={lp.credit} aria-label="PitDock株式会社 トップへ">
            提供：PitDock株式会社
          </a>
        </div>
        <a href="#form" className={`${lp.btn} ${lp.btnSm}`} data-lp-part="header-cta" data-lp-cta="header">
          {CTA_LABEL}
        </a>
      </div>
    </HeaderFrame>
  );
}

/** 簡易フッター。提供元・規約へのリンク・コピーライトだけ */
export function LpFooter() {
  return (
    <footer className={lp.footer} data-lp-part="footer">
      <div className={lp.footerInner}>
        <p className={lp.footerName}>提供：PitDock株式会社</p>
        <ul className={lp.footerLinks} role="list">
          <li>
            <a href="/company-info">会社概要</a>
          </li>
          <li>
            <a href="/privacy">プライバシーポリシー</a>
          </li>
          <li>
            <a href="/personal-info">個人情報の取り扱いについて</a>
          </li>
          <li>
            <a href={LP_TERMS_PATH}>取引条件</a>
          </li>
        </ul>
      </div>
      <p className={lp.footerCopy}>© {new Date().getFullYear()} PitDock株式会社</p>
    </footer>
  );
}
