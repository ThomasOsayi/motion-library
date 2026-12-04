import type { WatchOpts } from "@/lib/patterns/watch-3d";
import { BRAND, CHAPTERS, COMMUNITY, EVENT, INTRO, NOTE, type Chapter } from "./content";

const METAL: Record<string, string> = { gold: "#d8b06a", rose: "#d99c82", steel: "#c9ccd1", black: "#26231f" };

/* wordmark: italic serif name with a small orbit, drawn as text so it stays crisp */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`or-logo ${className}`} aria-label={BRAND}>
      <svg viewBox="0 0 120 34" aria-hidden="true">
        <ellipse cx="60" cy="18" rx="56" ry="9" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".55" transform="rotate(-8 60 18)" />
        <circle cx="111" cy="10.5" r="2" fill="currentColor" />
        <text x="60" y="24" textAnchor="middle" fill="currentColor">Orrery</text>
      </svg>
    </span>
  );
}

export function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`or-line ${className}`}>
      {text.split(" ").map((w, i, a) => (
        <span className="or-word" key={i}>
          {[...w].map((c, j) => <span className="or-char" key={j}>{c}</span>)}
          {i < a.length - 1 ? <span className="or-char or-sp">{" "}</span> : null}
        </span>
      ))}
    </span>
  );
}

/* static fallback: an SVG watch whose hands Site.tsx turns once a second */
export function StaticWatch({ w }: { w: WatchOpts }) {
  const metal = METAL[w.metal ?? "gold"] ?? w.metal ?? "#d8b06a";
  return (
    <svg className="or-sw" viewBox="-120 -170 240 340" aria-hidden="true">
      <rect x="-48" y="-170" width="96" height="120" rx="10" fill={w.strap || "#3a2a1e"} />
      <rect x="-48" y="50" width="96" height="120" rx="10" fill={w.strap || "#3a2a1e"} />
      <circle r="104" fill={metal} />
      <circle r="96" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <rect x="104" y="-9" width="12" height="18" rx="3" fill={metal} />
      <circle r="90" fill={w.dial ?? "#f2ece1"} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="-2" y="-84" width="4" height={i % 3 ? 10 : 16} fill={w.ink ?? "#2a2520"} transform={`rotate(${i * 30})`} />
      ))}
      <text y="-36" textAnchor="middle" fontSize="11" letterSpacing="3" fill={w.ink ?? "#2a2520"} fontFamily="Georgia, serif">ORRERY</text>
      <g data-sw-h><rect x="-3.5" y="-46" width="7" height="54" rx="3" fill={w.hands ?? "#2b2a2a"} /></g>
      <g data-sw-m><rect x="-2.5" y="-72" width="5" height="82" rx="2.5" fill={w.hands ?? "#2b2a2a"} /></g>
      <g data-sw-s><rect x="-.8" y="-78" width="1.6" height="96" fill={w.seconds ?? "#a3743b"} /></g>
      <circle r="5" fill={w.hands ?? "#2b2a2a"} />
    </svg>
  );
}

export function Header() {
  return (
    <header className="or-head" data-head data-theme="light">
      <div className="or-head-in">
        <button className="or-hbtn or-sound is-muted" data-sound aria-pressed="false" aria-label="Sound on or off" data-cursor-label="Sound">Sound</button>
        <a className="or-hlogo" href="#top" data-home aria-label={`${BRAND}, back to the start`}><Logo /></a>
        <button className="or-close" data-close aria-label="Close" tabIndex={-1}>
          <span>Close</span>
          <i><svg viewBox="0 0 11 11" aria-hidden="true"><path d="M1 10.2L10.2 1M1 1l9.2 9.2" stroke="currentColor" fill="none" /></svg></i>
        </button>
      </div>
    </header>
  );
}

