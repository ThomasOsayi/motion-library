import gsap from "gsap";
import { hoseRig, machine, wobble, rigPointer, type Rig } from "@/lib/patterns/hose-rig";

/* Motion for every Thinkwell character: idle loops, pointer-aware eyes, hover and click reactions and
   scroll-driven poses. Each setup returns an api the page wires to events and ScrollTriggers. */

export type CharApi = { hover: (on: boolean) => void; click: () => void; scroll?: (p: number) => void; kill: () => void };
type Setup = (svg: SVGSVGElement, rig: Rig) => Omit<CharApi, "kill"> & { kill?: () => void };

const q = <T extends Element = SVGGElement>(svg: SVGSVGElement, s: string) => svg.querySelector<T>(s)!;
const qa = <T extends Element = SVGGElement>(svg: SVGSVGElement, s: string) => [...svg.querySelectorAll<T>(s)];
const TAU = Math.PI * 2;

/** breathing + tiny head sway shared by most of the cast */
function life(rig: Rig, pre = "", amp = 1, d = 0) {
  const t = rig.p[pre + "torso"], h = rig.p[pre + "head"];
  return [
    t && wobble(t, { sy: 1 + 0.025 * amp, r: "+=1.5" }, 1.3 + d * 0.1, d * 0.2),
    h && wobble(h, { r: `+=${4 * amp}` }, 1.7 + d * 0.13, d * 0.3),
  ].filter(Boolean) as gsap.core.Tween[];
}
const hop = (t: object, h = 40, dur = 0.5) => gsap.timeline().to(t, { y: -h, duration: dur * 0.45, ease: "power2.out" }).to(t, { y: 0, duration: dur * 0.55, ease: "bounce.out" });

/* ---------------- juggler ---------------- */
const juggler: Setup = (svg, rig) => {
  const balls = qa(svg, "[data-ball]");
  const st = { p: 0, extra: 0 };
  const rest = { L: { ...rig.rest.hL }, R: { ...rig.rest.hR } };
  const place = () => {
    const root = rig.p.root, ox = root.x, oy = root.y;
    const hL = rig.j.hL, hR = rig.j.hR;
    balls.forEach((b, i) => {
      const f = (st.p * 1 + i / 3) % 1;
      let x, y;
      if (f < 0.72) {
        const s = f / 0.72, H = 270 + (i === 0 ? st.extra : 0);
        x = hR.x + (hL.x - hR.x) * s; y = hR.y + (hL.y - hR.y) * s - H * 4 * s * (1 - s) - 14;
      } else {
        const s = (f - 0.72) / 0.28;
        x = hL.x + (hR.x - hL.x) * s; y = hL.y - 14 + 16 * Math.sin(Math.PI * s);
      }
      b.setAttribute("transform", `translate(${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}) rotate(${(f * 540 + i * 40).toFixed(0)})`);
    });
    const ph = st.p * 3 * TAU;
    hL.x = rest.L.x + Math.cos(ph) * 10; hL.y = rest.L.y + Math.sin(ph) * 12;
    hR.x = rest.R.x - Math.cos(ph + Math.PI) * 10; hR.y = rest.R.y + Math.sin(ph + Math.PI) * 12;
  };
  const loop = gsap.to(st, { p: "+=1", duration: 1.8, ease: "none", repeat: -1, onUpdate: place });
  const l = life(rig);
  return {
    hover(on) { gsap.to(loop, { timeScale: on ? 1.8 : 1, duration: 0.4 }); rig.mouth(on ? "open" : "smile"); },
    click() { gsap.timeline().to(st, { extra: 190, duration: 0.5, ease: "power2.out" }).to(st, { extra: 0, duration: 0.9, ease: "power2.in" }); hop(rig.p.root, 30, 0.6); rig.mouth("o"); gsap.delayedCall(1.2, () => rig.mouth("smile")); },
    kill() { loop.kill(); l.forEach((t) => t.kill()); },
  };
};

