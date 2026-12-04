/* Pattern: chapter-rail (see PATTERNS.md). No deps.
   Two small helpers for long, chaptered pages with fixed chrome:

   1. chapterRail: a fixed index of chapters (name + roman numeral) that marks the chapter under a
      probe line as active, exposes its progress as --p on the link (draw a rule with it) and calls
      onChange. Clicking a link scrolls to its chapter (pass your own scrollTo for Lenis).
   2. chromeZones: fixed chrome (header, rail, logo) reads the colour zone under it. Each zone is an
      element with data-zone="dark|light|..."; the innermost zone under the target's probe point wins
      and is written to target.dataset.on, so CSS can flip colours: [data-on="light"] { color: ink }.

   Both use a plain passive scroll listener with rAF (reliable with Lenis on phones).

   const k1 = chapterRail({ links, sections, probe: 0.4, scrollTo: (el) => lenis.scrollTo(el) });
   const k2 = chromeZones([{ el: header, y: () => 24 }, { el: rail, y: () => innerHeight - 160 }]); */

export type RailOpts = {
  links: HTMLElement[]; // each with data-target="<section id>"
  sections: HTMLElement[];
  probe?: number; // 0..1 of viewport height
  activeClass?: string;
  onChange?: (i: number) => void;
  scrollTo?: (el: HTMLElement) => void;
};

export function chapterRail(o: RailOpts) {
  const cls = o.activeClass ?? "is-active";
  let cur = -2, raf = 0;
  const update = () => {
    raf = 0;
    const py = innerHeight * (o.probe ?? 0.4);
    let idx = -1;
    o.sections.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top <= py && r.bottom > py) {
        idx = i;
        o.links[i]?.style.setProperty("--p", String(Math.min(1, Math.max(0, (py - r.top) / r.height))));
      }
    });
    if (idx !== cur) {
      o.links.forEach((l, i) => l.classList.toggle(cls, i === idx));
      cur = idx;
      o.onChange?.(idx);
    }
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  const clicks = o.links.map((l) => {
    const f = (e: Event) => {
      const t = document.getElementById(l.dataset.target || "");
      if (!t) return;
      e.preventDefault();
      if (o.scrollTo) o.scrollTo(t); else t.scrollIntoView({ behavior: "smooth" });
    };
    l.addEventListener("click", f);
    return () => l.removeEventListener("click", f);
  });
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  update();
  return () => { removeEventListener("scroll", req); removeEventListener("resize", req); cancelAnimationFrame(raf); clicks.forEach((c) => c()); };
}

export type ZoneTarget = { el: HTMLElement; y: () => number; x?: () => number };

export function chromeZones(targets: ZoneTarget[], root: ParentNode = document) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const zones = [...root.querySelectorAll<HTMLElement>("[data-zone]")];
    const rects = zones.map((z) => z.getBoundingClientRect());
    targets.forEach((t) => {
      const y = t.y(), x = t.x ? t.x() : 20;
      let best = -1, bh = Infinity;
      rects.forEach((r, i) => {
        if (r.top <= y && r.bottom > y && r.left <= x && r.right > x && r.height < bh) { best = i; bh = r.height; }
      });
      const v = best >= 0 ? zones[best].dataset.zone! : "dark";
      if (t.el.dataset.on !== v) t.el.dataset.on = v;
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  update();
  return { refresh: req, kill: () => { removeEventListener("scroll", req); removeEventListener("resize", req); cancelAnimationFrame(raf); } };
}
