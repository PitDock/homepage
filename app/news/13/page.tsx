import type { Metadata } from "next";
import { createPageMetadata } from "../../../lib/seo/metadata";
import { HOME_OG_IMAGE, SITE_NAME } from "../../../lib/seo/site";
import SubPage from "../../components/sub/SubPage";
import PageHero from "../../components/sub/PageHero";
import s from "../../components/sub/sub.module.css";
import ns from "../newsArticle.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "BASEFOOD杯 第20回全日本学生剣道オープン大会に協賛しました | PitDock株式会社",
  description:
    "PitDock株式会社は、2026年12月19日・20日に北ガスアリーナ札幌46で開催される「BASEFOOD杯 第20回全日本学生剣道オープン大会」に協賛し、大会プログラムに広告を掲載しました。出場選手と運営を支える学生スタッフの皆さんを応援しています。",
  path: "/news/13",
  // ページ別OGPは作らず、トップページの画像を使う
  image: HOME_OG_IMAGE,
  imageAlt: SITE_NAME,
  type: "article",
  keywords: [
    "PitDock",
    "協賛",
    "BASEFOOD杯",
    "全日本学生剣道オープン大会",
    "学生剣道",
    "剣道",
    "北海道学生剣道連盟",
    "北ガスアリーナ札幌46",
    "札幌",
    "小山望海",
  ],
});

export default function News13Page() {
  return (
    <SubPage>
      <PageHero
        breadcrumbs={[
          { label: "ホーム", href: "/" },
          { label: "News", href: "/news" },
          { label: "全日本学生剣道オープン大会への協賛" },
        ]}
        title="BASEFOOD杯 第20回全日本学生剣道オープン大会に協賛いたしました。"
        titleSize="long"
      />

      <section className={s.section}>
        <div className={s.inner}>
          <article className={ns.article}>
            <p className={ns.meta}>2026年12月19日</p>

            <div className={ns.body}>
              <p>
                このたびPitDock株式会社は、2026年12月19日（土）・20日（日）に北ガスアリーナ札幌46で開催される「BASEFOOD杯 第20回全日本学生剣道オープン大会」（主管：北海道学生剣道連盟）に協賛し、大会プログラムに広告を掲載いたしました。
              </p>
              <p>
                弊社代表の小山望海は、北海道大学体育会剣道部の出身で、北海道学生剣道連盟の幹事長として、さまざまな大会の運営に携わってきました。
              </p>
              <p>
                大会の裏には、準備を重ねてきた学生スタッフの努力があります。かつて運営側にいた一人として、そのことを身をもって知っているからこそ、今度は協賛という形で学生の皆さんを支えたいと考えました。
              </p>
              <p>
                出場される選手の皆さん、運営を支える学生スタッフの皆さんが、2日間全力を出し切れるよう、心より応援しております。
              </p>
            </div>

            <h2 className={ns.changeTableHeading}>
              <img src="/brand/p-mark.svg" alt="" className={ns.pMark} width={36} height={30} />
              <span>掲載広告</span>
            </h2>
            <figure className={ns.adFigure}>
              <a
                href="/images/news/13/program-ad.png"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="掲載広告を拡大表示（新しいタブ）"
                className={ns.adMat}
              >
                <img
                  src="/images/news/13/program-ad.png"
                  alt="大会プログラムに掲載したPitDock株式会社の広告。「選手の皆さんの健闘を、心より応援しています。」のメッセージと、代表 小山望海のプロフィール、無料相談のご案内を掲載"
                  width={1588}
                  height={1120}
                  loading="lazy"
                  className={ns.adImage}
                />
              </a>
              <figcaption className={ns.adCaption}>大会プログラム掲載広告（A5横）</figcaption>
            </figure>

            <h2 className={ns.changeTableHeading}>
              <img src="/brand/p-mark.svg" alt="" className={ns.pMark} width={36} height={30} />
              <span>大会概要</span>
            </h2>
            <dl className={`${s.dataTable} ${ns.changeTable}`}>
              <div className={s.dataRow}>
                <dt className={s.dataLabel}>大会名</dt>
                <dd className={s.dataValue}>BASEFOOD杯 第20回全日本学生剣道オープン大会</dd>
              </div>
              <div className={s.dataRow}>
                <dt className={s.dataLabel}>会期</dt>
                <dd className={s.dataValue}>2026年12月19日（土）・20日（日）</dd>
              </div>
              <div className={s.dataRow}>
                <dt className={s.dataLabel}>会場</dt>
                <dd className={s.dataValue}>北ガスアリーナ札幌46</dd>
              </div>
              <div className={s.dataRow}>
                <dt className={s.dataLabel}>主管</dt>
                <dd className={s.dataValue}>北海道学生剣道連盟</dd>
              </div>
            </dl>

            <ul className={ns.linkList}>
              <li>
                <a href="/company-info" className={s.textLink}>会社概要はこちら</a>
              </li>
              <li>
                <a href="/news" className={s.textLink}>ニュース一覧へ戻る</a>
              </li>
            </ul>
          </article>
        </div>
      </section>
    </SubPage>
  );
}
