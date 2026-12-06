import type { LpLayer, LpLayerRow, LpNotice } from "../data/types";
import b from "./parts.module.css";

/*
 * 共通の sections.tsx からも呼ばれる、データ駆動の小さな部品（shift / deadline / billing）。
 */

/** 末尾の補足（最終確認は人 / プラン名・任意・オプション・AIなしの括弧）を別の要素にする（見せ方はテーマ） */
const PLAN_NOTE = /^(.*?)(（(?:[^（）]*最終確認は人が行います|スタンダード|プレミアム|任意|オプション|AIなし)）)$/;

/** 文言・読み上げはそのまま、末尾の補足だけを別の要素にする。該当しない文字列はそのまま返す */
export function withPlanNote(text: string): React.ReactNode {
  const m = PLAN_NOTE.exec(text);
  if (!m) return text;
  return (
    <>
      {m[1]}
      <span className={b.planNote} data-lp-part="plan-note">
        {m[2]}
      </span>
    </>
  );
}

/**
 * 解決のしかた: ベース（左）とカスタマイズの例（右）を行ごとに対応させた表。
 * 767px 以下ではカード表示にするため、表の意味が失われないよう role を明示している。
 */
export function LayerRows({ base, custom, rows }: { base: LpLayer; custom: LpLayer; rows: LpLayerRow[] }) {
  return (
    <table className={b.layerRows} data-lp-part="layer-rows" role="table">
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader" className={b.layerHead} data-col="base">
            {base.title}
            {base.sub && <span className={b.layerHeadSub}>{base.sub}</span>}
          </th>
          <td aria-hidden="true" className={b.layerPlusCell} />
          <th scope="col" role="columnheader" className={b.layerHead} data-col="custom">
            {custom.title}
            {custom.sub && <span className={b.layerHeadSub}>{custom.sub}</span>}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.base} role="row" className={b.layerRow}>
            <td role="cell" className={b.layerBase} data-label={base.label ?? "ベース"} data-col="base">
              {row.base}
            </td>
            <td aria-hidden="true" className={b.layerPlusCell}>
              <span className={b.rowPlus} data-lp-part="row-plus">
                ＋
              </span>
            </td>
            <td role="cell" className={b.layerCustom} data-label={custom.label ?? "カスタマイズの例"} data-col="custom">
              {row.custom.length === 1 ? (
                withPlanNote(row.custom[0])
              ) : (
                <ul className={b.layerCustomList}>
                  {row.custom.map((item) => (
                    <li key={item}>{withPlanNote(item)}</li>
                  ))}
                </ul>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** データの扱い: 注意事項を1つの枠にまとめる（dataNoticeTitle があるときだけ） */
export function NoticeGroup({ title, notices }: { title: string; notices: LpNotice[] }) {
  return (
    <div className={b.noticeGroup} data-lp-part="notice-group" role="note" aria-labelledby="lp-notice-group-title">
      <h3 className={b.noticeGroupTitle} id="lp-notice-group-title">
        <span className={b.boundaryIcon} data-lp-part="notice-icon" aria-hidden="true" />
        {title}
      </h3>
      <ul className={b.noticeGroupList} role="list">
        {notices.map((n) => (
          <li key={n.label}>
            <p className={b.noticeGroupLabel}>{n.label}</p>
            <p className={b.noticeGroupBody}>{n.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
