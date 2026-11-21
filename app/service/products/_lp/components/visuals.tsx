import type { CSSProperties } from "react";
import type { LpId } from "../config";
import attendanceTheme from "./theme-attendance.module.css";
import deadlineTheme from "./theme-deadline.module.css";
import shiftTheme from "./theme-shift.module.css";

/**
 * ヒーローの図（仕様: design-spec.md §18.8〜18.10）。
 * すべて装飾の抽象図（aria-hidden）。実在しない製品の画面イメージ・氏名・日付・実データは描かない。
 * 画像ファイルは使わず、SVG・CSS・文字だけで描く。
 */

/* ===== shift: 曜日の列に並ぶ色付きの丸いバー ===== */

const SHIFT_COLORS = { A: "#F5B83D", S: "#6DB3F2", N: "#34407A", R: "#E9DCCB" } as const;
/** 行 × 曜日（月〜日）。. は空き */
const SHIFT_GRID = ["AA.SSN.", "S.AA.SN", ".NN.AAS", "AS.NN.A", "N.S.ASA"];

function ShiftWeekVisual() {
  const t = shiftTheme;
  return (
    <div className={t.week} aria-hidden="true">
      <div className={t.weekCard}>
        <svg viewBox="0 0 440 320" className={t.weekSvg} focusable="false">
          {SHIFT_GRID.flatMap((row, j) =>
            Array.from(row).map((cell, i) => {
              const x = 16 + i * 60;
              const y = 24 + j * 56;
              if (cell === ".") {
                return (
                  <rect
                    key={`${j}-${i}`}
                    x={x}
                    y={y}
                    width={52}
                    height={44}
                    rx={12}
                    fill="none"
                    stroke="var(--lx-line)"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                  />
                );
              }
              return (
                <rect
                  key={`${j}-${i}`}
                  className={t.bar}
                  style={{ "--i": i } as CSSProperties}
                  x={x}
                  y={y}
                  width={52}
                  height={44}
                  rx={12}
                  fill={SHIFT_COLORS[cell as keyof typeof SHIFT_COLORS]}
                />
              );
            }),
          )}
        </svg>
      </div>
      <span className={`${t.pill} ${t.pill1}`}>資格要件</span>
      <span className={`${t.pill} ${t.pill2}`}>連勤制限</span>
      <span className={`${t.pill} ${t.pill3}`}>希望休</span>
    </div>
  );
}

/* ===== deadline: 台帳の3行（許認可・資格・点検）と、期限を示す四角 ===== */

const LEDGER_ROWS = [
  { label: "許認可", marks: [18, 52, 86] },
  { label: "資格", marks: [10, 40, 70] },
  { label: "点検", marks: [28, 62, 94] },
] as const;

function DeadlineLedgerVisual() {
  const t = deadlineTheme;
  return (
    <div className={t.ledger} aria-hidden="true">
      <span className={t.ledgerTab}>ひとつの台帳</span>
      <div className={t.ledgerRows}>
        {LEDGER_ROWS.map((row, r) => (
          <div key={row.label} className={t.ledgerRow} style={{ "--r": r } as CSSProperties}>
            <span className={t.ledgerLabel}>{row.label}</span>
            <div className={t.track}>
              <span className={t.trackLine} />
              {row.marks.map((left, k) => (
                <span
                  key={left}
                  className={`${t.marker} ${k === row.marks.length - 1 ? t.markerDue : ""}`}
                  style={{ left: `${left}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className={t.legend}>
        <span className={t.legendItem}>
          <span className={t.legendBox} />
          お知らせ
        </span>
        <span className={t.legendItem}>
          <span className={`${t.legendBox} ${t.legendBoxDue}`} />
          期限日
        </span>
      </p>
    </div>
  );
}

/* ===== attendance: 大きな等幅の時刻と、朱の打刻印 ===== */

function AttendanceTimeVisual() {
  const t = attendanceTheme;
  return (
    <div className={t.time} aria-hidden="true">
      <p className={t.timeBig}>09:00</p>
      <div className={t.timeRule}>
        <span className={t.timeTick} />
        <span className={t.timeLine} />
        <span className={t.timeTick} />
      </div>
      <p className={t.timeBig}>18:00</p>
      <div className={t.stamp}>
        <span className={t.stampInner}>勤</span>
      </div>
    </div>
  );
}

export function HeroVisual({ id }: { id: LpId }) {
  switch (id) {
    case "shift":
      return <ShiftWeekVisual />;
    case "deadline":
      return <DeadlineLedgerVisual />;
    case "attendance":
      return <AttendanceTimeVisual />;
  }
}
