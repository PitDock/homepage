import f from "./figures.module.css";

/*
 * 各セクションの説明図（SVG）。どれも装飾で、同じ内容を本文が持つので aria-hidden にする。
 * 色は figures.module.css のクラスだけで付ける。a=淡い青緑 b=中間 c=濃い青緑 h=あんず
 */

function Svg({ w, h, children }: { w: number; h: number; children: React.ReactNode }) {
  return (
    <svg className={f.svg} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const FILL: Record<string, string> = { a: f.a, b: f.b, c: f.c, h: f.h, "-": f.empty };

/** マス目。rows の文字が色（"-" は空き） */
function Cells({ x, y, rows, s = 28, g = 6 }: { x: number; y: number; rows: string[]; s?: number; g?: number }) {
  return (
    <>
      {rows.flatMap((row, r) =>
        Array.from(row).map((c, i) => (
          <rect key={`${r}-${i}`} x={x + i * (s + g)} y={y + r * (s + g)} width={s} height={s} rx={5} className={FILL[c]} />
        )),
      )}
    </>
  );
}

function Tag({ x, y, w, r = 0, children }: { x: number; y: number; w: number; r?: number; children: string }) {
  return (
    <g transform={`rotate(${r} ${x + w / 2} ${y + 14})`}>
      <rect x={x} y={y} width={w} height={29} rx={5} className={f.tag} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" className={f.t}>
        {children}
      </text>
    </g>
  );
}

function CheckDot({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} className={f.h} />
      <path d={`M${-r * 0.42} 0l${r * 0.3} ${r * 0.34} ${r * 0.56} ${-r * 0.64}`} className={f.lineInk} />
    </g>
  );
}

/* ===== Kumeruとは: 悩み（左）→ 応え（右） ===== */

const ABOUT_BEFORE = [
  <Svg key="0" w={240} h={190}>
    <Cells x={21} y={12} rows={["------", "------", "------", "------", "------"]} />
    <Tag x={16} y={22} w={62} r={-7}>資格</Tag>
    <Tag x={136} y={34} w={62} r={6}>連勤</Tag>
    <Tag x={62} y={82} w={62} r={4}>休憩</Tag>
    <Tag x={122} y={128} w={92} r={-5}>必要人数</Tag>
  </Svg>,
  <Svg key="1" w={240} h={190}>
    <Cells x={21} y={12} rows={["aabaab", "babaab", "abaaba", "aababa", "baabaa"]} />
    <circle cx="112" cy="84" r="44" className={f.lens} />
    <path d="M144 116l34 36" className={f.lensHandle} />
    <text x="112" y="97" textAnchor="middle" className={f.big}>？</text>
  </Svg>,
  <Svg key="2" w={240} h={190}>
    <path d="M22 18h84a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H54L38 90V74H22a10 10 0 0 1-10-10V28a10 10 0 0 1 10-10z" className={f.b} />
    <text x="64" y="53" textAnchor="middle" className={f.tInk}>10日 休</text>
    <g transform="rotate(5 180 74)">
      <rect x="136" y="30" width="90" height="84" rx="6" className={f.tag} />
      <path d="M136 52h90M136 73h90M136 94h90M166 30v84M196 30v84" className={f.hair} />
      <text x="181" y="69" textAnchor="middle" className={f.t}>休</text>
      <text x="211" y="110" textAnchor="middle" className={f.t}>休</text>
    </g>
    <g transform="rotate(-6 84 146)">
      <path d="M40 112h72l16 16v54H40z" className={f.tag} />
      <path d="M54 136h44M54 152h58M54 168h30" className={f.hair} />
    </g>
  </Svg>,
];

const ABOUT_AFTER = [
  <Svg key="0" w={240} h={190}>
    <Cells x={21} y={12} rows={["cba-ab", "ab-cba", "-cabab", "ba-abc", "abcb-a"]} />
    <CheckDot x={215} y={170} r={18} />
  </Svg>,
  <Svg key="1" w={240} h={190}>
    <Cells x={21} y={12} rows={["cba-ab", "ab-cba", "-cahab", "ba-abc", "abcb-a"]} />
    <rect x="119" y="76" width="36" height="36" rx="8" className={f.ring} />
    <path d="M137 116v14" className={f.lineInk} />
    <rect x="72" y="130" width="130" height="36" rx="6" className={f.ink} />
    <text x="137" y="154" textAnchor="middle" className={f.tOn}>ルール違反</text>
  </Svg>,
  <Svg key="2" w={240} h={190}>
    <rect x="16" y="10" width="208" height="172" rx="10" className={f.tag} />
    <path d="M16 20a10 10 0 0 1 10-10h188a10 10 0 0 1 10 10v20H16z" className={f.c} />
    <text x="120" y="32" textAnchor="middle" className={f.tOn}>希望休</text>
    <Cells x={29} y={52} s={26} g={5} rows={["a-aaaa", "aaha-a", "aaaaha", "haa-aa"]} />
  </Svg>,
];

export function AboutFigure({ index }: { index: number }) {
  return (
    <div className={f.pair}>
      <div className={f.before}>{ABOUT_BEFORE[index]}</div>
      <svg className={f.pairArrow} viewBox="0 0 40 24" aria-hidden="true" focusable="false">
        <path d="M2 12h34M26 3l10 9-10 9" />
      </svg>
      <div className={f.after}>{ABOUT_AFTER[index]}</div>
    </div>
  );
}

/* ===== 導入の流れ: 手順のアイコン ===== */

const FLOW = [
  <path key="0" d="M8 10h24v16H20l-7 6v-6H8zM36 18h4v14h-4v5l-6-5h-8" />,
  <path key="1" d="M12 8h24v32H12zM18 17l2 2 4-4M28 17h4M18 26l2 2 4-4M28 26h4M18 34h14" />,
  <path key="2" d="M8 14h20M36 14h4M8 24h6M22 24h18M8 34h18M34 34h6M32 10v8M18 20v8M30 30v8" />,
  <path key="3" d="M10 8h28v32H10zM10 16h28M20 22l10 6-10 6z" />,
  <path key="4" d="M10 22a14 14 0 0 1 25-7M38 26a14 14 0 0 1-25 7M36 7v9h-9M12 41v-9h9" />,
];

export function FlowIcon({ index }: { index: number }) {
  return (
    <svg className={f.flowIcon} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {FLOW[index]}
    </svg>
  );
}