/* ---------------- pilot: throws paper planes ---------------- */
const pilot: Setup = (svg, rig) => {
  const held = q(svg, "[data-held]"), fly = q(svg, "[data-fly]");
  const r = rig.rest.hR;
  const throwTl = () => {
    const tl = gsap.timeline();
    tl.to(rig.j.hR, { x: r.x - 34, y: r.y - 26, duration: 0.45, ease: "sine.inOut" }, 0)
      .to(rig.p.torso, { r: -7, duration: 0.45, ease: "sine.inOut" }, 0)
      .to(rig.j.hR, { x: r.x + 70, y: r.y + 40, duration: 0.18, ease: "power3.out" })
      .to(rig.p.torso, { r: 9, duration: 0.18, ease: "power3.out" }, "<")
      .call(() => {
        rig.render();
        const sx = rig.j.hR.x + rig.p.root.x + 6, sy = rig.j.hR.y + rig.p.root.y - 20;
        gsap.set(held, { scale: 0, transformOrigin: "50% 50%" });
        gsap.killTweensOf(fly);
        gsap.fromTo(fly, { x: sx, y: sy, rotation: -18, opacity: 1, scale: 1 }, {
          keyframes: { x: [sx, sx + 160, sx + 330, sx + 520], y: [sy, sy - 90, sy - 120, sy - 260], rotation: [-18, -4, -26, -8], easeEach: "sine.inOut" },
          duration: 1.9, ease: "power1.in",
        });
        gsap.to(fly, { opacity: 0, duration: 0.4, delay: 1.5 });
      })
      .to(rig.j.hR, { x: r.x, y: r.y, duration: 0.7, ease: "power2.inOut" }, "+=.15")
      .to(rig.p.torso, { r: 0, duration: 0.7, ease: "power2.inOut" }, "<")
      .to(held, { scale: 1, duration: 0.8, ease: "elastic.out(1,.4)" }, "-=.2");
    return tl;
  };
  let tl: gsap.core.Timeline | null = null;
  const cycle = () => { tl = throwTl(); tl.eventCallback("onComplete", () => { tl = null; call = gsap.delayedCall(1.6 + Math.random() * 1.4, cycle); }); };
  let call = gsap.delayedCall(1.2, cycle);
  const l = life(rig);
  const legs = wobble(rig.j.hL, { y: "+=4" }, 1.1);
  return {
    hover(on) { rig.mouth(on ? "open" : "smile"); },
    click() { if (tl) return; call.kill(); cycle(); },
    kill() { call.kill(); tl?.kill(); l.forEach((t) => t.kill()); legs.kill(); },
  };
};

