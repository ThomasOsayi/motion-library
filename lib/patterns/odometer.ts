/* Pattern: odometer (see PATTERNS.md). No dependencies.
   A big number whose digits roll into place like a mechanical counter the first time it scrolls into view: every digit is a
   column of 0-9 inside a 1em-high mask, translated to -digit em with a per-column delay (right to left feels mechanical,
   left to right reads better; default left to right, 70ms apart) and a 1.6s cubic-bezier(.19,1,.22,1) transition.
   The real number sits in aria-label, the columns are aria-hidden; reduced motion shows the final digits at once.

   <span class="odo" data-odo="48201733"></span>
   const kill = odometer(root, { selector: "[data-odo]", step: 70 });
   CSS needed: .odo-col { display:inline-block; height:1em; overflow:hidden; vertical-align:top }
               .odo-col > span { display:block; transition: transform 1.6s cubic-bezier(.19,1,.22,1) } .odo-col > span > i { display:block; height:1em; font-style:normal } */

export function odometer(root: HTMLElement, o: { selector?: string; step?: number; threshold?: number } = {}) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-odo]")];
  const ios: IntersectionObserver[] = [];
  els.forEach((el) => {
    const n = el.dataset.odo || "0";
    const txt = Number(n).toLocaleString("en-US");
    el.setAttribute("aria-label", txt);
    el.innerHTML = "";
    const reels: HTMLElement[] = [];
    [...txt].forEach((ch) => {
      if (!/\d/.test(ch)) { const s = document.createElement("span"); s.className = "odo-sep"; s.textContent = ch; s.setAttribute("aria-hidden", "true"); el.appendChild(s); return; }
      const col = document.createElement("span");
      col.className = "odo-col";
      col.setAttribute("aria-hidden", "true");
      const reel = document.createElement("span");
      reel.dataset.d = ch;
      reel.innerHTML = Array.from({ length: 10 }, (_, i) => `<i>${i}</i>`).join("");
      col.appendChild(reel);
      el.appendChild(col);
      reels.push(reel);
    });
    const go = () => reels.forEach((r, i) => { r.style.transitionDelay = rm ? "0s" : `${i * (o.step ?? 70)}ms`; r.style.transform = `translateY(${-Number(r.dataset.d)}em)`; });
    if (rm) { reels.forEach((r) => (r.style.transition = "none")); go(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { threshold: o.threshold ?? 0.5 });
    io.observe(el);
    ios.push(io);
  });
  return () => ios.forEach((io) => io.disconnect());
}
