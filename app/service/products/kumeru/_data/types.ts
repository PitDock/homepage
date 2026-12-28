import type { OgPageContent } from "../../../../../lib/og/pages";
import type { YenOffer } from "./pricing";

export type LpReasonIcon = "settings" | "check" | "calendar" | "handover" | "sheet" | "blueprint" | "link";

/** 比較表の評価記号。◎＝特に強い / ◯＝対応している / △＝制約がある / ×＝対応していない */
export type LpCompareMark = "◎" | "◯" | "△" | "×";

/**
 * 他のツールとの比較表。columns の先頭がこのサービス。
 * rows の cells は columns と同じ順・同じ数（評価記号＋短い補足）。note は出典と時点（他社の情報は変わるため必ず書く）。
 */
export type LpComparison = {
  heading: string;
  lead?: string;
  columns: string[];
  rows: { label: string; cells: { mark: LpCompareMark; text: string }[] }[];
  note: string;
};

/** ○○とは。values は悩みと応えを1対1で対応させる */
export type LpAbout = {
  heading: string;
  lead: string;
  painLabel: string;
  values: { pain: string; icon: LpReasonIcon; title: string; body: string }[];
};

/** 希望休の収集から、確認・共有・外部システム連携までの流れ図 */
export type LpDiagram = {
  heading: string;
  collect: { label: string; items: { who: string; wish: string }[] };
  core: { logo: string; text: string };
  /** more＝カードの右下に「など」を付ける */
  outputs: { title: string; items: string[]; more?: boolean }[];
};

/** しくみ。own＝このサービスが行うこと（強調する手順） */
export type LpMechanism = {
  heading: string;
  lead: string;
  steps: { text: string; own?: boolean }[];
  diagram: LpDiagram;
  rules: { heading: string; items: { name: string; example: string }[]; note: string };
};

/** 現場ごとの使い方 */
export type LpScenes = {
  heading: string;
  lead: string;
  rulesLabel: string;
  items: { name: string; situation: string; rules: string[] }[];
  /** カードの下に一覧で出す、そのほかの業種 */
  more: { heading: string; items: { name: string; rules: string }[] };
  note: string;
};

/** 機能。区分ごとに「機能名＋1文」 */
export type LpFeatures = {
  heading: string;
  groups: { title: string; items: { icon: LpReasonIcon; title: string; body: string }[] }[];
};

/** 料金。金額は pricing.ts */
export type LpPricing = {
  offer: YenOffer;
  copy: {
    initialHeading: string;
    includesLabel: string;
    /** 初期費用の金額の下の文 */
    startingNote: string;
    monthlyHeading: string;
    /** 月額の金額の下の文 */
    startingMonthlyNote: string;
  };
  /** 取引条件ページの文言 */
  terms: { service: string; monthlyPrefix: string };
};

export type LpContent = {
  /** ヘッダーに出すサービス名 */
  brand: {
    label: string;
    /** ロゴ（label は代替テキストになる） */
    logo: { src: string; width: number; height: number };
    /** 濃い背景に置く白いロゴ（寸法は logo と同じ） */
    logoWhite: string;
    icons: { svg: string; png32: string; apple: string };
  };
  meta: { title: string; description: string };
  hero: {
    /** 改行位置の単位。それぞれを inline-block にして、文節の途中で折り返さないようにする */
    titleChunks: string[];
    sub: string;
    tags: string[];
  };
  about: LpAbout;
  mechanism: LpMechanism;
  scenes: LpScenes;
  comparison: LpComparison;
  features: LpFeatures;
  pricing: LpPricing;
  flow: {
    heading: string;
    lead: string;
    steps: { title: string; body: string }[];
  };
  ogp: OgPageContent;
};
