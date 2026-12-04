import type { ReactNode } from "react";

/* Thinkwell cast builder: flat, layered SVG people with rubber-hose limbs, rigged for lib/patterns/hose-rig.
   Every character in the replica is an original design described by a PersonCfg. */

export const C = {
  g: "#8ED462", y: "#F5E211", y2: "#E3CF0B", r: "#FF705D", r2: "#E85A48", b: "#2BA0FF", b2: "#1C7FD6", p: "#EBC1FF", p2: "#D9A2F5",
  ink: "#2C2E2A", cream: "#F5F1E4", w: "#FFFFFF", beige: "#E0DBCE", o: "#FF9F43",
  s1: "#FFD8BE", s2: "#F1B48A", s3: "#C98756", s4: "#8E5634", s5: "#5E3820", lil: "#C7A6FF",
};

export type P2 = [number, number];
export type Arm = { sh: P2; h: P2; len: number; c: string; w?: number; bow?: number; front?: boolean; hand?: ReactNode; handParent?: string; orient?: boolean; skin?: string; noHand?: boolean };
export type Leg = { hip: P2; f: P2; len: number; c: string; w?: number; bow?: number; front?: boolean; shoe: string; flip?: boolean; footParent?: string; noShoe?: boolean };
export type Face = { eyes: [P2, P2]; white?: boolean; eyeR?: number; mouth: P2; m?: number; brows?: boolean; cheeks?: boolean; glasses?: string; lashes?: boolean };
export type PersonCfg = {
  root: P2;
  torso: { d: string; c: string; pivot: P2; detail?: ReactNode };
  head: { cx: number; cy: number; rx: number; ry: number; skin: string; pivot?: P2; back?: ReactNode; front?: ReactNode; face: Face; extra?: ReactNode };
  arms: { L: Arm; R: Arm };
  legs: { L: Leg; R: Leg };
  back?: ReactNode;   // props behind the figure (inside root)
  front?: ReactNode;  // props in front (inside root)
  over?: ReactNode;   // props in front, outside the root part
};

const Mouths = ({ x, y, m }: { x: number; y: number; m: number }) => (
  <g>
    <g data-mouth="smile"><path d={`M${x - m} ${y - m * 0.15}Q${x} ${y + m * 0.85} ${x + m} ${y - m * 0.15}`} fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" /></g>
    <g data-mouth="open">
      <path d={`M${x - m * 1.05} ${y - m * 0.2}Q${x} ${y + m * 1.7} ${x + m * 1.05} ${y - m * 0.2}Z`} fill={C.ink} />
      <path d={`M${x - m * 0.82} ${y - m * 0.08}L${x + m * 0.82} ${y - m * 0.08}L${x + m * 0.7} ${y + m * 0.22}L${x - m * 0.7} ${y + m * 0.22}Z`} fill={C.w} />
      <ellipse cx={x + m * 0.12} cy={y + m * 0.85} rx={m * 0.45} ry={m * 0.26} fill={C.r} />
    </g>
    <g data-mouth="o"><ellipse cx={x} cy={y + m * 0.2} rx={m * 0.36} ry={m * 0.48} fill={C.ink} /></g>
    <g data-mouth="flat"><path d={`M${x - m * 0.6} ${y + m * 0.15}L${x + m * 0.6} ${y + m * 0.15}`} stroke={C.ink} strokeWidth={3} strokeLinecap="round" /></g>
  </g>
);

export function FaceG({ f }: { f: Face }) {
  const r = f.eyeR ?? (f.white ? 7.5 : 4.4);
  const m = f.m ?? 10;
  return (
    <g>
      {f.cheeks && f.eyes.map(([x, y], i) => <ellipse key={i} cx={x + (i ? 6 : -6)} cy={y + 14} rx={7} ry={4.5} fill={C.r} opacity={0.35} />)}
      <g data-eyes="">
        {f.eyes.map(([x, y], i) => (
          <g key={i}>
            {f.white && <ellipse cx={x} cy={y} rx={r} ry={r * 1.12} fill={C.w} stroke={C.ink} strokeWidth={1.6} />}
            <circle data-pupil={f.white ? r * 0.45 : 2.6} cx={x} cy={y} r={f.white ? r * 0.48 : r} fill={C.ink} />
            {f.lashes && <path d={`M${x + (i ? 4 : -4)} ${y - r - 1}l${i ? 5 : -5} -4`} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />}
          </g>
        ))}
      </g>
      {f.brows && f.eyes.map(([x, y], i) => <path key={i} data-brow={i} d={`M${x - 6} ${y - r - 6}Q${x} ${y - r - 10} ${x + 6} ${y - r - 6}`} fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />)}
      {f.glasses && (
        <g fill="none" stroke={f.glasses} strokeWidth={2.6}>
          {f.eyes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r + 7} />)}
          <path d={`M${f.eyes[0][0] + r + 7} ${f.eyes[0][1]}L${f.eyes[1][0] - r - 7} ${f.eyes[1][1]}`} />
        </g>
      )}
      <Mouths x={f.mouth[0]} y={f.mouth[1]} m={m} />
    </g>
  );
}

