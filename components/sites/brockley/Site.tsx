"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lineDrawScene, walkCycle, bob, onceThisSession } from "@/lib/patterns/line-draw-scene";
import { CredentialTable, ledgerReveal } from "@/lib/patterns/credential-table";
import { ServicePhotoCards, NorthEast } from "@/lib/patterns/service-photo-cards";
import { BadgerStanding, BadgerCurled, Cottage, CottageFront, Room, Mark } from "./Art";
import { NAV, HERO, CRED, STANDARD, SERVICES, ABOUT, CONTACT, FOOT, PHONE, MAIL, ADDR1, ADDR2 } from "./content";

const RUN_BG = "#f0ddb6";
const ROOM_BG = "#dacbb5";
const KEY = "brockley-seq";
// film timings (seconds), matching the reference's three clips: run 6.04, flash .42, draw 6.04, curl 5.04
const FLASH = 6.04, ROOM = 6.46, CURL = ROOM + 6.04, REVEAL = CURL + 5.04 * 0.55;

const no = (e: { preventDefault: () => void }) => e.preventDefault();

const Phone = () => (
  <svg className="bk-call-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.1 1.6c.5-.4 1.2-.4 1.6.1l1.6 1.8c.4.5.4 1.1 0 1.6l-.9.9c.4.8 1 1.6 1.7 2.3.7.7 1.5 1.3 2.3 1.7l.9-.9c.5-.4 1.1-.4 1.6 0l1.8 1.6c.5.4.5 1.1.1 1.6l-.8.9c-.7.7-1.7.9-2.6.6-1.8-.6-3.6-1.8-5.2-3.4S3.6 7.2 3 5.4c-.3-.9-.1-1.9.6-2.6z" fill="currentColor" /></svg>
);

