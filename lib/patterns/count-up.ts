/* Pattern: count-up (see PATTERNS.md). Needs gsap.
   Stat numbers count from zero to their value the first time they scroll into view, with prefix,
   suffix, decimals and thousands separators; the final text is in the markup, so no-JS, reduced
   motion and screen readers always get the real number (aria-label is set to it).

   <span data-count="2.1" data-dec="1" data-pre="$" data-suf="M">$2.1M</span>
   const kill = countUp(root, { duration: 1.6, threshold: 0.4 }); */

import gsap from "gsap";

export type CountUpOpts = {
  selector?: string; duration?: number; ease?: string; threshold?: number; stagger?: number;
  /** start value (default 0) */ from?: number;
  /** "pair": every second stat waits one stagger (default); "index": stat i waits i x stagger */ delayBy?: "pair" | "index";
};

export function countUp(root: HTMLElement, o: CountUpOpts = {}) {
  const els = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-count]")];
  // data-sep="0" turns thousands separators off (years)
  let sepOff = false;
  const fmt = (n: number, dec: number) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: !sepOff });
  const tweens: gsap.core.Tween[] = [];
  els.forEach((el) => {
    const to = parseFloat(el.dataset.count || "0"), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    sepOff = el.dataset.sep === "0";
    const final = pre + fmt(to, dec) + suf;
    el.setAttribute("aria-label", final);
    sepOff = el.dataset.sep === "0";
    el.textContent = pre + fmt(o.from ?? 0, dec) + suf;
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const el = en.target as HTMLElement, i = els.indexOf(el);
      const to = parseFloat(el.dataset.count || "0"), dec = +(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
      const st = { v: o.from ?? 0 };
      tweens.push(gsap.to(st, { v: to, duration: o.duration ?? 1.6, delay: (o.stagger ?? 0.12) * (o.delayBy === "index" ? i : i % 2), ease: o.ease ?? "power3.out", onUpdate: () => { sepOff = el.dataset.sep === "0"; el.textContent = pre + fmt(st.v, dec) + suf; } }));
    });
  }, { threshold: o.threshold ?? 0.4 });
  els.forEach((e) => io.observe(e));
  return () => {
    io.disconnect(); tweens.forEach((t) => t.kill());
    els.forEach((el) => { const to = parseFloat(el.dataset.count || "0"), dec = +(el.dataset.dec || 0); sepOff = el.dataset.sep === "0"; el.textContent = (el.dataset.pre || "") + fmt(to, dec) + (el.dataset.suf || ""); });
  };
}
