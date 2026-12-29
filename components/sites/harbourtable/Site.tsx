"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { IMG, NAV_A, NAV_B, DATES, KITCHENS, HOSTS, RECIPES, CHEFS, POCKET, PARTNERS } from "./content";
import { Logo, Chevron, DecoIcon, PixelBadge, Lantern, Sticker, FooterMosaic, KitchenGrid, Social, PartnerMark, Lighthouse, RegionMark, Px, MENU_MOSAIC } from "./art";
import { pixelDrop, mosaicCells } from "@/lib/patterns/pixel-drop-mosaic";
import { pixelHover } from "@/lib/patterns/pixel-hover-reveal";
import { splitIndex } from "@/lib/patterns/split-index";
import { PixelArrowButton, pixelArrowButtons } from "@/lib/patterns/pixel-arrow-button";

gsap.registerPlugin(ScrollTrigger);

// 19 x 15 hero mosaic: a dense chequer under the header that thins into a few stray tiles
const HERO_MAP = [
  ".##.#..##.#.##..#.#",
  "#..#.##..#.#..##.##",
  ".#.##..#.##.#.#..#.",
  "#.#..#.##..#.##.#.#",
  "..#.#.#..#.#..#.#..",
  "...#..#.#...##..#.#",
  "#.....#....#....#..",
  "...................",
  "...................",
  "...................",
  "..#................",
  "..................#",
  ".................#.",
  "....#..............",
  ".................#.",
];
const HERO_CELLS = mosaicCells(HERO_MAP);

// 14 x 14 story hover grid: "#" fades in, "." stays clear and leaves a pixel bust over the portrait
const BUST = [
  "##############", "##############", "######..######", "#####....#####", "#####....#####", "######..######",
  "#####....#####", "####......####", "###........###", "##..........##", "##..........##", "###........###",
  "##############", "##############",
];
const BUST_CELLS = mosaicCells(BUST);

function LoopSlider({ items, per, className, navClass, children }: { items: React.ReactNode[]; per: (w: number) => number; className: string; navClass?: string; children?: React.ReactNode }) {
  const n = items.length;
  const [pv, setPv] = useState(2);
  const [idx, setIdx] = useState(n);
  const [anim, setAnim] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ on: false, x: 0, dx: 0 });
  useEffect(() => {
    const r = () => setPv(per(innerWidth));
    r(); addEventListener("resize", r);
    return () => removeEventListener("resize", r);
  }, [per]);
  const step = useCallback(() => {
    const t = track.current, f = t?.children[0] as HTMLElement | undefined;
    return f ? f.offsetWidth + 20 : 0;
  }, []);
  const place = useCallback((i: number, dx = 0) => {
    const t = track.current;
    if (t) t.style.transform = `translate3d(${-i * step() + dx}px,0,0)`;
  }, [step]);
  useEffect(() => { place(idx); }, [idx, pv, place]);
  const go = (d: number) => { setAnim(true); setIdx((i) => i + d); };
  const onEnd = () => {
    setAnim(false);
    setIdx((i) => (i >= 2 * n ? i - n : i < n ? i + n : i));
  };
  useEffect(() => {
    const t = track.current!;
    const down = (e: PointerEvent) => { drag.current = { on: true, x: e.clientX, dx: 0 }; setAnim(false); };
    const move = (e: PointerEvent) => { if (!drag.current.on) return; drag.current.dx = e.clientX - drag.current.x; if (Math.abs(drag.current.dx) > 4) place(idx, drag.current.dx); };
    const up = () => {
      if (!drag.current.on) return;
      drag.current.on = false;
      const dx = drag.current.dx;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      else { setAnim(true); place(idx); }
    };
    t.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    return () => { t.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
  });
  const all = [...items, ...items, ...items];
  return (
    <div className={`ht-swiper ${className}`} style={{ ["--pv" as string]: pv }}>
      <div className={`ht-swiper-track${anim ? " is-anim" : ""}`} ref={track} onTransitionEnd={(e) => e.target === track.current && onEnd()}>
        {all.map((it, i) => (
          <div key={i} className="ht-slide" aria-hidden={i < n || i >= 2 * n ? true : undefined} onClickCapture={(e) => { if (Math.abs(drag.current.dx) > 6) e.preventDefault(); }}>{it}</div>
        ))}
      </div>
      {navClass && (
        <div className={navClass}>
          <button type="button" className="ht-prev" aria-label="Previous kitchen" onClick={() => go(-1)}><Chevron /></button>
          <button type="button" className="ht-next" aria-label="Next kitchen" onClick={() => go(1)}><Chevron /></button>
        </div>
      )}
      {children}
    </div>
  );
}

