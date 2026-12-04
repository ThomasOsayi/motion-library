"use client";

/* Library index, assembled from the library's own patterns:
   hero-drift-tunnel (lindgren), text-slice (arden), nav-goo-pills (lindgren), cursor-dot-label (orrery),
   scroll-step-list (calder), text-word-orbit (relay), text-count-up (alder), bg-mesh-gradient (umbra),
   ui-motion-toggle (osayi). Motion off or prefers-reduced-motion: still tunnel, no smooth scroll, no pin. */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Replica } from "@/lib/library";
import { makeDriftTunnel, type DriftItem } from "@/lib/patterns/drift-tunnel";
import { makeSliceText } from "@/lib/patterns/slice-text";
import { gooPills } from "@/lib/patterns/goo-pills";
import { makeDotCursor } from "@/lib/patterns/dot-cursor";
import { makeStepList } from "@/lib/patterns/step-list";
import { wordOrbit } from "@/lib/patterns/word-orbit";
import { countUp } from "@/lib/patterns/count-up";
import { makeMeshGradient } from "@/lib/patterns/mesh-gradient";

export type PatternRef = { id: string; name: string; demo: string | null };

const pad = (n: number) => String(n).padStart(2, "0");
const host = (u: string) => { try { return new URL(u).hostname.replace("www.", ""); } catch { return u; } };

