/* Pattern: peek-mascot (see PATTERNS.md). No dependencies (uses confetti-pop).
   A brand character hides behind the top edge of the footer (or any band) inside an overflow-hidden clip.
   When the band scrolls into view the character rises out of the clip (.9s cubic-bezier(.3,1.35,.5,1)),
   its feet or paws land on the edge after .55s, and 850ms later a confetti burst fires and a speech bubble
   pops in with the first line. Clicking (or Enter / Space) cycles to the next line, hops, and bursts again;
   the bubble hides after 3.4s. Scrolling back above the band resets it so it arrives again next time.

   Markup (class names are the contract, style them per brand):
   <div class="pk" role="button" tabindex="0">          position:absolute; bottom:100% of the band
     <span class="pk-bub" aria-live="polite"></span>  speech bubble, opacity 0 until .talk
     <span class="pk-clip"><svg class="pk-char"/></span>   overflow:hidden, char translateY(100%) until .up
     <span class="pk-feet"/>                            optional, shown on .up
   </div>
   CSS hooks: .pk.up (arrived), .pk.talk (bubble on), .pk.hop (one hop, 700ms).

   const kill = peekMascot(el, { lines: ["Psst. In here 👀", "Tap again 🎉"] }); */

import { confettiPop, type ConfettiPopOpts } from "./confetti-pop";

export type PeekMascotOpts = { lines: string[]; threshold?: number; arriveDelay?: number; talkFor?: number; confetti?: ConfettiPopOpts };

export function peekMascot(el: HTMLElement, o: PeekMascotOpts) {
  const bub = el.querySelector<HTMLElement>(".pk-bub");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pop = confettiPop(el, { origin: ["50%", "40%"], ...o.confetti });
  let li = 0, tT = 0, aT = 0, hT = 0, seen = false;
  const say = (t: string) => {
    if (!bub) return;
    bub.textContent = t; el.classList.add("talk");
    clearTimeout(tT); tT = window.setTimeout(() => el.classList.remove("talk"), o.talkFor ?? 3400);
  };
  const hop = () => {
    el.classList.remove("hop"); void el.offsetWidth; el.classList.add("hop");
    clearTimeout(hT); hT = window.setTimeout(() => el.classList.remove("hop"), 800);
  };
  const arrive = () => {
    el.classList.add("up");
    aT = window.setTimeout(() => { pop(40); say(o.lines[0]); }, reduced ? 0 : o.arriveDelay ?? 850);
  };
  const click = () => {
    if (!el.classList.contains("up")) el.classList.add("up");
    li = (li + 1) % o.lines.length; pop(34); hop(); say(o.lines[li]);
  };
  const key = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); click(); } };
  el.addEventListener("click", click); el.addEventListener("keydown", key);
  const band = el.parentElement ?? el;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !seen) { seen = true; li = 0; arrive(); }
    else if (!e.isIntersecting && seen && e.boundingClientRect.top > 0) {
      seen = false; clearTimeout(aT); el.classList.remove("up", "talk");
    }
  }), { threshold: o.threshold ?? 0.2 });
  io.observe(band);
  return () => {
    io.disconnect(); clearTimeout(tT); clearTimeout(aT); clearTimeout(hT); pop.destroy();
    el.removeEventListener("click", click); el.removeEventListener("keydown", key);
  };
}
