/* Pattern: scroll-var-film (see PATTERNS.md). No dependencies.
   One rAF-throttled scroll listener writes scroll progress into CSS custom properties, and every animation on the
   page is plain CSS calc() on those numbers (as on basepowercompany.com/core). Nothing is tweened in JS, so a
   section's whole choreography lives in its stylesheet as start / duration pairs:

     .word { --w: clamp(0, calc((var(--p) - var(--ws)) / var(--wd)), 1); opacity: var(--w); }

   What it drives:
   - runway   one tall section with a sticky frame inside: root gets --p (0..1 over the runway's travel) and
              data-hero-out once --p passes `heroOutAt` (cleared again below `heroBackAt`).
   - scrubs   every [data-scrub] element gets --sp (0..1). data-scrub="runway" measures from the element's top over
              its height minus one screen (a sticky stage); "travel" measures from one screen before it enters
              until it leaves (no sticky needed) and also sets --sv (viewport / span). data-scrub-sm swaps the
              mode under the small breakpoint (data-wide on the element makes the breakpoint 1024 instead of 768).
              Extras: data-steps="4" sets data-step="0..3"; data-cue="0.72" toggles data-cued past that progress
              (data-cue-sm for phones); data-flip="0.58" unchecks the element's checkbox past that progress (and
              checks it back before), so a CSS :has() toggle can follow the scroll while staying clickable.
              data-live marks scrubs near the viewport (use it to gate will-change).
   - gather   [data-gather="gapX gapY [tail]"] containers: each [data-gather-item] gets --gx / --gy pointing from
              its own centre to a common stack point, so CSS can collapse a scattered deck into one pile.
   - reveal   [data-reveal] gets the class `in` once 15% of it is visible (one-shot).
   - nav      root gets data-nav-hidden after scrolling down 8px past 160px, cleared after 28px back up.
   - rail     a chapter rail: `rail` element gets --ai (fractional chapter index) and --rail-ink (1 inside a
              chapter's dark range), from `chapters` (selectors, with optional [from, to] dark ranges).

   The root also gets the class `x` (motion on). With prefers-reduced-motion nothing is set and the CSS shows its
   static layout.

   const kill = scrollVars(root, { runway, heroOutAt: .135, heroBackAt: .115, rail, chapters });               */

export type Chapter = { sel?: string; dark?: [number, number] };
export type ScrollVarsOpts = {
  runway?: HTMLElement | null;
  heroOutAt?: number;
  heroBackAt?: number;
  rail?: HTMLElement | null;
  /** chapters for the rail; the first ones without `sel` are slices of the runway at `runwayEdges` */
  chapters?: Chapter[];
  runwayEdges?: number[];
  smallQuery?: string;
  wideQuery?: string;
  motionClass?: string;
};

