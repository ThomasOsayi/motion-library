/* Pattern: section-world (see PATTERNS.md). No dependencies.
   A technical cross-section of ground drawn once in SVG (grade line, contours, cut and fill, strata bands with a
   hatch, gravel, turf tufts, pavers, a main line, laterals, emitters, wetting bulbs, roots and a few diagram layers:
   converging lines, a radius, an evaporation comparison, a day bar and a frame). A scroll-driven "camera" moves over
   it: keyframes of [t, centre x, visible height, tilt in degrees, where the grade sits on screen] set the viewBox and
   a perspective tilt each frame, and every layer fades over its own progress range, with optional per-child staggers
   so strata stack up band by band and tufts sprout one after another. Use it behind pinned text sections of any
   trade that works below a surface: landscaping, irrigation, drainage, roofing build-ups, flooring, road works.

   const w = sectionWorld(host, { cam, camMob, layers, after });   // host: an absolutely placed <div>
   w.set(progress);                                                 // 0..1, call from your scroll loop
   Ranges: "always", [in0, in1] (fades in and stays), [in0, in1, out0, out1], or (p) => opacity. */

export type Range = "always" | [number, number] | [number, number, number, number] | ((p: number) => number);
export type WorldCam = [number, number, number, number, number][];
export type WorldOpts = {
  cam: WorldCam; camMob?: WorldCam;
  layers: Record<string, Range>; layersMob?: Record<string, Range>;
  /** [group id, start, fade, step, reverse] staggers applied to a group's children */
  stagger?: [string, number, number, number, boolean?][];
};

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);
export const band = (p: number, a: number, b: number, c: number, d: number) => clamp((p - a) / (b - a)) * (1 - clamp((p - c) / (d - c)));
function rangeOf(r: Range | undefined, p: number) {
  if (r === undefined) return 0;
  if (r === "always") return 1;
  if (typeof r === "function") return clamp(r(p));
  if (r.length === 2) return smooth(clamp((p - r[0]) / (r[1] - r[0])));
  return smooth(band(p, r[0], r[1], r[2], r[3]));
}
function camAt(k: WorldCam, p: number) {
  for (let i = 0; i < k.length - 1; i++) {
    if (p <= k[i + 1][0] || i === k.length - 2) {
      const a = k[i], b = k[i + 1], t = smooth(clamp((p - a[0]) / (b[0] - a[0] || 1)));
      return a.map((v, j) => v + (b[j] - v) * t) as [number, number, number, number, number];
    }
  }
  return k[k.length - 1];
}

// deterministic noise for the drawing
const h1 = (x: number) => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };
const n1 = (x: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h1(i) + (h1(i + 1) - h1(i)) * u; };
const X0 = -1800, X1 = 3000;
const line = (fn: (x: number) => number, step = 24, a = X0, b = X1) => { let d = ""; for (let x = a; x <= b; x += step) d += (x === a ? "M" : "L") + x + " " + fn(x).toFixed(1); return d; };
const grade = (x: number) => (n1(x / 260) - 0.5) * 10 + (n1(x / 90 + 3) - 0.5) * 3;
const orig = (x: number) => grade(x) + Math.sin(x / 210) * 26 + (n1(x / 140 + 9) - 0.5) * 22;
const bandLine = (d: number, a: number, f: number, s: number) => (x: number) => d + (n1(x / f + s) - 0.5) * a;
const B = [bandLine(58, 14, 180, 1), bandLine(150, 30, 240, 4), bandLine(232, 24, 300, 7), bandLine(318, 28, 260, 11)];

