import { LP_PATH } from "./config";
import { formatYen, kumeruOffer } from "./pricing";
import type { LpContent, LpScenes } from "./types";

export const CTA_LABEL = "お問い合わせ";
/** お問い合わせボタンの下の1文 */
export const RISK_LINE = "";

const scenes: LpScenes = {
  heading: "現場ごとの使い方",
  lead: "勤務ルールが複雑で、シフト作成に時間がかかっている現場に向いています。",
  rulesLabel: "設定するルールの例",
  items: [
    {
      name: "複数店舗の飲食",
      situation: "店舗をまたぐヘルプや、社員とアルバイトの組み合わせを毎回調整している。",
      rules: ["店舗ごとの必要人数", "ヘルプに入れる店舗", "社員・アルバイトの組み合わせ"],
    },
    {
      name: "ホテル・旅館",
      situation: "フロント・清掃・配膳など持ち場が分かれ、夜勤や繁忙日の人数も考えながら組んでいる。",
      rules: ["持ち場ごとの必要人数", "夜勤明けの休み", "繁忙日の必要人数"],
    },
    {
      name: "学習塾・教室",
      situation: "講師ごとに担当できる科目と来られる曜日が違い、講習期間は組み方も変わる。",
      rules: ["担当できる科目", "曜日ごとのコマ数", "講習期間の勤務区分"],
    },
    {
      name: "クリニック・薬局",
      situation: "職種ごとに必要な人数が違い、午前・午後の診療時間や休診日に合わせて組んでいる。",
      rules: ["職種ごとの必要人数", "午前・午後の勤務区分", "休診日"],
    },
  ],
  more: {
    heading: "こんな現場にも（設定するルールの例）",
    items: [
      { name: "介護事業所", rules: "早番・日勤・遅番・夜勤の区分、夜勤明けの休み、連勤の上限" },
      { name: "放課後等デイサービス・児童発達支援", rules: "資格ごとの必要人数、平日・休業日の勤務区分、送迎の担当" },
      { name: "有資格者の配置がある警備", rules: "現場ごとの必要人数、有資格者の配置、連勤の上限" },
      { name: "学童・保育", rules: "開所から閉所までの時間帯ごとの必要人数、有資格者の配置、長期休みの勤務区分" },
      { name: "美容・サロン", rules: "担当できる施術、土日の必要人数、交代の休み" },
      { name: "小売・販売店", rules: "レジ・品出しなどの持ち場、開店・閉店の担当、セール日の必要人数" },
      { name: "清掃・ビル管理", rules: "現場ごとの必要人数、早朝・夜間の勤務区分、担当できる現場" },
      { name: "コールセンター", rules: "時間帯ごとの必要人数、対応できる窓口、休憩の交代" },
    ],
  },
  note: "上記以外の業種もお気軽にお問い合わせください。",
};

const LOGO_WHITE = "/brand/kumeru/kumeru-logo-horizontal-white.svg";

