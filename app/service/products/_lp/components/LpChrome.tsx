import lp from "./lp.module.css";

/**
 * 簡易ヘッダー。サービス名ラベルと「提供：PitDock株式会社」のクレジット、相談ボタンだけ。
 * PitDockのロゴ画像は使わない（プロダクトのロゴがあるLPは、それをサービス名の代わりに出す）。ナビ・ハンバーガーは置かない。
 */
export function LpHeader({
  label,
  logo,
  dark,
}: {
  label: string;
  /** プロダクトのロゴ（あれば label の代わりに出す） */
  logo?: { src: string; width: number; height: number };
  dark?: boolean;
}) {
  return (
    <header className={lp.header} data-lp-part="header" data-dark={dark ? "true" : undefined}>
      <div className={lp.headerInner}>
        <div className={lp.brand}>
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要）
            <img
              src={logo.src}
              alt={label}
              width={logo.width}
              height={logo.height}
              className={lp.brandLogo}
              data-lp-part="header-logo"
            />
          ) : (
            <span className={lp.brandLabel} data-lp-part="header-label">
              {label}
            </span>
          )}
          <a href="/" className={lp.credit} aria-label="PitDock株式会社 トップへ">
            提供：PitDock株式会社
          </a>
        </div>
        <a href="#form" className={`${lp.btn} ${lp.btnSm}`} data-lp-part="header-cta" data-lp-cta="header">
          <span className={lp.pcOnly}>無料で相談する</span>
          <span className={lp.spOnly}>無料相談</span>
        </a>
      </div>
    </header>
  );
}

/** 簡易フッター。提供元・規約へのリンク・コピーライトだけ */
export function LpFooter({ termsHref, dark }: { termsHref: string; dark?: boolean }) {
  return (
    <footer className={lp.footer} data-lp-part="footer" data-dark={dark ? "true" : undefined}>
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
            <a href={termsHref}>取引条件</a>
          </li>
        </ul>
      </div>
      <p className={lp.footerCopy}>© {new Date().getFullYear()} PitDock株式会社</p>
    </footer>
  );
}
