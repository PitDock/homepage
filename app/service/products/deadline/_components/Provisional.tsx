import lp from "./lp.module.css";

/** 確認用（preview）の表示でだけ、未確定の数字の横に出す「仮」の印 */
export function ProvisionalMark({ show }: { show: boolean }) {
  if (!show) return null;
  return <span className={lp.provisionalMark}>仮</span>;
}

export function ProvisionalBanner({ children }: { children: React.ReactNode }) {
  return (
    <div className={lp.provisionalBanner} data-lp-part="banner" role="note">
      {children}
    </div>
  );
}