function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const runG = useRef<SVGGElement>(null);
  const roomG = useRef<SVGGElement>(null);
  const runB = useRef<SVGGElement>(null);
  const roomB = useRef<SVGGElement>(null);
  const flip = useRef<SVGGElement>(null);
  const curl = useRef<SVGGElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const master = useRef<gsap.core.Timeline | null>(null);
  const [portrait, setPortrait] = useState(false);
  const [done, setDone] = useState(false);
  const [skipping, setSkipping] = useState(true);

  useEffect(() => {
    const mq = matchMedia("(orientation: portrait)");
    const on = () => setPortrait(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    let alive = true;
    const s = svg.current!, room = roomG.current!, run = runG.current!;
    const drawTL = lineDrawScene(s, { root: room, ease: "power1.inOut" });
    const standing = flip.current!.querySelector("[data-standing]")!;
    const curled = curl.current!;
    const legsOf = (g: Element) => [0, 1, 2, 3].map((i) => g.querySelector(`[data-leg="${i}"]`));
    const runWalk = walkCycle(legsOf(runB.current!), { swing: 30, period: 0.3 });
    const runBob = bob(runB.current!.querySelector("[data-body]"), 5, 0.3);
    const roomWalk = walkCycle(legsOf(standing), { swing: 20, period: 0.44 });
    const roomBob = bob(standing.querySelector("[data-body]"), 3, 0.44);

    const rp = { x: -320 };
    const putRun = () => runB.current?.setAttribute("transform", `translate(${rp.x.toFixed(1)} 760) scale(0.72)`);
    const bp = { x: 2080, y: 985, sx: -1 };
    const putRoom = () => {
      roomB.current?.setAttribute("transform", `translate(${bp.x.toFixed(1)} ${bp.y.toFixed(1)})`);
      flip.current?.setAttribute("transform", `scale(${bp.sx.toFixed(3)} 1) scale(0.95)`);
    };
    const cp = { s: 0.75 };
    const putCurl = () => curled.setAttribute("transform", `translate(-10 0) scale(${(0.8 + 0.2 * (cp.s - 0.75) / 0.25).toFixed(3)} ${cp.s.toFixed(3)})`);
    putRun(); putRoom(); putCurl();
    gsap.set(curled, { opacity: 0 });
    gsap.set(room, { opacity: 0 });
    gsap.set(flash.current, { opacity: 0 });

    const loop = (tl: gsap.core.Timeline, on: boolean) => { if (on && tl.paused()) tl.play(); else if (!on && !tl.paused()) tl.pause(); };
    let revealed = false;
    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        const t = tl.time();
        loop(runWalk, t > 0 && t < 4.6); loop(runBob, t > 0 && t < 4.6);
        const walking = (t > CURL + 0.35 && t < CURL + 1.9) || (t > CURL + 2.42 && t < CURL + 2.78);
        loop(roomWalk, walking); loop(roomBob, walking);
        if (!revealed && t >= REVEAL) { revealed = true; if (alive) setDone(true); }
        if (alive) setSkipping(t < ROOM);
      },
    });
    tl.addLabel("flash", FLASH)
      .to(rp, { x: 1250, duration: 3.6, ease: "none", onUpdate: putRun }, 0)
      .to(rp, { x: 1336, duration: 0.95, ease: "power1.in", onUpdate: putRun }, 3.6)
      .to(runB.current, { opacity: 0, duration: 0.65, ease: "power1.in" }, 3.8)
      .to(flash.current, { opacity: 1, duration: 0.38, ease: "power2.in" }, FLASH)
      .set(run, { opacity: 0 }, ROOM)
      .set(room, { opacity: 1 }, ROOM)
      .set(stage.current, { backgroundColor: ROOM_BG }, ROOM)
      .to(flash.current, { opacity: 0, duration: 0.45, ease: "power2.out" }, ROOM)
      .add(drawTL.paused(false), ROOM)
      .to(bp, { x: 1010, duration: 1.5, ease: "none", onUpdate: putRoom }, CURL + 0.4)
      .to(bp, { x: 935, y: 840, duration: 0.25, ease: "power2.out", onUpdate: putRoom }, CURL + 1.9)
      .to(bp, { x: 860, y: 882, duration: 0.25, ease: "power2.in", onUpdate: putRoom }, CURL + 2.15)
      .to(bp, { x: 818, duration: 0.33, ease: "sine.inOut", onUpdate: putRoom }, CURL + 2.45)
      .to(bp, { sx: 1, duration: 0.3, ease: "power2.inOut", onUpdate: putRoom }, CURL + 2.8)
      .to(standing, { opacity: 0, duration: 0.35, ease: "power1.out" }, CURL + 3.15)
      .to(curled, { opacity: 1, duration: 0.3, ease: "power1.out" }, CURL + 3.1)
      .to(cp, { s: 1, duration: 0.6, ease: "power2.out", onUpdate: putCurl }, CURL + 3.1)
      .to({}, { duration: 0.01 }, CURL + 5.04);
    master.current = tl;

    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm || !onceThisSession(KEY)) {
      tl.progress(1);
      runWalk.pause(); roomWalk.pause(); runBob.pause(); roomBob.pause();
      setDone(true); setSkipping(false);
    } else {
      tl.play(0);
    }
    return () => { alive = false; tl.kill(); drawTL.kill(); [runWalk, runBob, roomWalk, roomBob].forEach((t) => t.kill()); };
  }, []);

  const skip = () => { const tl = master.current; if (tl && tl.time() < FLASH) tl.seek("flash", false); };

  const runT = portrait ? "translate(-905 762) scale(1.05)" : "translate(1344 886) scale(1.14) translate(-1344 -886)";
  const roomT = portrait ? "translate(-516 617) scale(1.1)" : "";

  return (
    <section className={`bk-landing${done ? " is-done" : ""}`} id="top-landing">
      <div className="bk-seq">
        <div className="bk-stage" ref={stage} style={{ backgroundColor: RUN_BG }}>
          <svg ref={svg} className="bk-art" viewBox={portrait ? "0 0 1080 1920" : "0 0 1920 1080"} preserveAspectRatio="xMidYMid slice" role="img"
            aria-label="A sketched living room in morning sun, a badger curled asleep on the sofa">
            <g ref={runG} transform={runT}>
              <Cottage />
              <CottageFront part="left" />
              <g ref={runB}><BadgerStanding /></g>
              <CottageFront part="right" />
            </g>
            <g ref={roomG} transform={roomT} style={{ opacity: 0 }}>
              <Room />
              <g ref={roomB}>
                <g ref={flip}>
                  <BadgerStanding />
                  <g ref={curl} style={{ opacity: 0 }}><BadgerCurled /></g>
                </g>
              </g>
            </g>
          </svg>
          {skipping && <button className="bk-skip" type="button" onClick={skip}>Skip</button>}
          <div className="bk-flash" ref={flash} aria-hidden="true" />
        </div>
      </div>
      <div className="bk-shell bk-landing-inner">
        <h1 className="bk-landing-title">{HERO.title}</h1>
        <p className="bk-landing-sub">{HERO.sub}</p>
        <div className="bk-landing-actions">
          <a className="bk-btn bk-btn-solid" href="#contact">Request a valuation</a>
          <a className="bk-btn bk-btn-line" href="#contact" onClick={no}>Call {PHONE}</a>
        </div>
      </div>
    </section>
  );
}

