"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { colourSwapHero } from "@/lib/patterns/colour-swap-hero";
import { riseSwap, charRoll } from "@/lib/patterns/list-rise-swap";
import { wheelTerms, wheelSpinner } from "@/lib/patterns/wheel-spinner";
import { letterDrop } from "@/lib/patterns/letter-drop";
import { NAV, HERO, WORK, DO, STATS, JOURNAL, PARTNERS, WHEELS, FOOTER } from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

const INTRO_KEY = "lk-intro-seen";

/* ---------- icons (drawn for this replica) ---------- */
const ArrowR = () => (
  <svg className="lk-ic" viewBox="0 0 22 22" aria-hidden="true"><path d="M2 11h16M11.5 4.5 18 11l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
);
const ArrowD = () => (
  <svg className="lk-ic" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3v32M7 22l13 13 13-13" fill="none" stroke="currentColor" strokeWidth="4.2" /></svg>
);
const ArrowNE = () => (
  <svg className="lk-ic" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 17 17 5M7 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
);

/** Text link: underline sweeps in on hover while the arrow slides out right and back in from the left. */
const Lnk = ({ children, href = "#" }: { children: string; href?: string }) => (
  <a href={href} className="lk-lnk" onClick={(e) => e.preventDefault()}>
    <span><span>{children}</span></span>
    <span className="lk-lnk__icon"><ArrowR /><ArrowR /></span>
  </a>
);

/* nav wordmark: the end state of the intro, the D hopped up and tilted; hover makes it bounce */
const Mark = ({ light = false }: { light?: boolean }) => (
  <span className={`lk-mark${light ? " is-light" : ""}`} aria-label="Loudly Kind">
    <span>LOUDLY</span> <span>KI</span><span className="lk-mark__n">N</span><span className="lk-mark__d">D</span>
  </span>
);

/* ---------- postage-stamp smiley for the newsletter ---------- */
const STAMP = (() => {
  // a rounded rectangle whose edges are a row of outward bumps, like a perforated stamp
  const W = 225, H = 258, r = 15.5, x0 = 1, y0 = 1;
  const nx = Math.round(W / (2 * r)), ny = Math.round(H / (2 * r));
  const sx = W / nx, sy = H / ny;
  let d = `M${x0} ${y0}`;
  for (let i = 0; i < nx; i++) d += ` a${sx / 2} ${sx / 2.2} 0 0 1 ${sx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${sy / 2.2} ${sy / 2} 0 0 1 0 ${sy}`;
  for (let i = 0; i < nx; i++) d += ` a${sx / 2} ${sx / 2.2} 0 0 1 ${-sx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${sy / 2.2} ${sy / 2} 0 0 1 0 ${-sy}`;
  return d + "Z";
})();
type Face = { l: number[]; r: number[]; m: number[] };
const FACES: Record<"idle" | "focus" | "done", Face> = {
  idle: { l: [92, 104, 93, 118, 94, 132], r: [128, 104, 129, 118, 130, 132], m: [78, 162, 112, 196, 150, 156] },
  focus: { l: [88, 96, 90, 116, 92, 138], r: [126, 94, 128, 115, 130, 137], m: [72, 158, 114, 214, 160, 146] },
  done: { l: [86, 120, 98, 108, 110, 120], r: [124, 122, 136, 108, 148, 122], m: [64, 150, 112, 222, 166, 142] },
};
const q = (a: number[]) => `M${a[0]} ${a[1]}Q${a[2]} ${a[3]} ${a[4]} ${a[5]}`;

function Stamp({ face, rot }: { face: Face; rot: number }) {
  return (
    <svg className="lk-stamp" viewBox="0 0 227 261" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d={STAMP} fill="var(--lk-yellow)" />
      <rect x="31" y="31" width="165" height="199" fill="none" stroke="#000" strokeWidth="1.5" />
      <g fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round">
        <path d={q(face.l)} /><path d={q(face.r)} /><path d={q(face.m)} />
      </g>
    </svg>
  );
}

