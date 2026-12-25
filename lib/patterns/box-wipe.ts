/* Pattern: box-wipe (see PATTERNS.md). Needs gsap.
   Full-screen page transition: an ink panel rises from the bottom edge by growing a bottom-anchored box
   (height 0 to 100%, 1.2s power3.inOut, no clip-path tween), two short captions rise into the left and right
   edges at mid-height, the page swaps underneath, then the panel leaves upward by shrinking a top-anchored box.

   const wipe = makeBoxWipe(host, { left: "Collectible Furniture\nand Objects", right: "Made In\nPorto, PT" });
   await wipe.run(() => swapPage());   // swap runs while the panel covers the screen
   wipe.kill(); */
import gsap from "gsap";

export function makeBoxWipe(host: HTMLElement, o: { left?: string; right?: string; className?: string; duration?: number }) {
  const el = document.createElement("div");
  el.className = o.className ?? "box-wipe";
  el.style.cssText = "position:fixed;inset:0;z-index:2147482000;pointer-events:none;";
  el.innerHTML = `<div data-bg style="position:absolute;left:0;right:0;bottom:0;height:0;background:var(--wipe-bg,#0e0e0e)"></div>
    <p data-l style="position:absolute;top:50%;left:var(--wipe-gutter,1.5rem);margin:0;white-space:pre-line;color:var(--wipe-fg,#eceae5);opacity:0">${o.left ?? ""}</p>
    <p data-r style="position:absolute;top:50%;right:var(--wipe-gutter,1.5rem);margin:0;white-space:pre-line;text-align:left;color:var(--wipe-fg,#eceae5);opacity:0">${o.right ?? ""}</p>`;
  host.appendChild(el);
  const bg = el.querySelector<HTMLElement>("[data-bg]")!;
  const caps = [el.querySelector<HTMLElement>("[data-l]")!, el.querySelector<HTMLElement>("[data-r]")!];
  const D = o.duration ?? 1.2;
  let busy = false;
  const run = (swap: () => void | Promise<void>) => new Promise<void>((resolve) => {
    if (busy) return resolve();
    busy = true;
    el.style.pointerEvents = "all";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { Promise.resolve(swap()).then(() => { busy = false; el.style.pointerEvents = "none"; resolve(); }); return; }
    gsap.set(bg, { top: "auto", bottom: 0, height: "0%" });
    gsap.set(caps, { y: 40, yPercent: -50, autoAlpha: 0 });
    const tl = gsap.timeline();
    tl.to(bg, { height: "100%", duration: D, ease: "power3.inOut" })
      .to(caps, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 }, D * 0.55)
      .add(() => {
        tl.pause();
        Promise.resolve(swap()).then(() => {
          gsap.set(bg, { bottom: "auto", top: 0 });
          gsap.timeline({ delay: 0.25, onComplete: () => { busy = false; el.style.pointerEvents = "none"; resolve(); } })
            .to(caps, { y: -30, autoAlpha: 0, duration: 0.5, ease: "power2.in" })
            .to(bg, { height: "0%", duration: D, ease: "power3.inOut" }, 0.15);
        });
      });
  });
  return { run, kill: () => el.remove() };
}