function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setStuck(scrollY > 8);
    on(); addEventListener("scroll", on, { passive: true });
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", key);
    const mq = matchMedia("(min-width: 901px)");
    const wide = () => { if (mq.matches) setOpen(false); };
    mq.addEventListener("change", wide);
    return () => { removeEventListener("scroll", on); removeEventListener("keydown", key); mq.removeEventListener("change", wide); };
  }, []);
  useEffect(() => { const h = document.documentElement; h.style.overflow = open ? "hidden" : ""; return () => { h.style.overflow = ""; }; }, [open]);
  return (
    <header className={`bk-head${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
      <div className="bk-shell bk-head-row">
        <a className="bk-wordmark" href="#top-landing" aria-label="Brockley Valuations, home">
          <Mark className="bk-wordmark-mark" />
          <span className="bk-wordmark-name">Brockley Valuations</span>
        </a>
        <nav className="bk-nav" aria-label="Site">
          {NAV.map((n) => <a key={n} href="#" onClick={(e) => { no(e); setOpen(false); }}>{n}</a>)}
          <a className="bk-nav-req" href="#contact" onClick={() => setOpen(false)}>Request a valuation</a>
          <div className="bk-nav-contact">
            <a className="bk-nav-call" href="#" onClick={no}>Call {PHONE}</a>
            <a className="bk-nav-mail" href="#" onClick={no}>Email the practice</a>
            <p>{ADDR1}, {ADDR2} (sample)</p>
          </div>
        </nav>
        <div className="bk-head-actions">
          <a className="bk-head-req" href="#contact">Request a valuation</a>
          <a className="bk-head-call" href="#" onClick={no} aria-label={`Call ${PHONE} (sample number)`}><Phone /><span className="bk-head-num">{PHONE}</span></a>
          <button className="bk-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        </div>
      </div>
    </header>
  );
}

function Lead({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("is-static"); return; }
    const words = [...el.querySelectorAll<HTMLElement>(".w")];
    let q = false;
    const up = () => {
      q = false;
      const vh = innerHeight, r = el.getBoundingClientRect();
      if (r.bottom < -40 || r.top > vh + 40) return;
      const a = vh * 0.88, b = vh * 0.42;
      const p = Math.max(0, Math.min(1, (a - r.top) / (a - b + r.height)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    const on = () => { if (!q) { q = true; requestAnimationFrame(up); } };
    addEventListener("scroll", on, { passive: true }); up();
    return () => removeEventListener("scroll", on);
  }, []);
  const words = text.split(" ");
  return <p className="bk-standard-lead" ref={ref}>{words.map((w, i) => <span key={i}><span className="w">{w}</span>{i < words.length - 1 ? " " : ""}</span>)}</p>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const kill = ledgerReveal(el, { line: "#e3e0d6" });
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...el.querySelectorAll<HTMLElement>(".bk-fade, .bk-underline")];
    if (rm) { items.forEach((i) => i.classList.add("in")); return kill; }
    el.classList.add("is-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px 12% 0px" });
    items.forEach((i) => io.observe(i));
    const t1 = setTimeout(() => items.forEach((i) => { if (i.getBoundingClientRect().top < innerHeight * 1.15) i.classList.add("in"); }), 1200);
    const t2 = setTimeout(() => items.forEach((i) => i.classList.add("in")), 3000);
    return () => { kill(); io.disconnect(); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="brockley" ref={root}>
      <a className="bk-skiplink" href="#bk-main">Skip to content</a>
      <Header />
      <main id="bk-main">
        <Hero />

        <section className="bk-cred" id="registration">
          <div className="bk-shell"><p>{CRED}</p></div>
        </section>

        <section className="bk-standard" id="standard">
          <div className="bk-shell bk-standard-split">
            <div>
              <h2 className="bk-standard-title">{STANDARD.title}</h2>
              <Lead text={STANDARD.lead} />
              <a className="bk-rails" href="#" onClick={no}>{STANDARD.link}</a>
            </div>
            <figure className="bk-report bk-fade" aria-label="The signed valuation report">
              <img src={STANDARD.img} alt="Four people in shirts and ties checking a printed report on a white table" loading="lazy" />
              <figcaption className="bk-chip">{STANDARD.chip}</figcaption>
            </figure>
          </div>
        </section>

        <section className="bk-services" id="valuations">
          <div className="bk-shell bk-services-head bk-fade"><h2>What needs a valuation?</h2></div>
          <div className="bk-shell">
            <ServicePhotoCards items={SERVICES} accent="#b14d2b" ink="#131a24" body="#414b58" line="#e3e0d6" onNavigate={() => {}} />
            <p className="bk-services-lead">Brockley Valuations is an independent practice of <a href="#" onClick={no}>property valuers in Millbrook</a>, covering the city and <a href="#" onClick={no}>the surrounding districts</a>.</p>
          </div>
        </section>

        <section className="bk-about" id="director">
          <div className="bk-shell bk-about-grid">
            <figure className="bk-about-photo">
              <img src={ABOUT.img} alt="Ruben Hale, a sample director in a navy suit" loading="lazy" />
              <figcaption>{ABOUT.caption}</figcaption>
            </figure>
            <div className="bk-about-copy">
              <h2>{ABOUT.title}</h2>
              <p>{ABOUT.body}</p>
              <div className="bk-ledger"><CredentialTable rows={ABOUT.rows} line="#e3e0d6" labelColor="#5f6977" valueColor="#131a24" labelWidth="minmax(0, 1fr)" maxWidth="30rem" /></div>
              <a className="bk-rails" href="#" onClick={no}>{ABOUT.link}</a>
            </div>
          </div>
        </section>

        <section className="bk-contact" id="contact">
          <div className="bk-shell">
            <div className="bk-contact-copy">
              <h2>{CONTACT.title}</h2>
              <p>{CONTACT.body}</p>
              <a className="bk-phone bk-underline" href="#" onClick={no}>{PHONE}</a>
              <span className="bk-sample">Sample number</span>
              <div className="bk-cbtns">
                {CONTACT.cards.map((c, i) => (
                  <a key={c} className={`bk-cbtn ${i ? "bk-cbtn-ghost" : "bk-cbtn-solid"}`} href="#" onClick={no}>
                    <span className="bk-cbtn-label">{c}</span>
                    <span className="bk-cbtn-ic"><NorthEast size={18} /></span>
                  </a>
                ))}
              </div>
              <address className="bk-contact-addr">{ADDR1}<br />{ADDR2} (sample address)</address>
            </div>
          </div>
        </section>
      </main>

      <footer className="bk-foot">
        <div className="bk-shell">
          <div className="bk-foot-grid">
            <div className="bk-foot-col bk-foot-brand">
              <Mark className="bk-foot-mark" />
              <p className="bk-foot-name">Brockley Valuations</p>
              <address>{ADDR1}<br />{ADDR2}</address>
              <a className="bk-foot-tel" href="#" onClick={no}>{PHONE}</a>
              <a href="#" onClick={no}>{MAIL}</a>
            </div>
            {FOOT.map((c) => (
              <div className="bk-foot-col" key={c.key}>
                <p className="bk-foot-key">{c.key}</p>
                {c.links.map((l) => <a key={l} href="#" onClick={no}>{l}</a>)}
              </div>
            ))}
          </div>
          <div className="bk-foot-rule">
            <p><a href="#" onClick={no}>Ruben Hale</a>, Certified Practising Valuer. Registered Valuer 0000 (sample). Member, Property Institute (sample).</p>
          </div>
          <p className="bk-foot-legal">Information on this site is general in nature and is not financial, tax or legal advice. <a href="#" onClick={no}>Privacy</a>. <a href="#" onClick={no}>Image credits</a>. &copy; 2026 Brockley Valuations, a fictional sample practice.</p>
          <p className="bk-foot-replica"><Mark className="bk-foot-badge" /> <span>Design replica after <b>foxvaluations.com.au</b>, built for the Motion Library. Brand, people, numbers and registrations are samples; photos from Unsplash; badger and room drawn as original SVG.</span> <span className="bk-foot-site">motion library &#8599;</span></p>
        </div>
      </footer>
    </div>
  );
}
