/* Pattern: depth-flythrough (see PATTERNS.md). No dependencies (plain CSS 3D).
   A pinned portfolio run where photo plates hang at different depths in one CSS perspective space and the camera
   flies forward through them as the page scrolls: each plate sits at z = -11000 * run and drifts sideways with the
   flight, fades in from the fog far away, holds, then fades as it passes the lens; big "near" plates fill the
   screen as they pass and lift a veil over the HUD. A row of datum ticks runs along the floor line, the HUD counts
   the sheet number of the nearest plate with a progress bar, and the last plate is crushed flat into the datum line
   as the section leaves, so the run closes on a single line. On fine pointers a "View" chip follows the cursor.

   Markup:
     <section data-df>                                   (height: 100svh + runway, e.g. 340svh)
       <div data-df-stage>                               (sticky 100svh, perspective 1500px, --datum: 46%)
         <div data-df-deep>
           <div data-df-datum data-step="700" data-n="26" />
           <figure data-df-pl data-run=".05" data-dx="26" data-dy="-6" data-w="24" data-h="58" data-near="460" data-cull="780" data-no="02">
         </div>
         <div data-df-veil /> <span data-df-no /> <i data-df-bar /> <span data-df-cur /> <a data-df-all />
       </div>
     </section>
   const kill = depthFlythrough(section); */

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);