function draw() {
  const g: string[] = [];
  const area = (top: (x: number) => number, bot: (x: number) => number, cls: string) => {
    let d = ""; for (let x = X0; x <= X1; x += 24) d += (x === X0 ? "M" : "L") + x + " " + top(x).toFixed(1);
    for (let x = X1; x >= X0; x -= 24) d += "L" + x + " " + bot(x).toFixed(1);
    return `<path class="${cls}" d="${d}Z"/>`;
  };
  g.push(`<defs><pattern id="swHatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" class="sw-hatchline"/></pattern></defs>`);
  // contours above the grade (read as a plan when tilted)
  g.push(`<g data-l="contour">${[...Array(7)].map((_, i) => `<path class="sw-soft" d="${line((x) => -40 - i * 46 + Math.sin(x / (260 + i * 30) + i) * (12 + i * 3), 30)}"/>`).join("")}</g>`);
  // cut and fill between the original ground and the new grade
  g.push(`<g data-l="cutfill">${area((x) => Math.min(orig(x), grade(x)), (x) => grade(x), "sw-cut")}${area((x) => grade(x), (x) => Math.max(orig(x), grade(x)), "sw-fill")}<path class="sw-soft sw-dash" d="${line(orig, 20)}"/></g>`);
  // strata bands, drawn bottom up so the stagger stacks them
  g.push(`<g data-l="strata">${area(B[0], B[1], "sw-top")}${area(B[1], B[2], "sw-sub")}${area(B[2], B[3], "sw-str")}${area(B[3], () => 1400, "sw-drn")}${area(grade, B[0], "sw-top2")}</g>`);
  g.push(`<g data-l="hatch">${area(B[2], B[3], "sw-hatch")}</g>`);
  g.push(`<g data-l="grit">${[...Array(140)].map((_, i) => { const x = X0 + h1(i + 0.3) * (X1 - X0), y = B[2](x) + 8 + h1(i + 7.1) * (B[3](x) - B[2](x) - 16); return `<circle class="sw-grit" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + h1(i + 2.2) * 4).toFixed(1)}"/>`; }).join("")}</g>`);
  g.push(`<g data-l="bounds"><path class="sw-soft" d="M0 -20V1400M1200 -20V1400"/></g>`);
  g.push(`<g data-l="ends"><path class="sw-ink" d="M-8 0H8M1192 0H1208M0 -8V8M1200 -8V8"/></g>`);
  // measure ticks with levels
  g.push(`<g data-l="measure">${[0, 240, 480, 720, 960, 1200].map((x) => `<path class="sw-ink" d="M${x} -70V${(grade(x) + 90).toFixed(0)}"/><path class="sw-clay" d="M${x - 6} ${(orig(x)).toFixed(0)}l6 ${orig(x) > grade(x) ? -10 : 10}l6 ${orig(x) > grade(x) ? 10 : -10}"/>`).join("")}<path class="sw-ink" d="M-200 -70H1400"/></g>`);
  g.push(`<g data-l="axes">${[120, 360, 600, 840, 1080].map((x) => `<path class="sw-soft sw-dash" d="M${x} -400V1200"/>`).join("")}</g>`);
  g.push(`<g data-l="regrade"><path class="sw-ink sw-dash" d="${line((x) => grade(x) + 3, 24)}"/></g>`);
  // the grade itself
  g.push(`<g data-l="grade"><path class="sw-grade" d="${line(grade, 16)}"/></g>`);
  // pipes
  g.push(`<g data-l="main"><path class="sw-water" d="${line((x) => 96 + Math.sin(x / 400) * 6, 24)}"/></g>`);
  g.push(`<g data-l="lat">${[0, 1, 2, 3].map((i) => `<path class="sw-water sw-dash" d="${line((x) => 74 + i * 0.5 + Math.sin(x / 300 + i) * 4, 24, X0 + i * 10, X1)}"/>`).slice(0, 1).join("")}<path class="sw-water sw-dash" d="M300 96V74M900 96V74"/></g>`);
  const em = [-300, 0, 300, 600, 900, 1200, 1500];
  g.push(`<g data-l="drip">${em.map((x) => `<circle class="sw-emit" cx="${x}" cy="74" r="5"/>`).join("")}</g>`);
  g.push(`<g data-l="wet">${em.map((x) => `<ellipse class="sw-wet" cx="${x}" cy="78" rx="110" ry="42"/>`).join("")}</g>`);
  g.push(`<g data-l="root">${em.map((x, i) => [-40, 0, 40].map((o) => `<path class="sw-root" d="M${x + o} ${grade(x + o).toFixed(0)}q${(h1(i + o) - 0.5) * 30} 30 ${(h1(i + o + 3) - 0.5) * 40} ${60 + h1(o + i) * 40}"/>`).join("")).join("")}</g>`);
  g.push(`<g data-l="turf">${[...Array(90)].map((_, i) => { const x = X0 + 40 + i * ((X1 - X0 - 80) / 90); const y = grade(x); return `<path class="sw-turf" d="M${x.toFixed(0)} ${y.toFixed(1)}l-4 -14M${(x + 4).toFixed(0)} ${y.toFixed(1)}l1 -18M${(x + 8).toFixed(0)} ${y.toFixed(1)}l5 -12"/>`; }).join("")}</g>`);
  g.push(`<g data-l="pave"><rect class="sw-pave" x="380" y="-10" width="190" height="16"/><rect class="sw-pave" x="600" y="-10" width="190" height="16"/></g>`);
  g.push(`<g data-l="notes"><path class="sw-ink" d="M900 74L990 -60H1100"/><text class="sw-txt" x="1106" y="-56">Drip line</text><text class="sw-txt" x="300" y="150">Root zone</text></g>`);
  // diagram layers for the proof slots
  g.push(`<g data-l="conv">${[-260, 0, 260].map((dy, i) => `<path class="sw-ink" data-dx="${(i - 1) * 60}" data-dy="${dy}" data-r="${(i - 1) * 9}" d="M-400 ${-180 + dy}C100 ${-180 + dy * 0.6} 300 -180 600 -180"/>`).join("")}<path class="sw-ink" d="M600 -180H1600"/><circle class="sw-emit" cx="600" cy="-180" r="6"/></g>`);
  g.push(`<g data-l="radius">${[120, 240, 360, 480].map((r) => `<ellipse class="sw-soft${r === 480 ? " sw-clayline" : ""}" cx="600" cy="-60" rx="${r * 1.6}" ry="${r * 0.42}"/>`).join("")}<circle class="sw-clayfill" cx="600" cy="-60" r="6"/><path class="sw-ink" d="M600 -60H1368"/></g>`);
  g.push(`<g data-l="compare">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path class="sw-ink" d="M${40 + i * 60} -14V${-90 - (i % 3) * 26}m-5 8l5 -8l5 8"/>`).join("")}<text class="sw-txt" x="150" y="-150">Evaporation</text><path class="sw-soft" d="M600 -400V1200"/></g>`);
  g.push(`<g data-l="day"><rect class="sw-frame" x="200" y="-260" width="800" height="70"/>${[0, 1, 2, 3, 4].map((i) => `<path class="sw-ink" d="M${240 + i * 160} -260v-26"/>`).join("")}<path class="sw-ink" d="M200 -170H1000"/></g>`);
  g.push(`<g data-l="frame"><rect class="sw-frame" x="-40" y="-120" width="1280" height="520"/></g>`);
  return `<svg class="sw" preserveAspectRatio="none" aria-hidden="true" focusable="false">${g.join("")}</svg>`;
}

export function sectionWorld(host: HTMLElement, o: WorldOpts) {
  host.innerHTML = draw();
  const svg = host.querySelector("svg")!;
  const groups: Record<string, SVGGElement> = {};
  svg.querySelectorAll<SVGGElement>("[data-l]").forEach((g) => (groups[g.dataset.l!] = g));
  const stage = host.closest<HTMLElement>("[data-sw-stage]") || host;
  const portrait = () => stage.clientHeight > stage.clientWidth;
  const cache: Record<string, number> = {};
  function set(p: number) {
    const mob = portrait() && o.camMob;
    const [, cx, h, tilt, anchor] = camAt(mob ? o.camMob! : o.cam, p);
    const w = host.clientWidth || innerWidth, hh = host.clientHeight || innerHeight, vw = (h * w) / hh;
    svg.setAttribute("viewBox", `${(cx - vw / 2).toFixed(1)} ${(-anchor * h).toFixed(1)} ${vw.toFixed(1)} ${h.toFixed(1)}`);
    svg.style.transformOrigin = `50% ${(anchor * 100).toFixed(1)}%`;
    svg.style.transform = tilt > 0.5 ? `perspective(${(hh * 1.2).toFixed(0)}px) rotateX(${tilt.toFixed(2)}deg)` : "";
    const L = mob && o.layersMob ? { ...o.layers, ...o.layersMob } : o.layers;
    for (const id in groups) {
      const a = rangeOf(L[id], p), g = groups[id];
      if (cache[id] !== a) { cache[id] = a; g.style.opacity = a.toFixed(3); g.style.visibility = a > 0.004 ? "visible" : "hidden"; }
    }
    for (const [id, s, f, st, rev] of o.stagger ?? []) {
      const g = groups[id]; if (!g || g.style.visibility === "hidden") continue;
      const kids = g.children, n = kids.length;
      for (let i = 0; i < n; i++) { const k = rev ? n - 1 - i : i; (kids[i] as SVGElement).style.opacity = clamp((p - (s + k * st)) / f).toFixed(3); }
    }
    const conv = groups.conv;
    if (conv && conv.style.visibility !== "hidden") {
      const r = 1 - clamp((p - 0.055) / 0.105);
      [...conv.children].forEach((c) => { const e = c as SVGElement; if (e.dataset.dx === undefined) return; e.setAttribute("transform", `translate(${(+e.dataset.dx! * r).toFixed(1)},${(+e.dataset.dy! * r * 0.4).toFixed(1)}) rotate(${(+e.dataset.r! * r).toFixed(2)} 600 -180)`); });
    }
  }
  return { set, svg };
}
