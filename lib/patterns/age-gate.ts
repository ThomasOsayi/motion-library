/* Pattern: age-gate-split (see PATTERNS.md). Needs gsap.
   A legal-age gate whose question is split into two huge lines: the top line rises out of a mask from
   below, the bottom line drops in from above, the Yes / No buttons fade in between and lean with the
   pointer. Yes slides the lines apart (top up, bottom down), fades the gate and remembers the answer in
   sessionStorage (or localStorage); No swaps to a denied message. Esc is ignored, Tab stays inside.

   Markup (any element names):
     <div data-gate>                    fixed overlay
       <div data-gate-top><h2>Are you of</h2></div>      masks (overflow hidden)
       <div data-gate-bottom><h2>legal age?</h2></div>
       <div data-gate-actions><button data-gate-yes/> <button data-gate-no/></div>
       <div data-gate-denied hidden>...</div>
     </div>
   const g = makeAgeGate(el, { key: "brand-age", onPass: () => startSite() });  g.kill(); */

import gsap from "gsap";

export type AgeGateOpts = {
  key?: string;                 // storage key (default "age-ok")
  storage?: "session" | "local";
  onPass?: () => void;          // called after the exit animation (or at once if already passed)
  onDeny?: () => void;
  reduced?: boolean;            // no motion: fades only
  tilt?: number;                // px the buttons lean toward the pointer (default 14)
  ease?: string;                // default power3.inOut (easeInOutCubic)
};

export function ageGatePassed(key = "age-ok", storage: "session" | "local" = "session") {
  try { return (storage === "local" ? localStorage : sessionStorage).getItem(key) === "1"; } catch { return false; }
}

export function makeAgeGate(el: HTMLElement, o: AgeGateOpts = {}) {
  const key = o.key ?? "age-ok", st = o.storage ?? "session", ease = o.ease ?? "power3.inOut";
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s);
  const top = q<HTMLElement>("[data-gate-top] > *"), bot = q<HTMLElement>("[data-gate-bottom] > *");
  const acts = q<HTMLElement>("[data-gate-actions]"), yes = q<HTMLButtonElement>("[data-gate-yes]"), no = q<HTMLButtonElement>("[data-gate-no]");
  const denied = q<HTMLElement>("[data-gate-denied]");
  const kills: (() => void)[] = [];
  let done = false;

  if (ageGatePassed(key, st)) { el.style.display = "none"; queueMicrotask(() => o.onPass?.()); return { show() {}, kill() {} }; }

  const show = () => {
    el.style.display = ""; el.style.visibility = "visible";
    if (o.reduced) { gsap.set([top, bot, acts], { clearProps: "all", opacity: 1 }); yes?.focus({ preventScroll: true }); return; }
    const tl = gsap.timeline({ onComplete: () => yes?.focus({ preventScroll: true }) });
    tl.fromTo(top, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease }, 0)
      .fromTo(bot, { yPercent: -110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease }, 0)
      .fromTo(acts, { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .8, ease: "power2.out" }, .5);
    kills.push(() => tl.kill());
  };

  // buttons lean toward the pointer
  const tilt = o.tilt ?? 14;
  const onMove = (e: PointerEvent) => {
    if (!acts || o.reduced || e.pointerType !== "mouse") return;
    const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
    gsap.to(acts, { x: nx * tilt * 2, y: ny * tilt, rotateY: nx * 8, rotateX: -ny * 8, duration: .8, ease: "power2.out", overwrite: "auto" });
  };
  addEventListener("pointermove", onMove, { passive: true }); kills.push(() => removeEventListener("pointermove", onMove));

  const trap = (e: KeyboardEvent) => {
    if (e.key !== "Tab" || done) return;
    const f = [...el.querySelectorAll<HTMLElement>("button, a[href]")].filter((b) => b.offsetParent);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement as HTMLElement);
    e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  };
  addEventListener("keydown", trap); kills.push(() => removeEventListener("keydown", trap));

  const pass = () => {
    if (done) return; done = true;
    try { (st === "local" ? localStorage : sessionStorage).setItem(key, "1"); } catch { /* private mode */ }
    const fin = () => { el.style.display = "none"; o.onPass?.(); };
    if (o.reduced) { gsap.to(el, { opacity: 0, duration: .3, onComplete: fin }); return; }
    const tl = gsap.timeline({ onComplete: fin });
    tl.to(acts, { opacity: 0, scale: .9, duration: .4, ease: "power2.in" }, 0)
      .to(top, { yPercent: -110, duration: 1, ease }, 0)
      .to(bot, { yPercent: 110, duration: 1, ease }, 0)
      .to(el, { opacity: 0, duration: .5, ease: "power1.out" }, .7);
  };
  const deny = () => {
    if (done) return; done = true;
    const tl = gsap.timeline({ onComplete: () => { denied?.querySelector<HTMLElement>("[tabindex],button,a")?.focus(); o.onDeny?.(); } });
    tl.to(acts, { opacity: 0, duration: .3 }, 0).to(top, { yPercent: -110, duration: .8, ease }, 0).to(bot, { yPercent: 110, duration: .8, ease }, 0);
    if (denied) { tl.add(() => { denied.hidden = false; }); tl.fromTo(denied, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: "power2.out" }); }
  };
  yes?.addEventListener("click", pass); no?.addEventListener("click", deny);
  kills.push(() => { yes?.removeEventListener("click", pass); no?.removeEventListener("click", deny); });

  return { show, kill() { kills.forEach((k) => k()); } };
}
