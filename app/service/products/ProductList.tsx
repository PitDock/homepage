import Image from "next/image";
import { Fragment } from "react";
import s from "../../components/sub/sub.module.css";
import { DUOSUB_CONTACT_URL, GENTLE_DIARY_CONTACT_URL, KUMERU_CONTACT_URL } from "./contact-links";
import { KumeruFlow } from "./KumeruFlow";
import ps from "./products.module.css";

/*
 * プロダクト一覧の早見表と3件の紹介（design-spec.md §25）。
 * 構成はプロダクトごとに変えているため、共通カードにはまとめていない。
 */

const ArrowDown = () => (
  <svg className={ps.arrowDown} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
    <path d="M10 2v15M4 11l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

function Tags({ items }: { items: string[] }) {
  return (
    <ul className={`${s.tags} ${ps.tags}`} role="list" aria-label="タグ">
      {items.map((t) => (
        <li key={t} className={`${s.tag} ${ps.tag}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** LPへのリンク（クリック範囲は CSS で面全体に広げる）と、専用フォームへのリンク */
function Actions({ href, name, contactHref }: { href: string; name: string; contactHref: string }) {
  const external = contactHref.startsWith("http");
  return (
    <div className={ps.actions}>
      <a className={ps.cta} href={href}>
        {name}を詳しく見る
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          <path d="M2 10h15M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>
      <a
        className={ps.contact}
        href={contactHref}
        aria-label={`${name}のお問い合わせ${external ? "（新しいタブで開きます）" : ""}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        お問い合わせ
      </a>
    </div>
  );
}

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <dl className={ps.spec}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </dl>
  );
}

function Claim({ lines }: { lines: string[] }) {
  return (
    <p className={ps.claim}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  );
}

export function ProductIndex() {
  return (
    <nav className={ps.indexNav} aria-label="プロダクトの早見表">
      <ul className={ps.index} role="list">
        <li>
          <a className={ps.indexLink} href="#kumeru">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
            <img className={ps.indexIcon} src="/brand/kumeru/kumeru-symbol.svg" alt="" width={48} height={48} />
            <span className={ps.indexText}>
              <span className={ps.indexPoint}>どんなに複雑なシフトも自動で作成</span>
              <span className={ps.indexName}>Kumeru</span>
            </span>
            <ArrowDown />
          </a>
        </li>
        <li>
          <a className={ps.indexLink} href="#duosub">
            <Image
              className={ps.indexIcon}
              src="/images/products/Duosub/duosub-icon.webp"
              alt=""
              width={48}
              height={48}
            />
            <span className={ps.indexText}>
              <span className={ps.indexPoint}>スマホで2言語字幕を表示できる</span>
              <span className={ps.indexName}>Duosub</span>
            </span>
            <ArrowDown />
          </a>
        </li>
        <li>
          <a className={ps.indexLink} href="#gentle-diary">
            <Image className={ps.indexIcon} src="/images/products/GentleDiary.png" alt="" width={48} height={48} />
            <span className={ps.indexText}>
              <span className={ps.indexPoint}>プライバシーに配慮した見守り</span>
              <span className={ps.indexName}>Gentle Diary</span>
            </span>
            <ArrowDown />
          </a>
        </li>
      </ul>
    </nav>
  );
}

export function KumeruItem() {
  return (
    <li className={`${ps.product} ${ps.kumeru}`} id="kumeru">
      <div className={ps.kHead}>
        <h2 className={ps.kLogo}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
          <img src="/brand/kumeru/kumeru-logo-horizontal.svg" alt="Kumeru" width={204} height={48} />
        </h2>
        <Tags items={["法人向け", "シフト作成"]} />
      </div>
      <div className={ps.kLead}>
        <div>
          <p className={ps.kind}>複雑な勤務ルールのシフトを自動で作成</p>
          <Claim lines={["どんなに複雑な勤務ルールも、", "思いどおりに設定。"]} />
        </div>
        <div>
          <p className={ps.desc}>
            「必ず有資格者がいるようにする」「新人はベテランと組む」のような、現場ならではの細かい条件まで設定できます。かゆいところに手が届く、シフト自動作成サービスです。
          </p>
          <Actions href="/service/products/kumeru" name="Kumeru" contactHref={KUMERU_CONTACT_URL} />
        </div>
      </div>
      <div className={ps.kFigure}>
        <KumeruFlow />
      </div>
      <Spec label="対象の例">複数店舗の飲食、ホテル・旅館、学習塾・教室、クリニック・薬局、介護事業所など</Spec>
    </li>
  );
}

export function DuosubItem() {
  return (
    <li className={`${ps.product} ${ps.duosub}`} id="duosub">
      <div className={ps.dText}>
        <h2 className={ps.dLogo}>
          <Image
            src="/images/products/Duosub/duosub-logo.png"
            alt="Duosub"
            width={901}
            height={250}
            sizes="(max-width: 767px) 190px, 260px"
          />
        </h2>
        <p className={ps.kind}>動画で楽しく英語学習</p>
        <Claim lines={["映画もドラマもYouTubeも、", "2言語字幕で楽しく学べる。"]} />
        <ul className={ps.merits} role="list" aria-label="Duosubの強み">
          <li>多くの映画や海外ドラマに対応</li>
          <li>スマホで英語と日本語の字幕を同時に表示</li>
          <li>YouTubeにも対応。ちょっとした時間に、リアルな英語を学べる</li>
        </ul>
        <Actions href="/service/products/duosub" name="Duosub" contactHref={DUOSUB_CONTACT_URL} />
        <Spec label="料金">
          全機能無料（広告あり）。サブスクプランに加入すると、広告なしで全機能が利用できます。
        </Spec>
        <Tags items={["iOS / Android", "英語学習"]} />
      </div>
      <div className={ps.dVisual}>
        <div className={ps.dPhone}>
          <Image
            src="/images/products/Duosub/app-screenshot.png"
            alt="Duosubの字幕画面。上に動画、下に英語と日本語の字幕が行ごとに並んでいる"
            width={1378}
            height={2674}
            sizes="(max-width: 767px) 206px, 316px"
            quality={85}
          />
          <span className={`${ps.dNote} ${ps.dEn}`}>英語の字幕</span>
          <span className={`${ps.dNote} ${ps.dJa}`}>日本語の字幕</span>
        </div>
      </div>
    </li>
  );
}

export function GentleDiaryItem() {
  return (
    <li className={`${ps.product} ${ps.gentle}`} id="gentle-diary">
      <div className={ps.gVisual}>
        <div className={ps.gentlePhone}>
          <Image
            src="/images/products/GentleDiary/timeline.jpg"
            alt=""
            width={1168}
            height={2093}
            sizes="(max-width: 767px) 188px, 304px"
          />
        </div>
        <div className={ps.gentleCard}>
          <Image
            src="/images/products/GentleDiary/diary_card.jpg"
            alt="Gentle Diaryの日記の表示例。「13:20頃 東京スカイツリー周辺」「13:40頃 自宅付近」のように、おおよその時刻と場所が並ぶ"
            width={1127}
            height={628}
            sizes="(max-width: 767px) 270px, 440px"
          />
        </div>
      </div>
      <div className={ps.gText}>
        <h2 className={ps.gLogo}>
          <Image
            src="/images/products/GentleDiary.png"
            alt=""
            width={1024}
            height={788}
            sizes="(max-width: 767px) 64px, 104px"
          />
          <span>Gentle Diary</span>
        </h2>
        <p className={ps.kind}>リアルタイム共有しない位置情報日記</p>
        <Claim lines={["プライバシーを守りながら、", "安心を届け合える。"]} />
        <p className={ps.desc}>
          現在地は見せず、1日の行動をおおよその時刻と場所の日記にして、承認した相手にだけ届けます。見せすぎないから、ちょうどいい距離でつながれます。
        </p>
        <Actions href="/service/products/gentle-diary" name="Gentle Diary" contactHref={GENTLE_DIARY_CONTACT_URL} />
        <Spec label="料金">すべての機能を無料で使えます（アプリ内に広告が表示されます）</Spec>
        <Tags items={["iOS / Android", "位置情報共有", "見守り", "プライバシー重視"]} />
      </div>
    </li>
  );
}
