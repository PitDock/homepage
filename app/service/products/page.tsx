import SubPage from "../../components/sub/SubPage";
import PageHero from "../../components/sub/PageHero";
import SectionHeading from "../../components/sub/SectionHeading";
import CtaBand from "../../components/sub/CtaBand";
import s from "../../components/sub/sub.module.css";
import { DuosubItem, GentleDiaryItem, KumeruItem, ProductIndex } from "./ProductList";
import ps from "./products.module.css";

const CONTACT_URL = "/contact";
const PRODUCT_CONTACT_URL = "https://forms.gle/9EPiyGuYy5HdvDVZ8";

export default function ProductsPage() {
  return (
    <SubPage>
      <div className={ps.root}>
        <PageHero
          breadcrumbs={[
            { label: "ホーム", href: "/" },
            { label: "サービス", href: "/#services" },
            { label: "プロダクト" },
          ]}
          en={["Our", "Products."]}
          title="プロダクト"
          lead="PitDockが開発・運営するプロダクトを、それぞれの強みとあわせてご紹介します。"
        >
          <ProductIndex />
        </PageHero>

        <section className={s.section} aria-label="プロダクト一覧">
          <div className={s.inner}>
            <ul className={ps.list} role="list">
              <KumeruItem />
              <DuosubItem />
              <GentleDiaryItem />
            </ul>
            <p className={ps.ask}>
              <a href={PRODUCT_CONTACT_URL} target="_blank" rel="noopener noreferrer" className={s.btnOutline}>
                プロダクトについて問い合わせる
              </a>
            </p>
          </div>
        </section>

        <section className={`${s.section} ${ps.reason}`}>
          <div className={`${s.inner} ${s.block}`}>
            <SectionHeading>PitDockがプロダクトをつくる理由</SectionHeading>
            <p className={`${s.body} ${s.narrow}`}>
              コンサルティング・開発の現場や日常生活で感じた課題や「あったらいいな」を、プロダクトに変えています。<br />
              ユーザー目線と開発者目線を兼ね備えたチームが、使いやすさと品質にこだわって開発・運営しています。
            </p>
          </div>
        </section>

        <CtaBand
          heading="プロダクト開発のご相談もお気軽に。"
          body="アプリやサービスのアイデアをお持ちの方は、ぜひ一度ご相談ください。"
          href={CONTACT_URL}
          label="無料相談を予約する"
        />
      </div>
    </SubPage>
  );
}
