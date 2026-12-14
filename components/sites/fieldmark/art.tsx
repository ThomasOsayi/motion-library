/* Fieldmark drawings: all our own SVG (athletes, court lines, icons, the isometric park, sample crests) and a light
   CSS 3D court used in the floating "explore in 3D" cards and the viewer. */

const S = { stroke: "#161616", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Footballer: hands on hips, one boot resting on the ball. */
export const Footballer = () => (
  <svg viewBox="0 0 140 200" aria-hidden="true" className="fm-ath">
    <g {...S} fill="#fff">
      <path d="M66 12c9-5 19 0 20 9 1 7-3 12 1 19-9 1-13-6-13-13" />
      <ellipse cx="64" cy="25" rx="11.5" ry="13.5" />
      <path d="M53 22c3-11 19-13 23-2" fill="none" />
      <path d="M59 38v6h10v-6" />
      <path d="M45 48c6-4 12-6 19-6s13 2 19 6l9 17-10 5-5-7 1 36H50l1-36-5 7-10-5z" />
      <path d="M38 67l-11 15 20 11" fill="none" />
      <path d="M90 67l11 15-20 11" fill="none" />
      <path d="M50 99h30l5 27H67l-3-13-2 13H46z" />
      <path d="M49 126l-2 44M60 126l-1 44" fill="none" />
      <path d="M46 168h14l11 6v5H43z" />
      <path d="M70 126l10 20 5 17M82 126l8 19 8 14" fill="none" />
      <path d="M84 162l15-5 8 8-3 5H87z" />
      <circle cx="108" cy="183" r="12" />
      <path d="M108 175l6 4-2 7h-8l-2-7z" fill="#161616" />
      <path d="M108 175v-4M114 179l5-2M112 186l3 5M104 186l-3 5M102 179l-5-2" fill="none" />
    </g>
  </svg>
);

/** Basketball player: spinning the ball on one finger. */
export const Baller = () => (
  <svg viewBox="0 0 140 200" aria-hidden="true" className="fm-ath">
    <g {...S} fill="#fff">
      <g className="fm-spin">
        <circle cx="38" cy="14" r="12" />
        <path d="M26 14h24M38 2v24M29 6c6 5 6 11 0 16M47 6c-6 5-6 11 0 16" fill="none" />
      </g>
      <path d="M38 27v8" fill="none" />
      <path d="M62 30c-8 2-10 12-8 26 4 6 26 6 30 0 2-14 0-24-8-26" />
      <ellipse cx="69" cy="42" rx="11" ry="13" />
      <path d="M58 40c4-10 17-11 22-1" fill="none" />
      <path d="M64 55v6h10v-6" />
      <path d="M52 64c5-3 11-4 17-4s12 1 17 4l2 40H50z" />
      <path d="M55 66c-6-4-10-14-13-24l-4-8" fill="none" />
      <path d="M85 66l10 18-14 12" fill="none" />
      <path d="M50 104h38l3 34H72l-3-16-3 16H47z" />
      <path d="M51 138l1 36M62 138l-1 36M76 138l2 36M87 138l-2 36" fill="none" />
      <path d="M49 172h14l8 6v5H46zM75 172h13l9 6v5H72z" />
    </g>
  </svg>
);

/** Keeper: crouched and ready, arms wide (FAQ). */
export const Keeper = () => (
  <svg viewBox="0 0 160 190" aria-hidden="true" className="fm-ath">
    <g {...S} fill="#fff">
      <ellipse cx="80" cy="26" rx="11.5" ry="13" />
      <path d="M69 22c4-11 19-12 23-1" fill="none" />
      <path d="M75 39v6h10v-6" />
      <path d="M60 50c6-4 13-5 20-5s14 1 20 5l3 38H57z" />
      <path d="M60 54l-22 6-14-8M100 54l22 6 14-8" fill="none" />
      <path d="M18 46l6 6 6-2M142 46l-6 6-6-2" fill="none" />
      <path d="M57 88h46l4 26H86l-6-10-6 10H53z" />
      <path d="M56 114l-12 26 6 30M68 114l-12 26 6 30M92 114l12 26-6 30M104 114l12 26-6 30" fill="none" />
      <path d="M48 168h15l8 6v5H45zM96 168h15l8 6v5H93z" />
    </g>
  </svg>
);

/** Hero background: three white court markings in perspective, drawn on load (stroke-dashoffset). */
export const CourtLines = () => (
  <svg className="fm-hero__lines" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="square">
      <path d="M-40 540L790 180" pathLength={1} />
      <path d="M790 180L1480 400" pathLength={1} />
      <path d="M960 -10L1480 155" pathLength={1} />
    </g>
  </svg>
);

export const Globe = ({ c = "" }: { c?: string }) => (
  <svg className={`fm-globe ${c}`} viewBox="0 0 28 28" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="14" cy="14" r="11.5" />
      <ellipse cx="14" cy="14" rx="5" ry="11.5" />
      <path d="M2.5 14h23M4.5 8h19M4.5 20h19" />
    </g>
  </svg>
);

export const Chevron = ({ dir = "right" }: { dir?: "right" | "down" | "up" | "left" }) => {
  const r = { right: 0, down: 90, left: 180, up: -90 }[dir];
  return (
    <svg className="fm-chev" viewBox="0 0 16 16" aria-hidden="true" style={{ transform: `rotate(${r}deg)` }}>
      <path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Plus = () => (
  <svg className="fm-plus" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M12 7v10M7 12h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const Download = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="fm-dl">
    <path d="M12 5v10M7.5 11l4.5 4.5 4.5-4.5M6 19h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Mail = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="fm-mail">
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 6.5l8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

/** Small line icons for the project cards. */
export const CourtIcon = () => (
  <svg viewBox="0 0 36 24" aria-hidden="true" className="fm-ico">
    <g fill="none" stroke="#161616" strokeWidth="1.4"><rect x="1" y="1" width="34" height="22" rx="1.5" /><rect x="5" y="5" width="26" height="14" /><path d="M18 5v14M5 9h3v6H5M31 9h-3v6h3" /></g>
  </svg>
);
export const MapIcon = () => (
  <svg viewBox="0 0 30 30" aria-hidden="true" className="fm-ico">
    <path d="M10 2l5 3 4-1 2 4 5 2-1 5 3 4-4 3 1 4-5 1-3 3-4-2-5 1-1-5-4-3 2-4-3-4 4-2 1-5z" fill="none" stroke="#161616" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

/** Sample client crests: generic shields and roundels, clearly fictional. */
export const Crest = ({ name, sub, shape, i }: { name: string; sub: string; shape: string; i: number }) => {
  const fills = ["#4270be", "#316143", "#e4dbc2", "#73a2f1", "#ffffff"];
  const f = fills[i % fills.length];
  return (
    <svg viewBox="0 0 100 110" className="fm-crest" role="img" aria-label={`${name} ${sub} (sample client)`}>
      {shape === "shield" ? (
        <path d="M50 4l40 12v34c0 28-18 46-40 56C28 96 10 78 10 50V16z" fill={f} stroke="#fff" strokeWidth="3" />
      ) : (
        <g><circle cx="50" cy="52" r="44" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="50" cy="52" r="34" fill={f} /></g>
      )}
      <text x="50" y="56" textAnchor="middle" fontSize="13" fontWeight="800" fill={f === "#ffffff" || f === "#e4dbc2" ? "#161616" : "#fff"} style={{ letterSpacing: ".04em" }}>{name.toUpperCase()}</text>
      <text x="50" y="70" textAnchor="middle" fontSize="7" fill={f === "#ffffff" || f === "#e4dbc2" ? "#161616" : "#fff"}>{sub.toUpperCase()}</text>
    </svg>
  );
};

/** Isometric park with a multisport cage, trees, a path, benches and players (our own illustration). */
export const Park = () => {
  const iso = (x: number, y: number) => `${300 + (x - y) * 0.866},${120 + (x + y) * 0.5}`;
  const poly = (pts: [number, number][]) => pts.map(([x, y]) => iso(x, y)).join(" ");
  const trees: [number, number, number][] = [[-40, 40, 26], [10, -30, 30], [420, 40, 24], [440, 120, 30], [-30, 300, 28], [60, 420, 34], [380, 400, 26], [460, 300, 22], [200, -50, 24], [300, -40, 28], [-60, 180, 22], [250, 470, 26]];
  const people: [number, number, string][] = [[150, 120, "#4270be"], [190, 160, "#d8453b"], [230, 110, "#4270be"], [120, 200, "#d8453b"], [260, 220, "#f2c14e"], [80, 330, "#161616"], [330, 330, "#4270be"], [20, 120, "#d8453b"]];
  return (
    <svg viewBox="0 0 600 640" className="fm-park" role="img" aria-label="Illustration of a multisport court in a park">
      <rect width="600" height="640" fill="#fff" />
      <polygon points={poly([[-90, -90], [500, -90], [500, 520], [-90, 520]])} fill="#e9f3cf" />
      <polygon points={poly([[-90, 250], [500, 250], [500, 285], [-90, 285]])} fill="#e4dbc2" />
      <polygon points={poly([[60, 40], [360, 40], [360, 230], [60, 230]])} fill="#d8453b" />
      <polygon points={poly([[80, 60], [340, 60], [340, 210], [80, 210]])} fill="#3f8a4f" />
      <g fill="none" stroke="#fff" strokeWidth="2">
        <polygon points={poly([[90, 70], [330, 70], [330, 200], [90, 200]])} />
        <polyline points={poly([[210, 70], [210, 200]])} />
        <polyline points={poly([[90, 110], [120, 110], [120, 160], [90, 160]])} />
        <polyline points={poly([[330, 110], [300, 110], [300, 160], [330, 160]])} />
      </g>
      {/* cage fence: posts and rails */}
      <g stroke="#1f4d2e" strokeWidth="2.2">
        {[80, 120, 160, 200, 240, 280, 340].map((x) => <line key={`a${x}`} x1={iso(x, 60).split(",")[0]} y1={iso(x, 60).split(",")[1]} x2={iso(x, 60).split(",")[0]} y2={Number(iso(x, 60).split(",")[1]) - 34} />)}
        {[60, 110, 160, 210].map((y) => <line key={`b${y}`} x1={iso(80, y).split(",")[0]} y1={iso(80, y).split(",")[1]} x2={iso(80, y).split(",")[0]} y2={Number(iso(80, y).split(",")[1]) - 34} />)}
      </g>
      <polyline points={poly([[80, 210], [80, 60], [340, 60]]).split(" ").map((p) => { const [x, y] = p.split(","); return `${x},${Number(y) - 34}`; }).join(" ")} fill="none" stroke="#1f4d2e" strokeWidth="2.5" />
      <polygon points={poly([[340, 60], [340, 210], [80, 210]]).split(" ").map((p) => { const [x, y] = p.split(","); return `${x},${Number(y)}`; }).join(" ")} fill="none" stroke="#c8a36a" strokeWidth="5" />
      {/* end goals */}
      <polygon points={`${iso(80, 110)} ${iso(80, 160)} ${iso(80, 160).split(",")[0]},${Number(iso(80, 160).split(",")[1]) - 26} ${iso(80, 110).split(",")[0]},${Number(iso(80, 110).split(",")[1]) - 26}`} fill="#ffffffaa" stroke="#1f4d2e" strokeWidth="2" />
      {/* path and benches */}
      <g fill="#8a6a43">{[[20, 240], [400, 240], [200, 300]].map(([x, y]) => <polygon key={`${x}${y}`} points={poly([[x, y], [x + 30, y], [x + 30, y + 6], [x, y + 6]])} />)}</g>
      {/* clubhouse */}
      <polygon points={poly([[380, -60], [470, -60], [470, 10], [380, 10]])} fill="#d9d4c7" />
      <polygon points={`${iso(380, 10)} ${iso(470, 10)} ${iso(470, 10).split(",")[0]},${Number(iso(470, 10).split(",")[1]) - 60} ${iso(380, 10).split(",")[0]},${Number(iso(380, 10).split(",")[1]) - 60}`} fill="#eae6da" stroke="#161616" strokeWidth="1.2" />
      <polygon points={`${iso(470, 10)} ${iso(470, -60)} ${iso(470, -60).split(",")[0]},${Number(iso(470, -60).split(",")[1]) - 60} ${iso(470, 10).split(",")[0]},${Number(iso(470, 10).split(",")[1]) - 60}`} fill="#c9c2b0" stroke="#161616" strokeWidth="1.2" />
      {/* trees */}
      {trees.sort((a, b) => a[0] + a[1] - (b[0] + b[1])).map(([x, y, r], i) => {
        const [cx, cy] = iso(x, y).split(",").map(Number);
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={r * 0.6} ry={r * 0.25} fill="#00000014" />
            <rect x={cx - 2} y={cy - r * 0.9} width="4" height={r * 0.9} fill="#6b4c2f" />
            <circle cx={cx} cy={cy - r * 1.3} r={r * 0.7} fill={i % 3 ? "#4f9a52" : "#2f7a3e"} stroke="#161616" strokeWidth="1.2" />
            <circle cx={cx + r * 0.3} cy={cy - r * 1.6} r={r * 0.45} fill={i % 2 ? "#6fb465" : "#3f8a4f"} stroke="#161616" strokeWidth="1.2" />
          </g>
        );
      })}
      {/* players */}
      {people.map(([x, y, c], i) => {
        const [px, py] = iso(x, y).split(",").map(Number);
        return (
          <g key={`p${i}`} stroke="#161616" strokeWidth="1">
            <path d={`M${px - 2} ${py}l1-9h3l1 9`} fill="#161616" />
            <rect x={px - 3.5} y={py - 17} width="7" height="9" rx="2" fill={c} />
            <circle cx={px} cy={py - 20} r="3" fill="#f1d3b5" />
          </g>
        );
      })}
      <g transform={`translate(${iso(60, -60)})`}>
        <rect x="-6" y="-40" width="110" height="24" fill="#fff" stroke="#161616" strokeWidth="1.5" />
        <text x="49" y="-23" textAnchor="middle" fontSize="13" fontWeight="900" fill="#161616" style={{ letterSpacing: ".08em" }}>FIELDMARK</text>
        <path d="M2 -16v22M96 -16v22" stroke="#161616" strokeWidth="2" />
      </g>
    </svg>
  );
};

/** Light CSS 3D multisport court: track, turf, markings, boards, two lattice goal ends with hoops. */
export function Court3D({ spin = true, tone = "grey", five = false }: { spin?: boolean; tone?: "grey" | "white"; five?: boolean }) {
  return (
    <div className={`fm-c3d fm-c3d--${tone}${five ? " fm-c3d--five" : ""}`} aria-hidden="true">
      <div className="fm-c3d__tilt">
        <div className={`fm-c3d__spin${spin ? " is-spin" : ""}`}>
          {!five && <div className="fm-c3d__track" />}
          <div className="fm-c3d__floor">
            <svg viewBox="0 0 200 110" preserveAspectRatio="none">
              <g fill="none" stroke="#fff" strokeWidth="1.1">
                <rect x="4" y="4" width="192" height="102" />
                <path d="M100 4v102" />
                <circle cx="100" cy="55" r="14" />
                <path d="M4 30h22v50H4M196 30h-22v50h22" />
                {!five && <path d="M4 40a28 28 0 0 1 0 30M196 40a28 28 0 0 0 0 30" stroke="#f2c14e" />}
              </g>
            </svg>
          </div>
          <div className="fm-c3d__board fm-c3d__board--n" />
          <div className="fm-c3d__board fm-c3d__board--s" />
          <div className="fm-c3d__net fm-c3d__net--n" />
          <div className="fm-c3d__net fm-c3d__net--s" />
          <div className="fm-c3d__end fm-c3d__end--w"><i className="fm-c3d__goal" /><i className="fm-c3d__hoop" /></div>
          <div className="fm-c3d__end fm-c3d__end--e"><i className="fm-c3d__goal" /><i className="fm-c3d__hoop" /></div>
        </div>
      </div>
    </div>
  );
}

/** The FIELDMARK wordmark (letters set in the display face, not an image). */
export const Logo = ({ c = "" }: { c?: string }) => <span className={`fm-logo ${c}`}>FIELDMARK</span>;
