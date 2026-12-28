import type { OgPageContent } from "../../../../../lib/og/pages";
import type { YenOffer } from "./pricing";

export type LpReasonIcon = "keep" | "steps" | "settings";

export type LpFaq = { q: string; a: string };

export type LpNotice = {
  /** hero: ファーストビュー内（リスク低減の一文の下） / afterSolution: 解決のしかたの直後 / data: データの扱いの表の上 */
  placement: "hero" | "afterSolution" | "data";
  label: string;
  body: string;
};

/** 解決のしかたの表の列見出し（左: ベース / 右: カスタマイズの例）。sub が空なら補足行を出さない */
export type LpLayer = {
  title: string;
  sub: string;
};

/** 「解決のしかた」を行ごとに左右が対応する表で見せるときの1行 */
export type LpLayerRow = { base: string; custom: string[] };

export type LpReason = {
  title: string;
  body: string;
  icon: LpReasonIcon;
};

/** 設計上の線引き（解決のしかたの直後）。can＝お手伝いする範囲（実線の枠）/ cannot＝範囲の外（点線の枠） */
export type LpBoundary = {
  heading: string;
  statements: { kind: "can" | "cannot"; title: string; body: string }[];
};

/** 最初の対象（カスタマイズの例の直前）。chips は固有ルールの例 */
export type LpTarget = {
  /** 例「最初の対象：建設業」。最初の「：」までを小さな行として出す（読み上げは全文のまま） */
  heading: string;
  body: string;
  chips: { label: string; items: { text: string }[] };
  /** 二次展開（小さめの文字） */
  secondary: string;
};

/** AIオプション（ご相談）。現行機能として断定しない。カスタマイズの例の末尾に控えめな箱で出す */
export type LpAiOption = {
  heading: string;
  tag: string;
  lead: string;
  items: string[];
  itemNote: string;
  boundary: string;
  price: string;
  closing: string;
};

/** ご契約の条件の1行 */
export type LpCondition = { text: string; provisional: boolean };

/** 料金。金額・条件は pricing.ts */
export type LpPricing = {
  offer: YenOffer;
  copy: {
    lead: string;
    initialHeading: string;
    initialAside: string;
    /** プランの内容リストの小ラベル */
    includesLabel: string;
    monthlyHeading: string;
    /** 月額の段階表の列名と注記 */
    tierColLabel: string;
    tierColAmount: string;
    tierNote: string;
    conditionsHeading: string;
    /** 料金内の注意枠 */
    notice: { label: string; body: string };
  };
  conditions: LpCondition[];
  /** 取引条件ページの文言 */
  terms: { service: string; serviceStrong: string; monthlyPrefix: string };
};

export type LpContent = {
  /** ヘッダーに出すサービス名 */
  brand: {
    label: string;
  };
  /** ヒーロー図の直下のキャプション（図は実際の画面ではないことを示す） */
  visual: { caption: string };
  meta: { title: string; description: string };
  hero: {
    /** 改行位置の単位。それぞれを inline-block にして、文節の途中で折り返さないようにする */
    titleChunks: string[];
    sub: string;
    tags: string[];
  };
  pains: string[];
  /** 既存サービスとの違い */
  reasons: { heading: string; lead: string; items: LpReason[] };
  /** 解決のしかた。rows はベース（左）とカスタマイズの例（右）を行ごとに対応させた表の行 */
  solution: { lead: string; base: LpLayer; custom: LpLayer; note: string; rows: LpLayerRow[] };
  boundary: LpBoundary;
  target: LpTarget;
  customItems: string[];
  aiOption: LpAiOption;
  pricing: LpPricing;
  flow: {
    heading: string;
    steps: { title: string; body: string }[];
  };
  fit: { yes: string[]; no: string[] };
  /** 預かる情報（データの扱いの1行目） */
  dataHeld: string;
  notices: LpNotice[];
  /** data の注意事項をまとめる枠の見出し */
  dataNoticeTitle: string;
  ogp: OgPageContent;
};
