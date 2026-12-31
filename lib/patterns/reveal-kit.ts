/* Pattern: reveal-kit (see PATTERNS.md). No dependencies (IntersectionObserver + CSS transitions).
   One observer and a family of CSS entrances keyed on classes, all staggered by a --i index on each element:
   - .rv-fade   opacity 0 and 14px down to rest, .6s, delay i x 70ms + base
   - .rv-type   a typewriter wipe: clip-path inset from the right in 24 steps, .9s, i x 120ms
   - .rv-mask > .rv-word   words rise out of a mask (translateY 112%), .7s, i x 80ms (wrap each word: <span class=rv-mask><span class=rv-word style=--i:n>)
   - .rv-line / .rv-line-b / .rv-line-v   hairline rules draw from the left or top (scale 0 to 1), .8s, i x 90ms
   - .rv-img (+ .rv-img-inner)   image wipes open from the left while its inner layer settles from scale 1.06
   - .rv-pop    scale .92 and opacity 0 to rest, .35s, i x 30ms
   - .rv-wipe   a whole band wipes in from the left, .9s
   All on cubic-bezier(.23,1,.32,1). Containers carry [data-reveal]; the observer adds .is-in at 15% visible with a
   -8% bottom margin and stops watching; after 3s on a visible tab anything already in the viewport is forced in.
   Reduced motion: every container is .is-in at once and the CSS is wrapped in no-preference.

   <section data-reveal><h2>{words.map(...rv-mask > rv-word)}</h2><p className="rv-fade" style={{"--i": 2}}>..</p></section>
   <style>{revealKitCss(".site")}</style>
   useEffect(() => revealKit(rootEl), [screen]);   // re-run when new [data-reveal] nodes mount */

export function revealKit(root: ParentNode = document, o: { threshold?: number; rootMargin?: string; force?: number } = {}) {
  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!els.length) return () => {};
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return () => {}; }
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }, { threshold: o.threshold ?? .15, rootMargin: o.rootMargin ?? "0px 0px -8% 0px" });
  els.forEach((e) => { if (!e.classList.contains("is-in")) io.observe(e); });
  let t: ReturnType<typeof setTimeout> | undefined;
  const vis = () => {
    if (document.visibilityState !== "visible") { if (t) clearTimeout(t); return; }
    t = setTimeout(() => els.forEach((e) => { const r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { e.classList.add("is-in"); io.unobserve(e); } }), o.force ?? 3000);
  };
  document.addEventListener("visibilitychange", vis); vis();
  return () => { io.disconnect(); if (t) clearTimeout(t); document.removeEventListener("visibilitychange", vis); };
}

export function revealKitCss(scope = "", ease = "cubic-bezier(.23,1,.32,1)", line = "rgba(230,235,220,.12)") {
  const s = scope ? scope + " " : "", R = `${s}[data-reveal]`, I = `${s}[data-reveal].is-in`;
  return `
${s}.rv-mask{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.04em;margin-bottom:-.04em}
@media (prefers-reduced-motion:no-preference){
${R} .rv-fade{opacity:0;transform:translateY(14px);transition:opacity .6s ${ease} calc(var(--i,0) * 70ms + var(--base,.15s)),transform .6s ${ease} calc(var(--i,0) * 70ms + var(--base,.15s))}
${I} .rv-fade{opacity:1;transform:none}
${R} .rv-line,${R}.rv-line{position:relative;border-top-color:transparent!important}
${R} .rv-line::before,${R}.rv-line::before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:var(--line-c,${line});transform:scaleX(0);transform-origin:left;transition:transform .8s ${ease} calc(var(--i,0) * 90ms + var(--base,0s))}
${I} .rv-line::before,${I}.rv-line::before{transform:scaleX(1)}
${R} .rv-line-b{position:relative;border-bottom-color:transparent!important}
${R} .rv-line-b::after{content:"";position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--line-c,${line});transform:scaleX(0);transform-origin:left;transition:transform .8s ${ease} calc(var(--i,0) * 90ms + var(--base,0s))}
${I} .rv-line-b::after{transform:scaleX(1)}
${R} .rv-line-v{position:relative;border-left-color:transparent!important}
${R} .rv-line-v::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--line-c,${line});transform:scaleY(0);transform-origin:top;transition:transform .8s ${ease} calc(var(--i,0) * 90ms + var(--base,0s))}
${I} .rv-line-v::before{transform:scaleY(1)}
${R} .rv-word{display:inline-block;transform:translateY(112%);transition:transform .7s ${ease} calc(var(--i,0) * 80ms + var(--base,.15s))}
${I} .rv-word{transform:none}
${R} .rv-type{clip-path:inset(0 100% 0 0);transition:clip-path .9s steps(24) calc(var(--i,0) * .12s + var(--base,.15s))}
${I} .rv-type{clip-path:inset(0 -2% 0 0)}
${R} .rv-img{clip-path:inset(0 100% 0 0);transition:clip-path .9s ${ease} var(--base,.15s)}
${I} .rv-img{clip-path:inset(0 0 0 0)}
${R} .rv-img-inner{transform:scale(1.06);transition:transform 1.2s ${ease} var(--base,.15s)}
${I} .rv-img-inner{transform:none}
${R} .rv-pop{opacity:0;transform:scale(.92);transition:opacity .35s ${ease} calc(var(--i,0) * 30ms + var(--base,.15s)),transform .35s ${ease} calc(var(--i,0) * 30ms + var(--base,.15s))}
${I} .rv-pop{opacity:1;transform:none}
${R} .rv-wipe,${R}.rv-wipe{clip-path:inset(0 100% 0 0);transition:clip-path .9s ${ease}}
${I} .rv-wipe,${I}.rv-wipe{clip-path:inset(0 0 0 0)}
}`;
}