/* ---------------- drummer ---------------- */
const drummer: Setup = (svg, rig) => {
  const cym = q(svg, "[data-cymbal]"), notes = qa(svg, "[data-note]"), burst = q(svg, "[data-burst]");
  const L = rig.rest.hL, R = rig.rest.hR;
  const beat = 0.24;
  const tl = gsap.timeline({ repeat: -1 });
  for (let i = 0; i < 4; i++) {
    const t0 = i * beat * 2;
    tl.to(rig.j.hL, { y: L.y - 46, x: L.x - 8, duration: beat * 0.5, ease: "power2.out" }, t0)
      .to(rig.j.hL, { y: L.y, x: L.x, duration: beat * 0.5, ease: "power3.in" }, t0 + beat * 0.5)
      .to(rig.j.hR, { y: R.y - 46, x: R.x + 6, duration: beat * 0.5, ease: "power2.out" }, t0 + beat)
      .to(rig.j.hR, { y: R.y, x: R.x, duration: beat * 0.5, ease: "power3.in" }, t0 + beat * 1.5)
      .to(rig.p.head, { r: 6, duration: beat * 0.5, ease: "sine.out" }, t0)
      .to(rig.p.head, { r: -3, duration: beat * 1.5, ease: "sine.inOut" }, t0 + beat * 0.5);
  }
  // fourth bar: cymbal
  tl.to(rig.j.hR, { x: 404, y: 236, duration: beat * 0.6, ease: "power2.out" }, beat * 8)
    .to(cym, { rotation: 12, duration: 0.08, transformOrigin: "50% 50%", svgOrigin: "412 250" }, beat * 8.6)
    .to(cym, { rotation: 0, duration: 0.9, ease: "elastic.out(1.2,.25)" }, beat * 8.68)
    .to(rig.j.hR, { x: R.x, y: R.y, duration: beat * 1.2, ease: "power2.inOut" }, beat * 8.9);
  const noteLoop = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
  notes.forEach((n, i) => noteLoop.fromTo(n, { x: 320 + i * 30, y: 286, opacity: 0, rotation: -10 }, { x: 300 + i * 60, y: 170, opacity: 1, rotation: 12, duration: 1.4, ease: "sine.out" }, i * 0.8).to(n, { opacity: 0, duration: 0.3 }, i * 0.8 + 1.1));
  const l = life(rig, "", 0.6);
  return {
    hover(on) { gsap.to(tl, { timeScale: on ? 1.7 : 1, duration: 0.3 }); rig.mouth(on ? "open" : "smile"); },
    click() {
      gsap.timeline()
        .to(rig.j.hR, { x: 404, y: 236, duration: 0.12, ease: "power2.out" })
        .to(cym, { rotation: -16, duration: 0.07, svgOrigin: "412 250" })
        .to(cym, { rotation: 0, duration: 1.2, ease: "elastic.out(1.2,.2)" })
        .fromTo(burst, { opacity: 1, scale: 0.6, svgOrigin: "412 250" }, { opacity: 0, scale: 1.3, duration: 0.5 }, 0.15);
      hop(rig.p.root, 20, 0.45); rig.mouth("open");
    },
    kill() { tl.kill(); noteLoop.kill(); l.forEach((t) => t.kill()); },
  };
};