/* ---------- newsletter ---------- */
function Newsletter() {
  const [face, setFace] = useState<Face>(FACES.idle);
  const [rot, setRot] = useState(11);
  const [val, setVal] = useState("");
  const [sent, setSent] = useState(false);
  const cur = useRef({ ...FACES.idle, rot: 11 });
  const tw = useRef<gsap.core.Tween | null>(null);
  const morph = (to: Face, r: number) => {
    // tween every coordinate of the three strokes and the tilt together (.5s power2.out)
    const from = { a: [...cur.current.l, ...cur.current.r, ...cur.current.m, cur.current.rot] };
    const target = [...to.l, ...to.r, ...to.m, r];
    tw.current?.kill();
    const p = { t: 0 };
    tw.current = gsap.to(p, {
      t: 1, duration: 0.5, ease: "power2.out",
      onUpdate: () => {
        const v = from.a.map((x, i) => x + (target[i] - x) * p.t);
        cur.current = { l: v.slice(0, 6), r: v.slice(6, 12), m: v.slice(12, 18), rot: v[18] };
        setFace({ l: cur.current.l, r: cur.current.r, m: cur.current.m }); setRot(v[18]);
      },
    });
  };
  const on = () => { if (!sent) morph(FACES.focus, 0); };
  const off = (e?: { currentTarget: HTMLInputElement }) => { if (!sent && document.activeElement !== e?.currentTarget) morph(FACES.idle, 11); };
  const submit = (e: FormEvent) => { e.preventDefault(); if (!val.includes("@")) return; setSent(true); morph(FACES.done, -11); };
  return (
    <section className="lk-sec lk-sec--blue lk-nm">
      <div className="lk-nm__inner">
        <div className="lk-nm__header">
          {sent
            ? <h2 key="ty" className="lk-nm__title lk-h4">Thanks, you are<br />on the list!</h2>
            : <h2 key="t" className="lk-nm__title lk-h4" data-sub>Inboxes are loud.<br />Ours is kind. Subscribe.</h2>}
          <div className="lk-nm__graphic" data-item><Stamp face={face} rot={rot} /></div>
        </div>
        <form className="lk-nm__form" data-item onSubmit={submit} noValidate>
          <div className="lk-nm__field">
            <label className="lk-vh" htmlFor="lk-email">Your email</label>
            <input
              id="lk-email" className="lk-nm__input lk-h4" type="email" placeholder="Your email" autoComplete="email" value={val}
              onChange={(e) => setVal(e.target.value)} onMouseEnter={on} onFocus={on} onMouseLeave={off} onBlur={() => !sent && morph(FACES.idle, 11)} disabled={sent}
            />
            <button className={`lk-nm__submit${sent ? " is-sent" : ""}`} type="submit"><span className="lk-p1">{sent ? "Sent!" : "Send"}</span>{!sent && <ArrowR />}</button>
          </div>
          <p className="lk-nm__msg lk-p3" role="status" aria-live="polite">{sent ? "Sample form: nothing was sent anywhere." : ""}</p>
        </form>
      </div>
    </section>
  );
}

/* ---------- spin-the-wheels picker ---------- */
function Wheel({ kind, labels }: { kind: string; labels: string[] }) {
  const terms = wheelTerms(labels);
  return (
    <div className={`lk-wow__wheel lk-wow__wheel--${kind}`} data-item data-wheel={kind}>
      <svg className="lk-wow__svg" viewBox="0 0 500 500" aria-hidden="true">
        <circle className="lk-wow__ring" cx="250" cy="250" r="245" />
        <circle className="lk-wow__ring lk-wow__ring--inner" cx="250" cy="250" r="60" />
        <g className="lk-wow__terms">
          {terms.map((t, i) => (
            <text key={t.slug} className="lk-wow__term" data-i={i} x={t.x} y={t.y} textAnchor="end" dominantBaseline="central" transform={`rotate(${t.rotate} ${t.x} ${t.y})`}>
              {t.lines.map((ln, k) => <tspan key={k} x={t.x} dy={t.lines.length === 1 ? "0em" : k === 0 ? "-0.55em" : "1.1em"}>{ln}</tspan>)}
            </text>
          ))}
        </g>
        <line className="lk-wow__ind" x1="485" y1="250" x2="495" y2="250" />
      </svg>
      <span className="lk-wow__label">{kind === "category" ? "Category" : "Topic"}</span>
    </div>
  );
}