export default function LibraryIndex({ replicas, patterns, groups }: { replicas: Replica[]; patterns: PatternRef[]; groups: { name: string; count: number }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    try { if (localStorage.getItem("ml-motion") === "off") setMotion(false); } catch {}
  }, []);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string, p: ParentNode = R) => p.querySelector(s) as HTMLElement;
    const $$ = (s: string, p: ParentNode = R) => [...p.querySelectorAll(s)] as HTMLElement[];
    const RM = !motion || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const WIDE = matchMedia("(min-width: 821px)").matches;
    const kills: (() => void)[] = [];
    gsap.registerPlugin(ScrollTrigger);

    /* smooth scroll */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    $$("a[href^='#']").forEach((a) => {
      const go = (e: Event) => { const t = $(a.getAttribute("href")!); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t as HTMLElement, { duration: 1.4 }) : t.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); };
      a.addEventListener("click", go); kills.push(() => a.removeEventListener("click", go));
    });

    /* header: hides scrolling down, returns scrolling up, solid after the hero (nav-hide-show; plain scroll listener, safe with Lenis) */
    const head = $(".ml-head");
    let lastH = scrollY;
    const onHead = () => {
      const y = scrollY, d = y - lastH; lastH = y;
      head.classList.toggle("is-solid", y > innerHeight * 0.6);
      if (Math.abs(d) > 4) head.classList.toggle("is-hidden", d > 0 && y > innerHeight * 0.6);
    };
    addEventListener("scroll", onHead, { passive: true }); kills.push(() => removeEventListener("scroll", onHead));

    /* cursor */
    const cur = makeDotCursor(R, { color: "#ecebe6", dark: "#0d0d0c", font: "var(--font-geist-sans), sans-serif" });
    kills.push(() => cur.kill());

    /* nav: goo pills */
    const pillsBox = $("[data-pills]");
    const pills = gooPills(pillsBox, $$("a", pillsBox), { color: "#ecebe6", glow: "rgba(233,231,120,.6)", spread: 8 });
    kills.push(() => pills.kill());

    /* hero: replicas drifting out of the dark */
    const canvas = $("[data-tunnel]") as HTMLCanvasElement;
    const tag = $("[data-tag]"), tagN = $(".ml-tag__n", tag), tagC = $(".ml-tag__c", tag);
    const portrait = () => innerHeight > innerWidth;
    const items: DriftItem[] = replicas.map((r) => ({ src: r.thumb, data: r }));
    let tunnel: ReturnType<typeof makeDriftTunnel> | null = null;
    try {
      tunnel = makeDriftTunnel(canvas, {
        items, background: "#0d0d0c", still: RM, intro: !RM,
        count: portrait() ? 34 : 52, size: portrait() ? 0.55 : 0.62, speed: 1.6, depth: 28,
        stretchY: portrait() ? 1.7 : 1, radius: portrait() ? [0.55, 2.6] : [1.15, 4.6],
        onHover: FINE ? (it, x, y) => {
          if (it) {
            const r = it.data as Replica;
            if (tagN.textContent !== r.name) { tagN.textContent = r.name; tagC.textContent = r.category; }
            tag.classList.add("is-on");
            tag.style.transform = `translate(${x + 18}px, ${y + 16}px)`;
          } else tag.classList.remove("is-on");
        } : undefined,
        onPick: (it) => { window.location.href = `/sites/${(it.data as Replica).slug}`; },
      });
      R.classList.add("has-gl");
    } catch { R.classList.add("no-gl"); }
    if (tunnel) {
      const t = tunnel;
      kills.push(() => t.kill());
      const onResize = () => t.setStretch(portrait() ? 1.7 : 1);
      addEventListener("resize", onResize); kills.push(() => removeEventListener("resize", onResize));
      let lastY = scrollY;
      const onScroll = () => { const y = scrollY; if (y < innerHeight * 1.2) t.boost(Math.min(2.5, Math.abs(y - lastY) / 40)); lastY = y; };
      addEventListener("scroll", onScroll, { passive: true }); kills.push(() => removeEventListener("scroll", onScroll));
      const sleep = ScrollTrigger.create({ trigger: "[data-index]", start: "top top", onEnter: () => t.pause(), onLeaveBack: () => t.resume() });
      kills.push(() => sleep.kill());
    }

    /* title: slice reveal, then the hero chrome */
    const title = makeSliceText($("[data-slice]"), { slices: 6, dur: 1.3, stagger: 0.07 });
    const chrome = $$("[data-rise]");
    if (RM) { title.set(true); gsap.set(chrome, { autoAlpha: 1 }); }
    else {
      const tl = title.show(0.35);
      tl.fromTo(chrome, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" }, 0.6);
      // the title drifts back into the tunnel as the hero scrolls away
      const st = gsap.to("[data-hero-copy]", { yPercent: -18, autoAlpha: 0, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "70% top", scrub: true } });
      kills.push(() => { tl.kill(); st.scrollTrigger?.kill(); st.kill(); });
    }
    kills.push(() => title.destroy());
    kills.push(countUp(R, { duration: 1.8 }));

    /* index: pinned step list (wide screens), plain cards on phones */
    if (WIDE) {
      const sec = $("[data-index]");
      const metas = $$("[data-meta]");
      const list = makeStepList({
        list: $("[data-rows]"), rows: $$("[data-row]"), images: $$("[data-shot]"), counter: $("[data-counter]"), dim: 0.22,
        onIndex: (i) => metas.forEach((m, j) => m.classList.toggle("is-on", j === i)),
      });
      const n = list.count;
      const st = ScrollTrigger.create({
        trigger: sec, start: "top top", end: () => `+=${innerHeight * 0.2 * (n - 1)}`, pin: true, scrub: RM ? true : 0.6,
        snap: RM ? undefined : { snapTo: 1 / (n - 1), duration: { min: 0.15, max: 0.4 }, delay: 0.05, ease: "power2.out" },
        onUpdate: (s) => list.set(s.progress * (n - 1)),
        onRefresh: () => list.refresh(),
      });
      kills.push(() => st.kill());
    } else {
      $$("[data-meta]").forEach((m) => m.classList.add("is-on"));
    }

    /* patterns: orbit of every id */
    const orbitBox = $("[data-orbit]");
    if (orbitBox) {
      if (RM) orbitBox.classList.add("is-still");
      kills.push(wordOrbit(orbitBox, { radius: WIDE ? 0.47 : 0.42, aspect: WIDE ? 1.55 : 1.0, speed: RM ? 0 : 0.1, links: 2, lineColor: "#ecebe6", minScale: 0.45 }));
    }

    /* footer: living gradient */
    const mesh = makeMeshGradient($("[data-mesh]") as HTMLCanvasElement, { colors: ["#3a3a18", "#0d0d0c", "#1d2a2a", "#0d0d0c"], speed: 0.6, still: RM });
    kills.push(() => mesh.kill());

    /* light sections flip the cursor */
    const flip = ScrollTrigger.create({ trigger: "[data-light]", start: "top 40px", end: "bottom 40px", onToggle: (s) => { cur.setTheme(s.isActive ? "dark" : "light"); R.classList.toggle("is-light", s.isActive); } });
    kills.push(() => flip.kill());

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { kills.reverse().forEach((k) => k()); R.classList.remove("has-gl", "no-gl"); };
  }, [motion, replicas]);

  const toggleMotion = () => {
    setMotion((m) => { const v = !m; try { localStorage.setItem("ml-motion", v ? "on" : "off"); } catch {} return v; });
  };

  return (
    <div className="ml" ref={root} key={motion ? "m1" : "m0"}>
      <header className="ml-head">
        <a href="#top" className="ml-mark" data-rise>Motion <em>Library</em></a>
        <nav className="ml-pills" data-pills aria-label="Sections">
          <a href="#index">Index</a>
          <a href="#patterns">Patterns</a>
          <a href="https://github.com/ThomasOsayi/motion-library" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
        <button type="button" className="ml-motion" data-rise aria-pressed={motion} onClick={toggleMotion}>
          <i aria-hidden="true" /> Motion {motion ? "on" : "off"}
        </button>
      </header>

      <section className="ml-hero" id="top" data-hero>
        <canvas className="ml-tunnel" data-tunnel aria-hidden="true" data-cursor-label="Open" />
        <div className="ml-hero-copy" data-hero-copy>
          <p className="ml-kicker" data-rise>Award-level UI, rebuilt to reuse</p>
          <h1 className="ml-title" data-slice>Motion<br /><em>Library</em></h1>
        </div>
        <div className="ml-hero-foot">
          <p data-rise><b data-count={replicas.length}>{replicas.length}</b> replicas</p>
          <p data-rise><b data-count={patterns.length}>{patterns.length}</b> reusable patterns</p>
          <p data-rise className="ml-hint">Hover a site to name it. Click to open it.</p>
          <a href="#index" data-rise className="ml-scroll">Scroll to the index</a>
        </div>
        <div className="ml-tag" data-tag aria-hidden="true"><span className="ml-tag__n" /><span className="ml-tag__c" /></div>
        <ul className="ml-fallback" aria-label="Replicas">
          {replicas.slice(0, 6).map((r) => <li key={r.slug}><img src={r.thumb} alt="" /></li>)}
        </ul>
      </section>

      <section className="ml-index" id="index" data-index>
        <div className="ml-index__bar">
          <span>The index</span>
          <span className="ml-index__count"><b data-counter>01</b> / {pad(replicas.length)}</span>
        </div>
        <div className="ml-index__body">
          <div className="ml-index__win">
            <ol className="ml-rows" data-rows>
              {replicas.map((r, i) => (
                <li key={r.slug} data-row>
                  <Link href={`/sites/${r.slug}`} className="ml-row" data-cursor-label="Open">
                    <span className="ml-row__n">{pad(i + 1)}</span>
                    <span className="ml-row__name">{r.name}</span>
                    <img className="ml-row__thumb" src={r.thumb} alt="" loading="lazy" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="ml-stage">
            <div className="ml-stage__shots">
              {replicas.map((r) => (
                <Link key={r.slug} href={`/sites/${r.slug}`} className="ml-shot" data-shot data-cursor-label="Open" tabIndex={-1} aria-hidden="true">
                  <img src={r.thumb} alt="" loading="lazy" />
                </Link>
              ))}
            </div>
            <div className="ml-stage__metas">
              {replicas.map((r) => (
                <div key={r.slug} className="ml-meta" data-meta>
                  <div className="ml-meta__row"><span>{r.category}</span><span>Ref: {host(r.reference)}</span></div>
                  <p className="ml-meta__stack">{r.stack.join(" · ")}</p>
                  <ul className="ml-meta__tags">{r.techniques.slice(0, 5).map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ml-pat" id="patterns" data-light>
        <div className="ml-pat__copy">
          <p className="ml-kicker">The catalog</p>
          <h2>Every piece,<br /><em>catalogued.</em></h2>
          <p className="ml-pat__lede">Each replica is broken into patterns with the moods they suit, their runtime cost and how they behave on phones. New client sites are assembled from these. Drag the sphere, click a pattern to see it live.</p>
          <dl className="ml-groups">
            {groups.map((g) => (
              <div key={g.name}><dt>{g.name}</dt><dd><span data-count={g.count}>{g.count}</span></dd></div>
            ))}
          </dl>
        </div>
        <div className="ml-orbit" data-orbit data-cursor="rotate" data-cursor-label="Drag">
          <svg data-orbit-lines aria-hidden="true" />
          {patterns.map((p) => p.demo ? (
            <a key={p.id} href={`/sites/${p.demo}`} data-orbit-word title={p.name} data-cursor-label="See it live">{p.id}</a>
          ) : (
            <span key={p.id} data-orbit-word title={p.name}>{p.id}</span>
          ))}
        </div>
      </section>

      <footer className="ml-foot">
        <canvas className="ml-mesh" data-mesh aria-hidden="true" />
        <div className="ml-foot__in">
          <p className="ml-foot__big">Motion <em>Library</em></p>
          <div className="ml-foot__row">
            <span>Internal reference library for client work</span>
            <span>Brand, copy and photography replaced in every replica</span>
            <span>Photography via Unsplash and the credits in each folder</span>
            <a href="#top">Back to the top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