export function Intro() {
  return (
    <section className="or-intro" data-intro aria-label="Introduction">
      <div className="or-intro-logo" data-intro-logo>
        <Logo className="is-big" />
        <div className="or-presents" data-presents>{INTRO.presents}</div>
      </div>
      <h1 className="or-event" data-event>
        {EVENT.map((l) => <Chars key={l} text={l} />)}
      </h1>
      <p className="or-event-sub" data-event-sub>{INTRO.text}</p>
      <button className="or-scroll" data-next-intro aria-label="Next chapter">
        <span className="or-scroll-label" data-scroll-label>{INTRO.scroll}</span>
        <span className="or-scroll-btn" data-scroll-btn>
          <span className="or-scroll-ring">
            <svg viewBox="0 0 8 13" aria-hidden="true"><line x1="4" y1="0" x2="4" y2="12" stroke="currentColor" /><path fill="none" d="M7 9.05L4 12 1 9.05" stroke="currentColor" /></svg>
          </span>
        </span>
      </button>
      <div className="or-scroll-cta" data-scroll-cta aria-hidden="true">
        {[..."SCROLL"].map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{c}</span>)}
      </div>
      <p className="or-note-mini">{NOTE}</p>
    </section>
  );
}

export function ChapterTitles() {
  return (
    <div className="or-chapters">
      {CHAPTERS.map((c, i) => (
        <div className="or-ch" key={c.key} data-ch={i + 1} aria-hidden="true">
          <h2>{c.title.map((l) => <Chars key={l} text={l} />)}</h2>
          <button className="or-cta" data-discover={i + 1} tabIndex={-1} data-cursor-label="Open"><span>Discover</span></button>
        </div>
      ))}
    </div>
  );
}

export function Dots() {
  return (
    <>
      <nav className="or-dots is-hidden" data-dots aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <button key={c.key} data-dot={i + 1} aria-label={`${c.title.join(" ")}`}><i /></button>
        ))}
      </nav>
      <div className="or-np is-hidden" data-np>
        <button data-prev aria-label="Previous chapter"><svg viewBox="0 0 6 4" aria-hidden="true"><path fill="currentColor" d="m0 4 3-4 3 4H0Z" /></svg></button>
        <i />
        <button data-nextb aria-label="Next chapter"><svg viewBox="0 0 6 4" aria-hidden="true"><path fill="currentColor" d="M6 0 3 4 0 0h6Z" /></svg></button>
      </div>
    </>
  );
}

export function Single({ c, next }: { c: Chapter; next: Chapter }) {
  const s = c.single;
  return (
    <div className="sg-in" data-single-in>
      <div className="sg-hero" data-cursor="rotate" data-cursor-label="Drag" data-spin>
        <span className="sg-360">360°</span>
        <h2 className="sg-title" data-reveal>{s.title}</h2>
      </div>
      <figure className="sg-bleed"><img data-still="1" alt={`${c.title.join(" ")} watch, dial close-up (generated render)`} /></figure>
      <div className="sg-text">
        <p className="sg-lead" data-reveal>{s.intro}</p>
        <div className="sg-col" data-reveal>
          <h3>{s.hTitle}</h3>
          <p>{s.hText}</p>
        </div>
      </div>
      <div className="sg-scatter">
        <figure className="sg-sc a" data-speed="-.12"><img data-still="0" alt={`${c.title.join(" ")} watch on a coloured ground (generated render)`} /></figure>
        <figure className="sg-sc b" data-speed=".1"><img data-still="2" alt={`${c.title.join(" ")} watch seen from above (generated render)`} /></figure>
        <figure className="sg-sc c" data-speed="-.05"><img data-still="3" alt={`${c.title.join(" ")} watch in profile (generated render)`} /></figure>
      </div>
      <section className="sg-dark">
        <figure><img data-still="4" alt="" /></figure>
        <div className="sg-dark-t" data-reveal>
          <h3>{s.kTitle}</h3>
          <p>{s.kText}</p>
          <ul>{s.pieces.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </section>
      <section className="sg-comm">
        <h2 data-reveal>{COMMUNITY.title.map((l) => <span key={l}>{l}</span>)}</h2>
        <p data-reveal>{COMMUNITY.text}</p>
        <span className="sg-handle">{COMMUNITY.handle}</span>
        <div className="sg-grid">
          <figure><img data-still="1" alt="" /></figure>
          <figure><img data-still="0" alt="" /></figure>
          <figure><img data-still="2" alt="" /></figure>
          <figure><img data-still="3" alt="" /></figure>
        </div>
      </section>
      <footer className="sg-foot">
        <button className="or-cta is-dark" data-single-next><span>Next: {next.title.join(" ")}</span></button>
        <p>{NOTE}</p>
      </footer>
    </div>
  );
}
