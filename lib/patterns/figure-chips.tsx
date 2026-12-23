/* Pattern: figure-chips (see PATTERNS.md). React, no other dependencies.
   Small line-drawn data graphics for report pages, driven by ONE CSS custom property: set `--p` (0..1) on the
   chip or any ancestor (scrub it with gsap: gsap.to(el, { "--p": 1, scrollTrigger: { scrub: true } })) and
   every stroke draws, every dot and badge pops in on its own sub-range, all in CSS (no per-frame React).
   Kinds:
   - arc:     a ring that draws round a yellow percent badge, a dot riding its end, optional dashed outer ring
   - compare: two columns of boxes (dashed = group A, solid = group B) growing from a centre rule, badges at the ends
   - radial:  "x in y": spokes from a centre badge, x of them drawn out to solid dots, the rest hollow rings
   - grid:    "x in 10": two rows of overlapping circles, x solid and the rest dashed
   - venn:    two (or three, labelled) overlapping circles with a badge in the overlap
   - box:     a rectangle outline that draws with a dashed remainder and a badge on its edge
   - columns: dashed bar columns that rise to their values, the first solid, badges riding the tops
   Colours via props (line, accent, ink) so it works over photos or paper. Static use: pass p={1}.

   <div style={{ "--p": 0 } as CSSProperties} ref={el}>
     <FigureChip kind="arc" value={71} label="71%" dashed />
   </div> */

import type { CSSProperties, ReactNode } from "react";

export type FigureKind = "arc" | "compare" | "radial" | "grid" | "venn" | "box" | "columns";
export type FigureChipProps = {
  kind: FigureKind;
  /** percent for arc / box (0..100) */
  value?: number;
  /** badge text */
  label?: string;
  /** radial / grid: filled count and total */
  x?: number; y?: number;
  /** arc: dashed outer ring */
  dashed?: boolean;
  /** compare: column headings and rows of [label, a%, b%] */
  cols?: [string, string];
  rows?: [string, number, number][];
  /** columns: bars of [label, value%] */
  bars?: [string, number][];
  /** venn: three labelled circles, middle highlighted */
  trio?: [string, string, string];
  line?: string; accent?: string; ink?: string;
  /** fixed progress (otherwise inherited --p) */
  p?: number;
  className?: string;
};

export const FIGURE_CSS = `
.fc{position:relative;width:100%;height:100%;pointer-events:none;color:var(--fc-line)}
.fc svg{display:block;width:100%;height:100%;overflow:visible}
.fc [style*="--a"]{--t:clamp(0,calc((var(--p,0) - var(--a)) / (var(--b) - var(--a))),1)}
.fc .d{stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--t))}
.fc .f{opacity:var(--t)}
.fc .s{transform-box:fill-box;transform-origin:center;transform:scale(var(--t))}
.fc .sx{transform-box:fill-box;transform:scaleX(var(--t))}
.fc .sy{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(var(--t))}
.fc .sx.l{transform-origin:100% 50%}.fc .sx.r{transform-origin:0 50%}
.fc .rot{transform-box:view-box;transform-origin:200px 200px;transform:rotate(calc(var(--t) * var(--deg) * 1deg))}
.fc text{font-family:inherit;font-weight:600;letter-spacing:0}
`;

const R = (a: number, b: number): CSSProperties => ({ ["--a" as string]: a, ["--b" as string]: b });
const pol = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
};

function Badge({ x, y, label, accent, ink, a = 0, b = 0.18, w, small }: { x: number; y: number; label: string; accent: string; ink: string; a?: number; b?: number; w?: number; small?: boolean }) {
  const h = small ? 20 : 26, fs = small ? 9 : 11;
  const bw = w ?? Math.max(h + 6, label.length * fs * 0.62 + (small ? 12 : 18));
  return (
    <g>
      <rect className="s" style={R(a, b)} x={x - bw / 2} y={y - h / 2} width={bw} height={h} rx={h / 2} fill={accent} />
      <text className="f" style={R(b, b + 0.12)} x={x} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fill={ink}>{label}</text>
    </g>
  );
}