const perKitchen = (w: number) => (w >= 768 ? 2 : 1.2);
const perRecipe = (w: number) => (w >= 1400 ? 3 : w >= 768 ? 2 : 1.2);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis();
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // header: shrinks after 30px of downward scroll, opens again after 30px up or while hovered (desktop over 1200px)
    const header = R.querySelector<HTMLElement>(".ht-header")!;
    let last = scrollY;
    const onScroll = () => {
      if (innerWidth <= 1200) return;
      const y = scrollY, d = y - last;
      if (d > 30) { setCompact(true); last = y; } else if (d < -30) { setCompact(false); last = y; }
    };
    const over = () => setCompact(false);
    const out = () => { if (scrollY > 153) setCompact(true); };
    addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("mouseover", over);
    header.addEventListener("mouseout", out);
    kills.push(() => { removeEventListener("scroll", onScroll); header.removeEventListener("mouseover", over); header.removeEventListener("mouseout", out); });

    const skipIntro = new URLSearchParams(location.search).get("intro") === "0";
    if (!RM && !skipIntro) kills.push(pixelDrop(R.querySelectorAll(".ht-pixel-grid > span")));
    kills.push(pixelArrowButtons(R.querySelectorAll<HTMLElement>("[data-pab]"), { flash: "#b69aec", ink: "#2d1711", animate: !RM }));

    if (!RM) {
      kills.push(pixelHover([...R.querySelectorAll<HTMLElement>(".ht-kcard")], ".pixel"));
      kills.push(pixelHover([...R.querySelectorAll<HTMLElement>(".ht-story-card")], ".pixel"));
      kills.push(splitIndex([...R.querySelectorAll<HTMLElement>(".ht-host")], ".ht-host-name", ".ht-host-desc"));
      const ctx = gsap.context(() => {
        // intro: the three pixel tiles drift from +20% to -20% of their height
        R.querySelectorAll(".ht-deco-icon").forEach((el) => gsap.fromTo(el, { y: "20%" }, { y: "-20%", ease: "power1.out", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 20%", scrub: 1 } }));
        // stories collage: each piece settles from its own offset and tilt
        const offs: [string | number, string | number, number][] = [["-13%", "3%", -8], ["11%", "28%", 12], ["-13%", "-8%", 12], [27, 20, 0]];
        R.querySelectorAll<HTMLElement>(".ht-deco-wrap > *").forEach((el, i) => {
          const o = offs[i];
          if (o) gsap.from(el, { y: o[0], x: o[1], rotate: o[2], duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 70%", end: "top 50%", scrub: 1 } });
        });
      }, R);
      kills.push(() => ctx.revert());
      // footer pocket: photos lift a random 30 to 55px on hover
      if (innerWidth > 992) R.querySelectorAll<HTMLElement>(".ht-pocket-img").forEach((el) => {
        const tl = gsap.timeline({ paused: true }).to(el, { y: gsap.utils.random(-55, -30), duration: 0.6, ease: "power3.out" });
        const a = () => tl.play(), b = () => tl.reverse();
        el.addEventListener("mouseover", a); el.addEventListener("mouseout", b);
        kills.push(() => { el.removeEventListener("mouseover", a); el.removeEventListener("mouseout", b); tl.kill(); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    kills.push(() => removeEventListener("load", refresh));
    return () => {
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    if (menu) { document.body.style.overflow = "hidden"; l?.stop(); } else { document.body.style.overflow = ""; l?.start(); }
    if (!menu) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [menu]);

  const navLink = (label: string, i: number) => <li key={i}><a href="#ht-top" onClick={(e) => e.preventDefault()}>{label}</a></li>;

  return (
    <div className="ht" ref={root} id="ht-top">
      <header className={`ht-header${compact ? " is-compact" : ""}`}>
        <div className="ht-container">
          <div className="ht-wrap">
            <a href="#ht-top" className="ht-logo" onClick={(e) => { e.preventDefault(); lenisRef.current ? lenisRef.current.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" }); }}><Logo /></a>
            <div className="ht-nav">
              <nav aria-label="Main"><ul>{NAV_A.map(navLink)}</ul></nav>
              <nav aria-label="More"><ul>{NAV_B.map(navLink)}</ul></nav>
              <div className="ht-menu-wrap"><button type="button" className="ht-menu-btn" onClick={() => setMenu(true)} aria-expanded={menu}>Menu</button></div>
            </div>
          </div>
        </div>
      </header>

      <div className={`ht-menu${menu ? " is-open" : ""}`} data-lenis-prevent aria-hidden={!menu}>
        <div className="ht-menu-mosaic" aria-hidden="true"><svg viewBox="0 0 1900 800" preserveAspectRatio="xMidYMin slice"><Px map={MENU_MOSAIC} cell={100} fill="#d85a45" /></svg></div>
        <div className="ht-menu-top"><button type="button" className="ht-close" onClick={() => setMenu(false)}>Close</button></div>
        <div className="ht-container">
          <div className="ht-menu-content">
            <nav className="ht-menu-nav ht-m-title"><ul>{[...NAV_A, ...NAV_B].map((l, i) => <li key={i}><a href="#ht-top" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{l}</a></li>)}</ul></nav>
            <div className="ht-menu-socials">{(["fb", "ig", "yt", "in"] as const).map((k) => <a key={k} href="#ht-top" aria-label={k}><Social kind={k} /></a>)}</div>
          </div>
          <div className="ht-menu-middle">
            <h3 className="ht-logo-title"><span>Harbour</span><span>Table</span></h3>
            <div className="ht-logo-footer"><FooterMosaic /></div>
          </div>
          <div className="ht-menu-footer">
            <div className="ht-menu-logos">{[0, 1, 2].map((i) => <PartnerMark key={i} i={i} className={`ht-plogo ht-plogo-${i}`} />)}</div>
            <div className="ht-menu-info"><span>Sample site · Harbour Table Fortnight 2027</span><span className="ht-links"><a href="#ht-top">Terms of use</a><a href="#ht-top">Privacy</a></span><span>Design replica for the Motion Library</span></div>
          </div>
        </div>
      </div>

      <div className="ht-pixel-grid" aria-hidden="true">{HERO_CELLS.map((p, i) => <span key={i} className={p ? "is-px" : undefined} />)}</div>

      <main className="ht-main">
        <section className="ht-hero" aria-label="Harbour Table Fortnight, 6 to 21 March">
          <div className="ht-hero-wrap">
            <div className="ht-hero-img ht-hero-main"><img src={`${IMG}hero.jpg`} alt="Painted houses stacked above a small harbour" /></div>
            <div className="ht-hero-content"><div className="ht-hero-date"><span className="ht-date">{DATES.from}</span><span className="ht-hero-line" /></div></div>
            <div className="ht-hero-empty-big" />
            <div className="ht-hero-img ht-hero-mid"><img src={`${IMG}market.jpg`} alt="Covered market stalls with crates of produce" /><span className="ht-date ht-time">{DATES.to}</span></div>
            <div className="ht-hero-img ht-hero-third"><img src={`${IMG}bread.jpg`} alt="Sliced loaf of dark bread on a board" /></div>
            <div className="ht-hero-empty-small"><span className="ht-date ht-time">{DATES.to}</span></div>
            <div className="ht-hero-more">
              <div className="ht-xl-text"><p>With the patronage and support of</p></div>
              <div className="ht-hero-patrons"><Lighthouse className="ht-patron" stroke={2.4} /><RegionMark className="ht-patron" /></div>
            </div>
          </div>
        </section>

        <section className="ht-intro">
          <div className="ht-container">
            <div className="ht-intro-wrap">
              <h1 className="ht-xl-title ht-intro-title">The Harbour Mosaic</h1>
              <div className="ht-intro-content">
                <div className="ht-xl-text"><p>From <strong>6 to 21 March</strong> 2027, Saltmere turns into one long table. Taste the port&apos;s food heritage through set menus that join old quayside recipes with new cooking.</p></div>
                <div className="ht-ctab"><PixelArrowButton label="Taste the fortnight" href="#ht-kitchens" /></div>
              </div>
            </div>
            <div className="ht-intro-deco" aria-hidden="true">
              <div className="ht-deco-icon ht-deco-left"><DecoIcon kind="fork" /></div>
              <div className="ht-deco-icon ht-deco-top"><DecoIcon kind="fish" /></div>
              <div className="ht-deco-icon ht-deco-low"><DecoIcon kind="anchor" /></div>
            </div>
          </div>
        </section>

        <section className="ht-kitchens" id="ht-kitchens">
          <div className="ht-container">
            <h2 className="ht-xl-title ht-kitchens-title">Kitchens of Saltmere</h2>
            <LoopSlider className="ht-kswiper" per={perKitchen} navClass="ht-knav" items={KITCHENS.map((k, i) => (
              <a href="#ht-kitchens" className="ht-kcard" onClick={(e) => e.preventDefault()} aria-label={`${k.name} kitchen`}>
                <img src={`${IMG}${k.img}`} alt="" draggable={false} />
                <div className={`ht-kgrid is-${k.side}`}><KitchenGrid name={k.name} side={k.side} label={k.label} seed={i * 97 + 13} /></div>
              </a>
            ))}>
              <div className="ht-ctab"><PixelArrowButton label="Taste the fortnight" href="#ht-hosts" box={false} /></div>
            </LoopSlider>
          </div>
        </section>

        <section className="ht-hosts" id="ht-hosts">
          <div className="ht-container">
            <div className="ht-hosts-wrap">
              <h2 className="ht-xl-title ht-section-title">Hosts</h2>
              <div className="ht-hosts-list ht-s-title">
                {HOSTS.map((h, i) => (
                  <div key={i} className="ht-host-row">
                    <a href="#ht-hosts" className="ht-host" style={{ ["--tri" as string]: h.tri }} onClick={(e) => e.preventDefault()}>
                      <span className="ht-host-name">{h.name}</span>
                      <span className="ht-host-desc">{h.kitchen}</span>
                    </a>
                  </div>
                ))}
              </div>
              <div className="ht-ctab ht-hosts-ctab"><PixelArrowButton label="See the restaurants" href="#ht-hosts" /></div>
              <p className="ht-sample-note">Sample restaurants for a design replica</p>
            </div>
          </div>
        </section>

        <section className="ht-recipes">
          <div className="ht-container">
            <h2 className="ht-xl-title ht-section-title">Top Recipes</h2>
            <LoopSlider className="ht-rswiper" per={perRecipe} items={RECIPES.map((r) => (
              <a href="#ht-top" className="ht-rcard" onClick={(e) => e.preventDefault()}>
                <div className="ht-rcard-img"><img src={`${IMG}${r.img}`} alt="" draggable={false} /></div>
                <div className="ht-rcard-content" style={{ backgroundColor: r.bg }}><h3 className="ht-s-title">{r.title}</h3></div>
              </a>
            ))} />
            <div className="ht-ctab"><PixelArrowButton label="See the recipes" href="#ht-stories" /></div>
          </div>
        </section>

        <section className="ht-stories" id="ht-stories">
          <div className="ht-container">
            <div className="ht-deco" aria-hidden="true">
              <div className="ht-deco-wrap">
                <div className="ht-deco-img ht-deco-img-1"><img src={`${IMG}deco-1.jpg`} alt="" /></div>
                <div className="ht-deco-img ht-deco-img-2"><img src={`${IMG}deco-2.jpg`} alt="" /></div>
                <div className="ht-deco-lantern"><Lantern /></div>
                <div className="ht-deco-sticker"><Sticker /></div>
              </div>
            </div>
            <h2 className="ht-xl-title ht-section-title">Stories +<br />Interviews</h2>
            <div className="ht-stories-grid">
              <StoryCard c={CHEFS[0]} />
              <div className="ht-empty" />
              <div className="ht-stories-content">
                <div className="ht-stories-text"><p>Saltmere&apos;s cooking was not made in a day. It is a layered record of every boat that ever tied up here. Like a mosaic, each crew that passed through left a tile of its own.</p></div>
                <div className="ht-ctab"><PixelArrowButton label="All interviews" href="#ht-stories" /></div>
              </div>
              <div className="ht-empty" />
              <StoryCard c={CHEFS[1]} />
              <StoryCard c={CHEFS[2]} />
            </div>
          </div>
        </section>
      </main>

      <footer className="ht-footer">
        <div className="ht-container">
          <div className="ht-fwrap">
            <div className="ht-ftop">
              <div className="ht-pocket">
                {POCKET.map((p, i) => <div key={i} className={`ht-pocket-img ht-pocket-img-${i + 1}`}><img src={`${IMG}${p}`} alt="" /></div>)}
                <div className="ht-pocket-icon ht-pocket-icon-1"><PixelBadge kind="jar" /></div>
                <div className="ht-pocket-icon ht-pocket-icon-2"><PixelBadge kind="pot" /></div>
              </div>
            </div>
            <div className="ht-fcontent">
              <div className="ht-fnews">
                <h2 className="ht-l-title-small">A mosaic of flavours that tells the harbour&apos;s story as living heritage</h2>
                <div className="ht-fsocials">{(["fb", "ig"] as const).map((k) => <a key={k} href="#ht-top" aria-label={k === "fb" ? "Facebook" : "Instagram"}><Social kind={k} /></a>)}</div>
              </div>
              <div className="ht-fmiddle">
                <h3 className="ht-logo-title"><span>Harbour</span><span>Table</span></h3>
                <div className="ht-logo-footer"><FooterMosaic /></div>
              </div>
              <div className="ht-flogos">{PARTNERS.map((p, i) => <a key={p} href="#ht-top" aria-label={`${p} (sample partner)`}><PartnerMark i={i} className={`ht-plogo ht-plogo-${i}`} /></a>)}</div>
              <div><PartnerMark i={3} className="ht-plogo ht-plogo-3" /></div>
              <p className="ht-replica-note">Design replica of thessalonikistopiato.gr for the Motion Library. Harbour Table Fortnight, Saltmere, its restaurants, chefs, dates, recipes and partners are invented samples; photos from Unsplash.</p>
              <div className="ht-fbottom">
                <div>Copyright © Harbour Table Fortnight (sample) 2027</div>
                <div className="ht-flinks"><a href="#ht-top">Terms of use</a><a href="#ht-top">Terms of sale</a><a href="#ht-top">Privacy policy</a></div>
                <div>Built as a study. Not a real event.</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StoryCard({ c }: { c: { name: string; img: string } }) {
  return (
    <a href="#ht-stories" className="ht-story-card" onClick={(e) => e.preventDefault()}>
      <div className="ht-story-img">
        <img src={`${IMG}${c.img}`} alt={`${c.name}, sample chef portrait`} />
        <div className="ht-hover-grid" aria-hidden="true">{BUST_CELLS.map((p, i) => <span key={i} className={p ? "pixel" : undefined} />)}</div>
      </div>
      <span className="ht-story-name">{c.name}</span>
      <span className="ht-story-tag">Sample interview</span>
    </a>
  );
}
