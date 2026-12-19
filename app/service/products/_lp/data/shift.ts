import { lpPath } from "../config";
import { offer, shiftOffer } from "./offer";
import type { LpContent } from "./types";

/* できることの表: 左（必ず入る機能）と右（貴社専用にカスタマイズ・追加できること）を行ごとに対応させる */
const BASE_ITEMS = [
  "シフト表の作成・共有、希望休の収集",
  "設定したルールに沿ったシフトの自動作成とルール違反チェック",
];
const CUSTOM_ITEMS = [
  ["勤務区分・資格要件・必要人数・連勤/休憩などのルール設定"],
  ["画面・項目の追加"],
];

/** スタッフ数の選択肢（月額の3段階と境界をそろえる。API の許可値と共有する） */
export const SHIFT_SIZE_OPTIONS = ["〜20名", "21〜60名", "61名〜"] as const;

export const shift: LpContent = {
  id: "shift",
  brand: {
    label: "Kumeru",
    logo: { src: "/brand/kumeru/kumeru-logo-horizontal.svg", width: 204, height: 48 },
    icons: {
      svg: "/brand/kumeru/kumeru-favicon.svg",
      png32: "/brand/kumeru/kumeru-favicon-32.png",
      apple: "/brand/kumeru/kumeru-apple-touch-icon.png",
    },
  },
  visual: { caption: "イメージ図です（実際の画面ではありません）" },
  meta: {
    title: "Kumeru｜複雑な勤務ルールのシフトを、自動で作成",
    description:
      "貴社の勤務区分・資格要件・連勤制限を設定すれば、ルールに沿ってシフトを自動で作成します。作成したシフトは、貴社で確認して決定できます。無料相談（30分・オンライン）。",
  },
  hero: {
    titleChunks: ["複雑な勤務ルールの", "シフトを、", "自動で作成します"],
    sub: "貴社の勤務区分・資格要件・連勤制限を設定すれば、ルールに沿ってシフトを自動で作成します。",
    tags: ["放課後等デイ・児童発達支援", "小規模の介護事業所", "有資格者の配置がある警備", "複数店舗の飲食"],
  },
  pains: [
    "毎月のシフト作成に、半日〜1日かかっている",
    "資格が必要な時間帯や、連勤・休憩のルールを、毎回目で確認している",
    "希望休の取りまとめが、LINEやExcelに分かれて管理しにくい",
  ],
  steps: {
    heading: "どう解決するか",
    lead: "一度、貴社のルールを設定しておけば、あとはそのルールに沿ってシフトを自動で作成します。",
    leadStrong: "自動で作成",
    items: [
      { icon: "settings", title: "貴社のルールを設定" },
      { icon: "sheet", title: "シフトを自動作成" },
    ],
    closing:
      "毎月ゼロから組む手間と、「ルールを満たしているか」を目で確認する負担を、まとめて減らします。作成したシフトは貴社で確認して決められます。",
  },
  comparison: {
    heading: "他のツールと何が違うか",
    lead: "よく使われているシフト作成ツールや、Excel・紙での作成と比べました。",
    // 他社名は出さない（記号は CEO 指示で A・S・O。対応は本文案の社内メモ）
    columns: ["Kumeru", "他社ツールA", "他社ツールS", "他社ツールO", "Excel・紙"],
    rows: [
      {
        label: "スタッフが増えたときの費用",
        cells: [
          { mark: "◎", text: "3段階の定額。61名以上は同額" },
          { mark: "△", text: "人数に比例して増える" },
          { mark: "△", text: "人数に比例して増える" },
          { mark: "◯", text: "拠点・人数の段階で増える" },
          { mark: "◯", text: "ツール費用なし（手間は増える）" },
        ],
      },
      {
        label: "初期設定の手間",
        cells: [
          { mark: "◎", text: "当社が代行" },
          { mark: "△", text: "基本は貴社で設定" },
          { mark: "△", text: "基本は貴社で設定" },
          { mark: "△", text: "基本は貴社で設定" },
          { mark: "×", text: "すべて自作" },
        ],
      },
      {
        label: "自社独自のルール",
        cells: [
          { mark: "◎", text: "貴社のルールに合わせて設定" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "△", text: "自由に組めるが確認は目視" },
        ],
      },
      {
        label: "画面・機能の追加",
        cells: [
          { mark: "◎", text: "貴社に合わせて開発" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "◯", text: "自作すれば可能" },
        ],
      },
    ],
    note: "◎ 特に強い　◯ 対応している　△ 制約がある　× 対応していない\n※ 他社ツールは、よく使われているシフト作成サービスです。評価は、2026年12月時点の各社の公開情報・比較サイトの掲載情報をもとに当社がまとめたもので、最新の内容とは異なる場合があります。",
  },
  solution: {
    heading: "できること",
    sub: "必ず入る機能と、貴社専用のカスタマイズ",
    base: { title: "必ず入る機能", sub: "", label: "必ず入る機能" },
    custom: { title: "貴社専用にカスタマイズ・追加できること", sub: "", label: "カスタマイズ・追加" },
    rows: BASE_ITEMS.map((base, i) => ({ base, custom: CUSTOM_ITEMS[i] })),
  },
  target: {
    heading: "こんな現場に",
    body: "勤務ルールが複雑で、シフト作成に時間がかかっている現場。",
    chips: {
      items: [
        { text: "放課後等デイ・児童発達支援" },
        { text: "小規模の介護事業所" },
        { text: "有資格者の配置がある警備" },
        { text: "複数店舗でヘルプ勤務のある飲食" },
      ],
    },
    cta: true,
  },
  pricing: {
    offer: shiftOffer,
    copy: {
      lead: "初期費用は、貴社の勤務ルールに合わせて決めます。月額は、スタッフ数に応じた3段階です。",
      initialHeading: "初期費用（税別）",
      initialAside: "導入時に1回",
      includesLabel: "主な内容",
      startingNote: "要件に応じて変動します。まずはお気軽にご相談ください。",
      monthlyHeading: "月額（税別）",
      tierColLabel: "スタッフ数",
      tierColAmount: "月額（税別）",
      tierNote: "スタッフ数の数え方（複数拠点の合計、短時間勤務の方など）は、ご相談の上で決めます。",
      conditionsHeading: "ご契約の条件",
    },
    conditions: [
      {
        text: `月額は、${offer.cancellation.noticeMonths}か月前までのご連絡で解約できます。`,
        provisional: offer.cancellation.provisional,
      },
      { text: "初期費用に含まれる範囲を超える内容は、別途お見積りします。", provisional: false },
    ],
    terms: {
      service: "勤務ルールに沿ったシフト作成の仕組みの設定・カスタマイズの開発、およびサーバーの運用・保守。",
      serviceStrong:
        "作成したシフトは、貴社で確認のうえ決定していただくものです。人員配置基準・加算要件への適合の保証は含みません。",
      monthlyPrefix: "スタッフ数に応じて、",
    },
  },
  flowOverrides: {
    2: { body: "資格要件・必要人数・連勤など、貴社の勤務ルールを一緒に言葉にして、設定する項目を整理します。" },
    // 共通の本文（「ベースに、…」）は A では使わない語を含むため差し替える
    3: { body: "整理した内容を設定します。必要に応じて、画面や帳票を調整します。" },
  },
  dataHeld: "シフト表、スタッフの氏名・資格・勤務条件、希望休など",
  notices: [
    {
      placement: "data",
      label: "自動で作成したシフトは、貴社で確認のうえ決定してください。",
      body: "シフト作成の手間を減らすための仕組みです。最終的なシフトの決定は、貴社で行っていただきます。",
    },
    {
      placement: "data",
      label: "人員配置基準・加算要件などの適合を保証するものではありません。",
      body: "制度上の適合は、貴社または専門家（社会保険労務士・所管窓口など）でご確認ください。",
    },
    {
      placement: "data",
      label: "従業員の資格・個人情報をお預かりします。",
      body: "取扱いは契約前に書面でご説明します。",
    },
  ],
  dataNoticeTitle: "注意事項",
  bespoke: {
    heading: "Kumeruの範囲に収まらないとき",
    sub: "個別開発のご案内",
    body: "「人の確認なしで完全に自動化したい」「もっと踏み込んで作り込みたい」といったご要望は、個別開発（受託）として別途ご相談いただけます。まずは無料相談で、やりたいことをお聞かせください。",
  },
  industries: [
    "放課後等デイサービス・児童発達支援",
    "介護",
    "警備",
    "飲食",
    "学童・保育",
    "学習塾・教室",
    "美容・サロン",
    "その他",
  ],
  form: {
    sizeField: {
      label: "スタッフ数の目安",
      help: "シフトを組む対象のスタッフの人数でお選びください。",
      options: SHIFT_SIZE_OPTIONS,
      error: "スタッフ数の目安を選んでください。",
    },
  },
  faq: [],
  ogp: {
    kind: "page",
    path: lpPath("shift"),
    titleLines: ["複雑な勤務ルールの", "シフトを、自動で作成します"],
    titleSize: 40,
    subLines: ["貴社の勤務区分・資格要件・連勤制限に合わせて", "無料相談（30分・オンライン）"],
  },
};
