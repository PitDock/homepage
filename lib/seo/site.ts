/** 本番サイトの正規 URL（環境変数で上書き可能） */
export const PRODUCTION_URL = "https://www.pit-dock.com";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  // VERCEL_URL はデプロイごとに変わる internal URL のため、Production 環境では使わない。
  // Preview 環境（PRごとのプレビューなど）でのみ VERCEL_URL にフォールバックする。
  (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : PRODUCTION_URL)
);

export const SITE_NAME = "PitDock株式会社";
export const SITE_NAME_EN = "PitDock, Inc.";
/** 社名のカタカナ表記（検索用。画面には表示しない） */
export const SITE_NAME_KANA = "ピットドック株式会社";
export const SITE_NAME_KANA_SHORT = "ピットドック";
export const SITE_DESCRIPTION =
  "中小企業・スタートアップのDX推進・AI活用（AX）を戦略立案から実装まで支援。PitDock株式会社のITコンサルティング・システム開発サービス。";

/**
 * トップページのOGP画像（app/opengraph-image.tsx）。
 * ページ別OGPを作らないページ（ニュース、自社プロダクトLPの規約ページ等）が createPageMetadata() の image に渡す。
 */
export const HOME_OG_IMAGE = "/opengraph-image";

export const ORGANIZATION = {
  name: SITE_NAME,
  legalName: "PitDock株式会社",
  alternateName: [SITE_NAME_EN, SITE_NAME_KANA, SITE_NAME_KANA_SHORT],
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  foundingDate: "2024-04-08",
  address: {
    streetAddress: "神泉町10-15-301",
    addressLocality: "渋谷区",
    addressRegion: "東京都",
    postalCode: "150-0045",
    addressCountry: "JP",
  },
  sameAs: [
    "https://www.linkedin.com/feed/update/urn:li:activity:7495083231109730304/?actorCompanyId=105150520",
    "https://x.com/pitdock",
    "https://www.instagram.com/pitdock_official/",
  ],
} as const;

export const PUBLISHER_ID = `${SITE_URL}/#organization`;
