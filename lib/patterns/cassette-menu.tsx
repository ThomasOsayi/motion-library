"use client";

// cassette-menu: a full-screen menu where the links are cassette tapes thrown out of a walkman, after
// decathlonyestalgia.com. Opening: the panel wipes up (clip-path inset 100% -> 0 via a CSS transition, .8s
// power2.inOut), a half sun with stripes rises (.8s power2.out from .2s), the walkman jumps up from below the fold
// (.6s elastic.out(.1,.8) to near mid screen at -15deg) and drops back (.8s power2.inOut); from .9s every tape
// appears at the screen centre at walkman size and -15deg, hops 80% up (.6s elastic.out(.6,.7)) and flies to its
// slot (1s power2.inOut, overlapping .3s); stickers pop in from 2s (1.2s power2.out). Hovering a tape lifts it 20% and
// tilts it (odd -5deg, even 5deg), turns its reels and changes the panel colour and the sun. Closing: tapes fly back
// to the walkman line and drop below the fold (.8s), the chosen tape stays on top, the others fade, the walkman
// bumps and sinks (.1 + .1 + .5s) and the panel wipes down after .4s. Escape closes. Phones: tapes fly straight to a
// stacked column. Colours and labels come from `items`.

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export type CassetteItem = { label: string; href: string; bg: string; sun: readonly [string, string] | readonly string[]; body: string; art: string };

type Props = {
  items: readonly CassetteItem[];
  open: boolean;
  onClose: (href?: string) => void;
  reduced?: boolean;
  mobile?: boolean;
  /** extra decoration (stickers) placed in the panel; elements with [data-cm-pop] pop in */
  children?: ReactNode;
};

