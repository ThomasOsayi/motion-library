"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { BRAND, MENU, INTRO, PRODUCTS, ARTIST, FAMILY, TRAINER, FOOTER, type Product } from "./content";
import { Logo, SunPalms, Horizon, BlasterScene, StripedSun, Badge, PerspectiveGrid, Chevron, Palm } from "./art";
import { Sticker, stickerField, stickerFlyIn, type StickerKind } from "@/lib/patterns/memphis-stickers";
import { extrudeTagline } from "@/lib/patterns/extrude-tagline";
import { swingCarousel } from "@/lib/patterns/swing-carousel";
import { CassetteMenu, cassetteMenuCss } from "@/lib/patterns/cassette-menu";

gsap.registerPlugin(ScrollTrigger, SplitText);

const C = { pink1: "#e9dae6", pink2: "#eaa0cd", blue: "#7ca8d2", green: "#00966e", orange: "#f09341", yellow: "#d7dd44", beige: "#f1f3ed" };
const ROUND: StickerKind[] = ["arc", "ball", "ring"];
const pad = (n: number) => String(n).padStart(2, "0");

type IlProps = {
  k: StickerKind; col?: string; col2?: string; spin?: number; par?: string; parStart?: string; parEnd?: string;
  pos: Record<string, string>; desk?: boolean; fly?: boolean; z?: number; confetti?: boolean;
};
/** a sticker: parallax wrapper > fly-in wrapper > spinning sticker */
function Il({ k, col, col2, spin, par, parStart, parEnd, pos, desk, fly, z, confetti }: IlProps) {
  const style = Object.fromEntries(Object.entries(pos).map(([a, b]) => [`--${a}`, b])) as CSSProperties;
  if (z !== undefined) style.zIndex = z;
  return (
    <div className={`rw-il ${desk ? "is-desk" : ""}`} style={style} data-par={par} data-par-start={parStart} data-par-end={parEnd}>
      <div className={fly ? "rw-fly" : undefined}>
        <div data-spin={ROUND.includes(k) ? String(spin ?? 1) : undefined}>
          <Sticker kind={k} color={col} color2={col2} confetti={confetti} />
        </div>
      </div>
    </div>
  );
}
const P = (a: number) => `{"y":"${a}%"}|{"y":"${-a}%"}`;

function Btn({ label, href, className = "", onClick, dark }: { label: string; href?: string; className?: string; onClick?: () => void; dark?: boolean }) {
  const cls = `rw-btn ${dark ? "is-dark" : ""} ${className}`;
  return href ? <a href={href} className={cls} data-content={label}>{label}</a>
    : <button type="button" className={cls} data-content={label} onClick={onClick}>{label}</button>;
}

