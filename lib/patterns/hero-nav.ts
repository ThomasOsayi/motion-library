/* Pattern: nav-hero-aware (see PATTERNS.md). No dependencies.
   Sticky store header that sits transparent over a full-screen hero, steps out of the way as soon as the visitor
   scrolls inside the hero, and comes back as a frosted bar once the hero has gone.

   Logic (after morrow.valerian.studio):
   - while the hero is still on screen (or the page is within 8px of the top): hidden = scrollY > 8, scrolled = false
   - past the hero: scrolled = true (frosted, dark ink); hidden once the visitor has scrolled down 16px in one direction,
     shown again after 12px up. Direction distance accumulates while the sign stays the same.
   - a header that holds keyboard focus is never hidden.
   It writes data-hidden and data-scrolled on the header; CSS does the motion, e.g.
     header { transition: transform .4s cubic-bezier(.22,1,.36,1), opacity .24s, background-color .24s, color .24s }
     header[data-hidden="true"] { opacity: 0; transform: translateY(-100%); pointer-events: none }
     header[data-scrolled="true"] { color: #171717; background: #ffffffa6; backdrop-filter: blur(12px) }
   Plain scroll listener + rAF, so it keeps working with Lenis on phones (README Lessons).

   const kill = heroNav(header, heroSection, { down: 16, up: 12, top: 8 }); */

export type HeroNavOpts = { down?: number; up?: number; top?: number; onChange?: (s: { hidden: boolean; scrolled: boolean }) => void };

export function heroNav(header: HTMLElement, hero: HTMLElement | null, o: HeroNavOpts = {}) {
  const down = o.down ?? 16, up = o.up ?? 12, top = o.top ?? 8;
  let last = scrollY, run = 0, raf = 0;
  let hidden = false, scrolled = false;
  const apply = (h: boolean, s: boolean) => {
    if (h === hidden && s === scrolled) return;
    hidden = h; scrolled = s;
    header.dataset.hidden = String(h); header.dataset.scrolled = String(s);
    o.onChange?.({ hidden: h, scrolled: s });
  };
  const tick = () => {
    raf = 0;
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const y = Math.max(0, Math.min(scrollY, max));
    const d = y - last;
    if (d !== 0) run = Math.sign(d) === Math.sign(run) ? run + d : d;
    last = y;
    const focus = header.contains(document.activeElement) && (document.activeElement as HTMLElement).matches(":focus-visible");
    const inHero = !!hero && hero.getBoundingClientRect().bottom > 0;
    if (y <= top || inHero) { apply(y > top && !focus, false); return; }
    const h = !focus && !(run <= -up) && (run >= down || hidden || !scrolled);
    apply(h, !h || scrolled);
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
  header.dataset.hidden = "false"; header.dataset.scrolled = "false";
  req();
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  header.addEventListener("focusin", req); header.addEventListener("focusout", req);
  return () => {
    if (raf) cancelAnimationFrame(raf);
    removeEventListener("scroll", req); removeEventListener("resize", req);
    header.removeEventListener("focusin", req); header.removeEventListener("focusout", req);
  };
}
