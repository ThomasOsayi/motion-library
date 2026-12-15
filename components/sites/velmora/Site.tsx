"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { makeFabricWave } from "@/lib/patterns/fabric-wave";
import { stripeWipe } from "@/lib/patterns/stripe-wipe";
import { swatchExpand } from "@/lib/patterns/swatch-expand";
import { headerMorph } from "@/lib/patterns/header-morph";
import { BRAND, EST, HERO, INTRO_TEXT, COLLECTIONS, WHO, STATS, PRODUCTION, CARE, EVENTS, MENU, CONTACT, FOOTER } from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* the reference's one easing: (t - 1)^3 (1 - t) + 1, i.e. quart.out */
const q = (t: number) => Math.pow(t - 1, 3) * (1 - t) + 1;

/* ---------- small atoms ---------- */

/** pinked-edge swatch mark with a V notch (our own mark) */
export function Mark({ className = "" }: { className?: string }) {
  const teeth = 22, R = 21, r = 18.2;
  let d = "";
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r : R;
    d += `${i ? "L" : "M"}${(21 + Math.cos(a) * rr).toFixed(2)} ${(21 + Math.sin(a) * rr).toFixed(2)}`;
  }
  d += "Z M13 13 L21 31 L29 13 L25.6 13 L21 23.6 L16.4 13 Z";
  return (
    <svg className={className} viewBox="0 0 42 42" aria-hidden="true">
      <path d={d} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.5 2H10v6.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);

/** filled orange button: a darker fill rises from the bottom while label and arrow roll up (.75s expo-out) */
const Btn = ({ children, className = "" }: { children: string; className?: string }) => (
  <a href="#" className={`vm-btn ${className}`} onClick={(e) => e.preventDefault()}>
    <span className="vm-btn__t"><span className="vm-btn__t1">{children}</span><span className="vm-btn__t2" aria-hidden="true">{children}</span></span>
    <span className="vm-btn__i"><Arrow className="vm-btn__i1" /><Arrow className="vm-btn__i2" /></span>
  </a>
);

const LinkArrow = ({ children }: { children: string }) => (
  <span className="vm-la">
    <span className="vm-la__t">{children}</span>
    <span className="vm-la__i"><Arrow className="vm-la__i1" /><Arrow className="vm-la__i2" /></span>
  </span>
);

const Plus = () => (
  <svg viewBox="0 0 69 68" className="vm-col__icon" aria-hidden="true">
    <rect x=".5" y=".5" width="68" height="67" rx="7.5" fill="none" stroke="currentColor" strokeOpacity=".45" />
    <path d="M34.5 28v12M28.5 34h12" stroke="currentColor" />
  </svg>
);

const Social = () => (
  <>
    <a href="#" className="vm-soc" aria-label="Sample social link one" onClick={(e) => e.preventDefault()}>
      <svg viewBox="0 0 16 16"><path d="M3 6h2v7H3zM4 3a1.1 1.1 0 1 1 0 2.2A1.1 1.1 0 0 1 4 3Zm3 3h2v1c.4-.7 1.2-1.1 2.1-1.1 1.6 0 2.4 1 2.4 2.9V13h-2V9.2c0-1-.4-1.5-1.2-1.5S9 8.3 9 9.3V13H7z" fill="currentColor" /></svg>
    </a>
    <a href="#" className="vm-soc" aria-label="Sample social link two" onClick={(e) => e.preventDefault()}>
      <svg viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="11.4" cy="4.6" r=".8" fill="currentColor" /></svg>
    </a>
  </>
);

/** the wordmark set in the extended face, one span per letter so the intro and the header morph can move them */
const Word = ({ c = "" }: { c?: string }) => (
  <span className={`vm-word ${c}`} aria-hidden="true">{[...BRAND].map((l, i) => <span key={i} className="vm-word__l">{l}</span>)}</span>
);