export function FigureChip(props: FigureChipProps) {
  const { kind, line = "#fff", accent = "#e7e72b", ink = "#12110e" } = props;
  const style = { ["--fc-line" as string]: line, ...(props.p != null ? { ["--p" as string]: props.p } : {}) } as CSSProperties;
  let body: ReactNode = null;
  let vb = "0 0 400 400";

  if (kind === "arc") {
    const v = Math.max(1, Math.min(100, props.value ?? 50));
    const sweep = (v / 100) * 359.9, s0 = -90 - sweep / 2, s1 = -90 + sweep / 2;
    const [x0, y0] = pol(200, 200, 150, s0), [x1, y1] = pol(200, 200, 150, s1);
    body = (
      <>
        {props.dashed && <circle className="f" style={R(0.45, 0.75)} cx="200" cy="200" r="172" fill="none" stroke={line} strokeWidth="1.2" strokeDasharray="5 5" />}
        <path className="d" style={R(0.12, 0.8)} pathLength={1} d={`M${x0} ${y0} A150 150 0 ${sweep > 180 ? 1 : 0} 1 ${x1} ${y1}`} fill="none" stroke={line} strokeWidth="2" />
        <circle className="s" style={R(0.08, 0.16)} cx={x0} cy={y0} r="4.5" fill={line} />
        <g className="rot" style={{ ...R(0.12, 0.8), ["--deg" as string]: sweep } as CSSProperties}>
          <circle className="s" style={R(0.1, 0.2)} cx={x0} cy={y0} r="9" fill={line} />
        </g>
        <Badge x={200} y={200} label={props.label ?? `${v}%`} accent={accent} ink={ink} a={0} b={0.2} w={62} />
      </>
    );
  } else if (kind === "compare") {
    vb = "0 0 400 260";
    const rows = props.rows ?? [];
    const cols = props.cols ?? ["A", "B"];
    body = (
      <>
        <text className="f" style={R(0, 0.1)} x="186" y="22" textAnchor="end" fontSize="8.5" fill={line}>{cols[0]}</text>
        <text className="f" style={R(0, 0.1)} x="214" y="22" fontSize="8.5" fill={line}>{cols[1]}</text>
        <line className="d" style={R(0, 0.3)} pathLength={1} x1="200" y1="34" x2="200" y2={60 + rows.length * 82} stroke={line} strokeWidth="1" />
        {rows.map(([lab, a, b], i) => {
          const y = 52 + i * 82, wa = (a / 100) * 170, wb = (b / 100) * 170, s = 0.15 + i * 0.12;
          return (
            <g key={i}>
              <rect className="sx l" style={R(s, s + 0.4)} x={190 - wa} y={y} width={wa} height="56" fill="none" stroke={line} strokeWidth="1.2" strokeDasharray="4 4" />
              <rect className="sx r" style={R(s + 0.05, s + 0.45)} x="210" y={y} width={wb} height="56" fill="none" stroke={line} strokeWidth="1.4" />
              <text className="f" style={R(s + 0.3, s + 0.45)} x="222" y={y + 31} fontSize="9" fill={line}>{lab}</text>
              <Badge x={190 - wa} y={y + 28} label={`${a}%`} accent={accent} ink={ink} a={s + 0.38} b={s + 0.46} small />
              <Badge x={210 + wb} y={y + 28} label={`${b}%`} accent={accent} ink={ink} a={s + 0.43} b={s + 0.5} small />
            </g>
          );
        })}
      </>
    );
  } else if (kind === "radial") {
    const y = props.y ?? 10, x = props.x ?? 7;
    body = (
      <>
        {Array.from({ length: y }, (_, i) => {
          const deg = -90 + (360 / y) * i;
          const on = i < x;
          const [ex, ey] = pol(200, 200, on ? 150 : 128, deg);
          const s = 0.15 + (i / y) * 0.5;
          return on ? (
            <g key={i}>
              <line className="d" style={R(s, s + 0.22)} pathLength={1} x1="200" y1="200" x2={ex} y2={ey} stroke={line} strokeWidth="1.3" />
              <circle className="s" style={R(s + 0.18, s + 0.26)} cx={ex} cy={ey} r="8" fill={line} />
            </g>
          ) : (
            <circle key={i} className="s" style={R(s, s + 0.12)} cx={ex} cy={ey} r="9" fill="none" stroke={line} strokeWidth="1.2" />
          );
        })}
        <Badge x={200} y={200} label={props.label ?? `${x} in ${y}`} accent={accent} ink={ink} a={0} b={0.15} />
      </>
    );
  } else if (kind === "grid") {
    const y = props.y ?? 10, x = props.x ?? 8, per = Math.ceil(y / 2);
    body = (
      <>
        {Array.from({ length: y }, (_, i) => {
          const row = Math.floor(i / per), col = i % per;
          const cx = 200 - ((per - 1) * 46) / 2 + col * 46, cy = 172 + row * 56;
          const s = 0.08 + i * 0.06;
          return <circle key={i} className="s" style={R(s, s + 0.12)} cx={cx} cy={cy} r="30" fill="none" stroke={line} strokeWidth="1.3" strokeDasharray={i < x ? undefined : "4 4"} />;
        })}
        <Badge x={200 - ((per - 1) * 46) / 2 + Math.floor(per / 2) * 46} y={172} label={props.label ?? `${x} in ${y}`} accent={accent} ink={ink} a={0.7} b={0.82} small />
      </>
    );
  } else if (kind === "venn") {
    const t = props.trio;
    body = t ? (
      <>
        {[120, 200, 280].map((cx, i) => (
          <circle key={i} className="s" style={R(0.05 + i * 0.12, 0.25 + i * 0.12)} cx={cx} cy="200" r="70" fill="none" stroke={line} strokeWidth="1.3" strokeDasharray={i === 1 ? undefined : "5 5"} />
        ))}
        <text className="f" style={R(0.3, 0.45)} x="92" y="203" textAnchor="middle" fontSize="7.5" fill={line}>{t[0]}</text>
        <text className="f" style={R(0.4, 0.55)} x="308" y="203" textAnchor="middle" fontSize="7.5" fill={line}>{t[2]}</text>
        <Badge x={200} y={200} label={t[1]} accent={accent} ink={ink} a={0.5} b={0.62} small />
      </>
    ) : (
      <>
        <circle className="s" style={R(0.05, 0.3)} cx="160" cy="200" r="72" fill="none" stroke={line} strokeWidth="1.3" />
        <circle className="s" style={R(0.2, 0.45)} cx="240" cy="200" r="72" fill="none" stroke={line} strokeWidth="1.3" />
        <circle className="f" style={R(0.5, 0.7)} cx="240" cy="200" r="90" fill="none" stroke={line} strokeWidth="1" strokeDasharray="4 5" />
        <Badge x={222} y={152} label={props.label ?? ""} accent={accent} ink={ink} a={0.45} b={0.58} small />
      </>
    );
  } else if (kind === "box") {
    const v = (props.value ?? 50) / 100;
    const W = 270, H = 150, x0 = 65, y0 = 125, ws = W * v;
    body = (
      <>
        <path className="d" style={R(0.05, 0.6)} pathLength={1} d={`M${x0 + ws} ${y0} H${x0} V${y0 + H} H${x0 + ws}`} fill="none" stroke={line} strokeWidth="1.4" />
        <path className="f" style={R(0.5, 0.75)} d={`M${x0 + ws} ${y0} H${x0 + W} V${y0 + H} H${x0 + ws}`} fill="none" stroke={line} strokeWidth="1.2" strokeDasharray="4 4" />
        <line className="d" style={R(0.55, 0.75)} pathLength={1} x1={x0 + ws} y1={y0} x2={x0 + ws} y2={y0 + H} stroke={line} strokeWidth="1" />
        <circle className="s" style={R(0.6, 0.7)} cx={x0 + ws} cy={y0} r="7" fill={line} />
        <Badge x={x0 + ws / 2} y={y0 + H / 2} label={props.label ?? `${props.value}%`} accent={accent} ink={ink} a={0} b={0.15} />
      </>
    );
  } else if (kind === "columns") {
    const bars = props.bars ?? [];
    const n = bars.length, gap = 64, w = 44, base = 330, maxH = 230;
    const left = 200 - ((n - 1) * gap) / 2;
    body = (
      <>
        {bars.map(([lab, v], i) => {
          const cx = left + i * gap, h = (v / 100) * maxH, s = 0.05 + i * 0.12;
          return (
            <g key={i}>
              <rect className="sy" style={R(s, s + 0.35)} x={cx - w / 2} y={base - h} width={w} height={h} fill="none" stroke={line} strokeWidth="1.3" strokeDasharray={i === 0 ? undefined : "4 4"} />
              <text className="f" style={R(s, s + 0.15)} x={cx} y={base + 16} textAnchor="middle" fontSize="7" fill={line}>{lab}</text>
              <Badge x={cx} y={base - h} label={`${v}%`} accent={accent} ink={ink} a={s + 0.32} b={s + 0.42} small w={36} />
            </g>
          );
        })}
      </>
    );
  }

  return (
    <div className={`fc ${props.className ?? ""}`} style={style} aria-hidden="true">
      <style>{FIGURE_CSS}</style>
      <svg viewBox={vb}>{body}</svg>
    </div>
  );
}