const Hand = ({ r, skin }: { r: number; skin: string }) => (
  <g>
    <circle r={r} fill={skin} />
    <path d={`M${r * 0.15} ${-r * 0.75}q${r * 0.55} ${-r * 0.25} ${r * 0.62} ${r * 0.25}`} fill="none" stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
  </g>
);

const Shoe = ({ c, w, flip }: { c: string; w: number; flip?: boolean }) => {
  const s = flip ? -1 : 1, k = w / 28;
  return (
    <g transform={`scale(${s * k} ${k})`}>
      <path d="M-16 -8Q-16 -16 -6 -15L8 -12Q30 -10 32 2Q33 10 24 10L-14 10Q-18 10 -17 2Z" fill={c} />
      <path d="M-17 6L31 6" stroke={C.ink} strokeWidth={2} />
      <path d="M2 -12q2 6 -2 10" fill="none" stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** builds one figure: returns its markup and its joint table (merge tables when several share one SVG) */
export function person(cfg: PersonCfg, pre = "", skin = cfg.head.skin) {
  const T = `${pre}torso`, H = `${pre}head`, R = `${pre}root`;
  const joints: Record<string, [number, number, string?]> = {};
  const limb = (name: string, a: string, b: string, aPt: P2, bPt: P2, aParent: string, bParent: string | undefined, len: number, c: string, w: number, bow: number) => {
    joints[pre + a] = [aPt[0], aPt[1], aParent];
    joints[pre + b] = bParent ? [bPt[0], bPt[1], bParent] : [bPt[0], bPt[1], R];
    return <path key={name} data-limb={pre + name} data-a={pre + a} data-b={pre + b} data-len={len} data-bow={bow} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
  };
  const arm = (k: "L" | "R") => {
    const a = cfg.arms[k], w = a.w ?? 24;
    return (
      <g key={"arm" + k}>
        {limb("arm" + k, "sh" + k, "h" + k, a.sh, a.h, T, a.handParent ? pre + a.handParent : undefined, a.len, a.c, w, a.bow ?? (k === "L" ? 1 : -1))}
        {!a.noHand && (
          <g data-end={pre + "h" + k} data-orient={a.orient ? pre + "arm" + k : undefined}>
            {a.hand}
            <Hand r={w * 0.62} skin={a.skin ?? skin} />
          </g>
        )}
      </g>
    );
  };
  const leg = (k: "L" | "R") => {
    const l = cfg.legs[k], w = l.w ?? 28;
    return (
      <g key={"leg" + k}>
        {limb("leg" + k, "hip" + k, "f" + k, l.hip, l.f, T, l.footParent ? pre + l.footParent : undefined, l.len, l.c, w, l.bow ?? (k === "L" ? 1 : -1))}
        {!l.noShoe && <g data-end={pre + "f" + k}><Shoe c={l.shoe} w={w} flip={l.flip} /></g>}
      </g>
    );
  };
  const back = [cfg.legs.L.front ? null : leg("L"), cfg.legs.R.front ? null : leg("R"), cfg.arms.L.front ? null : arm("L"), cfg.arms.R.front ? null : arm("R")];
  const front = [cfg.legs.L.front ? leg("L") : null, cfg.legs.R.front ? leg("R") : null, cfg.arms.L.front ? arm("L") : null, cfg.arms.R.front ? arm("R") : null];
  const hd = cfg.head;
  const node = (
    <g data-part={R} data-pivot={cfg.root.join(" ")}>
      {cfg.back}
      {back}
      <g data-part={T} data-pivot={cfg.torso.pivot.join(" ")}>
        <path d={cfg.torso.d} fill={cfg.torso.c} />
        {cfg.torso.detail}
        <g data-part={H} data-pivot={(hd.pivot ?? [hd.cx, hd.cy + hd.ry]).join(" ")}>
          {hd.back}
          <ellipse cx={hd.cx} cy={hd.cy} rx={hd.rx} ry={hd.ry} fill={hd.skin} />
          <FaceG f={hd.face} />
          {hd.front}
          {hd.extra}
        </g>
      </g>
      {front}
      {cfg.front}
    </g>
  );
  return { node, joints };
}

/** wraps one or more figures in an SVG carrying the merged joint table */
export function Fig({ vb, o = [0, 0], joints, children, className, label }: { vb: P2; o?: P2; joints: Record<string, [number, number, string?]>; children: ReactNode; className?: string; label?: string }) {
  return (
    <svg className={`tw-fig ${className ?? ""}`} viewBox={`${o[0]} ${o[1]} ${vb[0]} ${vb[1]}`} data-joints={JSON.stringify(joints)} role="img" aria-label={label} overflow="visible">
      {children}
    </svg>
  );
}