/* ---------- page ---------- */

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const closeTimer = useRef<gsap.core.Tween | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 1200px)").matches;
    const phone = matchMedia("(max-width: 767px)").matches;
    const qs = <T extends Element = HTMLElement>(s: string, p: ParentNode = R) => [...p.querySelectorAll(s)] as T[];
    const q1 = <T extends Element = HTMLElement>(s: string, p: ParentNode = R) => p.querySelector(s) as T;
    const kills: (() => void)[] = [];
    let alive = true;
    const gutter = () => parseFloat(getComputedStyle(R).getPropertyValue("--g")) || 20;
    R.dataset.rm = String(RM);

    /* smooth scroll: Lenis duration 1.2 like the reference */
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    lenisRef.current = lenis;

    /* ---------- fabric ---------- */
    const host = q1(".vm-hero__cloth");
    const wave = makeFabricWave(host, {
      palette: { ground: "#e6d9c2", motifs: ["#857536", "#c48a7d", "#97a199", "#6c6534"], ink: "#f2e9d6" },
      pattern: "marble",
      rise: RM ? 1 : 0,
    });
    kills.push(wave.kill);

    const header = q1(".vm-hdr");
    const toggle = q1(".vm-toggle");
    const cta = q1(".vm-hdr__cta");
    const logo = q1(".vm-logo");
    const word = q1(".vm-logo .vm-word");
    const letters = qs(".vm-word__l", word);
    const intro = q1(".vm-intro");
    const labels = qs(".vm-intro__l");
    const title = q1(".vm-hero__title");

    const ctx = gsap.context(() => {
      /* hero title: words rise out of line masks */
      const tSplit = SplitText.create(title, { type: "lines,words", linesClass: "vm-line", mask: "lines" });
      const revealTitle = () => {
        gsap.set(title, { autoAlpha: 1 });
        gsap.fromTo(tSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.15, duration: 0.9, ease: q });
      };

      let played = false;
      try { played = !!sessionStorage.getItem("vm-intro"); } catch {}
      if (new URLSearchParams(location.search).get("intro") === "0") played = true;

      if (RM || played) {
        gsap.set(intro, { display: "none" });
        wave.rise(2.2);
        if (RM) gsap.set(title, { autoAlpha: 1 }); else revealTitle();
      } else {
        /* intro: the wordmark spans 85% of the screen (70% on phones) with letters rising in, EST. / 1974 and a line
           fade up, then the overlay clears and the wordmark shrinks into the header (all quart.out) */
        lenis?.stop();
        document.documentElement.style.overflow = "hidden";
        gsap.set([toggle, cta], { autoAlpha: 0 });
        gsap.set(title, { autoAlpha: 0 });
        const big = (innerWidth * (phone ? 0.7 : 0.85)) / word.offsetWidth;
        gsap.set(word, { scale: big, transformOrigin: "50% 0%", color: "#fffdf2" });
        gsap.set(letters, { autoAlpha: 0, y: 50 / big });
        const tl = gsap.timeline({
          onComplete: () => {
            lenis?.start();
            document.documentElement.style.overflow = "";
          },
        });
        tl.set(intro, { autoAlpha: 1 });
        const s = 0.6;
        let l = s;
        letters.forEach((el, i) => {
          const at = s + (i === 0 ? 0 : 0.18 * Math.pow(i, 0.75));
          tl.to(el, { autoAlpha: 1, y: 0, duration: 1.5, ease: q }, at);
          l = Math.max(l, at + 1.5);
        });
        const mid = s + (l - s) / 2;
        tl.fromTo(labels.slice(0, 2), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.2, ease: q }, mid);
        tl.fromTo(labels[2], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: q }, mid + 0.4);
        tl.add(() => wave.rise(3.2), 0.9);
        tl.to(labels, { autoAlpha: 0, duration: 0.5, ease: q, overwrite: "auto" }, l)
          .to(intro, { autoAlpha: 0, duration: 0.8, ease: q }, "-=0.2")
          .to(word, { scale: 1, duration: 1.5, ease: q }, l)
          .add(() => {
            gsap.set(word, { clearProps: "transform,color" });
            gsap.to([toggle, cta], { autoAlpha: 1, duration: 0.6, ease: q });
            try { sessionStorage.setItem("vm-intro", "1"); } catch {}
            revealTitle();
          });
      }

      if (RM) {
        /* reduced motion: first collection photo shown, hovering a column swaps photos instantly */
        const layers = qs(".vm-coll__layer");
        layers[0]?.classList.add("is-active");
        qs(".vm-col").forEach((c, i) => {
          const f = () => layers.forEach((l, k) => l.classList.toggle("is-active", k === i));
          c.addEventListener("mouseenter", f);
          kills.push(() => c.removeEventListener("mouseenter", f));
        });
        return;
      }

      /* header: scrubbed morph into a floating frosted bar over the first 500px */
      kills.push(headerMorph(header, { letters, mark: q1(".vm-logo__mark"), logo: word, gutter, distance: 500 }));

      /* hero: insets to the gutters with a 10px radius as it scrolls away; cloth parallax 15%, copy 30%, title fades */
      const hero = q1(".vm-hero");
      const clipST = { trigger: hero, start: "top top", end: "bottom center", scrub: true, invalidateOnRefresh: true };
      ScrollTrigger.create({
        ...clipST,
        onUpdate: (st) => {
          const g = gutter(), p = st.progress;
          hero.style.clipPath = `inset(${((g / innerHeight) * 100 * p).toFixed(3)}% ${((g / innerWidth) * 100 * p).toFixed(3)}% 0% ${((g / innerWidth) * 100 * p).toFixed(3)}% round ${(10 * p).toFixed(2)}px)`;
          wave.setScroll(p);
        },
      });
      gsap.to(title, { opacity: 0, ease: "none", scrollTrigger: clipST });
      if (desk) {
        gsap.to(host, { yPercent: 15, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(q1(".vm-hero__content"), { yPercent: 30, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      }

      /* scrolled text: words from 50% to full ink, scrub .5, top 80% to bottom 65% */
      const st = q1(".vm-st__h");
      const stSplit = SplitText.create(st, { type: "lines,words", wordsClass: "vm-st__w" });
      gsap.set(stSplit.words, { opacity: 0.5 });
      gsap.to(stSplit.words, { opacity: 1, ease: "none", stagger: 0.15, scrollTrigger: { trigger: st, scrub: 0.5, start: "top 80%", end: "bottom 65%" } });

      /* collections */
      const coll = q1(".vm-coll");
      const inner = q1(".vm-coll__inner");
      const cTitle = q1(".vm-coll__title");
      const ctSplit = SplitText.create(cTitle, { type: "lines,words", mask: "lines" });
      const cTl = gsap.timeline({ scrollTrigger: { trigger: coll, start: desk ? "top 82%" : "top bottom" }, defaults: { ease: q, duration: 1.2 } });
      cTl.fromTo(ctSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.15, duration: 0.5 }, 0);
      const cols = qs(".vm-col");
      if (desk) {
        cTl.fromTo(inner, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, 0);
        cTl.fromTo(q1(".vm-coll__media"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.8 }, 0);
        cTl.fromTo(cols, { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.15, duration: 1.3 }, 0.3);
        kills.push(swatchExpand(inner, {
          onReveal: () => inner.classList.add("is-revealed"),
          onHide: () => inner.classList.remove("is-revealed"),
        }));
        const wipe = stripeWipe(qs(".vm-coll__layer"), () => cols.map((c) => c.getBoundingClientRect()), inner);
        kills.push(wipe.kill);
        cols.forEach((c, i) => {
          const f = () => wipe.to(i);
          c.addEventListener("mouseenter", f);
          kills.push(() => c.removeEventListener("mouseenter", f));
        });
      } else {
        /* tablets and phones: each card opens from its centre (inset 50% to 0, scrubbed top 90% to top 40%) */
        cols.forEach((c) => {
          const body = q1(".vm-col__body", c);
          gsap.set(body, { autoAlpha: 0, y: 20 });
          const set = (p: number) => { c.style.clipPath = `inset(${(50 * (1 - p)).toFixed(2)}% ${(50 * (1 - p)).toFixed(2)}% round ${(10 - 2 * p).toFixed(2)}px)`; };
          set(0);
          ScrollTrigger.create({
            trigger: c, start: "top 90%", end: "top 40%", scrub: true,
            onUpdate: (s) => set(s.progress),
            onLeave: () => gsap.to(body, { autoAlpha: 1, y: 0, duration: 0.6, ease: q }),
            onEnterBack: () => gsap.to(body, { autoAlpha: 0, y: 20, duration: 0.3 }),
          });
        });
      }

      /* who we are: text reveal plays on enter, reverses fast on leave back */
      const info = q1(".vm-info");
      const iLabel = q1(".vm-info__label"), iHead = q1(".vm-info__h"), iCta = q1(".vm-info .vm-btn");
      const ihSplit = SplitText.create(iHead, { type: "lines,words", mask: "lines" });
      gsap.set([iLabel, iCta], { autoAlpha: 0, y: 30 });
      gsap.set(ihSplit.words, { yPercent: 100, autoAlpha: 0 });
      let inTl: gsap.core.Timeline | null = null;
      ScrollTrigger.create({
        trigger: q1(".vm-info__text"), start: "top 85%",
        onEnter: () => {
          inTl?.kill();
          inTl = gsap.timeline()
            .fromTo(iLabel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, ease: q }, 0)
            .fromTo(ihSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.05, ease: q }, 0.1)
            .fromTo(iCta, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1, ease: q }, 0.2);
        },
        onLeaveBack: () => {
          inTl?.kill();
          inTl = gsap.timeline()
            .to(iLabel, { autoAlpha: 0, y: 20, duration: 0.4, ease: q }, 0)
            .to(ihSplit.words, { yPercent: 100, autoAlpha: 0, duration: 0.4, ease: q }, 0)
            .to(iCta, { autoAlpha: 0, y: 20, duration: 0.4, ease: q }, 0);
        },
      });

      /* stat cards: desktop stacks them (sticky at 120px plus the headers above, each opening from the bottom,
         inset(100% 0 0 0) to 0, scrubbed from top o+700 to top o); phones fade them up in batches */
      const cards = qs(".vm-card");
      const cardsCol = q1(".vm-info__cards");
      if (matchMedia("(min-width: 992px)").matches) {
        const max = 0.6 * innerHeight;
        const heads = cards.map((c) => parseFloat(getComputedStyle(c).paddingTop) + 20 + q1(".vm-card__head", c).offsetHeight);
        let acc = 0;
        cards.forEach((c, i) => {
          const o = Math.min(120 + acc, max);
          if (i < cards.length - 1) c.style.marginBottom = "200px";
          c.style.top = `${o}px`;
          const set = (p: number) => { c.style.clipPath = p >= 1 ? "none" : `inset(${(100 * (1 - p)).toFixed(2)}% 0 0 0 round 10px)`; c.style.opacity = p > 0 ? "1" : "0"; };
          set(0);
          ScrollTrigger.create({ trigger: c, start: `top ${o + 700}px`, end: `top ${o}px`, scrub: 0, onUpdate: (s) => set(s.progress), onLeave: () => set(1) });
          acc += heads[i];
        });
        const last = cards[cards.length - 1].offsetHeight;
        const a = Math.min(acc - heads[heads.length - 1] + 120, max);
        const pad = Math.max(acc + last, innerHeight - a - last + acc);
        // sticky stops at the column's content box, so the pin length is a spacer inside the column (not padding)
        const sp = document.createElement("div");
        sp.className = "vm-info__spacer";
        sp.style.height = `${pad}px`;
        cardsCol.appendChild(sp);
        kills.push(() => sp.remove());
        /* the reference pins everything until the section's bottom meets the screen's bottom; with sticky that means
           leaving (100vh - stuck bottom of the last card) below the column, and ending the text column level with it */
        const lastTop = Math.min(120 + acc - heads[heads.length - 1], max);
        const stuckBottom = lastTop + last;
        info.style.paddingBottom = `${Math.max(0, innerHeight - stuckBottom)}px`;
        const tIn = q1(".vm-info__in");
        q1(".vm-info__text").style.marginBottom = `${Math.max(0, stuckBottom - 120 - tIn.offsetHeight)}px`;
        void a;
      } else {
        gsap.set(cards, { autoAlpha: 0, y: 100 });
        ScrollTrigger.batch(cards, { onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: q }) });
      }
      void info;

      /* production: a curtain reveal (the section waits under the stats and is uncovered), media parallax -12% to 12%,
         words of the heading rise scrubbed over one screen */
      const prod = q1(".vm-prod");
      const pLabel = q1(".vm-prod__label"), pHead = q1(".vm-prod__h"), pCta = q1(".vm-prod .vm-btn");
      const phSplit = SplitText.create(pHead, { type: "lines,words", mask: "lines" });
      if (desk) {
        prod.style.marginTop = "-100vh";
        ScrollTrigger.create({ trigger: prod, pin: true, start: "bottom bottom", end: () => "+=" + innerHeight, invalidateOnRefresh: true });
        gsap.fromTo(q1(".vm-prod__media"), { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: prod, start: "top bottom", end: "bottom top", scrub: true } });
        const pTl = gsap.timeline({ scrollTrigger: { trigger: prod, start: "bottom bottom", end: () => "+=" + innerHeight, scrub: true, invalidateOnRefresh: true }, defaults: { ease: q, duration: 1.2 } });
        pTl.fromTo(pLabel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
          .fromTo(phSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.1, duration: 0.5 }, 0.1)
          .fromTo(pCta, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, ">");
      } else {
        gsap.timeline({ scrollTrigger: { trigger: prod, start: "top 60%" }, defaults: { ease: q } })
          .fromTo(pLabel, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
          .fromTo(pHead, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.1)
          .fromTo(pCta, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.2);
      }

      /* responsibility: label, words, CTA; figures open from their centre point (polygon, 1.4s) while the photo
         settles from scale 1.3 (1.8s), .2s apart; captions slide up; desktop parallax 14% and 8% */
      const care = q1(".vm-care");
      const chSplit = SplitText.create(q1(".vm-care__h"), { type: "lines,words", mask: "lines" });
      gsap.timeline({ scrollTrigger: { trigger: care }, defaults: { ease: q, duration: 1.2 } })
        .fromTo(q1(".vm-care__label"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
        .fromTo(chSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.1, duration: 0.5 }, 0.1)
        .fromTo(q1(".vm-care .vm-btn"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0.3);
      const figs = qs(".vm-care__fig");
      const mediaReveal = (els: HTMLElement[], stagger: number) => {
        const tl = gsap.timeline();
        els.forEach((f, i) => {
          const pr = { v: 0 };
          const draw = () => {
            const a = 50 * (1 - pr.v), b = 50 + 50 * pr.v;
            f.style.clipPath = `polygon(${a}% ${a}%, ${b}% ${a}%, ${b}% ${b}%, ${a}% ${b}%)`;
          };
          draw();
          tl.to(pr, { v: 1, duration: 1.4, ease: q, onUpdate: draw }, i * stagger);
          const im = q1("img", f);
          if (im) tl.fromTo(im, { scale: 1.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.8, ease: q }, i * stagger);
        });
        return tl;
      };
      figs.forEach((f) => { f.style.clipPath = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)"; });
      ScrollTrigger.create({
        trigger: q1(".vm-care__imgs"), once: true,
        onEnter: () => {
          mediaReveal(figs, 0.2);
          gsap.fromTo(qs(".vm-care__note"), { y: 50 }, { y: 0, stagger: 0.08, duration: 0.7, ease: q });
        },
      });
      if (desk) figs.forEach((f, i) => {
        const l = i === 0 ? 14 : 8;
        gsap.fromTo(q1(".vm-care__par", f), { yPercent: -l }, { yPercent: l, ease: "none", scrollTrigger: { trigger: f, scrub: true } });
      });

      /* events: label, words, then the photos open from their centres .15s apart */
      const ev = q1(".vm-ev");
      const ehSplit = SplitText.create(q1(".vm-ev__h"), { type: "lines,words", mask: "lines" });
      gsap.timeline({ scrollTrigger: { trigger: q1(".vm-ev__head") }, defaults: { ease: q } })
        .fromTo(q1(".vm-ev__label"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 1 }, 0)
        .fromTo(ehSplit.words, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, stagger: 0.025, duration: 0.5 }, 0);
      const eImgs = qs(".vm-ev__img");
      eImgs.forEach((f) => { f.style.clipPath = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)"; });
      ScrollTrigger.create({
        trigger: q1(".vm-ev__view"), start: desk ? "top 82%" : "top bottom", once: true,
        onEnter: () => {
          mediaReveal(eImgs, 0.15);
          gsap.fromTo(qs(".vm-ev__nav"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 0.2, ease: q });
        },
      });
      void ev;

      /* footer: rises in as it is uncovered */
      const spacer = q1(".vm-spacer");
      const fTrig = desk ? spacer : q1(".vm-foot");
      gsap.fromTo(q1(".vm-foot__cta"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: q, scrollTrigger: { trigger: fTrig, start: "top 90%" } });
      gsap.fromTo(qs(".vm-foot__col"), { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: q, scrollTrigger: { trigger: fTrig, start: desk ? "top 60%" : "top 70%" } });
      gsap.fromTo(qs(".vm-foot__logo, .vm-foot__social, .vm-foot__tag"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: q, scrollTrigger: { trigger: desk ? spacer : q1(".vm-foot__bottom"), start: desk ? "top 40%" : "top 90%" } });
    }, R);
    kills.push(() => ctx.revert());

    /* header hides on the way down after one screen (1.4s), returns on the way up (.5s); plain listener (Lessons) */
    let shown = true, lastY = scrollY;
    const onScroll = () => {
      const y = scrollY, dy = y - lastY;
      lastY = y;
      if (Math.abs(dy) < 2 || RM) return;
      const spacer = q1(".vm-spacer");
      const inFoot = desk && spacer.getBoundingClientRect().top < innerHeight * 0.2;
      if ((y > innerHeight && dy > 0) || (inFoot && dy > 0)) {
        if (shown) { shown = false; gsap.to(header, { yPercent: inFoot ? -100 : -150, duration: inFoot ? 0.6 : 1.4, ease: q, overwrite: "auto" }); }
      } else if (dy < 0 || y <= innerHeight) {
        if (!shown) { shown = true; gsap.to(header, { yPercent: 0, autoAlpha: 1, duration: y <= innerHeight ? 0.4 : 0.5, ease: q, overwrite: "auto" }); }
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* events rail: drag with momentum, contain, prev / next by one card; tags follow the pointer inside a photo */
    const track = q1(".vm-ev__track");
    const view = q1(".vm-ev__view");
    let x = 0, tx = 0, vx = 0, drag = false, sx = 0, sxx = 0, lastPX = 0, rafId = 0;
    const maxX = () => Math.max(0, track.scrollWidth - view.clientWidth + 2 * gutter() * 0);
    const clamp = (v: number) => Math.max(-maxX(), Math.min(0, v));
    const loop = () => {
      if (!drag) { tx = clamp(tx + vx); vx *= 0.92; }
      x += (tx - x) * (RM ? 1 : 0.18);
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (Math.abs(tx - x) > 0.2 || Math.abs(vx) > 0.2 || drag) rafId = requestAnimationFrame(loop); else rafId = 0;
    };
    const kick = () => { if (!rafId) rafId = requestAnimationFrame(loop); };
    const slider = matchMedia("(min-width: 992px)").matches;
    if (slider) {
      R.classList.add("is-slider");
      const down = (e: PointerEvent) => { drag = true; sx = e.clientX; sxx = tx; lastPX = e.clientX; vx = 0; view.setPointerCapture(e.pointerId); kick(); };
      const move = (e: PointerEvent) => { if (!drag) return; tx = clamp(sxx + e.clientX - sx); vx = e.clientX - lastPX; lastPX = e.clientX; if (Math.abs(e.clientX - sx) > 4) track.style.pointerEvents = "none"; };
      const up = () => { drag = false; track.style.pointerEvents = ""; kick(); };
      view.addEventListener("pointerdown", down);
      view.addEventListener("pointermove", move);
      view.addEventListener("pointerup", up);
      view.addEventListener("pointercancel", up);
      const step = () => (q1(".vm-ev__card")?.offsetWidth ?? 400);
      const prev = q1(".vm-ev__nav--prev"), next = q1(".vm-ev__nav--next");
      const onPrev = () => { vx = 0; tx = clamp(Math.round((tx + step()) / step()) * step()); kick(); };
      const onNext = () => { vx = 0; tx = clamp(Math.round((tx - step()) / step()) * step()); kick(); };
      prev.addEventListener("click", onPrev);
      next.addEventListener("click", onNext);
      kills.push(() => {
        view.removeEventListener("pointerdown", down); view.removeEventListener("pointermove", move);
        view.removeEventListener("pointerup", up); view.removeEventListener("pointercancel", up);
        prev.removeEventListener("click", onPrev); next.removeEventListener("click", onNext);
        cancelAnimationFrame(rafId);
      });
    }
    qs(".vm-ev__card").forEach((card) => {
      const img = q1(".vm-ev__img", card), inner = q1(".vm-ev__ov-in", card);
      if (!img || !inner) return;
      const qy = gsap.quickTo(inner, "y", { duration: 0.4, ease: q });
      const mv = (e: MouseEvent) => {
        const r = img.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) return;
        const pad = 32, h = inner.offsetHeight, room = r.height - h - pad * 2, y = e.clientY - r.top - pad;
        qy(Math.min(Math.max(y - h / 2, 0), room));
      };
      const lv = () => qy(0);
      card.addEventListener("mousemove", mv);
      card.addEventListener("mouseleave", lv);
      kills.push(() => { card.removeEventListener("mousemove", mv); card.removeEventListener("mouseleave", lv); });
    });

    /* menu timeline: close icon spins in (.59s at .2), links and footer rise .74s, .09s apart, from .1 */
    const drawer = q1(".vm-drawer");
    const items = [...qs(".vm-nav__list > li > .vm-nav__a", drawer), ...qs(".vm-nav__util, .vm-nav__foot > *", drawer)];
    menuTl.current = gsap.timeline({ paused: true })
      .fromTo(q1(".vm-nav__close svg", drawer), { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.74 * 0.8, ease: q }, 0.2)
      .fromTo(items, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.74, stagger: 0.09, ease: q }, 0.1);

    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    const onLoad = () => ScrollTrigger.refresh();
    addEventListener("load", onLoad);
    kills.push(() => removeEventListener("load", onLoad));

    return () => {
      alive = false;
      kills.reverse().forEach((k) => k());
      menuTl.current?.kill();
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      document.documentElement.style.overflow = "";
    };
  }, []);

  /* ---------- menu open / close ---------- */
  useEffect(() => {
    const R = root.current!;
    const l = lenisRef.current;
    if (menu) {
      l?.stop();
      menuTl.current?.restart();
      setTimeout(() => R.querySelector<HTMLButtonElement>(".vm-nav__close")?.focus(), 100);
    } else {
      l?.start();
      menuTl.current?.reverse();
      setSub(null);
    }
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [menu]);

  /* submenu tiles rise in (.74s, .09s apart) when a parent opens */
  useEffect(() => {
    const R = root.current!;
    if (sub === null) return;
    const tiles = [...R.querySelectorAll(`.vm-sub[data-i="${sub}"] .vm-sub__item`)];
    gsap.killTweensOf(tiles);
    gsap.fromTo(tiles, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.74, stagger: 0.09, ease: q, overwrite: true });
  }, [sub]);

  const touch = () => typeof window !== "undefined" && matchMedia("(max-width: 991px), (pointer: coarse)").matches;
  const enterItem = (i: number) => { closeTimer.current?.kill(); closeTimer.current = null; setSub(i); };
  const leaveItem = () => { closeTimer.current = gsap.delayedCall(0.15, () => setSub(null)); };

  return (
    <div className="velmora" ref={root}>
      {/* ---------- header ---------- */}
      <header className="vm-hdr">
        <button className="vm-toggle" aria-expanded={menu} aria-controls="vm-drawer" onClick={() => setMenu(true)}>
          <svg className="vm-toggle__i" viewBox="0 0 50 10" aria-hidden="true"><line x1="0" y1="1" x2="50" y2="1" /><line x1="0" y1="9" x2="50" y2="9" /></svg>
          <span className="vm-toggle__t">Menu</span>
        </button>
        <a className="vm-logo" href="#" aria-label={`${BRAND} Mills, home`} onClick={(e) => { e.preventDefault(); lenisRef.current?.scrollTo(0); }}>
          <Word />
          <Mark className="vm-logo__mark" />
        </a>
        <Btn className="vm-hdr__cta">Swatch room</Btn>
      </header>

      {/* ---------- menu drawer ---------- */}
      <nav id="vm-drawer" className={`vm-drawer${menu ? " is-open" : ""}${sub !== null ? " is-sub" : ""}`} aria-label="Main navigation" {...(menu ? {} : { inert: true })}>
        <div className="vm-drawer__bg" onClick={() => setMenu(false)} />
        <div className="vm-drawer__box">
          <div className="vm-nav">
            <div className="vm-nav__in">
              <button className="vm-nav__close" aria-label="Close menu" onClick={() => setMenu(false)}>
                <svg viewBox="0 0 42 42" aria-hidden="true"><rect width="42" height="42" rx="6" fill="#ff9557" /><path d="M15 15 27 27M27 15 15 27" stroke="#2e1414" strokeWidth="1.3" /></svg>
              </button>
              <p className="vm-nav__label">Menu</p>
              <ul className="vm-nav__list">
                {MENU.map((m, i) => (
                  <li key={m.label} className={`${m.sub ? "has-sub" : ""}${sub === i ? " is-active" : ""}`}
                    onMouseEnter={() => { if (m.sub && !touch()) enterItem(i); }}
                    onMouseLeave={() => { if (m.sub && !touch()) leaveItem(); }}>
                    <a href="#" className="vm-nav__a" onClick={(e) => {
                      e.preventDefault();
                      if (m.sub) setSub(sub === i ? null : i);
                      else { setMenu(false); if (i === 0) lenisRef.current?.scrollTo(0); }
                    }}>
                      <span>{m.label}</span>
                      {m.sub && (
                        <span className="vm-nav__ind" aria-hidden="true">
                          <svg className="vm-nav__plus" viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="1.4" /></svg>
                          <svg className="vm-nav__arr" viewBox="0 0 20 20"><path d="M17 10H3M8 5 3 10l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                        </span>
                      )}
                    </a>
                    {m.sub && (
                      <div className="vm-sub" data-i={i} onMouseEnter={() => { closeTimer.current?.kill(); closeTimer.current = null; }}>
                        <button className="vm-sub__back" onClick={() => setSub(null)}>
                          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H3M8 5 3 10l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>{m.label}
                        </button>
                        {m.sub.map((s) => (
                          <a key={s.title} href="#" className="vm-sub__item" onClick={(e) => { e.preventDefault(); setMenu(false); }}>
                            <span className="vm-sub__bg" style={{ backgroundImage: `url(${s.img})` }} />
                            <span className="vm-sub__title">{s.title}</span>
                            <span className="vm-sub__act">
                              <span className="vm-sub__cta">{s.cta}</span>
                              <svg className="vm-sub__arrow" viewBox="0 0 61 61" aria-hidden="true"><rect width="61" height="61" rx="8" /><path d="M26 35l9-9M28 26h7v7" fill="none" stroke="#2e1414" strokeWidth="1.2" /></svg>
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <div className="vm-nav__util"><Btn>Swatch room</Btn></div>
              <footer className="vm-nav__foot">
                <div className="vm-nav__soc"><Social /></div>
                <div className="vm-nav__bottom">
                  <address className="vm-nav__contact">
                    <p>{CONTACT.company}</p>
                    <p><a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.address}</a></p>
                    <p>T. <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.phone}</a> | <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.email}</a></p>
                  </address>
                  <Mark className="vm-nav__mark" />
                </div>
              </footer>
            </div>
          </div>
        </div>
      </nav>

      <div className="vm-app">
        {/* ---------- hero ---------- */}
        <section className="vm-hero">
          <div className="vm-intro" aria-hidden="true">
            <div className="vm-intro__veil" />
            <span className="vm-intro__l vm-intro__l--left">{EST.left}</span>
            <span className="vm-intro__l vm-intro__l--right">{EST.right}</span>
            <span className="vm-intro__l vm-intro__l--bottom">{EST.bottom}</span>
          </div>
          <div className="vm-hero__cloth" />
          <div className="vm-hero__content">
            <h1 className="vm-hero__title">{HERO.title}</h1>
          </div>
        </section>

        {/* ---------- statement ---------- */}
        <section className="vm-st">
          <h2 className="vm-st__h">{INTRO_TEXT}</h2>
        </section>

        {/* ---------- collections ---------- */}
        <section className="vm-coll">
          <div className="vm-coll__head">
            <span className="vm-coll__pre">Woven</span>
            <h2 className="vm-coll__title">Collections</h2>
          </div>
          <div className="vm-coll__inner">
            <div className="vm-coll__media">
              {COLLECTIONS.map((c) => (
                <div className="vm-coll__layer" key={c.id}><div className="vm-drift"><img src={c.img} alt="" /></div></div>
              ))}
            </div>
            <div className="vm-coll__cols">
              {COLLECTIONS.map((c, i) => (
                <a href="#" className="vm-col" key={c.id} data-i={i} aria-label={`View the ${c.name} collection`} onClick={(e) => e.preventDefault()}>
                  <div className="vm-col__bgimg"><div className="vm-drift"><img src={c.img} alt="" loading="lazy" /></div></div>
                  <div className="vm-col__body">
                    <h3 className="vm-col__name">{c.name}<span className="vm-col__label">{c.label}</span></h3>
                    <div className="vm-col__desc">
                      <p className="vm-col__text">{c.text}</p>
                      <span className="vm-col__cta"><LinkArrow>View category</LinkArrow></span>
                    </div>
                    <div className="vm-col__iconw"><Plus /></div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- who we are + stats ---------- */}
        <section className="vm-info">
          <div className="vm-info__grid">
            <div className="vm-info__text">
              <div className="vm-info__in">
                <span className="vm-info__label">{WHO.label}</span>
                <h2 className="vm-info__h">{WHO.heading}</h2>
                <Btn>{WHO.cta}</Btn>
                <p className="vm-info__note">Figures on the cards are samples for a fictional mill.</p>
              </div>
            </div>
            <div className="vm-info__cards">
              {STATS.map((s, i) => (
                <div className="vm-card" data-i={i} key={s.title}>
                  <div className="vm-card__head"><hr /><span className="vm-card__t">{s.title}</span></div>
                  <span className="vm-card__m">{s.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- production ---------- */}
        <section className="vm-prod">
          <div className="vm-prod__media"><div className="vm-drift vm-drift--slow"><img src="/velmora/production.jpg" alt="" /></div></div>
          <div className="vm-prod__veil" />
          <div className="vm-prod__content">
            <span className="vm-prod__label">{PRODUCTION.label}</span>
            <h2 className="vm-prod__h">{PRODUCTION.heading}</h2>
            <Btn>{PRODUCTION.cta}</Btn>
          </div>
        </section>

        {/* ---------- responsibility ---------- */}
        <section className="vm-care">
          <div className="vm-care__text">
            <span className="vm-care__label">{CARE.label}</span>
            <h2 className="vm-care__h">{CARE.heading}</h2>
            <Btn>{CARE.cta}</Btn>
          </div>
          <div className="vm-care__imgs">
            <figure className="vm-care__fig vm-care__fig--0"><div className="vm-care__wrap"><div className="vm-care__par"><img src="/velmora/sustain-a.jpg" alt="Cones of undyed cotton yarn" loading="lazy" /></div></div></figure>
            <figure className="vm-care__fig vm-care__fig--1">
              <div className="vm-care__wrap"><div className="vm-care__par"><img src="/velmora/sustain-b.jpg" alt="A stack of folded natural cloth" loading="lazy" /></div></div>
              <figcaption className="vm-care__caps">{CARE.notes.map((n) => <span className="vm-care__note" key={n}>{n}</span>)}</figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- fairs ---------- */}
        <section className="vm-ev">
          <div className="vm-ev__head">
            <span className="vm-ev__label">{EVENTS.label}</span>
            <h2 className="vm-ev__h">{EVENTS.title}</h2>
          </div>
          <div className="vm-ev__view">
            <div className="vm-ev__track">
              {EVENTS.cards.map((c) => (
                <article className="vm-ev__card" key={c.title}>
                  <div className="vm-ev__img">
                    <img src={c.img} alt="" loading="lazy" draggable={false} />
                    <div className="vm-ev__ov"><div className="vm-ev__ov-in"><div className="vm-ev__tags">{c.tags.map((t) => <span className="vm-ev__tag" key={t}>{t}</span>)}</div></div></div>
                  </div>
                  <div className="vm-ev__tags vm-ev__tags--m">{c.tags.map((t) => <span className="vm-ev__tag" key={t}>{t}</span>)}</div>
                  <span className="vm-ev__meta">{c.meta}</span>
                  <h3 className="vm-ev__t">{c.title}</h3>
                </article>
              ))}
            </div>
            <button className="vm-ev__nav vm-ev__nav--prev" aria-label="Previous fair"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H3M8 5 3 10l5 5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg></button>
            <button className="vm-ev__nav vm-ev__nav--next" aria-label="Next fair"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17 10H3M8 5 3 10l5 5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg></button>
          </div>
        </section>
      </div>

      <div className="vm-spacer" aria-hidden="true" />

      {/* ---------- footer (fixed under the page on desktop, uncovered as the page ends) ---------- */}
      <footer className="vm-foot">
        <div className="vm-foot__bg"><img src="/velmora/footer.jpg" alt="" loading="lazy" /><div className="vm-foot__veil" /></div>
        <div className="vm-foot__cta">
          <h2 className="vm-foot__cta-h">{FOOTER.cta}</h2>
          <div className="vm-foot__act">
            <span className="vm-foot__act-l">{FOOTER.ctaLabel}</span>
            <a href="#" className="vm-foot__icon" aria-label={FOOTER.ctaLabel} onClick={(e) => e.preventDefault()}><Arrow /></a>
          </div>
        </div>
        <div className="vm-foot__main">
          <div className="vm-foot__top">
            <div className="vm-foot__nav">
              {FOOTER.cols.map((c) => (
                <div className="vm-foot__col" key={c.h}>
                  <h3 className="vm-foot__h">{c.h}</h3>
                  <ul>{c.items.map((it) => <li key={it}><a href="#" onClick={(e) => e.preventDefault()}>{it}</a></li>)}</ul>
                </div>
              ))}
            </div>
            <div className="vm-foot__col vm-foot__contact">
              <h3 className="vm-foot__h">Contact</h3>
              <p>{CONTACT.address}</p>
              <p>{CONTACT.phone}</p>
              <p>Studio: {CONTACT.email}</p>
              <p>Trade: {CONTACT.exports}</p>
            </div>
          </div>
          <div className="vm-foot__bottom">
            <div className="vm-foot__brand">
              <span className="vm-foot__logo"><Word c="vm-word--foot" /></span>
              <div className="vm-foot__social"><Social /></div>
            </div>
            <div className="vm-foot__tag">
              <p>{FOOTER.tagline}</p>
              <Mark className="vm-foot__mark" />
            </div>
          </div>
        </div>
        <div className="vm-foot__bar">
          <span>Velmora Mills (fictional) © 2026 · {FOOTER.note}</span>
          <a href="#" onClick={(e) => e.preventDefault()}>Privacy (sample)</a>
        </div>
      </footer>
    </div>
  );
}
