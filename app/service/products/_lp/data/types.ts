import type { OgPageContent } from "../../../../../lib/og/pages";
import type { LpId } from "../config";
import type { YenOffer } from "./offer";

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
  /** SP のカード表示の小ラベル（未指定なら「ベース」/「カスタマイズの例」） */
  label?: string;
};

/** 「解決のしかた」を行ごとに左右が対応する表で見せるときの1行 */
export type LpLayerRow = { base: string; custom: string[] };

export type LpReasonIcon =
  | "keep"
  | "steps"
  | "settings"
  | "check"
  | "calendar"
  | "person"
  | "handover"
  | "sheet"
  | "decide"
  | "blueprint";

export type LpReason = {
  title: string;
  body: string;
  icon: LpReasonIcon;
};

/** 比較表の評価記号。◎＝特に強い / ◯＝対応している / △＝制約がある / ×＝対応していない */
export type LpCompareMark = "◎" | "◯" | "△" | "×";

/**
 * 他のツールとの比較表（shift のみ）。columns の先頭がこのサービス。
 * rows の cells は columns と同じ順・同じ数（評価記号＋短い補足）。note は出典と時点（他社の情報は変わるため必ず書く）。
 */
export type LpComparison = {
  heading: string;
  lead?: string;
  columns: string[];
  rows: { label: string; cells: { mark: LpCompareMark; text: string }[] }[];
  note: string;
};

/** フォームの「規模」の項目（既定は従業員数）。LPごとにラベル・選択肢を差し替える */
export type LpSizeField = {
  label: string;
  /** ラベル直下の補足（任意） */
  help?: string;
  options: readonly string[];
  error: string;
};

/**
 * お手伝いする範囲・設計上の線引き（解決のしかたの直後）。
 * - columns: 「お手伝いすること／お約束しないこと」の2つのリスト（左右は意味の対応がないため表にしない。B）
 * - statements: 線引きの文を、太字の1文＋補足の文の組で並べる（A・E。本文案の箇条をそのまま出す）
 */
export type LpBoundary = {
  heading: string;
  lead?: string;
  /** 枠の下の注記（任意） */
  note?: string;
} & (
  | { kind: "columns"; can: { title: string; items: string[] }; cannot: { title: string; items: string[] } }
  | {
      kind: "statements";
      /** kind: can＝お手伝いする範囲（実線の枠）/ cannot＝範囲の外（点線の枠） */
      statements: { kind: "can" | "cannot"; title: string; body: string }[];
    }
);

export type LpTargetChipIcon = "people" | "license" | "van" | "doc";
export type LpTargetRowIcon = "renew" | "report" | "change";

/** 最初の対象（カスタマイズの例の直前）。chips（例示）か table（期限の表＋同じ枠の注記）のどちらかを持つ */
export type LpTarget = {
  /** 例「最初の対象：建設業」。最初の「：」までを小さな行として出す（読み上げは全文のまま） */
  heading: string;
  body: string;
  /** icon がない例示は、文字だけのチップで出す。label がなければ小ラベルを出さない */
  chips?: { label?: string; items: { text: string; icon?: LpTargetChipIcon }[] };
  table?: {
    columns: [string, string];
    /** period と detail は表示のために分けて持つだけで、続けて読むと原文どおり */
    rows: { label: string; period: string; detail?: string; icon: LpTargetRowIcon }[];
    note: string;
  };
  /** 二次展開（小さめの文字。なければ出さない） */
  secondary?: string;
  /** true なら末尾に解決直後の CTA（計測の位置名は solution）を出す */
  cta?: boolean;
};

/** AIオプション（ご相談）。現行機能として断定しない。カスタマイズの例の末尾に控えめな箱で出す */
export type LpAiOption = {
  heading: string;
  tag?: string;
  lead?: string;
  items: string[];
  itemNote?: string;
  boundary?: string;
  price?: string;
  closing: string;
};

/** どう解決するか（手順。shift のみ）。ヒーロー図と同じ順序を文章で示す */
export type LpSteps = {
  heading: string;
  sub?: string;
  lead: string;
  /** lead の中で太字にする語句（本文案の強調。lead に含まれる文字列） */
  leadStrong?: string;
  items: { icon: LpReasonIcon; title: string; body?: string }[];
  closing: string;
  /** 結びの下の控えめな補足（任意） */
  note?: string;
};

