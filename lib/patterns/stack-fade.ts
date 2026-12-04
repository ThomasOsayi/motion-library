/* Pattern: stack-fade (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A vertical list of cards that collapses into a stack as you read: while card n+1 scrolls up, card
   n slides down under it (yPercent) and fades out, scrubbed by scroll, so only the card being read
   is solid and the previous one looks tucked behind it. Pair with a sticky title column.
   onIndex(i) reports the card currently on top (to drive a counter, a hand that counts, etc.).

   const kill = stackFade([...ul.children] as HTMLElement[], { start: "top 80%", end: "top 30%" }); */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type StackOpts = { start?: string; end?: string; drop?: number; fadeTo?: number; scale?: number; onIndex?: (i: number) => void };

export function stackFade(items: HTMLElement[], o: StackOpts = {}) {
  const tws: gsap.core.Tween[] = [];
  let cur = -1;
  const set = (i: number) => { if (i !== cur) { cur = i; o.onIndex?.(i); } };
  items.forEach((el, i) => {
    el.style.position = "relative"; el.style.zIndex = String(i + 1);
    const next = items[i + 1];
    if (!next) return;
    tws.push(gsap.fromTo(el, { yPercent: 0, opacity: 1, scale: 1 }, {
      yPercent: o.drop ?? 100, opacity: o.fadeTo ?? 0, scale: o.scale ?? 1, ease: "none", transformOrigin: "50% 100%",
      scrollTrigger: { trigger: next, start: o.start ?? "top 85%", end: o.end ?? "top 30%", scrub: true },
    }));
  });
  if (o.onIndex) {
    const st = ScrollTrigger.create({ trigger: items[0], start: "top 70%", onEnter: () => set(0), onLeaveBack: () => set(-1) });
    tws.push({ kill: () => st.kill() } as unknown as gsap.core.Tween);
    items.forEach((el, i) => i > 0 && tws.push({ kill: ScrollTrigger.create({ trigger: el, start: "top 55%", onEnter: () => set(i), onLeaveBack: () => set(i - 1) }).kill } as unknown as gsap.core.Tween));
  }
  return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
}