/* ================================================================== */

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [work, setWork] = useState(0);
  const [doIdx, setDoIdx] = useState(0);
  const [stat, setStat] = useState(0);
  const [tab, setTab] = useState(0);
  const [inlineCounts, setInlineCounts] = useState<string[]>(STATS.map(() => "0"));
  const workSwap = useRef<ReturnType<typeof riseSwap> | null>(null);
  const roll = useRef<ReturnType<typeof charRoll> | null>(null);
  const spinner = useRef<ReturnType<typeof wheelSpinner> | null>(null);
  const tabBusy = useRef({ busy: false, pending: null as number | null, active: 0, z: 1 });
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const isDesk = useRef(true);

  /* ---------- everything that moves ---------- */
  useEffect(() => {
    const el = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = CustomEase.create("lk-ease", "0.33,0,0,1");
    const $ = <T extends Element = HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    let alive = true;
    const kills: (() => void)[] = [];
    const ctx = gsap.context(() => {}, el);
    const bodyBg = document.body.style.backgroundColor;

    /* nav: hides on the way down after 100px, comes back on the way up with a yellow bar (plain listener) */
    const nav = el.querySelector<HTMLElement>(".lk-onav")!;
    let prev = scrollY, ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        nav.classList.toggle("has-scrolled", y > 100);
        if (prev >= y) { if (y < 100 || prev - y > 0) nav.classList.remove("slide-up"); }
        else if (y > 100) nav.classList.add("slide-up");
        prev = y; ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* custom cursor: a white disc that eases to the pointer; over [data-cursor] it opens with a rotating label */
    const cur = el.querySelector<HTMLElement>(".lk-cursor")!;
    if (matchMedia("(hover: hover) and (min-width: 801px)").matches) {
      let cx = -200, cy = -200, raf = 0;
      const mv = (e: PointerEvent) => { cx = e.clientX; cy = e.clientY; if (!cur.classList.contains("is-visible")) setTimeout(() => cur.classList.add("is-visible"), 150); };
      const loop = () => { gsap.to(cur, { left: cx, top: cy, duration: 0.1, overwrite: true }); raf = requestAnimationFrame(loop); };
      el.addEventListener("pointermove", mv); raf = requestAnimationFrame(loop);
      const targets = $("[data-cursor]");
      const en = (e: Event) => { cur.className = "lk-cursor is-visible is-active " + ((e.currentTarget as HTMLElement).dataset.cursor ?? ""); };
      const lv = () => { cur.className = "lk-cursor is-visible"; };
      targets.forEach((t) => { t.addEventListener("mouseenter", en); t.addEventListener("mouseleave", lv); });
      kills.push(() => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", mv); targets.forEach((t) => { t.removeEventListener("mouseenter", en); t.removeEventListener("mouseleave", lv); }); });
    }

    /* hero: colour panels grow from the bottom while the last line swaps phrase */
    const heroEl = el.querySelector<HTMLElement>(".lk-hhm")!;
    let heroOn = true;
    ScrollTrigger.create({ trigger: heroEl, start: "top bottom", end: "bottom top", onToggle: (s) => { heroOn = s.isActive; if (!heroOn) document.body.style.backgroundColor = bodyBg; } });
    const hero = colourSwapHero({
      bgs: $(".lk-hhm__bg"), phrases: $(".lk-hhm__swap"), staticTitle: el.querySelector<HTMLElement>(".lk-hhm__static"),
      onTint: (c) => { if (heroOn) document.body.style.backgroundColor = c; },
      onLoaded: () => heroEl.classList.add("is-loaded"),
    });
    kills.push(() => hero.kill());

    /* scroll reveals: giant titles rise letter by letter, items lift 30px, rules draw (top 85%, once) */
    const prepReveals = () => {
      $("[data-title]").forEach((t) => {
        const s = new SplitText(t, { type: "words,chars" });
        (t as HTMLElement & { _c?: Element[] })._c = s.chars;
        gsap.set(s.chars, { yPercent: 100 });
        kills.push(() => s.revert());
      });
      $("[data-sub]").forEach((t) => {
        const s = new SplitText(t, { type: "lines", mask: "lines" });
        (t as HTMLElement & { _c?: Element[] })._c = s.lines;
        gsap.set(s.lines, { yPercent: 120 });
        kills.push(() => s.revert());
      });
      const all = $("[data-title],[data-sub],[data-item],[data-line]");
      ScrollTrigger.batch(all, {
        start: "top 85%", once: true, batchMax: 50, interval: 0.05,
        onEnter: (batch) => batch.forEach((n, i) => {
          const d = i * 0.066, c = (n as HTMLElement & { _c?: Element[] })._c;
          if (n.hasAttribute("data-title")) { gsap.set(n, { opacity: 1 }); gsap.to(c!, { yPercent: 0, duration: 0.667, stagger: 0.033, delay: d, ease }); }
          else if (n.hasAttribute("data-sub")) { gsap.set(n, { opacity: 1 }); gsap.to(c!, { yPercent: 0, duration: 0.667, stagger: 0.066, delay: d, ease }); }
          else gsap.to(n, { y: 0, scaleX: 1, autoAlpha: 1, duration: 0.667, delay: d, ease });
        }),
      });
      // pictures rise into their frames once (image-reveal), 100ms apart
      const imgs = $("[data-reveal]");
      let queue: Element[] = [], qt = 0;
      imgs.forEach((im) => ScrollTrigger.create({
        trigger: im, start: "top 85%", once: true,
        onEnter: () => { queue.push(im); clearTimeout(qt); qt = window.setTimeout(() => { const b = queue; queue = []; b.forEach((x, k) => setTimeout(() => x.classList.add("is-loaded"), 100 * k)); }, 100); },
      }));
      // partner dividers grow up, logos pop in
      ScrollTrigger.create({
        trigger: el.querySelector(".lk-pm__items"), start: "top 85%", once: true,
        onEnter: () => {
          gsap.to($(".lk-pm__divider"), { scaleY: 1, duration: 0.667, ease, stagger: 0.066 });
          gsap.fromTo($(".lk-pm__logo"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.667, ease, stagger: 0.066 });
        },
      });
    };

    /* phones: an opened stat counts up from 0 once (1.2s power2.out) */
    const counted = new Set<number>();
    const countUp = (i: number) => {
      if (counted.has(i)) return; counted.add(i);
      const raw = STATS[i].value, m = raw.match(/^(\d+)(.*)$/);
      if (!m) return;
      const o = { v: 0 };
      gsap.to(o, { v: +m[1], duration: 1.2, ease: "power2.out", onUpdate: () => setInlineCounts((a) => a.map((x, k) => (k === i ? Math.round(o.v) + m[2] : x))), onComplete: () => setInlineCounts((a) => a.map((x, k) => (k === i ? raw : x))) });
    };

    /* sections that behave differently on desktop and phones */
    const mm = gsap.matchMedia();
    const workImgs = $(".lk-fwm__image"), doImgs = $(".lk-wwdm__image");

    const buildSections = () => {
      mm.add({ desk: "(min-width: 801px)", mob: "(max-width: 800px)" }, (c) => {
        const desk = !!c.conditions?.desk;
        isDesk.current = desk;
        setWork(0); setDoIdx(0); setStat(0);
        workSwap.current = riseSwap(workImgs, { from: 115, onIndex: setWork });
        const doSwap = riseSwap(doImgs, { from: 100 });
        const sec = el.querySelector<HTMLElement>(".lk-fwm")!;
        if (!desk) {
          // phones: the work list pins and steps through its items as you scroll (60vh each)
          const n = WORK.length;
          const pinOffset = () => {
            const content = sec.querySelector<HTMLElement>(".lk-fwm__content")!, media = sec.querySelector<HTMLElement>(".lk-fwm__media")!;
            const top = sec.getBoundingClientRect().top, ct = content.getBoundingClientRect().top - top, mb = media.getBoundingClientRect().bottom - top;
            const pb = parseFloat(getComputedStyle(sec).paddingBottom) || 0;
            return Math.round(Math.max(0, Math.min(mb + 64 - innerHeight, ct - pb)));
          };
          ScrollTrigger.create({
            trigger: sec, start: () => `top+=${pinOffset()} top`, end: () => `+=${n * innerHeight * 0.6}`, pin: true, invalidateOnRefresh: true,
            onUpdate: (s) => workSwap.current!.scroll(Math.min(Math.floor(s.progress * n), n - 1)),
          });
          // what we do + stats: the item at 60% of the screen opens its picture / number
          const dl = el.querySelector<HTMLElement>(".lk-wwdm__list")!;
          ScrollTrigger.create({
            trigger: dl, start: "top 60%", end: () => `+=${[...dl.children].reduce((s, x) => s + (x as HTMLElement).offsetHeight, 0)}`,
            onUpdate: (s) => setDoIdx(Math.min(Math.floor(s.progress * DO.length), DO.length - 1)),
          });
          const sl = el.querySelector<HTMLElement>(".lk-sm__list")!;
          ScrollTrigger.create({
            trigger: sl, start: "top 60%", end: () => `+=${[...sl.children].reduce((s, x) => s + (x as HTMLElement).offsetHeight, 0)}`,
            onEnter: () => countUp(0),
            onUpdate: (s) => { const i = Math.min(Math.floor(s.progress * STATS.length), STATS.length - 1); setStat(i); countUp(i); },
          });
        } else if (!RM) {
          // desktop: "What we do" pins and the list scrolls through a fixed centre line, one item per step
          const wsec = el.querySelector<HTMLElement>(".lk-wwdm")!, list = wsec.querySelector<HTMLElement>(".lk-wwdm__list")!;
          const items = [...list.querySelectorAll<HTMLElement>(".lk-wwdm__item")];
          let centre = 0, ih = 0;
          const measure = () => {
            gsap.set(list, { clearProps: "height" }); gsap.set(items, { clearProps: "y" });
            const lh = list.offsetHeight; ih = items[0].offsetHeight; centre = (lh - ih) / 2;
            gsap.set(list, { height: lh }); gsap.set(items, { y: centre });
          };
          measure();
          const set = (i: number) => { setDoIdx(i); doSwap.scroll(i); };
          const tl = gsap.timeline({
            scrollTrigger: { trigger: wsec, start: "top top", end: () => "+=" + items.length * ih, scrub: true, pin: true, invalidateOnRefresh: true, onRefresh: measure },
          });
          for (let i = 0; i < items.length - 1; i++) {
            tl.to(items, { y: () => centre - (i + 1) * ih, duration: 1, ease: "none", onStart: () => set(i + 1), onReverseComplete: () => set(i) }, i);
          }
        }
        return () => { workSwap.current?.kill(); doSwap.kill(); gsap.set([...workImgs, ...doImgs], { clearProps: "all" }); };
      });
      roll.current = charRoll(el.querySelector<HTMLElement>(".lk-sm__num")!);
      kills.push(() => roll.current?.kill());
    };

    /* wheels */
    const wheels = $(".lk-wow__wheel").map((w) => ({ group: w.querySelector<SVGGElement>(".lk-wow__terms")!, terms: [...w.querySelectorAll<SVGTextElement>(".lk-wow__term")], key: w.dataset.wheel! }));
    const view = el.querySelector<HTMLAnchorElement>(".lk-wow__view")!;
    const wow = el.querySelector<HTMLElement>(".lk-wow")!;
    const setView = (p: Record<string, number>) => { view.href = `#work?category=${WHEELS.category[p.category]}&topic=${WHEELS.topic[p.topic]}`.replace(/ /g, "-").toLowerCase(); };
    spinner.current = wheelSpinner(wheels, { onStart: () => wow.classList.add("is-spinning"), onDone: (p) => { wow.classList.remove("is-spinning"); setView(p); } });
    setView({ category: 0, topic: 0 });
    kills.push(() => spinner.current?.kill());

    /* footer wordmark falls apart */
    const drop = letterDrop({ word: el.querySelector<HTMLElement>(".lk-ft__word")!, footer: el.querySelector<HTMLElement>(".lk-ft")!, menus: el.querySelector<HTMLElement>(".lk-ft__menus")! });
    kills.push(() => drop.kill());

    /* intro: the wordmark rises, the G is knocked out and a D hops into its place, then the curtain lifts */
    const io = el.querySelector<HTMLElement>(".lk-io")!;
    const params = new URLSearchParams(location.search);
    let seen = false;
    try { const t = parseInt(localStorage.getItem(INTRO_KEY) ?? "", 10); seen = !!t && Date.now() - t <= 864e5; } catch { seen = true; }
    const entry = !document.referrer.startsWith(location.origin + "/sites/loudlykind");
    const skip = RM || params.get("intro") === "0" || (params.get("intro") !== "1" && (seen || !entry));
    const done = (skipped: boolean) => {
      if (!alive) return;
      el.classList.remove("has-intro");
      heroEl.classList.add("is-ready");
      buildSections(); prepReveals();
      hero.start(skipped ? 0.3 : 0);
      ScrollTrigger.refresh();
    };
    if (skip) done(true);
    else {
      el.classList.add("has-intro", "plays-intro");
      const w1 = io.querySelector(".lk-io__w1 .lk-io__inner"), w2 = io.querySelector(".lk-io__w2 .lk-io__inner");
      const K = io.querySelector(".lk-io__k"), N = io.querySelector(".lk-io__n"), G = io.querySelector<HTMLElement>(".lk-io__g")!, D = io.querySelector(".lk-io__d");
      gsap.set([w1, w2], { y: "110%" }); gsap.set(D, { x: 0, y: "220%", opacity: 0 });
      const tl = gsap.timeline({ onComplete: () => { try { localStorage.setItem(INTRO_KEY, String(Date.now())); } catch {} } });
      tl.to(w1, { y: "0%", duration: 0.9, ease: "power3.out" }, 0).to(w2, { y: "0%", duration: 0.9, ease: "power3.out" }, 0.27).to({}, { duration: 0.1 });
      const h = tl.duration();
      tl.to(D, { opacity: 1, duration: 0.2, ease: "none" }, h).to(D, { y: "100%", duration: 0.45, ease: "power2.out" }, h);
      const d = tl.duration();
      tl.to(D, { x: "-12%", y: "-24%", rotation: 8, duration: 0.4, ease: "power1.inOut" }, d)
        .to(G, { y: "-100%", rotation: -8, duration: 0.3, ease: "power1.inOut" }, d)
        .to(K, { x: "-6%", duration: 0.5, ease: "power2.out" }, d)
        .to(N, { x: "2%", y: "-90%", rotation: -6, duration: 0.3, ease: "power1.out" }, d + 0.02)
        .to(N, { x: "3%", y: 0, rotation: -6, duration: 0.55, ease: "back.out(1.6)" }, d + 0.32)
        .to(G, { y: () => -(G.getBoundingClientRect().bottom + G.offsetHeight), rotation: -28, duration: 0.5, ease: "power2.in", onComplete: () => { gsap.set(G, { opacity: 0 }); } }, d + 0.25)
        .to({}, { duration: 0.6 })
        .to(io, { yPercent: -100, duration: 0.9, ease: "power3.inOut", onStart: () => { io.style.pointerEvents = "none"; el.classList.remove("has-intro"); } })
        .call(() => { el.classList.add("intro-done"); done(false); });
      kills.push(() => tl.kill());
    }

    return () => {
      alive = false;
      kills.forEach((f) => f());
      mm.revert(); ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.body.style.backgroundColor = bodyBg;
    };
  }, []);

  /* stats: on desktop a hovered label rolls the big number to its value */
  useEffect(() => { if (isDesk.current) roll.current?.set(STATS[stat].value); }, [stat]);

  /* journal tabs: old copy fades out (.15s), new copy lifts in (.667s, .066s stagger), picture rises */
  const openTab = (i: number) => {
    const st = tabBusy.current;
    if (st.busy) { st.pending = i === st.active ? null : i; return; }
    if (i === st.active) return;
    const el = root.current!, panels = [...el.querySelectorAll<HTMLElement>(".lk-jfm__panel")];
    const old = panels[st.active], nw = panels[i];
    st.active = i; st.busy = true; st.z += 1; setTab(i);
    const ease = CustomEase.create("lk-ease", "0.33,0,0,1");
    gsap.to(old.querySelectorAll(".lk-jfm__copy > *"), { autoAlpha: 0, duration: 0.15, ease: "power2.out" });
    nw.style.zIndex = String(st.z);
    gsap.fromTo(nw.querySelectorAll(".lk-jfm__copy > *"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.667, stagger: 0.066, delay: 0.15, ease });
    gsap.fromTo(nw.querySelector(".lk-jfm__image"), { y: 0, yPercent: 115, rotation: 5, scale: 1.1 }, {
      yPercent: 0, rotation: 0, scale: 1, duration: 0.667, ease,
      onComplete: () => { st.busy = false; if (st.pending !== null && st.pending !== st.active) { const p = st.pending; st.pending = null; openTab(p); } },
    });
  };

  /* phone menu: a sheet that grows down from the top (box height, not clip-path), links lift in */
  const toggleMenu = (open: boolean) => {
    const el = root.current!, sheet = el.querySelector<HTMLElement>(".lk-mn")!, items = [...el.querySelectorAll(".lk-mn__item, .lk-mn__tagline")];
    menuTl.current?.kill();
    setMenu(open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      gsap.set(items, { y: 20, autoAlpha: 0 });
      menuTl.current = gsap.timeline().set(sheet, { pointerEvents: "auto" })
        .to(sheet, { height: "100dvh", duration: 0.8, ease: "power2.inOut" })
        .to(items, { y: 0, autoAlpha: 1, duration: 0.667, stagger: 0.033, ease: CustomEase.create("lk-ease", "0.33,0,0,1") }, "-=0.3");
    } else {
      menuTl.current = gsap.timeline({ onComplete: () => { gsap.set(sheet, { pointerEvents: "none" }); } }).to(sheet, { height: 0, duration: 0.8, ease: "power2.inOut" });
    }
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && menu) toggleMenu(false); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menu]);

  return (
    <div className="loudlykind" ref={root}>
      {/* intro curtain */}
      <div className="lk-io" aria-hidden="true">
        <div className="lk-io__mark">
          <span className="lk-io__w lk-io__w1"><span className="lk-io__inner">LOUDLY</span></span>
          <span className="lk-io__w lk-io__w2">
            <span className="lk-io__inner">
              <span className="lk-io__l lk-io__k">K</span><span className="lk-io__l">I</span><span className="lk-io__l lk-io__n">N</span>
              <span className="lk-io__slot"><span className="lk-io__l lk-io__g">G</span><span className="lk-io__l lk-io__d">D</span></span>
            </span>
          </span>
        </div>
      </div>

      <nav className="lk-onav">
        <div className="lk-nav">
          <a href="#" className="lk-nav__logo" onClick={(e) => e.preventDefault()}><Mark /></a>
          <ul className="lk-nav__list">{NAV.map((n) => <li key={n}><a href="#" className="lk-nav__link lk-p3" onClick={(e) => e.preventDefault()}>{n}</a></li>)}</ul>
          <button className="lk-nt" type="button" aria-label="Open menu" aria-expanded={menu} onClick={() => toggleMenu(true)} />
        </div>
      </nav>
      <div className="lk-mn" aria-hidden={!menu}>
        <div className="lk-mn__inner">
          <div className="lk-mn__top">
            <Mark light />
            <button className="lk-mn__close" type="button" aria-label="Close menu" onClick={() => toggleMenu(false)} />
          </div>
          <ul className="lk-mn__list">
            {NAV.map((n, i) => (
              <li key={n} className={`lk-mn__item${i === 0 ? " is-active" : ""}`}>
                <a href="#" className="lk-mn__link" onClick={(e) => { e.preventDefault(); toggleMenu(false); }}><span className="lk-mn__label">{n}</span><span className="lk-mn__dot" /></a>
              </li>
            ))}
          </ul>
          <p className="lk-mn__tagline">A friendly<br />creative studio for<br />loud causes</p>
        </div>
      </div>

      <main>
        {/* hero */}
        <header className="lk-hhm">
          <div className="lk-hhm__stack" aria-hidden="true">
            {HERO.swaps.map((s, i) => <div key={i} className="lk-hhm__bg" style={{ background: s.bg }} />)}
          </div>
          <div className="lk-hhm__content">
            <h1 className="lk-hhm__title">
              <span className="lk-hhm__static">{HERO.lines[0]} <br />{HERO.lines[1]}</span>
              <span className="lk-hhm__mask">{HERO.swaps.map((s, i) => <span key={i} className="lk-hhm__swap">{s.text}</span>)}</span>
            </h1>
          </div>
          <div className="lk-hhm__scroll" aria-hidden="true"><span>Scroll</span><span className="lk-hhm__arrow"><ArrowD /></span></div>
        </header>

        {/* featured work */}
        <section className="lk-sec lk-sec--dark">
          <div className="lk-fwm">
            <h2 className="lk-fwm__title lk-h1" data-title>Work</h2>
            <div className="lk-fwm__content">
              <span className="lk-fwm__sub lk-p3" data-item>Featured work (sample projects)</span>
              <ul className="lk-fwm__list">
                {WORK.map((w, i) => (
                  <li key={w.title} data-item>
                    <a href="#" className={`lk-fwm__item lk-p1${work === i ? " is-active" : ""}`} onClick={(e) => e.preventDefault()}
                      onMouseEnter={() => { if (isDesk.current) workSwap.current?.hover(i); }}>
                      <span className="lk-dot" /><span className="lk-fwm__text">{w.title}{w.ext && <span className="lk-xm"><ArrowNE /></span>}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="lk-fwm__media">
                {WORK.map((w, i) => (
                  <a href="#" key={w.title} className={`lk-fwm__image${work === i ? " is-active" : ""}`} onClick={(e) => e.preventDefault()} tabIndex={-1}>
                    <figure className="lk-rm"><img src={w.img} alt="" className="lk-rm__img" data-reveal={i === 0 ? "" : undefined} loading={i < 2 ? "eager" : "lazy"} /></figure>
                  </a>
                ))}
              </div>
              <div className="lk-fwm__link" data-item><Lnk>View all projects</Lnk></div>
            </div>
          </div>
        </section>

        {/* what we do */}
        <section className="lk-sec lk-sec--white">
          <div className="lk-wwdm">
            <div className="lk-wwdm__prefix"><span className="lk-h5">We</span></div>
            <div className="lk-wwdm__media">
              {DO.map((d, i) => <div key={i} className={`lk-wwdm__image${doIdx === i ? " is-active" : ""}`}><figure className="lk-rm"><img src={d.img} alt="" className="lk-rm__img" data-reveal={i === 0 ? "" : undefined} loading="lazy" /></figure></div>)}
            </div>
            <div className="lk-wwdm__list">
              {DO.map((d, i) => (
                <div key={i} className={`lk-wwdm__item${doIdx === i ? " is-active" : ""}`}>
                  <span className="lk-h5">{d.text}</span>
                  <div className="lk-wwdm__inline"><div><figure className="lk-rm"><img src={d.img} alt="" loading="lazy" className="lk-rm__img" /></figure></div></div>
                </div>
              ))}
            </div>
            <div className="lk-wwdm__link"><Lnk>View our services</Lnk></div>
          </div>
        </section>

        {/* stats */}
        <section className="lk-sec lk-sec--pink lk-sec--clip">
          <div className="lk-sm">
            <h2 className="lk-sm__title lk-h1" data-title>Stats</h2>
            <p className="lk-sm__desc lk-p2" data-item>We have kept busy. (Sample figures.)</p>
            <div className="lk-sm__content">
              <ul className="lk-sm__list">
                {STATS.map((s, i) => (
                  <li key={s.label} data-item>
                    <div className={`lk-sm__item${stat === i ? " is-active" : ""}`} onMouseEnter={() => { if (isDesk.current) setStat(i); }}>
                      <span className="lk-sm__label lk-p1"><span className="lk-dot" /><span className="lk-sm__text">{s.label}</span></span>
                      <div className="lk-sm__inline"><div className="lk-sm__inline-in"><span className="lk-sm__inline-num">{inlineCounts[i]}</span><span className="lk-sm__inline-plus">+</span></div></div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="lk-sm__number" data-item><span className="lk-sm__num" dangerouslySetInnerHTML={{ __html: STATS[0].value }} /><span className="lk-sm__plus">+</span></div>
            </div>
          </div>
        </section>

        {/* journal */}
        <section className="lk-sec lk-sec--gray">
          <div className="lk-jfm">
            <div className="lk-jfm__header"><h2 className="lk-jfm__title lk-h1" data-title>Journal</h2></div>
            <div className="lk-jfm__body">
              <div className="lk-jfm__tabs" data-item role="tablist">
                {JOURNAL.map((_, i) => (
                  <button key={i} type="button" role="tab" aria-selected={tab === i} className={`lk-jfm__tab lk-p1${tab === i ? " is-active" : ""}`} onClick={() => openTab(i)}>
                    <span className="lk-jfm__tab-dot" /><span>{String(i + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
              <div className="lk-jfm__archive lk-jfm__archive--desk" data-item><Lnk>View all articles</Lnk></div>
              <hr className="lk-al" data-line />
            </div>
            <div className="lk-jfm__panels">
              {JOURNAL.map((j, i) => (
                <div key={j.title} className={`lk-jfm__panel${tab === i ? " is-active" : ""}`} style={{ zIndex: i === 0 ? 1 : 0 }}>
                  <div className="lk-jfm__copy">
                    <a href="#" className="lk-jfm__post lk-p2" onClick={(e) => e.preventDefault()} data-item={i === 0 ? "" : undefined}>{j.title}</a>
                    <span className="lk-jfm__date lk-p3" data-item={i === 0 ? "" : undefined}>{j.date}</span>
                    <p className="lk-jfm__excerpt lk-p3" data-item={i === 0 ? "" : undefined}>{j.excerpt}</p>
                  </div>
                  <a href="#" className={`lk-jfm__image lk-bg--${j.bg}`} data-cursor="is-read" onClick={(e) => e.preventDefault()} data-item={i === 0 ? "" : undefined}>
                    <figure className="lk-rm"><img src={j.img} alt="" loading="lazy" className="lk-rm__img" /></figure>
                  </a>
                </div>
              ))}
            </div>
            <div className="lk-jfm__archive lk-jfm__archive--mob"><Lnk>View all articles</Lnk></div>
          </div>
        </section>

        {/* partners */}
        <section className="lk-sec lk-sec--dark">
          <div className="lk-pm">
            <h2 className="lk-pm__title lk-h1" data-title>Partners</h2>
            <div className="lk-pm__intro">
              <div data-item><div className="lk-pm__desc lk-p2">Good work needs good company. (Sample partners.)</div></div>
              <div data-item><Lnk>View all partners</Lnk></div>
            </div>
            <div className="lk-pm__items">
              {PARTNERS.map((p, i) => (
                <div key={p.name} style={{ display: "contents" }}>
                  {i > 0 && <hr className="lk-pm__divider" />}
                  <div className="lk-pm__item"><span className={`lk-pm__logo lk-pm__logo--${p.style}`}><b>{p.name}</b>{p.sub && <i>{p.sub}</i>}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* wheels */}
        <section className="lk-sec lk-sec--yellow lk-wow">
          <p className="lk-wow__desc lk-p2" data-item>Stuck for a starting point? Spin the wheels and see where they land.</p>
          <div className="lk-wow__wheels">
            <Wheel kind="category" labels={WHEELS.category} />
            <div className="lk-wow__center" data-item>
              <button className="lk-wow__spin" type="button" aria-label="Spin the wheels" onClick={() => spinner.current?.spin()}>
                <svg viewBox="0 0 83 75" aria-hidden="true"><path d="M70 37.5A32.5 32.5 0 1 1 52 8.4" fill="none" strokeWidth="5" /><path d="M44 2l14 6.4-8 12.6" fill="none" strokeWidth="5" /></svg>
              </button>
              <a className="lk-wow__view" href="#">View</a>
            </div>
            <Wheel kind="topic" labels={WHEELS.topic} />
          </div>
        </section>

        <Newsletter />
      </main>

      <footer className="lk-sec lk-ftr">
        <div className="lk-ft">
          <div className="lk-ft__marquee"><div className="lk-ft__word" dangerouslySetInnerHTML={{ __html: "LOUDLY KIND" }} /></div>
          <div className="lk-ft__main">
            <div className="lk-ft__menus">
              {FOOTER.cols.map((col, c) => (
                <ul key={c} className="lk-ft__menu">
                  {col.map((l, k) => <li key={k}><a href="#" className="lk-ft__link lk-p3" onClick={(e) => e.preventDefault()}><span data-text={l}>{l || "\u00a0"}</span></a></li>)}
                </ul>
              ))}
            </div>
            <p className="lk-ft__text lk-p3">{FOOTER.line}</p>
            <p className="lk-ft__note">Loudly Kind is a fictional studio. Design replica of fineacts.co for the Motion Library: projects, stats, articles and partners are sample content; photos from Unsplash.</p>
          </div>
        </div>
      </footer>

      <div className="lk-cursor" aria-hidden="true"><i className="lk-cursor__label">Read</i><div className="lk-cursor__circle" /></div>
    </div>
  );
}
