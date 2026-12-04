"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { U, FLAVORS, POUR, VOICES, FAQ } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Sun({ className = "" }: { className?: string }) {
  return (
    <svg className={`tn-sun ${className}`} viewBox="0 0 40 40" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M20 2 L23 11 H17Z" transform={`rotate(${i * 30} 20 20)`} />)}
      <circle cx="20" cy="20" r="8" />
    </svg>
  );
}

function CanArt({ f, className = "" }: { f: (typeof FLAVORS)[number]; className?: string }) {
  return (
    <div className={`tn-can ${className}`} style={{ ["--c" as string]: f.c, ["--c2" as string]: f.c2 }}>
      <span className="tn-can-top" />
      <span className="tn-can-body"><small>{f.short[0]}<br />{f.short[1]}</small><b>Tuned</b><Sun /><em>Performance cold brew</em></span>
      <span className="tn-can-bot" />
    </div>
  );
}

function Receipt({ i }: { i: number }) {
  return (
    <span className={`tn-receipt tn-r${i}`} aria-hidden>
      <i /><i /><i className="s" /><i /><i className="s" /><i />
    </span>
  );
}

function Bean({ i }: { i: number }) {
  return <svg className={`tn-bean tn-bn${i}`} viewBox="0 0 20 28" aria-hidden><ellipse cx="10" cy="14" rx="9" ry="13" /><path d="M10 2 C6 10 14 18 10 26" /></svg>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fl, setFl] = useState(0);
  const [voice, setVoice] = useState(2);
  const [faq, setFaq] = useState<number | null>(null);
  const [cart, setCart] = useState(0);
  const [offer, setOffer] = useState(true);
  const [sub, setSub] = useState(false);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    let scene: { state: { x: number; y: number; rotY: number; rotZ: number; scale: number; flavor: number }; destroy: () => void } | null = null;
    let dead = false;
    import("./can").then(({ can }) => {
      if (dead || !canvas.current) return;
      scene = can(canvas.current, FLAVORS);
      Object.assign(scene.state, { x: -0.6, y: -2.3, rotZ: 0.12, rotY: 0, scale: 1.1 });
    });

    const ctx = gsap.context(() => {
      // drive the can from one scrubbed proxy so every section hands over smoothly
      const p = { x: -0.6, y: -2.3, rotY: 0, rotZ: 0.12, scale: 1.1, o: 1 };
      const push = () => { if (scene) Object.assign(scene.state, { x: p.x, y: p.y, rotY: p.rotY, rotZ: p.rotZ, scale: p.scale }); (canvas.current as HTMLCanvasElement).style.opacity = String(p.o); };
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".tn-story", start: "top top", end: "bottom bottom", scrub: RM ? true : 1, onUpdate: push } });
      tl.to(p, { x: 1.1, y: 0.1, rotY: Math.PI + 0.4, rotZ: -0.45, scale: 1.05, duration: 1 }, 0)
        .to(p, { x: 1.25, y: -0.25, rotY: Math.PI * 2, rotZ: 0.16, scale: 0.92, duration: 0.6 }, 1)
        .to(p, { rotY: Math.PI * 4, duration: 2 }, 1.6)
        .to(p, { y: 5, o: 0, duration: 0.6 }, 3.6);
      tl.call(() => {}, [], 4.2);

      // receipts blow away and beans fall as the red room scrolls over the sticky headline
      gsap.to(".tn-receipt", { y: (i) => -200 - i * 60, rotate: (i) => (i % 2 ? 40 : -40), ease: "none", scrollTrigger: { trigger: ".tn-story", start: "top top", end: () => "+=" + innerHeight, scrub: true } });
      gsap.fromTo(".tn-bean", { y: -200 }, { y: (i) => 300 + i * 40, rotate: (i) => i * 70, ease: "none", scrollTrigger: { trigger: ".tn-story", start: "top top", end: () => "+=" + innerHeight * 2, scrub: true } });

      // flavour room: three flavours across the pinned span
      ScrollTrigger.create({ trigger: ".tn-flavors", start: "top top", end: "bottom bottom", onUpdate: (s) => {
        const i = Math.min(2, Math.floor(s.progress * 3)); setFl(i); if (scene) scene.state.flavor = i;
      } });

      if (RM) return;
      gsap.from(".tn-hero-h span", { yPercent: 105, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.2 });
      gsap.to(".tn-receipt", { x: "random(-20, 20)", rotate: "+=random(-12, 12)", duration: "random(2, 3.5)", repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.3 });
      gsap.utils.toArray<HTMLElement>(".tn-rise").forEach((el) => {
        gsap.from(el.querySelectorAll("span"), { yPercent: 105, duration: 0.9, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.from(".tn-ing li", { y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".tn-ing", start: "top 70%" } });
      gsap.fromTo(".tn-pour img", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".tn-ing", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".tn-good-h", { xPercent: -20, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".tn-good", start: "top 75%" } });
    }, R);

    return () => { dead = true; ctx.revert(); scene?.destroy(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  const f = FLAVORS[fl];
  const toFlavor = (i: number) => {
    const sec = root.current!.querySelector<HTMLElement>(".tn-flavors")!;
    window.scrollTo({ top: sec.offsetTop + (sec.offsetHeight - innerHeight) * ((i + 0.5) / 3), behavior: "smooth" });
  };

  return (
    <div className="tn" ref={root}>
      <header className="tn-head">
        <nav><a href="#shop">Shop</a><a href="#teams">For teams</a></nav>
        <a href="#" className="tn-logo" onClick={(e) => e.preventDefault()}>Tuned</a>
        <nav><a href="#">Account</a><a href="#">Cart ({cart})</a></nav>
      </header>

      <canvas ref={canvas} className="tn-canvas" />

      <div className="tn-story">
        <section className="tn-hero">
          {[0, 1, 2, 3, 4, 5].map((i) => <Receipt key={i} i={i} />)}
          <h1 className="tn-hero-h"><span>Get tuned.</span><span>Stay tuned.</span></h1>
          {offer && (
            <div className="tn-offer">
              <div className="tn-offer-p"><div className="tn-offer-cans">{FLAVORS.map((x) => <CanArt key={x.name} f={x} />)}</div><div><b>Variety pack</b><small>12 pack</small><span>$47.99</span><button onClick={() => setCart(cart + 1)}>Buy now</button></div></div>
              <div className="tn-offer-mail"><span>Join and get 10% off your first order (sample)</span><button onClick={() => setOffer(false)}>Close</button></div>
            </div>
          )}
        </section>
        <div className="tn-red">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Bean key={i} i={i} />)}</div>

        <section className="tn-flavors" style={{ ["--bg" as string]: f.bg }}>
          <div className="tn-fl-stage">
            <h2 className="tn-fl-name" key={f.name}><span>{f.short[0]}</span><span>{f.short[1]}</span></h2>
            <div className="tn-fl-card"><CanArt f={f} /><div><b>{f.name}</b><span>{f.price}</span></div><button onClick={() => setCart(cart + 1)}>Buy now</button></div>
            <div className="tn-fl-meta"><span>Real coffee drink</span><span>{f.origin}</span><span>{f.extra}</span></div>
            <div className="tn-fl-big">{f.name}</div>
            <Sun className="tn-fl-sun" />
            <div className="tn-thumbs">{FLAVORS.map((x, i) => <button key={x.name} className={i === fl ? "is-on" : ""} onClick={() => toFlavor(i)} aria-label={x.name}><CanArt f={x} /></button>)}</div>
          </div>
        </section>
      </div>

      <section className="tn-shop" id="shop">
        <div className="tn-shop-top"><small>3 products</small><h2>Premium cold brew delivered monthly. Your office, fully tuned.</h2></div>
        <div className="tn-rail" ref={rail}>
          {[...FLAVORS, { ...FLAVORS[0], name: "Variety pack" }].map((x, i) => (
            <article className="tn-prod" key={x.name}>
              <div className="tn-prod-img">{i === 3 ? <div className="tn-trio">{FLAVORS.map((y) => <CanArt key={y.name} f={y} />)}</div> : <CanArt f={x} />}{i === 3 && <em>Best seller</em>}</div>
              <div className="tn-prod-row"><b>{x.name}</b><span>335ml</span></div>
              <span className="tn-prod-p">{i === 3 ? "$47.99" : x.price}</span>
              <button onClick={() => setCart(cart + 1)}>Add to cart</button>
            </article>
          ))}
        </div>
        <div className="tn-rail-nav"><button onClick={() => rail.current?.scrollBy({ left: -400, behavior: "smooth" })}>Prev</button><span><i /><i /><i /></span><button onClick={() => rail.current?.scrollBy({ left: 400, behavior: "smooth" })}>Next</button></div>
      </section>

      <section className="tn-ing" id="teams">
        <div className="tn-ing-l">
          <h2 className="tn-rise"><span>Simple ingredients.</span><span>Steady energy.</span></h2>
          <div className="tn-pour"><img src={U(POUR, 1200)} alt="" /></div>
        </div>
        <ul>
          <li><h3>Cold brew</h3><p>Single origin coffee beans, steeped slow and cold.</p></li>
          <li><h3>Natural caffeine</h3><p>Smooth, steady caffeine straight from the coffee bean.</p></li>
          <li><h3>Real flavour</h3><p>Vanilla bean or raw cacao, nothing artificial. Sample copy for a fictional drink.</p></li>
          <li><h3>No dairy</h3><p>Black at heart, so it keeps well in any fridge.</p></li>
        </ul>
        <Sun className="tn-ing-sun" />
      </section>

      <section className="tn-good">
        <h2 className="tn-good-h"><span>Good.</span><span>Coffee.</span><span>Seriously.</span></h2>
        <div className="tn-good-grid">
          <div className="tn-good-l"><h3>They can confirm.</h3><ol>{VOICES.map((v, i) => <li key={v.n}><button className={i === voice ? "is-on" : ""} onClick={() => setVoice(i)}><b>{v.n}</b>{v.by}</button></li>)}</ol></div>
          <figure className="tn-voice" key={voice}>
            <img src={U(VOICES[voice].img, 1000)} alt="" />
            <blockquote>{VOICES[voice].q}<cite>{VOICES[voice].by} · {VOICES[voice].role}</cite></blockquote>
            <div className="tn-voice-card"><CanArt f={FLAVORS[voice % 3]} /><div><b>{FLAVORS[voice % 3].name}</b><span>6 pack · $45.99</span></div><button onClick={() => setCart(cart + 1)}>Buy now</button></div>
          </figure>
        </div>
      </section>

      <section className="tn-faq">
        <div className="tn-faq-top"><h2>Some answers</h2><a href="#">Get in touch</a></div>
        {FAQ.map(([q, a], i) => (
          <div key={q} className={`tn-q ${faq === i ? "is-on" : ""}`}><button onClick={() => setFaq(faq === i ? null : i)}>{q}<span>+</span></button><p>{a}</p></div>
        ))}
      </section>

      <footer className="tn-foot">
        <div className="tn-sub">
          <Sun />
          <h3>Subscribe and save</h3>
          <small>New flavours, limited releases and restocks</small>
          {sub ? <p className="tn-thanks">Thanks. Sample form, nothing was sent.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSub(true); }}><input placeholder="Your email address" aria-label="Email" /><button>Submit</button></form>
          )}
        </div>
        <div className="tn-foot-word">Tuned</div>
        <div className="tn-foot-bar"><span>Tuned is a fictional brand. Design replica for study. Cans drawn in code.</span><span>Shop · For teams · FAQ</span></div>
      </footer>
    </div>
  );
}