function TapeArt({ art, body, id }: { art: string; body: string; id: string }) {
  // label window artwork per tape
  const scene: Record<string, ReactNode> = {
    palms: (
      <g>
        <rect x="20" y="66" width="200" height="54" fill="#d7dd44" />
        <circle cx="160" cy="84" r="22" fill="#f09341" />
        {[30, 190].map((x, k) => (
          <g key={k} transform={`translate(${x} 120)`}>
            <path d="M0 0 C2 -20 4 -32 10 -46" stroke="#000" strokeWidth="5" fill="none" />
            <path d="M10 -46 C-6 -54 -18 -48 -22 -40 C-10 -46 0 -44 10 -46 C2 -60 14 -66 26 -64 C16 -58 12 -52 10 -46 C24 -56 36 -50 40 -40 C28 -46 18 -46 10 -46 Z" fill="#00966e" stroke="#000" strokeWidth="2" />
          </g>
        ))}
      </g>
    ),
    confetti: (
      <g>
        <rect x="20" y="66" width="200" height="54" fill={`url(#${id}c)`} />
      </g>
    ),
    bolts: (
      <g>
        <rect x="20" y="66" width="200" height="54" fill="#fff" />
        {[[34, 70], [120, 74], [176, 68]].map(([x, y], k) => (
          <path key={k} transform={`translate(${x} ${y}) scale(.5)`} d="M20 0 L60 22 L40 30 L78 58 L4 30 L26 24 L0 6 Z" fill="#d7dd44" stroke="#000" strokeWidth="3" />
        ))}
      </g>
    ),
    shards: (
      <g>
        <rect x="20" y="66" width="200" height="54" fill="#b9b9b9" />
        <path d="M20 70 L70 120 L20 120 Z M200 66 L220 66 L220 110 Z M110 120 L150 90 L160 120 Z" fill="#f2718f" stroke="#000" strokeWidth="2" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 240 150" className="cm-tape-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}c`} x1="0" x2="1">
          <stop offset="0" stopColor="#2b7a8c" />
          <stop offset="1" stopColor="#6d4fae" />
        </linearGradient>
      </defs>
      <path d="M4 22 Q4 12 14 12 H226 Q236 12 236 22 V146 H4 Z" fill={body} stroke="#000" strokeWidth="3" />
      <path d="M40 4 H200 L208 12 H32 Z" fill={body} stroke="#000" strokeWidth="3" />
      <path d="M40 4 L48 22 H192 L200 4" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="2" />
      {[16, 64, 112, 160, 208, 224].map((x, k) => <circle key={k} cx={x} cy={k % 2 ? 20 : 18} r="3" fill="#555" stroke="#000" />)}
      <rect x="18" y="30" width="204" height="94" rx="6" fill="#000" />
      <g className="cm-tape-scene">{scene[art] || scene.palms}</g>
      <rect x="20" y="66" width="200" height="54" fill={art === "confetti" ? "none" : "none"} />
      {art === "confetti" && [...Array(22)].map((_, k) => (
        <path key={k} d={`M${26 + ((k * 37) % 188)} ${72 + ((k * 23) % 42)} l${k % 2 ? 9 : -7} ${k % 3 ? 4 : -5}`} stroke="#000" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      <rect x="64" y="76" width="112" height="34" rx="17" fill="#111" stroke="#000" />
      {[86, 154].map((cx) => (
        <g key={cx} className="cm-ring" style={{ transformOrigin: `${cx}px 93px` }}>
          <circle cx={cx} cy="93" r="14" fill="#ddd" stroke="#000" strokeWidth="2" />
          <circle cx={cx} cy="93" r="6" fill="#111" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <rect key={a} x={cx - 1.5} y="79" width="3" height="6" fill="#111" transform={`rotate(${a} ${cx} 93)`} />
          ))}
        </g>
      ))}
      <rect x="104" y="84" width="32" height="18" fill="#ddd" stroke="#000" />
      {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={107 + k * 5} y="87" width="2" height="12" fill="#111" />)}
      <circle cx="16" cy="134" r="3" fill="#555" />
      <circle cx="224" cy="134" r="3" fill="#555" />
    </svg>
  );
}

function Walkman() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true">
      <rect x="54" y="2" width="56" height="20" rx="4" fill="#1b1c1e" />
      <rect x="250" y="4" width="70" height="18" rx="4" fill="#1b1c1e" />
      <rect x="196" y="2" width="30" height="20" rx="4" fill="#1b1c1e" />
      <rect x="2" y="14" width="396" height="290" rx="14" fill="#1b1c1e" />
      <path d="M2 44 H398 V120 H2 Z" fill="#7ca8d2" />
      <path d="M46 132 L80 92 H398 V172 H40 Z" fill="#eaa0cd" stroke="#1b1c1e" strokeWidth="10" />
      <path d="M96 184 L130 144 H398 V230 H90 Z" fill="#f09341" stroke="#1b1c1e" strokeWidth="10" />
      <path d="M146 240 L180 200 H398 V290 H140 Z" fill="#d7dd44" stroke="#1b1c1e" strokeWidth="10" />
    </svg>
  );
}

function Sun({ a, b }: { a: string; b: string }) {
  const id = `cms${a.replace("#", "")}${b.replace("#", "")}`;
  return (
    <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <path d="M80 600 A420 420 0 0 1 920 600 Z" fill={`url(#${id})`} />
    </svg>
  );
}

export function CassetteMenu({ items, open, onClose, reduced = false, mobile = false, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const walk = useRef<HTMLDivElement>(null);
  const tapes = useRef<(HTMLLIElement | null)[]>([]);
  const first = useRef(true);
  const chosen = useRef<number>(-1);

  // place the walkman below the fold on mount
  useEffect(() => {
    const w = walk.current!;
    gsap.set(w, { y: w.offsetHeight * (mobile ? 1.5 : 1) });
  }, [mobile]);

  useEffect(() => {
    const el = root.current!;
    const w = walk.current!;
    const ts = tapes.current.filter(Boolean) as HTMLLIElement[];
    const pops = Array.from(el.querySelectorAll<HTMLElement>("[data-cm-pop]"));
    const d = (v: number) => (reduced ? 0 : v);
    if (first.current) { first.current = false; if (!open) return; }
    const wh = innerHeight;
    if (open) {
      el.style.setProperty("--cm-bg", items[0].bg);
      el.querySelectorAll(".cm-sun").forEach((s, k) => s.classList.toggle("is-on", k === 0));
      gsap.killTweensOf([w, ...ts, ...pops]);
      gsap.set(w, { y: w.offsetHeight * (mobile ? 1.5 : 1), rotation: 0 });
      gsap.timeline({ delay: d(0.5) })
        .to(w, { y: -wh / 2 + w.offsetHeight * 0.35, rotation: -15, duration: d(0.6), ease: "elastic.out(0.1,0.8)" })
        .to(w, { y: 0, rotation: 0, duration: d(0.8), ease: "power2.inOut" });
      const cx = innerWidth / 2, cy = wh / 2;
      ts.forEach((t) => {
        gsap.set(t, { clearProps: "all" });
        const r = t.getBoundingClientRect();
        const ox = cx - (r.left + r.width / 2) - (mobile ? 0 : 10);
        const oy = mobile ? cy - (r.top + r.height / 2) + 45 : cy - (r.top + r.height / 2);
        const sc = 0.8 * (w.offsetWidth / r.width);
        t.dataset.ox = String(ox); t.dataset.sc = String(sc); t.dataset.h = String(r.height);
        gsap.set(t, { x: ox, y: oy, scale: sc, rotate: -15, opacity: 0 });
        const tl = gsap.timeline({ delay: d(0.9) }).to(t, { opacity: 1, duration: d(0.05) });
        if (mobile) tl.to(t, { x: 0, y: 0, rotate: 0, scale: 1, duration: d(1), ease: "power2.inOut", clearProps: "transform" }, "+=0.2");
        else tl.to(t, { y: "-80%", rotate: 0, duration: d(0.6), ease: "elastic.out(0.6,0.7)" })
          .to(t, { x: 0, y: 0, scale: 1, duration: d(1), ease: "power2.inOut", clearProps: "transform" }, "-=0.3");
      });
      gsap.set(pops, { scale: 0 });
      pops.forEach((p) => gsap.to(p, { scale: 1, duration: d(1.2), ease: "power2.out", delay: d(2 + Math.random() * 0.5) }));
      const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
      addEventListener("keydown", key);
      return () => removeEventListener("keydown", key);
    } else {
      ts.forEach((t, i) => {
        if (chosen.current >= 0) t.classList.add(i === chosen.current ? "is-active" : "is-useless");
        const h = parseFloat(t.dataset.h || "150");
        const tl = gsap.timeline();
        if (!mobile) tl.to(t, { x: parseFloat(t.dataset.ox || "0"), scale: parseFloat(t.dataset.sc || "1"), duration: d(0.8), ease: "power1.inOut" });
        tl.to(t, { y: wh / 2 + h + (mobile ? h : 0), duration: d(mobile ? 1 : 0.8), ease: "power2.inOut", delay: mobile ? 0 : -0.4, onComplete: () => {
          gsap.delayedCall(0.4, () => { t.classList.remove("is-active", "is-useless"); gsap.set(t, { clearProps: "all" }); });
        } });
      });
      chosen.current = -1;
      gsap.timeline({ delay: d(mobile ? 0.5 : 0.8) })
        .to(w, { y: 20, rotation: 2, duration: d(0.1), ease: "power1.inOut" })
        .to(w, { y: 0, rotation: 0, duration: d(0.1), ease: "power1.inOut" })
        .to(w, { y: w.offsetHeight * (mobile ? 1.5 : 1), rotation: 15, duration: d(0.5), ease: "power1.in" });
      gsap.killTweensOf(pops);
      gsap.to(pops, { scale: 0, duration: d(0.3), ease: "power2.in" });
    }
  }, [open, items, mobile, reduced, onClose]);

  const hover = (i: number) => {
    const el = root.current!;
    el.style.setProperty("--cm-bg", items[i].bg);
    el.querySelectorAll(".cm-sun").forEach((s, k) => s.classList.toggle("is-on", k === i));
  };

  return (
    <div ref={root} className={`cm ${open ? "is-open" : ""} ${reduced ? "is-reduced" : ""}`} aria-hidden={!open} role="dialog" aria-label="Menu">
      <div className="cm-inner">
        <ul className="cm-list">
          {items.map((it, i) => (
            <li key={it.label} className="cm-tape" ref={(n) => { tapes.current[i] = n; }}>
              <a href={it.href} tabIndex={open ? 0 : -1} onMouseEnter={() => hover(i)} onFocus={() => hover(i)}
                onClick={(e) => { e.preventDefault(); chosen.current = i; onClose(it.href); }}>
                <span className="cm-tape-in">
                  <TapeArt art={it.art} body={it.body} id={`cmt${i}`} />
                  <span className="cm-tape-name">{it.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="cm-suns">
          {items.map((it, i) => <div key={i} className={`cm-sun ${i === 0 ? "is-on" : ""}`}><Sun a={it.sun[0]} b={it.sun[1]} /></div>)}
          <div className="cm-stripes" />
        </div>
        <div className="cm-deco">{children}</div>
      </div>
      <div className="cm-walk-wrap"><div className="cm-walk" ref={walk}><Walkman /></div></div>
    </div>
  );
}

export const cassetteMenuCss = `
.cm { position: fixed; inset: 0; z-index: 90; pointer-events: none; visibility: hidden; --cm-bg: #6eb5a2; transition: visibility 0s 1.4s; }
.cm.is-open { pointer-events: auto; visibility: visible; transition-delay: 0s; }
.cm-inner { position: absolute; inset: 0; display: grid; place-items: center; clip-path: inset(100% 0 0 0); transition: clip-path .8s cubic-bezier(.55,.085,.68,.53) .4s; }
.cm.is-open .cm-inner { clip-path: inset(0 0 0 0); transition-delay: 0s; transition-timing-function: cubic-bezier(.645,.045,.355,1); }
.cm-inner::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--cm-bg); transition: background-color .3s cubic-bezier(.215,.61,.355,1); }
.cm .cm-list { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 16px; width: 100%; padding: 0 120px; margin: 0; list-style: none; }
.cm-tape { position: relative; transition: opacity .3s cubic-bezier(.215,.61,.355,1); }
.cm-tape:nth-child(1) { z-index: 10; } .cm-tape:nth-child(2) { z-index: 9; } .cm-tape:nth-child(3) { z-index: 8; } .cm-tape:nth-child(4) { z-index: 7; }
.cm-tape.is-active { z-index: 12 !important; } .cm-tape.is-useless { opacity: 0; }
.cm-tape a { display: block; color: inherit; text-decoration: none; outline: none; }
.cm-tape-in { position: relative; display: block; transition: transform .5s cubic-bezier(.215,.61,.355,1); }
.cm-tape:nth-child(odd) a:hover .cm-tape-in, .cm-tape:nth-child(odd) a:focus-visible .cm-tape-in { transform: translate3d(0,-20%,0) rotate(-5deg); }
.cm-tape:nth-child(even) a:hover .cm-tape-in, .cm-tape:nth-child(even) a:focus-visible .cm-tape-in { transform: translate3d(0,-20%,0) rotate(5deg); }
.cm-tape-svg { display: block; width: 100%; max-height: 20svh; margin-inline: auto; }
.cm-tape-name { position: absolute; top: 24%; left: 0; right: 0; z-index: 2; color: #fff; text-transform: uppercase; text-align: center; font-weight: 1000; font-variation-settings: "wdth" 151, "opsz" 127; font-size: max(.95vw, 10px); line-height: 1; white-space: nowrap; }
.cm-ring { animation: cm-ring 2s linear infinite; animation-play-state: paused; transform-box: view-box; }
.cm-tape a:hover .cm-ring { animation-play-state: running; }
@keyframes cm-ring { to { transform: rotate(360deg); } }
.cm-suns { position: absolute; top: 25svh; left: 0; right: 0; min-height: 75svh; z-index: -1; transform: translate3d(0,100%,0); opacity: 0; transition: opacity .3s cubic-bezier(.55,.055,.675,.19) 1.3s, transform 1s cubic-bezier(.55,.055,.675,.19) .4s; }
.cm.is-open .cm-suns { transform: none; opacity: 1; transition-delay: .2s; transition-duration: .3s, .8s; transition-timing-function: cubic-bezier(.215,.61,.355,1); }
.cm-sun { position: absolute; inset: 0; opacity: 0; transition: opacity .8s cubic-bezier(.215,.61,.355,1); }
.cm-sun.is-on { opacity: 1; z-index: 2; }
.cm-sun svg { width: 100%; height: 100%; display: block; }
.cm-stripes { position: absolute; left: 0; right: 0; bottom: 0; height: 17svh; z-index: 3;
  background: linear-gradient(var(--cm-bg) 0 6%, transparent 6% 16%, var(--cm-bg) 16% 26%, transparent 26% 40%, var(--cm-bg) 40% 56%, transparent 56% 70%, var(--cm-bg) 70%); transition: background .3s; }
.cm-deco { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
.cm-walk-wrap { position: absolute; bottom: 0; left: 50%; width: 30%; transform: translate3d(-50%,30%,0); z-index: 3; pointer-events: none; }
.cm-walk svg { display: block; width: 100%; }
.cm.is-reduced, .cm.is-reduced * { transition-duration: 0s !important; transition-delay: 0s !important; }
@media (max-width: 1023px) {
  .cm .cm-list { grid-template-columns: 1fr; padding: 0 64px; }
  .cm-tape:not(:first-child) .cm-tape-in { margin-top: -4svh; }
  .cm-tape-name { font-size: 3vw; top: 23%; }
  .cm-walk-wrap { width: 72%; transform: translate3d(-50%,35%,0); }
}
`;
