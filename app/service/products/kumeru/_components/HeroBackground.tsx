import h from "./hero.module.css";

const DIR = "/images/products/kumeru";

/** ヒーローの背景: シフト表のマス目を立体にしたCG 3枚を、ゆっくり切り替える。装飾なので alt は空 */
export function HeroBackground() {
  return (
    <div className={h.bg} aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <picture key={n} className={h.slide}>
          <source media="(max-width: 767px)" srcSet={`${DIR}/hero-${n}-sp.webp`} />
          {/* eslint-disable-next-line @next/next/no-img-element -- 画面幅で縦長・横長の画像を出し分ける */}
          <img
            src={`${DIR}/hero-${n}-pc.webp`}
            alt=""
            width={2400}
            height={1400}
            fetchPriority={n === 1 ? "high" : "low"}
          />
        </picture>
      ))}
    </div>
  );
}