export const content: LpContent = {
  brand: {
    label: "Kumeru",
    logo: { src: "/brand/kumeru/kumeru-logo-horizontal.svg", width: 204, height: 48 },
    logoWhite: LOGO_WHITE,
    icons: {
      svg: "/brand/kumeru/kumeru-favicon.svg",
      png32: "/brand/kumeru/kumeru-favicon-32.png",
      apple: "/brand/kumeru/kumeru-apple-touch-icon.png",
    },
  },
  meta: {
    title: "Kumeru｜複雑な勤務ルールのシフトを自動で作成",
    description:
      "勤務区分・資格要件・連勤制限などのルールを設定すれば、シフトを自動で作成します。作成したシフトは、貴社で確認して決定できます。",
  },
  hero: {
    titleChunks: ["複雑な勤務ルールの", "シフトを、", "自動で作成します"],
    sub: "勤務区分・資格要件・連勤制限などのルールを設定すれば、シフトが自動で作成されます。",
    // 「現場ごとの使い方」の業種と必ず同じにする（カード＋一覧）
    tags: [...scenes.items, ...(scenes.more.items)].map((s) => s.name),
  },
  about: {
    heading: "Kumeruとは",
    lead: "Kumeruは、勤務ルールが複雑な現場のための、シフト自動作成サービスです。事前に設定したルールに沿ってシフトを自動で作成します。",
    painLabel: "こんな悩みに",
    values: [
      {
        pain: "資格が必要な時間帯や、連勤・休憩のルール等を考慮しながら、シフトを組むのが大変で、時間がかかる",
        icon: "sheet",
        title: "毎月ゼロから組む手間を減らす",
        body: "一度ルールを設定しておけば、毎月のシフトを自動で作成します。作成したシフトの共有・連携も可能。",
      },
      {
        pain: "資格が必要な時間帯や、連勤・休憩のルール等を満たしているかを、人の目で確認するのが大変",
        icon: "check",
        title: "ルールを目で確認する負担を減らす",
        body: "作成したシフトが、設定したルールに合っているかを自動でチェックします。",
      },
      {
        pain: "希望休の取りまとめが、LINEやExcelに分かれて管理しにくい",
        icon: "calendar",
        title: "希望休を1か所に集める",
        body: "従業員の希望休をまとめて集め、その内容をふまえてシフトを作成します。",
      },
    ],
  },
  mechanism: {
    heading: "シフトができるまで",
    lead: "勤務ルールの詳細をうかがって弊社が設定し、Kumeruがシフトを作成します。作成したシフトは、修正・共有・連携が可能。",
    steps: [
      { text: "事前にシフト作成ルールを伺い、弊社で設定" },
      { text: "従業員がKumeru上でシフトの希望を提出" },
      { text: "Kumeruが自動でシフトを作成", own: true },
      { text: "担当者が確認し、従業員に共有" },
    ],
    diagram: {
      heading: "希望休の収集から、共有・連携まで",
      collect: {
        label: "従業員がKumeru上で希望を提出",
        items: [
          { who: "従業員A", wish: "10日に休みたい" },
          { who: "従業員B", wish: "土日に休みたい" },
          { who: "従業員C", wish: "保育園のお迎えあり" },
        ],
      },
      core: { logo: LOGO_WHITE, text: "従業員の希望を1か所に集め、設定したルールに沿ってシフトを自動で作成" },
      outputs: [
        { title: "担当者が確認", items: ["ルール違反チェック", "シフトの修正"] },
        { title: "従業員に共有", items: ["シフト表の作成", "シフト表の共有"] },
        { title: "外部システムと連携", items: ["勤怠管理", "給与計算"], more: true },
      ],
    },
    rules: {
      heading: "設定する勤務ルールの例",
      items: [
        { name: "勤務区分", example: "早番・日勤・遅番など、時間帯ごとに分ける" },
        { name: "資格要件", example: "この時間帯は、有資格者を1名以上入れる" },
        { name: "必要人数", example: "平日は3名、土曜は4名にする、社員を必ず1名以上入れる" },
        { name: "勤務できる時間", example: "18歳未満は22時まで、保育園のお迎えがある人は17時までにする" },
        { name: "連勤・休憩", example: "連勤は5日までにする、休憩は交代で取る" },
        { name: "人の組み合わせ", example: "新人はベテランと組む、相性に配慮して時間帯を分ける" },
        { name: "希望休", example: "提出された希望休をふまえて組む" },
      ],
      note: "設定する内容は、貴社のルールをうかがってから決めます。",
    },
  },
  scenes,

  comparison: {
    heading: "他のツールとの違い",
    lead: "よく使われているシフト作成ツールや、Excel・紙での作成と比べました。Kumeruは初期費用がかかりますが、その分、複雑なルールに柔軟に対応可能です。",
    // 他社名は出さない（記号は CEO 指示で A・S・O。対応は本文案の社内メモ）
    columns: ["Kumeru", "他社ツールA", "他社ツールS", "他社ツールO", "Excel・紙"],
    rows: [
      {
        // Kumeru が劣る点も正直に出す（CEO 指示）。金額は pricing.ts に合わせる
        label: "初期費用",
        cells: [
          { mark: "△", text: `¥${formatYen(kumeruOffer.startingPrice.yen)}〜（税別）` },
          { mark: "◎", text: "0円" },
          { mark: "◎", text: "0円" },
          { mark: "◎", text: "0円" },
          { mark: "◎", text: "ツール費用なし" },
        ],
      },
      {
        label: "毎月の運用費用\n（税別）",
        cells: [
          {
            mark: "◯",
            text: `1か所あたり${formatYen(kumeruOffer.startingMonthly.yen)}円〜`,
          },
          { mark: "◯", text: "1人あたり300円" },
          { mark: "◯", text: "1人あたり300円" },
          { mark: "△", text: "1か所あたり6,000円〜" },
          { mark: "◎", text: "ツール費用なし" },
        ],
      },
      {
        label: "初期設定の手間",
        cells: [
          { mark: "◎", text: "弊社が設定" },
          { mark: "△", text: "自分で設定" },
          { mark: "△", text: "自分で設定" },
          { mark: "△", text: "自分で設定" },
          { mark: "×", text: "すべて自作" },
        ],
      },
      {
        label: "複雑なルール",
        cells: [
          { mark: "◎", text: "対応可能" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "◯", text: "製品の設定の範囲で対応" },
          { mark: "△", text: "対応可能だが手間がかかる" },
        ],
      },
      {
        label: "画面・機能の追加",
        cells: [
          { mark: "◎", text: "要件に合わせて開発" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "△", text: "製品の機能の範囲" },
          { mark: "◯", text: "自作すれば可能" },
        ],
      },
      {
        label: "他システムとの連携",
        cells: [
          { mark: "◎", text: "ほぼ全サービスと連携可能" },
          { mark: "◯", text: "対応サービスと連携可能" },
          { mark: "◯", text: "勤怠・給与システムと連携可能" },
          { mark: "◯", text: "勤怠システムなどと連携可能" },
          { mark: "△", text: "手作業で転記" },
        ],
      },
    ],
    note: "※ 他社ツールは、よく使われているシフト作成サービスです。評価は、2026年12月時点の各社の公開情報・比較サイトの掲載情報をもとに弊社がまとめたもので、最新の内容とは異なる場合があります。",
  },
  features: {
    heading: "機能",
    groups: [
      {
        title: "必ず入る機能",
        items: [
          { icon: "calendar", title: "希望休の収集", body: "従業員の希望休を1か所に集めます。" },
          { icon: "sheet", title: "シフトの自動作成", body: "設定したルールに沿って、シフトを作成します。" },
          { icon: "check", title: "ルール違反チェック", body: "設定したルールに合わないところを確認できます。" },
          { icon: "handover", title: "シフト表の作成・共有", body: "決まったシフトを表にして、従業員に共有できます。" },
        ],
      },
      {
        title: "貴社専用にカスタマイズ・追加できること",
        items: [
          {
            icon: "settings",
            title: "勤務ルールの設定",
            body: "勤務区分・資格要件・必要人数・連勤/休憩などを、貴社に合わせて設定します。",
          },
          { icon: "blueprint", title: "画面・項目の追加", body: "貴社の業務に必要な画面や項目を追加します。" },
          { icon: "link", title: "他システムとの連携", body: "勤怠管理・給与計算など、お使いのシステムと連携します。" },
        ],
      },
    ],
  },
  pricing: {
    offer: kumeruOffer,
    copy: {
      initialHeading: "初期費用（税別）",
      includesLabel: "主な内容",
      startingNote: "要件に応じて変動します。",
      monthlyHeading: "月額（税別）",
      startingMonthlyNote: "従業員数や拠点数などの規模に応じて、ご契約前にお見積りします。",
    },
    terms: {
      service: "勤務ルールに沿ったシフト作成の仕組みの設定・カスタマイズの開発、およびサーバーの運用・保守。",
      monthlyPrefix: "規模に応じて、",
    },
  },
  flow: {
    heading: "導入の流れとサポート",
    lead: "勤務ルールの洗い出しから設定、運用開始後の保守まで、弊社が担当します。",
    steps: [
      {
        title: "お問い合わせ・お打ち合わせ",
        body: "メールやオンラインで、今の管理方法と、困っていることをお聞きします。",
      },
      {
        title: "要件整理",
        body: "資格要件・必要人数・連勤など、貴社の勤務ルールを一緒に言葉にして、設定する項目を整理します。",
      },
      {
        title: "設定・開発",
        body: "整理した内容を設定します。必要に応じて、画面や帳票を調整します。",
      },
      {
        title: "運用開始",
        body: "動作を確認してから、運用を始めます。",
      },
      {
        title: "月額で保守",
        body: "サーバーの運用と保守、軽微な修正を、月額で行います。",
      },
    ],
  },
  ogp: {
    kind: "page",
    path: LP_PATH,
    titleLines: ["複雑な勤務ルールの", "シフトを、自動で作成します"],
    titleSize: 40,
    subLines: ["貴社の勤務区分・資格要件・連勤制限に合わせて設定"],
  },
};