/* ---------------- megaphone ---------------- */
const mega: Setup = (svg, rig) => {
  const rings = qa(svg, "[data-ring]"), shout = q(svg, "[data-shout]");
  let gain = 1;
  rig.mouth("o");
  const emit = () => {
    const hx = rig.j.hR.x + rig.p.root.x + 64, hy = rig.j.hR.y + rig.p.root.y - 4;
    rings.forEach((ring, i) => gsap.fromTo(ring, { x: hx + i * 8, y: hy, scale: 0.5, opacity: 1, transformOrigin: "0% 50%" }, { x: hx + 60 * gain + i * 34 * gain, scale: 1.2 + gain * 0.4 + i * 0.25, opacity: 0, duration: 1.1, delay: i * 0.12, ease: "power1.out" }));
    gsap.timeline().to(rig.p.torso, { r: 3 * gain, duration: 0.15, ease: "power2.out" }).to(rig.p.torso, { r: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
  };
  const loop = gsap.timeline({ repeat: -1 }).call(emit).to({}, { duration: 1.5 });
  const l = life(rig);
  const lean = wobble(rig.j.hL, { y: "+=5" }, 0.9);
  return {
    hover(on) { gain = on ? 1.8 : 1; loop.timeScale(on ? 1.9 : 1); rig.mouth(on ? "open" : "o"); },
    click() { gsap.killTweensOf(shout); gsap.timeline().fromTo(shout, { x: 300, y: 70, scale: 0, opacity: 1, transformOrigin: "20% 100%" }, { scale: 1, duration: 0.6, ease: "elastic.out(1,.45)" }).to(shout, { opacity: 0, y: 50, duration: 0.3, delay: 1.2 }); gain = 2.2; emit(); gsap.delayedCall(0.6, () => { gain = 1; }); },
    kill() { loop.kill(); l.forEach((t) => t.kill()); lean.kill(); },
  };
};

/* ---------------- skater ---------------- */
const skater: Setup = (svg, rig) => {
  const wheels = qa(svg, "[data-wheel]");
  const spin = gsap.to(wheels, { rotation: 360, duration: 0.6, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
  const rock = wobble(rig.p.board, { r: 3 }, 0.9);
  const bob = wobble(rig.p.torso, { y: 5, r: -2 }, 0.9);
  const arms = [wobble(rig.j.hL, { y: "+=14" }, 1.1), wobble(rig.j.hR, { y: "-=14" }, 1.1)];
  const l = life(rig);
  let busy = false;
  const ollie = () => {
    if (busy) return; busy = true;
    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(rig.p.torso, { y: 14, duration: 0.14, ease: "power2.in" })
      .to(rig.p.root, { y: -90, duration: 0.32, ease: "power2.out" })
      .to(rig.p.torso, { y: -6, duration: 0.32, ease: "power2.out" }, "<")
      .to(rig.p.board, { r: -18, duration: 0.18, ease: "power2.out" }, "<")
      .to(rig.p.board, { r: 0, duration: 0.2 }, ">")
      .to(rig.p.root, { y: 0, duration: 0.34, ease: "power2.in" }, "-=.06")
      .to(rig.p.torso, { y: 10, duration: 0.1 }).to(rig.p.torso, { y: 0, duration: 0.4, ease: "elastic.out(1,.4)" });
    rig.mouth("open"); gsap.delayedCall(1, () => rig.mouth("smile"));
  };
  return { hover(on) { if (on) ollie(); }, click: ollie, kill() { spin.kill(); rock.kill(); bob.kill(); arms.forEach((a) => a.kill()); l.forEach((t) => t.kill()); } };
};

/* ---------------- gardener: plant grows with scroll ---------------- */
const gardener: Setup = (svg, rig) => {
  const can = q(svg, "[data-can]"), drops = qa(svg, "[data-drop]"), plant = q(svg, "[data-plant]"), blooms = qa(svg, "[data-bloom]");
  gsap.set(blooms, { scale: 0, transformOrigin: "50% 50%" });
  gsap.set(plant, { svgOrigin: "360 300", scale: 0.55 });
  const pour = gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
    .to(can, { rotation: 26, svgOrigin: "0 0", duration: 0.7, ease: "sine.inOut" })
    .to({}, { duration: 1.6 })
    .to(can, { rotation: 0, duration: 0.7, ease: "sine.inOut" });
  const dropLoop = gsap.timeline({ repeat: -1 });
  drops.forEach((d, i) => dropLoop.fromTo(d, { x: 352, y: 226, opacity: 0 }, { keyframes: { opacity: [0, 1, 1, 0] }, x: 350 + (i % 2 ? 6 : -4), y: 300, duration: 0.6, ease: "power1.in" }, i * 0.15));
  const pourOn = gsap.timeline({ repeat: -1, repeatDelay: 0.6 }).set(drops, { visibility: "hidden" }).set(drops, { visibility: "visible" }, 0.7).set(drops, { visibility: "hidden" }, 2.3).to({}, { duration: 3 }, 0);
  const l = life(rig);
  const armB = wobble(rig.j.hR, { y: "+=4" }, 1.2);
  let grown = 0.55, bloomed = false;
  const bloom = (on: boolean) => { bloomed = on; gsap.to(blooms, { scale: on ? 1 : 0, duration: on ? 0.8 : 0.3, ease: on ? "elastic.out(1,.4)" : "power2.in", stagger: 0.08 }); };
  return {
    hover(on) { rig.mouth(on ? "open" : "smile"); if (on) bloom(true); },
    click() { gsap.fromTo(plant, { rotation: -6 }, { rotation: 0, svgOrigin: "360 300", duration: 1, ease: "elastic.out(1.2,.3)" }); bloom(true); hop(rig.p.root, 18, 0.4); },
    scroll(p) { grown = 0.55 + 0.45 * Math.min(1, p * 1.4); gsap.set(plant, { scale: grown, svgOrigin: "360 300" }); if (p > 0.6 && !bloomed) bloom(true); },
    kill() { pour.kill(); dropLoop.kill(); pourOn.kill(); l.forEach((t) => t.kill()); armB.kill(); },
  };
};

/* ---------------- taster ---------------- */
const taster: Setup = (svg, rig) => {
  const wisps = qa(svg, "[data-wisp]"), hearts = qa(svg, "[data-heart]"), brows = qa(svg, "[data-brow]");
  const L = rig.rest.hL;
  const steam = wisps.map((w, i) => gsap.fromTo(w, { y: 10, opacity: 0 }, { y: -40, duration: 1.6, repeat: -1, delay: i * 0.5, ease: "sine.out", keyframes: { opacity: [0, 0.85, 0] } }));
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
    .to(rig.j.hL, { x: 150, y: 296, duration: 0.7, ease: "power2.inOut" })
    .to(rig.p.torso, { r: -6, duration: 0.7, ease: "power2.inOut" }, "<")
    .to(rig.j.hL, { keyframes: [{ x: 132, y: 304 }, { x: 156, y: 310 }, { x: 140, y: 298 }], duration: 0.8, ease: "sine.inOut" })
    .to(rig.j.hL, { x: L.x, y: L.y, duration: 0.7, ease: "power2.inOut" })
    .to(rig.p.torso, { r: 0, duration: 0.7, ease: "power2.inOut" }, "<")
    .call(() => rig.mouth("o"))
    .to(brows, { y: -5, duration: 0.2 }, "+=.2")
    .call(() => rig.mouth("open"), [], "+=.5")
    .to(brows, { y: 0, duration: 0.3 }, "+=.6")
    .call(() => rig.mouth("smile"));
  const l = life(rig);
  return {
    hover(on) { gsap.to(brows, { y: on ? -6 : 0, duration: 0.25 }); rig.mouth(on ? "open" : "smile"); },
    click() {
      rig.render();
      hearts.forEach((h, i) => gsap.fromTo(h, { x: 240 + (i - 1) * 30, y: 120, scale: 0.4, opacity: 1, transformOrigin: "50% 50%" }, { x: 240 + (i - 1) * 70, y: 20 - i * 10, scale: 1.4, opacity: 0, duration: 1.3, delay: i * 0.12, ease: "power1.out" }));
      hop(rig.p.root, 22, 0.45); rig.mouth("open");
    },
    kill() { tl.kill(); steam.forEach((s) => s.kill()); l.forEach((t) => t.kill()); },
  };
};

/* ---------------- kite flyer: kite climbs with scroll ---------------- */
const kite: Setup = (svg, rig) => {
  const k = rig.p.kite, tail = q(svg, "[data-tail]");
  const sway = [wobble(k, { r: 9 }, 1.4), wobble(k, { x: 16 }, 2.1, 0.4)];
  const tailW = gsap.to(tail, { rotation: 10, svgOrigin: "360 168", duration: 0.7, yoyo: true, repeat: -1, ease: "sine.inOut" });
  const tug = wobble(rig.j.hR, { y: "+=10", x: "+=4" }, 1.4);
  const l = life(rig);
  let base = 0;
  const loopKite = () => gsap.to(k, { r: "+=360", duration: 1.3, ease: "power2.inOut", overwrite: false });
  return {
    hover(on) { rig.mouth(on ? "open" : "smile"); if (on) loopKite(); },
    click() { loopKite(); hop(rig.p.root, 26, 0.5); },
    scroll(p) { base = 70 - p * 150; gsap.to(k, { y: base, duration: 0.6, ease: "power2.out", overwrite: "auto" }); },
    kill() { sway.forEach((s) => s.kill()); tailW.kill(); tug.kill(); l.forEach((t) => t.kill()); },
  };
};

/* ---------------- pogo ---------------- */
const pogo: Setup = (svg, rig) => {
  const spring = q(svg, "[data-spring]");
  gsap.set(spring, { svgOrigin: "190 470" });
  let h = 70;
  const tl = gsap.timeline({ repeat: -1 })
    .to(rig.p.root, { y: () => -h, duration: 0.36, ease: "power2.out" })
    .to(rig.p.root, { y: 0, duration: 0.36, ease: "power2.in" })
    .to(spring, { scaleY: 0.6, duration: 0.08, ease: "power1.out" })
    .to(rig.p.torso, { sy: 0.92, y: 10, duration: 0.08 }, "<")
    .to(spring, { scaleY: 1, duration: 0.12, ease: "power1.in" })
    .to(rig.p.torso, { sy: 1, y: 0, duration: 0.12 }, "<");
  tl.eventCallback("onRepeat", () => { tl.invalidate(); });
  const head = wobble(rig.p.head, { r: 5 }, 0.8);
  return {
    hover(on) { rig.mouth(on ? "open" : "smile"); h = on ? 110 : 70; },
    click() {
      tl.pause();
      gsap.timeline({ onComplete: () => { tl.restart(); } })
        .to(rig.p.root, { y: -220, duration: 0.5, ease: "power2.out" })
        .to(rig.p.root, { r: 360, duration: 0.7, ease: "power1.inOut" }, 0.05)
        .to(rig.p.root, { y: 0, duration: 0.45, ease: "power2.in" }, 0.5)
        .set(rig.p.root, { r: 0 });
      rig.mouth("o"); gsap.delayedCall(1.1, () => rig.mouth("smile"));
    },
    kill() { tl.kill(); head.kill(); },
  };
};

/* ---------------- rope skipper ---------------- */
const skipper: Setup = (svg, rig) => {
  const back = q<SVGPathElement>(svg, '[data-rope="back"]'), front = q<SVGPathElement>(svg, '[data-rope="front"]');
  const L = rig.rest.hL, R = rig.rest.hR;
  const st = { a: 0, boost: 0 };
  const upd = () => {
    const a = st.a, s = Math.sin(a), c = Math.cos(a);
    rig.j.hL.x = L.x + Math.cos(a) * 8; rig.j.hL.y = L.y + Math.sin(a) * 8;
    rig.j.hR.x = R.x - Math.cos(a) * 8; rig.j.hR.y = R.y + Math.sin(a) * 8;
    rig.p.root.y = -Math.pow(Math.max(0, Math.cos(a)), 2) * (36 + st.boost);
    if (rig.p.tail) rig.p.tail.r = s * 14;
    const ox = rig.p.root.x, oy = rig.p.root.y;
    const ax = rig.j.hL.x + ox, ay = rig.j.hL.y + oy, bx = rig.j.hR.x + ox, by = rig.j.hR.y + oy;
    const reach = 150 + st.boost;
    const cy = (ay + by) / 2 - c * reach * 1.25 + 20; // c = 1 rope over head, c = -1 under the feet
    const d = `M${ax.toFixed(1)} ${ay.toFixed(1)}C${(ax - 30).toFixed(1)} ${cy.toFixed(1)} ${(bx + 30).toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
    const inFront = s > 0;
    front.setAttribute("d", inFront ? d : ""); back.setAttribute("d", inFront ? "" : d);
  };
  const loop = gsap.to(st, { a: `+=${TAU}`, duration: 0.8, ease: "none", repeat: -1, onUpdate: upd });
  const head = wobble(rig.p.head, { r: 3 }, 0.4);
  return {
    hover(on) { gsap.to(loop, { timeScale: on ? 1.6 : 1, duration: 0.3 }); rig.mouth(on ? "open" : "smile"); },
    click() { gsap.timeline().to(st, { boost: 50, duration: 0.3 }).to(st, { boost: 0, duration: 1 }, "+=.8"); gsap.timeline().to(loop, { timeScale: 2.4, duration: 0.2 }).to(loop, { timeScale: 1, duration: 0.6 }, "+=.9"); },
    kill() { loop.kill(); head.kill(); },
  };
};

/* ---------------- scout: binoculars follow the pointer ---------------- */
const scout: Setup = (svg, rig) => {
  const ptr = rigPointer();
  let lastMove = 0, lx = ptr.x, ly = ptr.y, t = 0;
  const tick = (_: number, dt: number) => {
    t += dt / 1000;
    if (ptr.x !== lx || ptr.y !== ly) { lastMove = t; lx = ptr.x; ly = ptr.y; }
    let target: number;
    if (t - lastMove < 2.5 && ptr.has) {
      const r = svg.getBoundingClientRect();
      target = Math.max(-16, Math.min(16, (ptr.x - (r.left + r.width / 2)) / 30));
      const dy = Math.max(-1, Math.min(1, (ptr.y - (r.top + r.height * 0.3)) / 300));
      rig.p.head.y += (dy * 6 - rig.p.head.y) * 0.1;
    } else target = Math.sin(t * 0.9) * 14;
    rig.p.head.r += (target - rig.p.head.r) * 0.08;
  };
  gsap.ticker.add(tick);
  const breath = wobble(rig.p.torso, { sy: 1.02 }, 1.4);
  return {
    hover(on) { rig.mouth(on ? "open" : "smile"); },
    click() { hop(rig.p.root, 50, 0.6); rig.mouth("o"); gsap.delayedCall(1, () => rig.mouth("smile")); },
    kill() { gsap.ticker.remove(tick); breath.kill(); },
  };
};

/* ---------------- fan (pop-up) ---------------- */
const fan: Setup = (svg, rig) => {
  rig.mouth("open");
  const L = rig.rest.hL, R = rig.rest.hR;
  const tl = gsap.timeline({ repeat: -1, yoyo: true })
    .to(rig.j.hL, { x: L.x + 40, y: L.y + 40, duration: 0.35, ease: "sine.inOut" }, 0)
    .to(rig.j.hR, { x: R.x - 20, y: R.y - 30, duration: 0.35, ease: "sine.inOut" }, 0)
    .to(rig.p.head, { r: -5, y: -6, duration: 0.35, ease: "sine.inOut" }, 0);
  return { hover() {}, click() {}, kill() { tl.kill(); } };
};

/* ---------------- hero panel: four riders on a speech bubble ---------------- */
const panel: Setup = (svg, rig) => {
  const ride = rig.p.ride, bub = rig.p.bubble;
  const tw: gsap.core.Animation[] = [];
  tw.push(wobble(ride, { y: -12 }, 1.1), wobble(ride, { r: 1.6 }, 2.3, 0.3), wobble(bub, { sy: 1.03 }, 0.55));
  (["a", "b", "c", "d"] as const).forEach((k, i) => tw.push(...life(rig, k, 1.2, i)));
  const J = rig.j, R = rig.rest;
  tw.push(
    gsap.to(J.ahR, { x: R.ahR.x + 18, y: R.ahR.y - 8, duration: 0.5, yoyo: true, repeat: -1, ease: "sine.inOut" }),
    gsap.to(J.bhL, { y: R.bhL.y + 34, x: R.bhL.x + 10, duration: 0.42, yoyo: true, repeat: -1, ease: "sine.inOut" }),
    gsap.to(J.bhR, { y: R.bhR.y + 34, x: R.bhR.x - 8, duration: 0.42, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.42 }),
    gsap.to(J.chR, { x: R.chR.x + 22, y: R.chR.y + 10, duration: 0.6, yoyo: true, repeat: -1, ease: "sine.inOut" }),
    gsap.to(J.dhL, { x: R.dhL.x + 10, y: R.dhL.y - 20, duration: 0.8, yoyo: true, repeat: -1, ease: "sine.inOut" }),
  );
  const mouths = qa(svg, "[data-mouth]");
  // each rider has its own mouth set: switch per rider by scoping to its head part
  const say = (k: string, m: string) => qa(svg, `[data-part="${k}head"] [data-mouth]`).forEach((g) => { (g as SVGGElement).style.opacity = g.getAttribute("data-mouth") === m ? "1" : "0"; });
  void mouths;
  const moods: Record<string, string> = { a: "open", b: "open", c: "smile", d: "smile" };
  Object.entries(moods).forEach(([k, m]) => say(k, m));
  const chatter = gsap.timeline({ repeat: -1 });
  ["c", "d", "a", "b"].forEach((k, i) => chatter.call(() => say(k, "open"), [], i * 1.1).call(() => say(k, moods[k]), [], i * 1.1 + 0.6));
  let hov = false;
  return {
    hover(on) {
      hov = on;
      ["a", "b", "c", "d"].forEach((k) => say(k, on ? "open" : moods[k]));
      gsap.to([J.bhL, J.bhR], { y: (i) => (on ? R[i ? "bhR" : "bhL"].y - 40 : R[i ? "bhR" : "bhL"].y), duration: 0.4, overwrite: false });
      chatter.paused(on);
    },
    click() {
      gsap.timeline().to(ride, { y: -70, duration: 0.3, ease: "power2.out", overwrite: false }).to(ride, { y: 0, duration: 0.8, ease: "bounce.out" });
      ["a", "b", "c", "d"].forEach((k) => say(k, "o"));
      gsap.delayedCall(0.9, () => ["a", "b", "c", "d"].forEach((k) => say(k, hov ? "open" : moods[k])));
    },
    scroll(p) { gsap.to(svg, { rotation: -2 + p * 6, transformOrigin: "50% 80%", duration: 0.5, overwrite: "auto" }); },
    kill() { tw.forEach((t) => t.kill()); chatter.kill(); },
  };
};

/* ---------------- quote face ---------------- */
export function quoteFace(svg: SVGSVGElement, hoverTarget: HTMLElement) {
  const rig = hoseRig(svg, { lookEase: 0.2 });
  rig.mouth("flat");
  const en = () => rig.mouth("open"), lv = () => rig.mouth("flat");
  hoverTarget.addEventListener("mouseenter", en); hoverTarget.addEventListener("mouseleave", lv);
  return () => { hoverTarget.removeEventListener("mouseenter", en); hoverTarget.removeEventListener("mouseleave", lv); rig.kill(); };
}

const SETUPS: Record<string, Setup> = { juggler, pilot, drummer, mega, skater, gardener, taster, kite, pogo, skipper, scout, fan, panel };

export function setupChar(k: string, svg: SVGSVGElement): CharApi | null {
  const s = SETUPS[k]; if (!s) return null;
  const rig = hoseRig(svg);
  const api = s(svg, rig);
  // states for pointer interaction (debounced so quick passes don't flicker)
  const sm = machine<"idle" | "hover">({ idle: () => api.hover(false), hover: () => api.hover(true) }, "idle");
  const en = () => sm.to("hover"), lv = () => sm.to("idle");
  const ck = () => api.click();
  svg.addEventListener("mouseenter", en); svg.addEventListener("mouseleave", lv); svg.addEventListener("click", ck);
  return {
    hover: (on) => sm.to(on ? "hover" : "idle"), click: api.click, scroll: api.scroll,
    kill() { svg.removeEventListener("mouseenter", en); svg.removeEventListener("mouseleave", lv); svg.removeEventListener("click", ck); api.kill?.(); sm.kill(); rig.kill(); },
  };
}

/** reduced motion: draw the rest pose once */
export function staticChar(svg: SVGSVGElement) { const r = hoseRig(svg, { look: false, blink: false }); r.render(); r.kill(); }
