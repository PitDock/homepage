import { Fragment } from "react";
import { content } from "./kumeru/_data/content";
import ps from "./products.module.css";

/*
 * Kumeru LP の流れ図（kumeru/_components/FlowDiagram.tsx）を一覧用に縮めたもの。
 * 文字は LP の content.ts と共有し、中央の文だけ一覧用に短くしている。
 */

const { diagram } = content.mechanism;

/** 狭い列で不自然な位置で折れないように、この語の直前でだけ改行を許す（図は word-break: keep-all） */
const BREAK_BEFORE = /(?=休みたい|お迎え|確認$|共有$|と連携$)/;

function Breakable({ text }: { text: string }) {
  return text.split(BREAK_BEFORE).map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}

const PersonIcon = () => (
  <svg className={ps.fdIcon} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <circle cx="16" cy="10" r="6" />
    <path d="M4 28a12 12 0 0 1 24 0" />
  </svg>
);

export function KumeruFlow() {
  return (
    <div className={ps.fd}>
      <p className={ps.fdLabel}>{diagram.collect.label}</p>
      <ul className={ps.fdPeople} role="list">
        {diagram.collect.items.map((item) => (
          <li key={item.who}>
            <PersonIcon />
            <span>
              <small>{item.who}</small>
              <Breakable text={item.wish} />
            </span>
          </li>
        ))}
      </ul>
      <div className={ps.fdCore}>
        {/* eslint-disable-next-line @next/next/no-img-element -- SVGをそのまま出す（最適化不要） */}
        <img src={diagram.core.logo} alt="Kumeru" width={204} height={48} />
        <p>
          希望を1か所に集め、
          <wbr />
          ルールに沿って
          <wbr />
          シフトを自動で作成
        </p>
      </div>
      <ol className={ps.fdOuts} role="list">
        {diagram.outputs.map((out) => (
          <li key={out.title}>
            <p>
              <Breakable text={out.title} />
            </p>
            <span>
              {out.items.map((item, i) => (
                <Fragment key={item}>
                  {i > 0 && <br />}
                  {item}
                </Fragment>
              ))}
              {out.more && "など"}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
