"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { defocusBackdrop } from "@/lib/patterns/defocus-backdrop";
import { glassCards } from "@/lib/patterns/glass-cards";
import { lineRise } from "@/lib/patterns/line-rise";
import { U, HERO, SERVICES, VALUES, CAT_IMG, TEAM, PARALLAX, NAV_MAIN, NAV_SERVICES, HOURS } from "./content";
import { ValueArt, Family, WalkingCat, Sleepers, PillBottle, Mark } from "./art";

gsap.registerPlugin(ScrollTrigger);

const Arrow = () => (
  <svg className="gc-ico" viewBox="0 0 10 10" aria-hidden><path d="M2 8L8 2M3 2h5v5" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" /></svg>
);
const Plus = ({ c = "#fff" }: { c?: string }) => (
  <svg viewBox="0 0 17 17" aria-hidden><path d="M8.5 1v15M1 8.5h15" stroke={c} strokeWidth="3.4" /></svg>
);
const Swap = ({ t }: { t: string }) => (
  <><span className="wg-sw-a">{t}</span><span className="wg-sw-b" aria-hidden>{t}</span></>
);
const Pin = () => (
  <svg viewBox="0 0 16 23" aria-hidden><path d="M8 0C3.6 0 0 3.5 0 7.9 0 13.6 8 23 8 23s8-9.4 8-15.1C16 3.5 12.4 0 8 0zm0 11a3 3 0 110-6 3 3 0 010 6z" fill="currentColor" /></svg>
);
const SOCIAL = [
  <path key="a" d="M7 2h16a5 5 0 015 5v16a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm8 7a6 6 0 100 12 6 6 0 000-12zm7.5-2.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />,
  <path key="b" d="M5 2h20a3 3 0 013 3v20a3 3 0 01-3 3H5a3 3 0 01-3-3V5a3 3 0 013-3zm7 7v12l10-6z" />,
  <path key="c" d="M5 2h20a3 3 0 013 3v14a3 3 0 01-3 3h-9l-6 6v-6H5a3 3 0 01-3-3V5a3 3 0 013-3zm4 8a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4zm6 0a2 2 0 100 4 2 2 0 000-4z" />,
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const hero = R.querySelector<HTMLElement>(".wg-hero")!;
    kills.push(defocusBackdrop(hero, R.querySelector<HTMLElement>(".wg-bd")!, { hold: 6, fade: 1.8, push: 1.1 }));
    kills.push(glassCards(R.querySelector<HTMLElement>(".gc-row")!, { fill: "#f04ea6", altFill: "#2c3547", blur: 40, touchMax: 960 }));
    kills.push(lineRise(R, { selector: "[data-rise]", duration: 1.2, ease: "power3.inOut", amount: 0.2, enter: 0.95, disabled: innerWidth <= 960 }));

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      if (RM) return;
      // intro: the plus turns in, the wordmark letters rise out of their line
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(".wg-plus", { scale: 0, rotate: -180, duration: 0.9, ease: "back.out(1.6)" })
        .from(".wg-wm-l", { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.05 }, 0.15)
        .from(".wg-cite, .gc-row", { y: 40, autoAlpha: 0, duration: 1, ease: "power3.out", stagger: 0.12 }, 0.45);

      // AOS-style fade-up: 100px, 0.4s ease, when the element's centre reaches the viewport bottom
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 100, opacity: 0, duration: 0.4, ease: "power1.inOut", delay: +(el.dataset.up || 0),
          scrollTrigger: { trigger: el, start: "center bottom", toggleActions: "play none none reverse" } });
      });

      // W badge pops, underline draws, family strokes draw on
      gsap.from(".wg-badge", { scale: 0, rotate: -120, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: ".wg-badge", start: "top 50%" } });
      gsap.fromTo(".wg-kline path", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", scrollTrigger: { trigger: ".wg-kline", start: "top 50%" } });
      R.querySelectorAll<SVGElement>(".wg-draw").forEach((svg) => {
        const strokes = svg.querySelectorAll("[pathLength]");
        gsap.fromTo(strokes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", stagger: 0.04,
          scrollTrigger: { trigger: svg, start: "top 80%" } });
      });
      gsap.utils.toArray<HTMLElement>(".wg-family .wg-pet").forEach((p, i) => {
        gsap.to(p, { y: -6, duration: 1.6 + i * 0.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.3 });
      });

      // the cat walks in from the right, then rests and flicks its tail
      const legs = gsap.timeline({ repeat: -1, paused: true });
      legs.to(".wg-l1", { rotate: 18, duration: 0.3, ease: "sine.inOut" }, 0).to(".wg-l2", { rotate: -18, duration: 0.3, ease: "sine.inOut" }, 0)
        .to(".wg-l1", { rotate: -18, duration: 0.6, ease: "sine.inOut" }, 0.3).to(".wg-l2", { rotate: 18, duration: 0.6, ease: "sine.inOut" }, 0.3)
        .to(".wg-l1, .wg-l2", { rotate: 0, duration: 0.3, ease: "sine.inOut" }, 0.9);
      gsap.to(".wg-tail", { rotate: 8, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.from(".wg-cat-wrap", { xPercent: 120, duration: 3.2, ease: "power1.out",
        scrollTrigger: { trigger: ".wg-community", start: "top 60%" },
        onStart: () => { legs.play(); }, onComplete: () => { legs.pause(); gsap.to(".wg-l1, .wg-l2", { rotate: 0, duration: 0.3 }); } });

      // parallax photo drifts up a fifth of the scroll
      gsap.fromTo(".wg-px-img img", { y: 0 }, { y: () => -innerHeight * 0.18, ease: "none",
        scrollTrigger: { trigger: ".wg-px", start: "top 66%", end: "bottom top", scrub: true, invalidateOnRefresh: true } });

      // phones: value cards stick and stack, the ones underneath shrink and pale
      mm.add("(max-width: 960px)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".wg-adv-item");
        items.forEach((el, i) => {
          const next = items[i + 1]; if (!next) return;
          gsap.to(el, { scale: 0.9, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true } });
          gsap.to(el.querySelectorAll(":scope > *"), { opacity: 0.55, ease: "none", scrollTrigger: { trigger: next, start: "top 70%", end: "top 20%", scrub: true } });
        });
      });
    }, R);

    // fonts and images change heights; refresh once they settle
    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      removeEventListener("load", refresh);
      kills.forEach((k) => k()); ctx.revert(); mm.revert();
      cancelAnimationFrame(raf); lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="wagtail" ref={root}>
      <header className="wg-header">
        <div className="wg-hbtns">
          <a className="wg-btn wg-btn-sm" href="#visit"><span className="wg-hide-sm">Book a Visit</span><span className="wg-show-sm">Book</span></a>
          <button className="wg-burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><span /><span /><span /></button>
        </div>
      </header>

      <div className={`wg-nav${menu ? " is-open" : ""}`} onClick={() => setMenu(false)} aria-hidden={!menu}>
        <div className="wg-nav-in" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Menu">
          <div className="wg-nav-top">
            <div className="wg-nav-close">
              <a className="wg-btn wg-btn-sm" href="#visit" onClick={() => setMenu(false)}>Book a Visit</a>
              <button className="wg-x" aria-label="Close menu" onClick={() => setMenu(false)}><span /><span /></button>
            </div>
            <div className="wg-nav-list">
              <ul className="wg-nav-left">
                {NAV_MAIN.map((t, i) => <li key={t}><a href="#" className={i === 0 ? "is-active" : ""} onClick={() => setMenu(false)}><Swap t={t} /></a></li>)}
              </ul>
              <div className="wg-nav-right">
                <div className="wg-nav-label">Services:</div>
                <ul>{NAV_SERVICES.map((t) => <li key={t}><a href="#" onClick={() => setMenu(false)}><Swap t={t} /></a></li>)}</ul>
                <div className="wg-nav-cards">
                  <a className="wg-ncard" href="#plans" onClick={() => setMenu(false)}><div className="wg-ncard-bg"><Sleepers /></div><div className="wg-ncard-t">Memberships</div></a>
                  <a className="wg-ncard wg-ncard-sm" href="#" onClick={() => setMenu(false)}><div className="wg-ncard-bg"><PillBottle /></div><div className="wg-ncard-t">Pharmacy</div></a>
                </div>
              </div>
            </div>
          </div>
          <div className="wg-nav-bot">
            <div className="wg-nav-loc"><Pin /><div className="wg-nav-txt">48 Orchard Lane, Unit 2<br />Brookfield (sample address)</div></div>
            <div className="wg-nav-tel"><a href="#">(555) 014-2290</a><a href="#">hello@wagtail.example</a></div>
          </div>
        </div>
      </div>

      <main>
        <section className="wg-hero">
          <div className="wg-bd" aria-hidden>
            {HERO.map((id) => (
              <div className="wg-slide" key={id}>
                <img src={U(id, 1800)} alt="" />
                <img data-l="soft" src={U(id, 700, "&blur=60")} alt="" />
                <img data-l="heavy" src={U(id, 500, "&blur=260")} alt="" />
              </div>
            ))}
          </div>
          <div className="wg-hero-in">
            <h1 className="wg-wm" aria-label="Wagtail">
              <span className="wg-plus" aria-hidden><i /><i /></span>
              <span className="wg-wm-w" aria-hidden>{"Wagtail".split("").map((c, i) => <span className="wg-wm-l" key={i}>{c}</span>)}</span>
            </h1>
            <p className="wg-cite">Neighbourhood medicine with time to listen at <b>Wagtail Animal Clinic</b>. From the first puppy shots to slow senior years, our small team looks after dogs, cats and rabbits as if they were our own, with calm rooms and clear answers.</p>
            <div className="gc-row wg-cards">
              {SERVICES.map((s) => (
                <a className={`gc-card wg-card${s.alt ? " gc-alt" : ""}`} href={s.alt ? "#plans" : "#"} key={s.name}>
                  <div className="gc-name wg-card-name">{s.name}</div>
                  <div className="gc-foot">
                    <p className="gc-desc wg-card-desc">{s.desc}</p>
                    <span className="gc-arrow wg-arrow"><Arrow /><span className="gc-label">{s.cta}</span></span>
                  </div>
                </a>
              ))}
            </div>
            <div className="wg-hero-cta" id="visit">
              <div className="wg-cta-text">Come and meet the Wagtail team.</div>
              <a className="wg-btn" href="#visit">Book a Visit</a>
            </div>
          </div>
        </section>

        <section className="wg-adv">
          <div className="wg-adv-title">
            <h2 data-rise>Every Tail, Every Visit</h2>
            <p data-rise>Pets are not patients who happen to have owners. They are family, and the people who love them deserve the same patience we give the animals. These are the three promises behind every appointment.</p>
          </div>
          <div className="wg-adv-list">
            <div className="wg-badge" aria-hidden><svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="44" fill="#f04ea6" /><path d="M22 30l9 30 9-20 9 20 9-30" fill="none" stroke="#fff" strokeWidth="8.5" strokeLinejoin="round" strokeLinecap="round" /></svg></div>
            {VALUES.slice(0, 2).map((v, i) => (
              <div className="wg-adv-item" data-up={i ? 0.15 : 0} key={v.name}>
                <div className="wg-adv-art"><ValueArt kind={v.art} /></div>
                <div><div className="wg-adv-name">{v.name}</div><div className="wg-adv-desc">{v.desc}</div></div>
              </div>
            ))}
            <div className="wg-adv-img wg-adv-item" data-up="0.2"><img src={U(CAT_IMG, 900)} alt="A ginger cat resting" /></div>
            {VALUES.slice(2).map((v) => (
              <div className="wg-adv-item" data-up="0" key={v.name}>
                <div className="wg-adv-art"><ValueArt kind={v.art} /></div>
                <div><div className="wg-adv-name">{v.name}</div><div className="wg-adv-desc">{v.desc}</div></div>
              </div>
            ))}
          </div>
          <div className="wg-fam">
            <h3 data-rise>Because they&apos;re family.</h3>
            <div className="wg-fam-img"><Family /></div>
          </div>
        </section>

        <section className="wg-team">
          <div className="wg-team-title">
            <h2 data-rise>Our Small Team</h2>
            <h4 data-rise>Wagtail is run by a handful of vets, nurses and front desk people who chose a small clinic on purpose. We know the regulars by name, we keep learning every year, and we would rather spend ten extra minutes explaining than send you home unsure of what happens next.</h4>
            <a className="wg-btn wg-btn-sm wg-btn-pink" href="#">Meet the team</a>
          </div>
          <div className="wg-team-list">
            {TEAM.map((m) => (
              <a className="wg-tm" href="#" key={m.name} data-up="0">
                <div className="wg-tm-img"><img src={U(m.img, 500)} alt={m.name} /></div>
                <div className="wg-tm-name">{m.name}</div>
              </a>
            ))}
          </div>
          <div className="wg-team-text">
            <p>First visits run long here on purpose. We ask about routines, food, fears and the little things you have noticed, then we make a plan together that fits your pet and your week.</p>
            <div className="wg-care">
              <h3 data-rise>We listen.</h3>
              <svg className="wg-kline" viewBox="0 0 170 17" aria-hidden><path d="M3 12c30-6 70-9 110-8 18 0 36 2 54 5" fill="none" stroke="#f04ea6" strokeWidth="2.4" strokeLinecap="round" pathLength={1} strokeDasharray={1} /></svg>
            </div>
          </div>
          <a className="wg-plans" href="#plans" id="plans">
            <div className="wg-plans-bg"><Sleepers /></div>
            <div className="wg-plans-tb">
              <div className="wg-plans-text">
                <h3>Wellness Memberships</h3>
                <h5>One monthly amount covers the routine care most pets need: two exams a year, core vaccines, parasite prevention, a yearly blood panel and nail trims, with a discount on anything extra. Prices are set per pet and shown before you join (sample plan).</h5>
              </div>
              <div className="wg-plans-btn"><span className="wg-btn wg-btn-white">Compare plans</span></div>
            </div>
          </a>
        </section>

        <section className="wg-community">
          <div className="wg-com-title"><h2 data-rise>Wagtail Neighbours</h2></div>
          <div className="wg-com-img"><div className="wg-cat-wrap"><WalkingCat /></div></div>
          <div className="wg-com-cols">
            <p>A clinic is part of its street. Twice a year we host a free walk-in morning for nail trims and microchip checks, and the board by our door is full of lost-and-found notes, dog walker numbers and puppy class flyers from people nearby.</p>
            <p>Our monthly letter is short and useful: a seasonal health note, what is going around locally, a recipe for a frozen dog treat or a tip for calmer car rides. No sales, and you can leave whenever you like.</p>
          </div>
        </section>

        <section className="wg-px">
          <div className="wg-px-img"><img src={U(PARALLAX, 2000)} alt="A dog and a cat curled up together on the grass" /></div>
          <div className="wg-px-text">
            <h1>Wag On</h1>
            <p>Good care is better shared with neighbours.</p>
            <a className="wg-plusbtn" href="#"><span className="wg-plusbtn-p"><Plus /></span><span className="wg-plusbtn-t">Get the letter</span></a>
          </div>
        </section>
      </main>

      <footer className="wg-foot">
        <div className="wg-foot-top">
          <div className="wg-foot-menu">
            <div className="wg-foot-logo"><Mark size={64} /></div>
            <div>
              <div className="wg-foot-title">Menu</div>
              <ul>{["Home", "Services", "About Us", "Journal", "Team", "Contact"].map((t) => <li key={t}><a href="#"><Swap t={t} /></a></li>)}</ul>
            </div>
          </div>
          <div className="wg-foot-addr">
            <div className="wg-foot-title">Address</div>
            <p>48 Orchard Lane, Unit 2,<br />Brookfield (sample address)</p>
          </div>
        </div>
        <div className="wg-foot-mid">
          <div className="wg-hours">
            <div className="wg-hours-label">Clinic hours (sample):</div>
            {HOURS.map((h, i) => (
              <div className="wg-hour" key={i}>
                <span className="wg-hour-t">{h.t}</span>
                <span className="wg-days">{h.d.map(([d, extra]) => <span className="wg-day" key={d}><b>{d}</b>{extra}</span>)}</span>
              </div>
            ))}
          </div>
          <div className="wg-contact">
            <ul className="wg-social">{SOCIAL.map((p, i) => <li key={i}><a href="#" aria-label={["Photos", "Videos", "Messages"][i]}><svg viewBox="0 0 30 30" aria-hidden><g fill="#fff">{p}</g></svg></a></li>)}</ul>
            <a className="wg-big" href="#">(555) 014-2290</a>
            <a className="wg-big" href="#">hello@wagtail.example</a>
          </div>
        </div>
        <div className="wg-foot-bot">
          <span>&copy; 2026 Wagtail Animal Clinic</span>
          <span className="wg-foot-links"><a href="#">Terms of Use</a><a href="#">Privacy and cookies</a></span>
          <span>Wagtail Animal Clinic is a fictional clinic. Design replica for study, photos from Unsplash.</span>
        </div>
      </footer>
    </div>
  );
}