export function depthFlythrough(section: HTMLElement, o: { depth?: number; lens?: number; onClick?: () => void } = {}) {
  const stage = section.querySelector<HTMLElement>("[data-df-stage]")!;
  const deep = section.querySelector<HTMLElement>("[data-df-deep]")!;
  const pls = [...deep.querySelectorAll<HTMLElement>("[data-df-pl]")];
  const last = pls[pls.length - 1];
  const datum = section.querySelector<HTMLElement>("[data-df-datum]");
  const noEl = section.querySelector<HTMLElement>("[data-df-no]"), bar = section.querySelector<HTMLElement>("[data-df-bar]");
  const veil = section.querySelector<HTMLElement>("[data-df-veil]"), cut = section.querySelector<HTMLElement>("[data-df-cut]");
  const all = section.querySelector<HTMLElement>("[data-df-all]"), cur = section.querySelector<HTMLElement>("[data-df-cur]");
  const X = o.depth ?? 11000, V = o.lens ?? 1500;
  const narrow = matchMedia("(max-width:860px)");
  let PAN = 130;
  type Pl = HTMLElement & { _run: number; _near: number; _cull: number; _pass: boolean; _vs: number; _ve: number; _o: number; _v: boolean };
  function setup() {
    PAN = narrow.matches ? 46 : 130;
    (pls as Pl[]).forEach((p) => {
      p._run = +(p.dataset.run || 0); p._near = +(p.dataset.near ?? 120); p._cull = +(p.dataset.cull ?? 420);
      p._pass = p.hasAttribute("data-near-pass");
      if (narrow.matches && p._pass && p !== last) { p._near = 820; p._cull = 980; }
      if (narrow.matches && p._pass) { const g = p.offsetWidth / innerWidth; p._vs = V * (1 - g / 0.51); p._ve = V * (1 - g / 0.8); } else { p._vs = 620; p._ve = 940; }
      p.style.setProperty("--x", (PAN * p._run + +(p.dataset.dx || 0)).toFixed(2));
      p.style.setProperty("--y", (+(p.dataset.dy || 0)).toFixed(2));
      p.style.setProperty("--z", (-X * p._run).toFixed(1));
      p.style.setProperty("--w", p.dataset.w || "20"); p.style.setProperty("--h", p.dataset.h || "60");
    });
  }
  setup(); narrow.addEventListener("change", setup);
  const ticks: (HTMLElement & { _z: number; _o: number })[] = [];
  if (datum) {
    const step = +(datum.dataset.step || 900), n = +(datum.dataset.n || 20);
    for (let i = 0; i < n; i++) { const z = step - i * step, e = document.createElement("i") as HTMLElement & { _z: number; _o: number }; e._z = z; e._o = -1; e.style.setProperty("--z", z.toFixed(0)); e.style.setProperty("--x", ((-PAN * z) / X).toFixed(2)); datum.appendChild(e); ticks.push(e); }
  }
  const fade = (z: number, near: number, cull: number) => (z < -3800 ? 0 : z < -2900 ? (z + 3800) / 900 : z < near ? 1 : z < cull ? 1 - (z - near) / (cull - near) : 0);
  const crushK: [number, number][] = [[0, 104.5], [0.34, 93], [0.55, 64], [0.74, 26], [0.86, 11], [0.96, 2.2], [1, 0]];
  const crush = (t: number) => { for (let i = 1; i < crushK.length; i++) if (t <= crushK[i][0]) { const a = crushK[i - 1], b = crushK[i]; return a[1] + (b[1] - a[1]) * ((t - a[0]) / (b[0] - a[0])); } return 0; };
  const HOLD = 0.945, SPAN = 0.4;
  let lastNo = "";
  function update() {
    const r = section.getBoundingClientRect(), run = r.height - stage.offsetHeight;
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const I = run <= 0 ? (r.top <= 0 ? 1 : 0) : clamp(-r.top / run);
    deep.style.transform = `translate3d(${(-PAN * I).toFixed(3)}vw,0,${(X * I).toFixed(1)}px)`;
    const h = stage.offsetHeight || 1, exit = clamp((h - r.bottom) / h);
    const xt = (1 - HOLD) * Math.max(1, r.height - h), gt = SPAN * h;
    const close = clamp((clamp((I - HOLD) / (1 - HOLD)) * xt + clamp(exit / SPAN) * gt) / (xt + gt));
    const endA = smooth(clamp((close - 0.9) / 0.1));
    let nearest: Pl | null = null, best = -Infinity, veilA = 0;
    for (const p of pls as Pl[]) {
      const z = X * (I - p._run); let a = fade(z, p._near, p._cull); if (p === last) a *= 1 - endA;
      const vis = a > 0.004;
      if (p._o !== a) { p._o = a; p.style.opacity = a.toFixed(3); }
      if (p._v !== vis) { p._v = vis; p.style.visibility = vis ? "visible" : "hidden"; }
      if (p._pass && vis) veilA = Math.max(veilA, clamp((z - p._vs) / (p._ve - p._vs)));
      if (vis && z > best) { best = z; nearest = p; }
    }
    if (veil) veil.style.opacity = veilA.toFixed(3);
    stage.style.setProperty("--veil", veilA.toFixed(3));
    for (const t of ticks) { const z = t._z + X * I; const a = z < -5200 ? 0 : z < -3800 ? ((z + 5200) / 1400) * 0.5 : z < 260 ? 0.5 : z < 520 ? 0.5 * (1 - (z - 260) / 260) : 0; if (t._o !== a) { t._o = a; t.style.opacity = a.toFixed(3); } }
    if (noEl && nearest && nearest.dataset.no !== lastNo) { lastNo = nearest.dataset.no || ""; noEl.textContent = lastNo; }
    if (bar) bar.style.transform = `scaleX(${I.toFixed(4)})`;
    stage.style.setProperty("--close", close.toFixed(4));
    if (last) {
      const l = last as Pl, zt = (innerHeight * +(last.dataset.h || 60)) / 100, g = V / (V - X * (I - l._run)), H = Math.max(1, (crush(close) * innerHeight) / 100);
      last.style.setProperty("--crush-y", clamp(H / (zt * g), 1e-5, 1).toFixed(5));
      last.style.setProperty("--crush-x", (1 + smooth(clamp(close / 0.58)) * 0.3).toFixed(4));
      last.style.setProperty("--capo", clamp(1 - close * 5).toFixed(3));
    }
    if (cut) cut.style.opacity = endA.toFixed(4);
    all?.classList.toggle("is-on", I > 0.72 && close < 0.26);
  }
  let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll, { passive: true }); update();

  // follow cursor
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  let cr = 0, tx = 0, ty = 0, x = 0, y = 0;
  const loop = () => { x += (tx - x) * 0.17; y += (ty - y) * 0.17; if (cur) cur.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)${cur.classList.contains("is-on") ? " scale(1)" : " scale(.72)"}`; cr = requestAnimationFrame(loop); };
  const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; if (!cr) { x = tx; y = ty; cr = requestAnimationFrame(loop); } };
  const en = () => cur?.classList.add("is-on");
  const lv = () => { cur?.classList.remove("is-on"); cancelAnimationFrame(cr); cr = 0; };
  const ck = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest("a")) o.onClick?.(); };
  if (cur && fine) { stage.addEventListener("pointermove", mv); stage.addEventListener("pointerenter", en); stage.addEventListener("pointerleave", lv); stage.addEventListener("click", ck); }
  return () => {
    removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); narrow.removeEventListener("change", setup);
    stage.removeEventListener("pointermove", mv); stage.removeEventListener("pointerenter", en); stage.removeEventListener("pointerleave", lv); stage.removeEventListener("click", ck);
    cancelAnimationFrame(cr); cancelAnimationFrame(raf); ticks.forEach((t) => t.remove());
  };
}