type Scrub = {
  el: HTMLElement; base: number; span: number; last: number; live: boolean;
  flipAt: number; flip: HTMLInputElement | null; flipSide: number;
  steps: number; step: number; cue: number; cued: boolean;
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function scrollVars(root: HTMLElement, o: ScrollVarsOpts = {}) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) {
    revealAll(root);
    return () => {};
  }
  const cls = o.motionClass ?? "x";
  root.classList.add(cls);
  const mdSmall = matchMedia(o.smallQuery ?? "(min-width: 768px)");
  const mdWide = matchMedia(o.wideQuery ?? "(min-width: 1024px)");
  const big = (el: Element) => (el.closest("[data-wide]") ? mdWide : mdSmall).matches;
  const screenH = (el: Element) => (el.querySelector("[data-screen]") as HTMLElement | null)?.offsetHeight ?? innerHeight;
  const docTop = (el: Element) => el.getBoundingClientRect().top + scrollY;

  // runway
  const runway = o.runway ?? null;
  let rTop = 0, rSpan = 1, rLast = -1;
  const measureRunway = () => {
    if (!runway) return;
    rTop = docTop(runway);
    rSpan = Math.max(1, runway.offsetHeight - screenH(runway));
    rLast = -1;
  };
  const runRunway = () => {
    if (!runway) return;
    const p = clamp01((scrollY - rTop) / rSpan);
    if (Math.abs(p - rLast) < 0.001) return;
    rLast = p;
    root.style.setProperty("--p", p.toFixed(4));
    if (o.heroOutAt != null) {
      if (p >= o.heroOutAt) root.dataset.heroOut = "true";
      else if (p <= (o.heroBackAt ?? o.heroOutAt)) delete root.dataset.heroOut;
    }
  };

  // scrubs
  const scrubs: Scrub[] = Array.from(root.querySelectorAll<HTMLElement>("[data-scrub]")).map((el) => ({
    el, base: 0, span: 1, last: -1, live: false,
    flipAt: Number(el.dataset.flip) || 0,
    flip: el.dataset.flip ? el.querySelector<HTMLInputElement>("input[type='checkbox']") : null,
    flipSide: -1,
    steps: Number(el.dataset.steps) || 0, step: -1,
    cue: el.dataset.cue === undefined ? -1 : Number(el.dataset.cue), cued: false,
  }));
  const modeOf = (el: HTMLElement) => (!big(el) && el.dataset.scrubSm) || el.dataset.scrub;
  const measureScrubs = () => {
    const vh = innerHeight;
    for (const s of scrubs) {
      const cue = (!big(s.el) && s.el.dataset.cueSm) || s.el.dataset.cue;
      s.cue = cue === undefined ? -1 : Number(cue);
      const top = docTop(s.el);
      if (modeOf(s.el) === "runway") {
        s.base = top;
        s.span = Math.max(1, s.el.offsetHeight - screenH(s.el));
        s.el.style.removeProperty("--sv");
      } else {
        s.base = top - vh;
        s.span = Math.max(1, Math.min(s.el.offsetHeight + vh, document.documentElement.scrollHeight - top));
        s.el.style.setProperty("--sv", (vh / s.span).toFixed(4));
      }
      s.last = -1;
    }
  };
  const runScrub = (s: Scrub) => {
    const t = clamp01((scrollY - s.base) / s.span);
    if (Math.abs(t - s.last) < 0.001) return;
    s.last = t;
    s.el.style.setProperty("--sp", t.toFixed(4));
    if (s.flip) {
      const side = t >= s.flipAt ? 1 : 0;
      if (side !== s.flipSide) { s.flipSide = side; s.flip.checked = side === 0; }
    }
    if (s.steps) {
      const st = Math.min(s.steps - 1, Math.floor(t * s.steps));
      if (st !== s.step) { s.step = st; s.el.dataset.step = String(st); }
    }
    if (s.cue >= 0) {
      const c = t >= s.cue;
      if (c !== s.cued) { s.cued = c; s.el.toggleAttribute("data-cued", c); }
    }
  };
  const byEl = new Map(scrubs.map((s) => [s.el, s]));
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const s = byEl.get(e.target as HTMLElement);
      if (!s) continue;
      s.live = e.isIntersecting;
      s.el.toggleAttribute("data-live", s.live);
      s.last = -1;
      runScrub(s);
    }
  }, { rootMargin: "12% 0px 12% 0px" });
  scrubs.forEach((s) => io.observe(s.el));

  // gather
  const gathers = Array.from(root.querySelectorAll<HTMLElement>("[data-gather]"));
  const measureGather = () => {
    for (const g of gathers) {
      const items = Array.from(g.querySelectorAll<HTMLElement>("[data-gather-item]"));
      const spec = big(g) ? g.dataset.gather : g.dataset.gatherSm;
      if (!spec) { items.forEach((it) => { it.style.removeProperty("--gx"); it.style.removeProperty("--gy"); }); continue; }
      const [gx, gy, tail] = spec.split(" ");
      const cx = g.offsetWidth / 2;
      const cy = tail === "tail" ? g.offsetHeight - innerHeight / 2 : g.offsetHeight / 2;
      const mid = (items.length - 1) / 2;
      items.forEach((it, i) => {
        it.style.setProperty("--gx", (cx + (Number(gx) || 0) * (i - mid) - it.offsetLeft - it.offsetWidth / 2).toFixed(1));
        it.style.setProperty("--gy", (cy + (Number(gy) || 0) * (i - mid) - it.offsetTop - it.offsetHeight / 2).toFixed(1));
      });
    }
  };

  // reveal
  const rio = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); }
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  root.querySelectorAll("[data-reveal]").forEach((el) => rio.observe(el));

  // nav hide / show
  let navY = scrollY;
  const runNav = () => {
    const y = scrollY;
    if (y < 160) { delete root.dataset.navHidden; navY = y; return; }
    const d = y - navY;
    if (d > 8) { root.dataset.navHidden = "true"; navY = y; }
    else if (d < -28) { delete root.dataset.navHidden; navY = y; }
  };

  // chapter rail
  const rail = o.rail ?? null;
  const chapters = o.chapters ?? [];
  let edges: number[] = [];
  let aiLast = -1;
  const measureRail = () => {
    edges = [];
    if (!rail) return;
    const runEdges = o.runwayEdges ?? [];
    if (runway) for (const e of runEdges.slice(0, -1)) edges.push(rTop + e * rSpan);
    for (const c of chapters) {
      if (!c.sel) continue;
      const el = root.querySelector(c.sel);
      if (el) edges.push(docTop(el));
    }
    edges.push(document.documentElement.scrollHeight - innerHeight);
    if (edges.length !== chapters.length + 1) edges = [];
    aiLast = -1;
  };
  const runRail = () => {
    if (!rail || !edges.length) return;
    const y = scrollY;
    let i = 0;
    while (i < edges.length - 2 && y >= edges[i + 1]) i++;
    const f = clamp01((y - edges[i]) / Math.max(1, edges[i + 1] - edges[i]));
    const ai = Math.min(chapters.length - 0.5, Math.max(0, i + f - 0.5));
    if (Math.abs(ai - aiLast) < 0.002) return;
    aiLast = ai;
    rail.style.setProperty("--ai", ai.toFixed(3));
    const dark = chapters[i]?.dark;
    rail.style.setProperty("--rail-ink", dark && f >= dark[0] && f < dark[1] ? "1" : "0");
  };

  let queued = false;
  const frame = () => {
    queued = false;
    runRunway();
    runNav();
    for (const s of scrubs) if (s.live) runScrub(s);
    runRail();
  };
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  let rq = 0;
  const remeasure = () => {
    if (rq) return;
    rq = requestAnimationFrame(() => {
      rq = 0;
      measureRunway(); measureGather(); measureScrubs(); measureRail();
      for (const s of scrubs) runScrub(s);
      frame();
    });
  };
  remeasure();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", remeasure, { passive: true });
  const ro = new ResizeObserver(remeasure);
  ro.observe(document.body);
  document.fonts?.ready.then(remeasure);

  return () => {
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", remeasure);
    ro.disconnect(); io.disconnect(); rio.disconnect();
    cancelAnimationFrame(rq);
    root.classList.remove(cls);
    root.style.removeProperty("--p");
    delete root.dataset.heroOut; delete root.dataset.navHidden;
    for (const s of scrubs) {
      s.el.style.removeProperty("--sp"); s.el.style.removeProperty("--sv");
      s.el.removeAttribute("data-live"); s.el.removeAttribute("data-cued"); delete s.el.dataset.step;
    }
  };
}

function revealAll(root: HTMLElement) {
  root.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
}

/** Smoothly scroll the window to an element (offset from the top), used by in-page CTA links. */
export function scrollToEl(el: Element | null, offset = 24) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY - offset;
  scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