function ProductCard({ p, i, mobile }: { p: Product; i: number; mobile: boolean }) {
  const [slide, setSlide] = useState(0);
  const el = useRef<HTMLElement>(null);
  const live = useRef(false);
  useEffect(() => {
    const n = el.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) n.classList.add("is-in");
      live.current = e.isIntersecting;
    }, { rootMargin: "0px 0px -5% 0px" });
    io.observe(n);
    if (p.imgs.length < 2) return () => io.disconnect();
    // swiper autoplay: 4s per slide while on screen
    const t = setInterval(() => { if (live.current) setSlide((s) => (s + 1) % p.imgs.length); }, 4000);
    return () => { io.disconnect(); clearInterval(t); };
  }, [p.imgs.length]);
  const col = mobile ? i % 2 : p.span === 3 ? (i - 3) % 4 : i % 3;
  return (
    <article ref={el} className={`rw-card s${p.span} ${p.wide ? "is-wide" : ""}`} style={{ "--d": `${col * 0.1}s` } as CSSProperties}>
      <a href="#collection" className="rw-card-vis" aria-label={`${p.name}, ${p.colour} (sample product)`}>
        <div className="rw-card-track" style={{ transform: `translate3d(${-slide * 100}%,0,0)` }}>
          {p.imgs.map((s, k) => <img key={s} src={`/rewind/${s}.jpg`} alt={k === 0 ? `${p.name} in ${p.colour.toLowerCase()} (stock photo, sample product)` : ""} width={720} height={924} loading="lazy" draggable={false} />)}
        </div>
      </a>
      <div className="rw-card-info">
        <div className="rw-card-txt">
          <a href="#collection" className="rw-lab rw-link"><span>{p.name} - {p.colour}</span></a>
          <p className="rw-lab">{p.price} <i>sample</i></p>
        </div>
        {p.swatches.length > 1 && (
          <div className="rw-swatches">
            {p.swatches.map((c, k) => (
              <button key={c} type="button" className={k === slide ? "is-on" : ""} style={{ "--bg": c } as CSSProperties} aria-label={`Show colour ${k + 1}`} onClick={() => setSlide(k)} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function BattleCol({ side, imgs, mobile }: { side: "l" | "r"; imgs: string[]; mobile: boolean }) {
  const [k, setK] = useState(0);
  const next = () => setK((v) => (v + 1) % imgs.length);
  return (
    <div className={`rw-battle-col is-${side}`} data-battle={side}>
      <img src={`/rewind/${imgs[k]}.jpg`} alt="Capsule look (stock photo)" width={640} height={800}
        onMouseEnter={mobile ? undefined : next} onClick={mobile ? next : undefined} draggable={false} />
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [env, setEnv] = useState<{ mobile: boolean; reduced: boolean } | null>(null);
  const [menu, setMenu] = useState(false);
  const [fam, setFam] = useState(0);
  const lenis = useRef<Lenis | null>(null);
  const carousel = useRef<ReturnType<typeof swingCarousel> | null>(null);

  useEffect(() => {
    const mobile = matchMedia("(max-width: 1023px)").matches || matchMedia("(pointer: coarse)").matches && innerWidth < 1024;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnv({ mobile, reduced });
  }, []);

  // main motion setup
  useEffect(() => {
    if (!env) return;
    const { mobile, reduced } = env;
    const el = root.current!;
    const offs: (() => void)[] = [];
    document.documentElement.classList.add("rw-doc");
    offs.push(() => document.documentElement.classList.remove("rw-doc"));
    scrollTo(0, 0);

    if (!mobile && !reduced) {
      // the reference runs Lenis at lerp .3 on desktop and native scroll on phones
      const l = new Lenis({ lerp: 0.3, smoothWheel: true });
      lenis.current = l;
      l.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => l.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      offs.push(() => { gsap.ticker.remove(raf); l.destroy(); lenis.current = null; });
    }

    const ctx = gsap.context(() => {
      const d = (v: number) => (reduced ? 0 : v);
      // nav drops in: logo first, then buttons
      gsap.fromTo(".rw-nav-logo", { scale: 0.5, y: "-250%" }, { scale: 1, y: 0, duration: d(1.6), ease: "elastic.out(0.5,0.3)", delay: d(0.6) });
      gsap.fromTo(".rw-nav-l, .rw-nav-r > *", { scale: 0.5, y: "-250%" }, { scale: 1, y: 0, duration: d(1.6), ease: "elastic.out(0.5,0.3)", delay: d(2.1), stagger: d(0.2) });
      gsap.fromTo(".rw-shop-m", { scale: 0.5, y: "250%", opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: d(1.6), ease: "elastic.out(0.5,0.3)", delay: d(2.5) });

      // hero: the page coloured mask opens onto a 3:4 window while the photos settle from 1.3x
      gsap.fromTo(".rw-hero-mask", { "--m": 0 }, { "--m": 1, duration: d(2.4), delay: d(mobile ? 0.1 : 0.3), ease: "power4.inOut" });
      gsap.fromTo(".rw-hero-wrap", { scale: 1.3 }, { scale: 1, duration: d(2.4), delay: d(mobile ? 0.1 : 0.3), ease: "power4.inOut" });
      if (!mobile) {
        // the window grows to full screen over the first 100vh of the 200svh hero; photos scale .75 -> 1.4
        ScrollTrigger.create({
          trigger: ".rw-hero", start: "top top", end: "bottom bottom",
          onUpdate: (s) => { el.querySelector<HTMLElement>(".rw-hero-frame")!.style.setProperty("--p", s.progress.toFixed(4)); },
        });
        gsap.fromTo(".rw-hero-par", { y: "0%" }, { y: "50%", ease: "none", scrollTrigger: { trigger: ".rw-hero", start: "bottom bottom", end: "bottom top", scrub: true } });
        // hero stickers drift on the hero's own progress
        const heroSc = { trigger: ".rw-hero", start: "top top", end: "bottom bottom", scrub: true };
        gsap.to(".rw-hs3", { y: "-100%", x: "20vw", rotate: 120, ease: "none", scrollTrigger: heroSc });
        gsap.to(".rw-hs4", { y: "-100%", x: "-300%", ease: "none", scrollTrigger: heroSc });
        gsap.to(".rw-hs5", { y: "40svh", x: "20vw", ease: "none", scrollTrigger: heroSc });
      }
      requestAnimationFrame(() => stickerFlyIn(Array.from(el.querySelectorAll<HTMLElement>(".rw-hero .rw-fly")), { reduced }));

      // the ghetto blaster rides across the intro
      gsap.fromTo(".rw-rider", { y: "-50%", x: "-30vw" }, { y: "25%", x: "100vw", ease: "none", scrollTrigger: { trigger: ".rw-intro", start: "top bottom", end: "bottom top", scrub: true } });
      // tilted photo cards cross the sticky tagline
      if (!reduced) {
        const zone = { trigger: ".rw-z3", start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(".rw-battle-col.is-l", { y: "100%", x: "18vw", rotate: 1 }, { y: "-100%", x: "-20vw", rotate: -19, ease: "none", scrollTrigger: zone });
        gsap.fromTo(".rw-battle-col.is-r", { y: "100%", x: "-18vw", rotate: -1 }, { y: "-100%", x: "20vw", rotate: 19, ease: "none", scrollTrigger: zone });
      }

      // trainer letters flip up, simple fades, clip reveals
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -5% 0px" });
      el.querySelectorAll(".rw-in").forEach((n) => io.observe(n));
      offs.push(() => io.disconnect());

      // lookbook bottom stripes and palm
      gsap.fromTo(".rw-lb-palm", { y: "50%" }, { y: "0%", ease: "none", scrollTrigger: { trigger: ".rw-lb", start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    offs.push(() => ctx.revert());

    // stickers: spin while visible, scrub parallax
    offs.push(stickerField(el, { reduced }));
    // extruded taglines
    el.querySelectorAll<HTMLElement>("[data-xt]").forEach((t) => offs.push(extrudeTagline(t, { byChars: !mobile || t.dataset.xt === "chars", start: t.dataset.xtStart || "top 70%", reduced })));

    // hero photo cuts (the reference plays a film here)
    const shots = Array.from(el.querySelectorAll<HTMLElement>(".rw-hero-shot"));
    let si = 0;
    const cut = reduced ? 0 : window.setInterval(() => { shots[si].classList.remove("is-on"); si = (si + 1) % shots.length; shots[si].classList.add("is-on"); }, 3200);
    offs.push(() => clearInterval(cut));

    // lookbook titles: chars swing up with an elastic, the old one folds away at 2x
    const titles = Array.from(el.querySelectorAll<HTMLElement>(".rw-lb-title"));
    const tls = titles.map((t) => {
      const sp = new SplitText(t, { type: "chars,words", charsClass: "rw-lc" });
      gsap.set(sp.chars, { y: mobile ? "220%" : "200%", rotateX: 80, rotateY: 20, rotateZ: 20, opacity: mobile ? 0 : 1 });
      const tl = gsap.timeline({ paused: true }).to(sp.chars, { opacity: 1, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0, duration: reduced ? 0 : 1.2, ease: "elastic.out(0.6,0.4)", stagger: reduced ? 0 : 0.02 });
      offs.push(() => { tl.kill(); sp.revert(); });
      return tl;
    });
    let old = -1;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".rw-lb-card"));
    const showTitle = (i: number) => {
      const k = i % titles.length;
      if (old === k) return;
      if (old >= 0) { tls[old].timeScale(2).reverse(); titles[old].classList.remove("is-on"); }
      titles[k].classList.add("is-on");
      gsap.delayedCall(0.1, () => tls[k].timeScale(1).play(0));
      old = k;
      setFam(k);
    };
    carousel.current = swingCarousel({
      cards, track: el.querySelector<HTMLElement>(".rw-lb-track")!, root: el.querySelector<HTMLElement>(".rw-lb")!,
      dragRatio: mobile ? 2 : 0.5, mobile, reduced, onActive: (i) => { if (titles.length) showTitle(i); },
    });
    offs.push(() => carousel.current?.destroy());

    // footer list: the item whose centre crosses 35% of the screen opens (click on phones)
    const items = Array.from(el.querySelectorAll<HTMLElement>(".rw-fl-item"));
    let act = -1;
    const activate = (i: number) => {
      if (act === i) return;
      const prev = items[act];
      act = i;
      const it = items[i];
      it.classList.add("is-open");
      const c = it.querySelector<HTMLElement>(".rw-fl-content")!;
      gsap.to(c, { height: (c.firstElementChild as HTMLElement).getBoundingClientRect().height, duration: reduced ? 0 : 0.6, ease: mobile ? "power2.inOut" : "power1.out" });
      if (prev) {
        prev.classList.remove("is-open");
        gsap.to(prev.querySelector(".rw-fl-content"), { height: 0, duration: reduced ? 0 : 0.6, ease: mobile ? "power2.inOut" : "power1.out" });
      }
    };
    const first = gsap.delayedCall(3, () => activate(0));
    offs.push(() => first.kill());
    if (mobile) {
      const clicks = items.map((it, i) => { const f = (e: Event) => { if (!it.classList.contains("is-open")) { e.preventDefault(); activate(i); } }; it.addEventListener("click", f); return () => it.removeEventListener("click", f); });
      offs.push(() => clicks.forEach((f) => f()));
    } else {
      const sts = items.map((it, i) => ScrollTrigger.create({ trigger: it, start: "center 35%", end: "center 35%", onEnter: () => activate(i), onEnterBack: () => activate(i) }));
      offs.push(() => sts.forEach((s) => s.kill()));
    }

    const ref = () => ScrollTrigger.refresh();
    const tRef = setTimeout(ref, 400);
    addEventListener("load", ref);
    offs.push(() => { clearTimeout(tRef); removeEventListener("load", ref); });
    return () => { offs.reverse().forEach((f) => f()); };
  }, [env]);

  // menu open: stop the page; on close jump to the chosen section
  const closeMenu = useCallback((href?: string) => {
    setMenu(false);
    if (href) setTimeout(() => {
      const t = document.querySelector<HTMLElement>(href);
      if (!t) return;
      if (lenis.current) lenis.current.scrollTo(t, { immediate: true, force: true });
      else scrollTo(0, t.getBoundingClientRect().top + scrollY);
    }, 1210);
  }, []);
  useEffect(() => {
    const l = lenis.current;
    if (menu) { l?.stop(); document.documentElement.classList.add("rw-lock"); }
    else { l?.start(); document.documentElement.classList.remove("rw-lock"); }
  }, [menu]);

  const mobile = env?.mobile ?? false;
  const reduced = env?.reduced ?? false;

  return (
    <div className={`rw ${menu ? "has-menu" : ""} ${reduced ? "is-reduced" : ""}`} ref={root} id="top">
      <style>{cassetteMenuCss}</style>

      {/* nav */}
      <header className="rw-nav">
        <span className="rw-nav-l">
          <button type="button" className={`rw-btn rw-burger ${menu ? "is-open" : ""}`} data-content={menu ? "Close" : "Menu"} aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} onClick={() => (menu ? closeMenu() : setMenu(true))}>
            <span className="rw-burger-ic"><span /></span>
            <span className="rw-burger-l">{menu ? "Close" : "Menu"}</span>
          </button>
        </span>
        <a href="#top" className="rw-nav-logo" aria-label={`${BRAND.label} ${BRAND.capsule}`}><Logo /></a>
        <span className="rw-nav-r">
          <span className="rw-select">
            <label className="rw-sr" htmlFor="rw-lang">Language</label>
            <select id="rw-lang" defaultValue="en"><option value="en">EN</option><option value="fr">FR</option><option value="es">ES</option><option value="de">DE</option></select>
          </span>
          <Btn label="Shop" href="#collection" className="rw-shop" />
        </span>
      </header>
      <Btn label="Shop" href="#collection" className="rw-shop-m" />

      <CassetteMenu items={MENU} open={menu} onClose={closeMenu} reduced={reduced} mobile={mobile}>
        <div className="rw-mo" style={{ top: "10%", left: "15%" }} data-cm-pop><Sticker kind="arc" color={C.pink1} /></div>
        <div className="rw-mo" style={{ top: "15%", left: "35%" }} data-cm-pop><Sticker kind="bolt" color={C.orange} /></div>
        <div className="rw-mo" style={{ top: "8%", right: "35%", width: "110px" }} data-cm-pop><Sticker kind="half" color={C.green} /></div>
        <div className="rw-mo is-desk" style={{ top: "12%", right: "10%" }} data-cm-pop><Sticker kind="ball" color={C.yellow} /></div>
        <div className="rw-mo is-desk" style={{ top: "30%", left: "0%" }} data-cm-pop><Sticker kind="half" color={C.yellow} /></div>
        <div className="rw-mo is-desk" style={{ top: "50%", right: "2%" }} data-cm-pop><Sticker kind="bolt" color={C.orange} /></div>
        <div className="rw-mo" style={{ top: "80%", right: "20%" }} data-cm-pop><Sticker kind="arc" color={C.blue} /></div>
        <Palm className="rw-mo-palm" />
      </CassetteMenu>

      <main>
        {/* hero: a 3:4 window that grows to full screen */}
        <section className="rw-hero" aria-label="Fieldday Rewind capsule">
          <h1 className="rw-sr">{BRAND.label} {BRAND.capsule}, a retro capsule collection</h1>
          <div className="rw-hero-frame">
            <div className="rw-hero-vis">
              <div className="rw-hero-par">
                <div className="rw-hero-wrap">
                  {[1, 2, 3].map((n) => (
                    <picture key={n} className={`rw-hero-shot ${n === 1 ? "is-on" : ""}`}>
                      <source media="(max-width: 1023px)" srcSet={`/rewind/hero-${n}-m.jpg`} />
                      <img src={`/rewind/hero-${n}.jpg`} alt={n === 1 ? "Ghetto blaster beside someone resting on the floor (stock photo)" : ""} width={1600} height={1000} fetchPriority={n === 1 ? "high" : "auto"} />
                    </picture>
                  ))}
                </div>
              </div>
            </div>
            <div className="rw-hero-mask" />
          </div>
          <div className="rw-hs1 is-desk-only"><div className="rw-fly"><Sticker kind="tri" color="#6d4fae" color2={C.green} /></div></div>
          <div className="rw-hs2"><div className="rw-fly"><div data-spin="1"><Sticker kind="arc" color={C.pink2} /></div></div></div>
          <div className="rw-hs3"><div className="rw-fly"><div data-spin="1"><Sticker kind="ball" color={C.orange} /></div></div></div>
          <div className="rw-hs4"><div className="rw-fly"><Sticker kind="bolt" color={C.yellow} /></div></div>
          <div className="rw-hs5"><div className="rw-fly"><div data-spin="1"><Sticker kind="arc" color={C.blue} /></div></div></div>
        </section>

        {/* intro: tagline over a grid, the blaster rides across, a sticky second tagline with photo cards */}
        <section className="rw-intro">
          <div className="rw-z1 rw-grid" data-par-scope>
            <h2 className="rw-t100 rw-xt" data-xt>{INTRO.first[0]}<br />{INTRO.first[1]}</h2>
            <div className="rw-z1-sun" data-par='{"y":"10%"}|{"y":"60%"}' data-par-start="bottom bottom"><SunPalms className="rw-sunpalms" /></div>
            <Il k="spark" col="#fff" par={P(200)} pos={{ t: "36%", l: "16%", w: "60px", mt: "20%" }} />
            <Il k="arc" col={C.pink2} spin={1} par={P(250)} pos={{ t: "70%", l: "22%", w: "14vw", mw: "30vw", mx: "220px" }} />
            <Il k="ball" col={C.orange} spin={1} par={P(200)} pos={{ t: "15%", l: "62%", w: "10vw", mw: "20vw", mx: "110px" }} />
          </div>
          <div className="rw-z2">
            <div className="rw-rider"><BlasterScene className="rw-rider-art" /></div>
            <div className="rw-z2-lines"><Horizon className="rw-horizon" /><span /></div>
          </div>
          <div className="rw-z3" data-par-scope>
            <div className="rw-z3-sticky">
              <div className="rw-z3-in">
                <p className="rw-t200 rw-xt is-thick2" data-xt data-xt-start="top 65%">{INTRO.kicker}</p>
                <h2 className="rw-t100 rw-xt is-thick2" data-xt data-xt-start="top 65%">{INTRO.second[0]}<br />{INTRO.second[1]}</h2>
              </div>
            </div>
            <Il k="ring" col={C.pink1} spin={3} par={P(200)} pos={{ t: "30%", l: "28%", w: "8vw", mt: "0%", ml: "80%", mw: "20vw" }} />
            <Il k="ring" col={C.blue} spin={3} par={P(200)} desk pos={{ t: "80%", l: "80%", w: "10vw" }} />
            <Il k="bolt" col={C.yellow} par={P(250)} pos={{ t: "35%", l: "5%", w: "12vw", mw: "25vw" }} />
            <Il k="ball" col={C.orange} spin={1} par={P(200)} pos={{ t: "55%", l: "85%", w: "8vw", mt: "85%", ml: "70%", mw: "20vw" }} />
            <div className="rw-battle">
              <BattleCol side="l" imgs={["b-l1", "b-l2"]} mobile={mobile} />
              <BattleCol side="r" imgs={["b-r1", "b-r2"]} mobile={mobile} />
            </div>
          </div>
        </section>

        {/* collection grid */}
        <section className="rw-products" id="collection" aria-label="The collection (sample products)">
          <div className="rw-products-il">
            <Il k="bars" col={C.pink2} col2={C.green} par={P(500)} desk pos={{ t: "12%", l: "15%", w: "10vw", mx: "155px" }} />
            <Il k="arc" col={C.pink2} spin={1} par={P(500)} pos={{ t: "12%", r: "15%", w: "13vw", mw: "25vw", mx: "195px" }} />
            <Il k="half" col={C.orange} par={P(500)} pos={{ t: "40%", l: "12%", w: "16vw", mw: "30vw", mx: "255px" }} />
            <Il k="zig" col={C.yellow} par={P(500)} desk pos={{ t: "65%", l: "50%", w: "18vw", mx: "270px" }} />
          </div>
          <div className="rw-products-grid">
            {PRODUCTS.map((p, i) => <ProductCard key={p.name} p={p} i={i} mobile={mobile} />)}
          </div>
        </section>

        {/* artist */}
        <section className="rw-artist" id="artist">
          <div className="rw-container rw-artist-in">
            <h2 className="rw-t200 rw-artist-h rw-xt" data-xt="chars" data-xt-start="top 95%">
              {ARTIST.title.map(([w, hi], k) => <span key={k} className={hi ? "is-hi" : ""}>{w}<br /></span>)}
            </h2>
            <div className="rw-artist-c">
              <div className="rw-artist-vis">
                <StripedSun className="rw-artist-sun" />
                <img src="/rewind/artist.jpg" alt="Portrait standing in for the sample illustrator (stock photo)" width={900} height={1080} className="rw-artist-photo" loading="lazy" />
                <BlasterScene className="rw-artist-art" />
              </div>
              <p className="rw-t300 rw-artist-p">{ARTIST.body}</p>
            </div>
          </div>
          <Il k="ring" col={C.pink2} spin={3.5} par={P(400)} pos={{ t: "3%", l: "15%", w: "7vw", ml: "60%", mw: "20vw", mx: "110px" }} />
          <Il k="bolt" col={C.yellow} par={P(400)} pos={{ t: "18%", l: "3%", w: "5vw", ml: "80%", mw: "20vw", mx: "75px" }} />
          <Il k="tri" col="#f2718f" col2={C.orange} par={P(500)} pos={{ t: "45%", l: "28%", w: "6vw", mt: "25%", ml: "55%", mw: "20vw", mx: "80px" }} />
          <Il k="ball" col={C.orange} spin={1} par={P(500)} pos={{ t: "60%", l: "2%", w: "7vw", mt: "38%", mw: "16vw", mx: "95px" }} />
          <Il k="zig" col={C.yellow} par={`{"y":"500%","rotate":90}|{"y":"-500%","rotate":90}`} desk pos={{ t: "50%", r: "30%", w: "8vw", mx: "110px" }} />
          <Il k="bars" col={C.green} col2={C.orange} par={P(300)} desk pos={{ t: "65%", r: "35%", w: "9vw", mx: "120px" }} />
          <Il k="zig" col={C.pink2} par={P(600)} desk pos={{ t: "78%", l: "28%", w: "10vw", mx: "130px" }} />
          <Il k="ring" col={C.pink2} spin={1} par={P(600)} desk pos={{ t: "90%", r: "20%", w: "8vw", mx: "70px" }} />
        </section>

        {/* lookbook: swinging cards */}
        <section className="rw-lb rw-grid" id="lookbook" aria-roledescription="carousel" aria-label={FAMILY.label}>
          <div className="rw-lb-track">
            <div className="rw-lb-list">
              {[...FAMILY.members, ...FAMILY.members].map((m, i) => (
                <div key={i} className="rw-lb-card"><img src={`/rewind/fam-${(i % 5) + 1}.jpg`} alt={i < 5 ? `${m} (stock portrait, sample lookbook)` : ""} width={540} height={960} draggable={false} loading="lazy" /></div>
              ))}
            </div>
          </div>
          <div className="rw-lb-content">
            <p className="rw-lb-label">{FAMILY.label}</p>
            <div className="rw-lb-titles">
              <button type="button" className="rw-lb-arrow is-prev" aria-label="Previous look" onClick={() => carousel.current?.prev()}><Chevron dir="left" /></button>
              <div className="rw-lb-tstack" aria-live="polite">
                {FAMILY.members.map((m, k) => <p key={m} className={`rw-lb-title ${k === 2 ? "is-ref" : ""}`} aria-hidden={k !== fam}>{m}</p>)}
              </div>
              <button type="button" className="rw-lb-arrow is-next" aria-label="Next look" onClick={() => carousel.current?.next()}><Chevron /></button>
            </div>
          </div>
          <div className="rw-lb-lines rw-in"><span /></div>
          <div className="rw-lb-palmwrap"><Palm className="rw-lb-palm" /></div>
          <Il k="ring" col={C.blue} spin={1} par={`{"y":"100%","x":"0","rotate":135}|{"y":"-100%","x":"10vw","rotate":-45}`} pos={{ t: "-5%", l: "5vw", w: "23vw", mt: "15%", ml: "0", mw: "45vw", mx: "336px" }} z={20} />
          <Il k="tri" col="#f2718f" col2={C.orange} par={`{"y":"200%","rotate":-20}|{"y":"-200%","rotate":80}`} pos={{ t: "35%", r: "10vw", w: "12%", mr: "-5vw", mw: "25%", mx: "86px" }} z={20} />
          <Il k="bolt" col={C.yellow} par={`{"y":"100%","x":"0"}|{"y":"-100%","x":"20vw"}`} pos={{ t: "50%", l: "-5vw", w: "14vw", mw: "20vw", mx: "100px" }} z={20} />
        </section>

        {/* trainer story */}
        <section className="rw-trainer" id="trainer">
          <div className="rw-container rw-tr-head">
            <h2 className="rw-tr-name rw-in" aria-label={TRAINER.name}>
              {TRAINER.name.split("").map((ch, k) => (
                <span key={k} className="rw-tr-l" style={{ "--d": `${0.1 + k * 0.08}s` } as CSSProperties} aria-hidden="true"><span>{ch}</span><span>{ch}</span><span>{ch}</span></span>
              ))}
            </h2>
            <p className="rw-tr-sub rw-in">{TRAINER.sub}</p>
          </div>
          <div className="rw-container rw-tr-grid">
            <div>
              <div className="rw-fade rw-in rw-tr-shoe"><img src="/rewind/trainer.jpg" alt="The sample RW86 trainer in teal (stock photo, logo removed)" width={880} height={800} loading="lazy" /></div>
              <div className="rw-fade rw-in rw-tr-blue"><img src="/rewind/blueprint.png" alt="Line drawing of the trainer" width={1005} height={593} loading="lazy" /></div>
            </div>
            <div>
              <div className="rw-tr-text">
                <p className="rw-fade rw-in">{TRAINER.p1}</p>
                <p className="rw-fade rw-in">{TRAINER.p2}</p>
              </div>
              <div className="rw-clip rw-in rw-tr-proc"><img src="/rewind/process.jpg" alt="Flat lay of the capsule pieces (stock photo)" width={1200} height={780} loading="lazy" /></div>
            </div>
          </div>
          <div className="rw-tr-foot rw-fade rw-in"><img src="/rewind/trainer-side.png" alt="The trainer in its lilac colourway (stock photo, cut out and recoloured)" width={963} height={553} loading="lazy" /></div>
        </section>

        {/* footer list */}
        <section className="rw-fl" aria-label="Everything in the capsule (sample prices)">
          <ul className="rw-fl-list">
            {PRODUCTS.map((p, i) => (
              <li key={p.name} className="rw-fl-item">
                <span className="rw-t100 rw-fl-name">{p.name}</span>
                <div className="rw-fl-content">
                  <div className="rw-fl-row">
                    <span className="rw-lab rw-fl-lab">[{pad(i + 1)}]</span>
                    <a href="#collection" className="rw-fl-img"><img src={`/rewind/${p.imgs[0]}.jpg`} alt="" width={720} height={924} loading="lazy" /></a>
                    <span className="rw-lab rw-fl-lab">{p.price}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Il k="ring" col={C.blue} spin={1} par={P(500)} pos={{ t: "8%", l: "3%", w: "28vw", ml: "-5%", mw: "40vw", mx: "420px" }} />
          <Il k="spark" col="#fff" par={P(500)} pos={{ t: "35%", r: "20%", w: "80px", mr: "2%", mw: "60px" }} />
          <Il k="ball" col={C.orange} spin={1} par={P(500)} pos={{ t: "32%", l: "12%", w: "10vw", mt: "60%", ml: "4%", mw: "20vw", mx: "160px" }} />
          <Il k="tri" col={C.yellow} col2={C.orange} par={P(500)} desk pos={{ t: "42%", r: "8%", w: "20vw", mx: "430px" }} />
          <Il k="zig" col={C.pink2} par={P(600)} desk pos={{ t: "65%", r: "12%", w: "18vw", mx: "270px" }} />
          <Il k="half" col={C.orange} par={P(600)} desk pos={{ t: "75%", l: "8%", w: "15vw", mx: "220px" }} />
        </section>

        {/* footer */}
        <footer className="rw-foot" data-par-scope>
          <PerspectiveGrid className="rw-foot-grid" />
          <Badge className="rw-badge" />
          <Il k="ball" col={C.pink1} spin={1} par={P(150)} pos={{ b: "25%", r: "22%", w: "10vw", mr: "4%", mw: "25vw", mx: "120px" }} z={20} />
          <Il k="ring" col={C.blue} spin={1} par={P(150)} pos={{ t: "20%", r: "5%", w: "22vw", mw: "25vw", mx: "285px" }} z={20} />
          <Il k="bolt" col={C.orange} par={P(150)} pos={{ t: "5%", l: "30%", w: "15vw", mw: "25vw", mx: "100px" }} z={20} />
          <Il k="half" col={C.green} par={P(150)} pos={{ t: "2%", r: "30%", w: "10vw", mr: "15%", mw: "25vw", mx: "90px" }} z={20} />
          <Il k="half" col={C.blue} par={P(150)} pos={{ t: "15%", l: "0%", w: "15vw", mw: "25vw", mx: "180px" }} z={20} />
          <Il k="arc" col={C.pink2} spin={1} par={P(150)} pos={{ b: "5%", l: "10%", w: "18vw", ml: "2%", mw: "25vw", mx: "265px" }} z={20} />
          <nav className="rw-foot-nav" aria-label="Legal">
            {FOOTER.links.map((l) => <a key={l.label} href={l.href} className="rw-link"><span>{l.label}</span></a>)}
          </nav>
          <p className="rw-foot-note">{FOOTER.note}</p>
        </footer>
      </main>
    </div>
  );
}
