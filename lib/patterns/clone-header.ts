/* Pattern: clone-header (see PATTERNS.md). No dependencies.
   Two headers: the real one sits in the page flow at the top (transparent, scrolls away), and a frosted
   copy (60% grey + backdrop blur 20px, tighter padding) drops in fixed once the real one is a set distance
   out of view, and leaves again on the way back up. The copy enters fast and soft (.2s ease-out-cubic from
   translateY(-20%) and opacity 0) and leaves faster (.1s ease-in-cubic): those transitions live in CSS on
   the `is-on` class, this module only decides when. A plain scroll listener (not ScrollTrigger) so it keeps
   firing on phones with Lenis.

   const kill = cloneHeader(realHeader, frostedCopy, { margin: 200 });
   CSS:  .copy { position:fixed; inset:0 0 auto; opacity:0; transform:translateY(-20%); visibility:hidden;
                 transition: transform .1s cubic-bezier(.32,0,.67,0), opacity .1s cubic-bezier(.32,0,.67,0), visibility 0s .1s }
         .copy.is-on { opacity:1; transform:none; visibility:visible;
                 transition: transform .2s cubic-bezier(.33,1,.68,1), opacity .2s cubic-bezier(.33,1,.68,1) } */

export type CloneHeaderOpts = {
  margin?: number; // px past the bottom of the real header before the copy shows (200, like an intersect margin)
  onChange?: (on: boolean) => void;
};

export function cloneHeader(real: HTMLElement, copy: HTMLElement, o: CloneHeaderOpts = {}) {
  const margin = o.margin ?? 200;
  let on = false;
  copy.setAttribute("aria-hidden", "true");
  copy.inert = true;
  const check = () => {
    const limit = real.offsetTop + real.offsetHeight + margin;
    const next = scrollY > limit;
    if (next === on) return;
    on = next;
    copy.classList.toggle("is-on", on);
    copy.setAttribute("aria-hidden", String(!on));
    copy.inert = !on;
    o.onChange?.(on);
  };
  check();
  addEventListener("scroll", check, { passive: true });
  addEventListener("resize", check);
  return () => { removeEventListener("scroll", check); removeEventListener("resize", check); };
}
