import type { OgPageContent } from "../../../../../lib/og/pages";
import type { LpId } from "../config";

export type LpFaq = { q: string; a: string };

export type LpNotice = {
  /** hero: ファーストビュー内（リスク低減の一文の下） / afterSolution: 解決のしかたの直後 / data: データの扱いの表の上 */
  placement: "hero" | "afterSolution" | "data";
  label: string;
  body: string;
};

export type LpLayer = { title: string; sub: string; items: string[] };

export type LpContent = {
  id: LpId;
  /** ヘッダーに出すサービス名ラベル（機能名。ブランド名ではない） */
  brand: { label: string };
  /** ヒーロー図の直下のキャプション（図は実際の画面ではないことを示す） */
  visual: { caption: string };
  meta: { title: string; description: string };
  hero: {
    /** 改行位置の単位。それぞれを inline-block にして、文節の途中で折り返さないようにする */
    titleChunks: string[];
    sub: string;
    tags: string[];
  };
  pains: [string, string, string];
  solution: { lead: string; base: LpLayer; custom: LpLayer; note: string };
  customItems: string[];
  fit: { yes: string[]; no: string[] };
  /** 預かる情報（データの扱いの1行目に出る） */
  dataHeld: string;
  notices: LpNotice[];
  industries: string[];
  /** LP固有のFAQ（共通5問の後ろに足される） */
  faq: LpFaq[];
  ogp: OgPageContent;
};