/** このサービスの範囲に収まらないとき（個別開発のご案内。shift のみ） */
export type LpBespoke = { heading: string; sub: string; body: string };

/** ご契約の条件の1行。outside は「料金表の外」の記号（点線の小四角）で出す */
export type LpCondition = { text: string; provisional: boolean; kind?: "outside" };

/** 円単位・月額3段階の料金ブロック。金額・条件は offer.ts、文言はLPのデータ */
export type LpPricing = {
  offer: YenOffer;
  copy: {
    lead: string;
    initialHeading: string;
    initialAside: string;
    /** プランの内容リストの小ラベル（本文案の列名「主な内容」） */
    includesLabel: string;
    /** PC で表の見出し行として出す列名（B のみ。見た目だけ・読み上げない） */
    planHead?: [string, string, string];
    monthlyHeading: string;
    tierColLabel: string;
    tierColAmount: string;
    tierNote: string;
    conditionsHeading: string;
    /** 料金内の注意枠（E のみ） */
    notice?: { label: string; body: string };
    /** プラン表の直下の注記（任意） */
    planNote?: string;
    /** 初期費用を「〜円から」の1つで出すとき（offer.startingPrice）の、金額の下の文 */
    startingNote?: string;
  };
  conditions: LpCondition[];
  /** 取引条件ページの差し替え行の文言 */
  terms: { service: string; serviceStrong: string; monthlyPrefix: string };
};

export type LpContent = {
  id: LpId;
  /** ヘッダーに出すサービス名ラベル（機能名。ブランド名ではない） */
  brand: {
    label: string;
    /** プロダクトのロゴ（あるときはヘッダーで label の代わりに画像を出す。label は代替テキストになる） */
    logo?: { src: string; width: number; height: number };
    /** LP専用の favicon（なければサイト共通） */
    icons?: { svg: string; png32: string; apple: string };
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
  /** 3件（shift / deadline）または4件（billing） */
  pains: [string, string, string] | [string, string, string, string];
  /** お悩みの直後に出す「既存サービスとの違い」ブロック（steps があるLPでは steps の直後） */
  reasons?: { heading: string; lead?: string; items: LpReason[] };
  /** 他のツールとの比較表（あるときは reasons の位置に出す） */
  comparison?: LpComparison;
  /** お悩みの直後に出す解決の手順（あるときは違い・機能の表の前） */
  steps?: LpSteps;
  solution: {
    /** 見出しの差し替え（未指定なら「解決のしかた」） */
    heading?: string;
    /** 見出しの2行目の補足（任意） */
    sub?: string;
    lead?: string;
    base: LpLayer;
    custom: LpLayer;
    /** 表の下の注記（任意） */
    note?: string;
    /** ベース（左）とカスタマイズの例（右）を行ごとに対応させた表の行 */
    rows: LpLayerRow[];
  };
  /** あるときは解決のしかたの直後に出し、解決直後のCTAをこの下に移す */
  boundary?: LpBoundary;
  target?: LpTarget;
  customItems?: string[];
  aiOption?: LpAiOption;
  pricing: LpPricing;
  fit?: { yes: string[]; no: string[] };
  /** データの扱いの後ろに出す個別開発のご案内（任意） */
  bespoke?: LpBespoke;
  /** 預かる情報（データの扱いの1行目に出る） */
  dataHeld: string;
  notices: LpNotice[];
  /** あるときは、data の注意事項をこの見出しの1つの枠にまとめて出す */
  dataNoticeTitle?: string;
  /** 導入の流れの見出し・本文の差し替え（キーはステップ番号。1始まり） */
  flowOverrides?: Partial<Record<number, { title?: string; body?: string }>>;
  /** フォームの差し替え（未指定なら共通の「従業員数（目安）」） */
  form?: {
    sizeField?: LpSizeField;
    /** 任意チェック「AIオプションにも関心がある」の補足文の差し替え */
    aiInterestHelp?: string;
  };
  industries: string[];
  /** LP固有のFAQ（共通5問の後ろに足される） */
  faq: LpFaq[];
  ogp: OgPageContent;
};
