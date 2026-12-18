"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Scramble, reducedMotion } from "./Bits";
import { AUDIT } from "./content";

type Kw = (typeof AUDIT.keywords)[number];
// spots around the prompt where keywords surface (percent of the stage)
const SPOTS_WIDE = [[22, 34], [76, 28], [14, 62], [84, 58], [34, 90], [68, 86]];
const SPOTS_NARROW = [[50, 30], [50, 44], [50, 58], [50, 72], [50, 86]];

/* the strapline runs along a gentle rising curve, drifting left and nudged by scroll */
function Curve({ text }: { text: string }) {
  const tp = useRef<SVGTextPathElement>(null), probe = useRef<SVGTextElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = tp.current, pr = probe.current, b = box.current;
    if (!t || !pr || !b) return;
    const len = pr.getComputedTextLength() || 1200;
    if (reducedMotion()) return;
    let raf = 0, on = false, x = 0, last = 0;
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      x += dt * 40;
      const off = -((x + scrollY * 0.35) % len);
      t.setAttribute("startOffset", off.toFixed(1));
      if (on) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; last = 0; raf = requestAnimationFrame(loop); }
      else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); }
    });
    io.observe(b);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return (
    <div ref={box} className="nw-tilt" aria-hidden="true">
      <svg viewBox="0 0 1440 300" preserveAspectRatio="xMidYMid slice">
        <defs><path id="nw-curve" d="M -60 280 C 380 290, 900 250, 1500 70" /></defs>
        <text ref={probe} x="-9999" y="-9999">{text}</text>
        <text><textPath ref={tp} href="#nw-curve" startOffset="0">{text.repeat(5)}</textPath></text>
      </svg>
    </div>
  );
}

function useTyping(list: string[], idle: boolean) {
  const [ph, setPh] = useState("");
  useEffect(() => {
    if (!idle) return;
    if (reducedMotion()) { setPh(list[0]); return; }
    let i = 0, n = 0, mode: "type" | "hold" | "del" = "type", id = 0;
    const step = () => {
      const s = list[i];
      if (mode === "type") {
        n++; setPh(s.slice(0, n));
        if (n >= s.length) { mode = "hold"; id = window.setTimeout(step, 1500); return; }
        id = window.setTimeout(step, 55 + 35 * Math.random());
      } else if (mode === "hold") { mode = "del"; id = window.setTimeout(step, 24); }
      else {
        n = Math.max(0, n - 1); setPh(s.slice(0, n));
        if (n <= 0) { i = (i + 1) % list.length; mode = "type"; id = window.setTimeout(step, 280); return; }
        id = window.setTimeout(step, 24);
      }
    };
    step();
    return () => clearTimeout(id);
  }, [list, idle]);
  return ph;
}

