import type { LpDiagram } from "../_data/types";
import d from "./diagram.module.css";

/*
 * 希望休の収集 → Kumeru で自動作成 → 確認・共有・外部システム連携 の流れ図。
 * 文字は content.ts の mechanism.diagram。矢印とアイコンだけが装飾（aria-hidden）。
 */

const PersonIcon = () => (
  <svg className={d.icon} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <circle cx="16" cy="10" r="6" />
    <path d="M4 28a12 12 0 0 1 24 0" />
  </svg>
);

/** 3つに分かれる線のうち1本。横線は CSS で各列に引く */
const Down = () => <span className={d.down} aria-hidden="true" />;

export function FlowDiagram({ diagram }: { diagram: LpDiagram }) {
  return (
    <div className={d.frame}>
      <div className={d.collect}>
        <p className={d.collectLabel}>{diagram.collect.label}</p>
        <ul className={d.people} role="list">
          {diagram.collect.items.map((item) => (
            <li key={item.who} className={d.person}>
              <PersonIcon />
              <div>
                <p className={d.who}>{item.who}</p>
                <p className={d.wish}>{item.wish}</p>
              </div>
              <Down />
            </li>
          ))}
        </ul>
      </div>

      <div className={d.core}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
        <img className={d.coreLogo} src={diagram.core.logo} alt="Kumeru" width={204} height={48} />
        <p className={d.coreText}>{diagram.core.text}</p>
      </div>

      <ol className={d.outputs} role="list">
        {diagram.outputs.map((out, i) => (
          <li key={out.title} className={d.output}>
            <Down />
            <div className={d.card}>
              <p className={d.cardTitle}>
                <span className={d.num} aria-hidden="true">
                  {`0${i + 1}`}
                </span>
                {out.title}
              </p>
              <ul className={d.pills} role="list">
                {out.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {out.more && <p className={d.more}>など</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