export default function Audit() {
  const sec = useRef<HTMLElement>(null);
  const [value, setValue] = useState("");
  const [count, setCount] = useState(() => AUDIT.keywords.reduce((a, k) => a + k.count, 0));
  const [shown, setShown] = useState<{ kw: Kw; spot: number; at: number[]; id: number; on: boolean }[]>([]);
  const [answer, setAnswer] = useState<{ text: string; kind: string } | null>(null);
  const ph = useTyping(AUDIT.placeholders, value === "");
  const [live, setLive] = useState(false);
  useEffect(() => { if (reducedMotion()) setLive(true); }, []);

  // section fades in as it arrives, then the title and sub blur in word by word
  useEffect(() => {
    const s = sec.current;
    if (!s) return;
    if (reducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.set(s, { opacity: 0 });
    const fade = ScrollTrigger.create({ trigger: s, start: "top bottom", end: "top 60%", scrub: 0.5, animation: gsap.to(s, { opacity: 1, ease: "power1.out" }) });
    const h = s.querySelector<HTMLElement>(".nw-audit__title"), sub = s.querySelector<HTMLElement>(".nw-audit__sub");
    const a = h ? SplitText.create(h, { type: "words" }) : null, b = sub ? SplitText.create(sub, { type: "words" }) : null;
    const rest = s.querySelectorAll(".nw-audit__count, .nw-prompt");
    gsap.set([...(a?.words ?? []), ...(b?.words ?? [])], { opacity: 0, filter: "blur(10px)" });
    gsap.set(rest, { autoAlpha: 0, y: 16 });
    let played = false;
    const play = () => {
      if (played) return; played = true;
      const tl = gsap.timeline();
      tl.to(a?.words ?? [], { opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "expo.out", stagger: { amount: 1.2 } }, 0)
        .to(b?.words ?? [], { opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "expo.out", stagger: { amount: 1.2 } }, 1.2)
        .to(rest, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.2 }, 2)
        .call(() => setLive(true), [], 2.8);
    };
    const st = ScrollTrigger.create({ trigger: s, start: "top 80%", onEnter: play, onEnterBack: play });
    return () => { fade.kill(); st.kill(); a?.revert(); b?.revert(); gsap.set(s, { clearProps: "opacity" }); };
  }, []);

  // live counter wobble (sample)
  useEffect(() => {
    if (reducedMotion()) return;
    let id = 0;
    const go = () => { id = window.setTimeout(() => { setCount((c) => Math.max(1, c + (Math.random() < 0.8 ? 1 : -1))); go(); }, 3000 + 2000 * Math.random()); };
    go();
    return () => clearTimeout(id);
  }, []);

  // keywords surface one by one around the prompt and swap out every few seconds
  useEffect(() => {
    if (!live || answer) return;
    let uid = 0, k = 0;
    const timers: number[] = [];
    const add = () => {
      setShown((cur) => {
        const SPOTS = matchMedia("(max-width: 767px)").matches ? SPOTS_NARROW : SPOTS_WIDE;
        const free = SPOTS.map((_, i) => i).filter((i) => !cur.some((c) => c.spot === i && c.on));
        if (!free.length) return cur;
        const spot = free[(Math.random() * free.length) | 0];
        const kw = AUDIT.keywords[k++ % AUDIT.keywords.length];
        const id = ++uid;
        timers.push(window.setTimeout(() => setShown((c) => c.map((x) => (x.id === id ? { ...x, on: false } : x))), 6200));
        timers.push(window.setTimeout(() => setShown((c) => c.filter((x) => x.id !== id)), 6900));
        return [...cur.filter((c) => c.on || c.id > id - 8), { kw, spot, at: SPOTS[spot], id, on: true }];
      });
    };
    [0, 700, 1500, 2400].forEach((t) => timers.push(window.setTimeout(add, t)));
    const loop = window.setInterval(add, 1700);
    return () => { timers.forEach(clearTimeout); clearInterval(loop); };
  }, [live, answer]);

  const pick = (text: string, kind?: string) => {
    const lower = text.toLowerCase();
    const guess = kind ?? (/wifi|network|signal|internet/.test(lower) ? "network" : /password|admin|backup|hack|virus|login/.test(lower) ? "security" : /mail|spam/.test(lower) ? "mail" : /drive|file|folder/.test(lower) ? "files" : /laptop|printer|slow|server|computer/.test(lower) ? "kit" : "other");
    setAnswer({ text, kind: guess });
    setShown([]);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); if (value.trim()) pick(value.trim()); };

  return (
    <section ref={sec} className="nw-audit" id="check-up">
      <div className="nw-audit__stage">
        <span className="nw-label">[ <Scramble text={AUDIT.label} /> ]</span>
        <h2 className="nw-audit__title nw-h-xl2">{AUDIT.title}</h2>
        <p className="nw-audit__sub">{AUDIT.sub[0]}<br />{AUDIT.sub[1]}</p>
        <p className="nw-audit__count"><span className="nw-live"><i />{AUDIT.live}</span><b>{count}</b> · {AUDIT.counterLabel}</p>
        <div className="nw-audit__field">
          {!answer && shown.map((s) => (
            <button key={s.id} type="button" data-keyword className={`nw-kw${s.on ? " is-on" : ""}`} style={{ left: `${s.at[0]}%`, top: `${s.at[1]}%` }} onClick={() => pick(s.kw.text, s.kw.kind)}>
              <span><Scramble text={s.kw.text} cycles={10} cycleMs={45} stagger={22} play={1} /><em>{s.kw.count} ↗</em></span>
            </button>
          ))}
          {!answer ? (
            <form className="nw-prompt" onSubmit={submit} data-cursor-hover>
              <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={ph} aria-label="Describe what is slowing your office down" spellCheck={false} autoComplete="off" />
              <button type="submit" disabled={!value.trim()} aria-label="Map the fix">→</button>
            </form>
          ) : (
            <div className="nw-answer" role="status">
              <p className="nw-answer__q">“{answer.text}”</p>
              <p className="nw-answer__h">Here is how Nodewell would start <small>(sample answer)</small></p>
              <ol>{(AUDIT.fixes[answer.kind] ?? AUDIT.fixes.other).map((f, i) => <li key={f}><b>0{i + 1}</b>{f}</li>)}</ol>
              <button type="button" className="nw-answer__back" onClick={() => { setAnswer(null); setValue(""); }}>← try another</button>
            </div>
          )}
        </div>
      </div>
      <Curve text={AUDIT.marquee} />
    </section>
  );
}
