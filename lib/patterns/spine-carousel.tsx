"use client";
/* Pattern: spine-carousel (see PATTERNS.md). React + CSS, no other dependencies.
   A quote carousel built like a row of book spines: every item is a tall rounded pill (24px radius) showing a small
   star, its name written vertically (vertical-rl, rotated 180deg, uppercase, .14em tracking) and a dot; the active item
   grows to flex 10 against flex 1 (.7s cubic-bezier(.2,.8,.2,1)) and turns into a dark card with stars, a title, a tag,
   the quote and the name. Inactive spines alternate two fills. Click a spine or a dot (8px dots, the active one 28px
   wide, .4s) to open it; it autoplays every 6s, restarting the timer after a click, and pauses off screen and with
   reduced motion. On phones (<=640px) the spines become horizontal rows (64px tall, name reads across) and the open
   card 460px tall. Colours and height are CSS variables on .spc.

   <SpineCarousel items={[{ name, title, text, tag }]} footer={<a href="#">Read all</a>} />
   <style>{spineCarouselCss}</style> */

import { useEffect, useRef, useState, type ReactNode } from "react";

export type SpineItem = { name: string; title: string; text: string; tag?: string };

export function SpineCarousel({ items, initial = 1, interval = 6000, footer, stars = "★★★★★", className = "" }: {
  items: SpineItem[]; initial?: number; interval?: number; footer?: ReactNode; stars?: string; className?: string;
}) {
  const [active, setActive] = useState(initial);
  const [tick, setTick] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || interval <= 0) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (root.current) io.observe(root.current);
    const id = window.setInterval(() => { if (visible && !document.hidden) setActive((a) => (a + 1) % items.length); }, interval);
    return () => { clearInterval(id); io.disconnect(); };
  }, [interval, items.length, tick]);

  const select = (i: number) => { setActive(i); setTick((t) => t + 1); };

  return (
    <div className={`spc ${className}`} ref={root}>
      <div className="spc-row" data-spc-row>
        {items.map((r, i) => {
          const on = i === active;
          return (
            <div key={i} className={`spc-item${on ? " is-on" : ""}${i % 2 ? " is-b" : " is-a"}`} onClick={() => !on && select(i)}
              role={on ? undefined : "button"} tabIndex={on ? -1 : 0} aria-label={on ? undefined : `Show review by ${r.name}`}
              onKeyDown={(e) => { if (!on && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(i); } }}>
              {on ? (
                <div className="spc-card">
                  <div className="spc-top"><div className="spc-title">{stars} &nbsp;{r.title}</div>{r.tag && <div className="spc-tag">{r.tag}</div>}</div>
                  <p className="spc-text">&ldquo;{r.text}&rdquo;</p>
                  <div className="spc-name">{r.name}</div>
                </div>
              ) : (
                <div className="spc-spine" aria-hidden="true">
                  <div className="spc-star">★</div>
                  <div className="spc-vert">{r.name}</div>
                  <div className="spc-dot" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="spc-foot">
        <div className="spc-dots">
          {items.map((r, i) => <button key={i} type="button" className={i === active ? "is-on" : ""} aria-label={`Show review ${i + 1}`} aria-pressed={i === active} onClick={() => select(i)} />)}
        </div>
        {footer}
      </div>
    </div>
  );
}

export const spineCarouselCss = `.spc{--spc-h:clamp(380px,46vw,520px);--spc-a:rgba(0,0,0,.08);--spc-b:#fff;--spc-ink:#000;--spc-on:#000;--spc-on-ink:#fff;--spc-accent:#f7bc35;--spc-dot:rgba(0,0,0,.3)}
.spc-row{display:flex;gap:12px;align-items:stretch;height:var(--spc-h)}
.spc-item{position:relative;flex:1 1 0%;min-width:0;border-radius:24px;overflow:hidden;cursor:pointer;background:var(--spc-a);color:var(--spc-ink);transition:flex .7s cubic-bezier(.2,.8,.2,1),background .5s ease,color .5s ease}
.spc-item.is-b{background:var(--spc-b)}
.spc-item.is-on{flex:10 1 0%;background:var(--spc-on);color:var(--spc-on-ink);cursor:default}
.spc-item:focus-visible{outline:2px solid var(--spc-on);outline-offset:3px}
.spc-spine{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:22px 0}
.spc-star{font:600 12px/1 var(--spc-sans,inherit);color:var(--spc-accent);letter-spacing:.05em}
.spc-vert{writing-mode:vertical-rl;transform:rotate(180deg);font:500 14px/1 var(--spc-sans,inherit);letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;opacity:.8}
.spc-dot{width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.35}
.spc-card{position:absolute;inset:0;padding:clamp(24px,3vw,44px);display:flex;flex-direction:column;justify-content:space-between;gap:20px;min-width:min(560px,70vw);animation:spc-in .6s ease .15s both}
.spc-top{display:flex;justify-content:space-between;align-items:center;gap:16px}
.spc-title{font:400 18px/1.3 var(--spc-serif,serif);color:var(--spc-accent)}
.spc-tag{font:400 16px/1 var(--spc-serif,serif);color:rgba(255,255,255,.5);white-space:nowrap}
.spc-text{margin:0;font:400 clamp(20px,2.1vw,32px)/1.35 var(--spc-serif,serif);text-wrap:pretty;max-width:820px}
.spc-name{font:600 15px/1 var(--spc-sans,inherit);color:var(--spc-accent)}
.spc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:16px;flex-wrap:wrap}
.spc-dots{display:flex;gap:8px}
.spc-dots button{width:8px;height:8px;border-radius:999px;border:0;padding:0;background:var(--spc-dot);cursor:pointer;transition:width .4s ease,background .4s ease}
.spc-dots button.is-on{width:28px;background:var(--spc-on)}
@keyframes spc-in{from{opacity:0}to{opacity:1}}
@media (max-width:640px){.spc-row{height:auto;flex-direction:column}.spc-item{min-height:64px;flex:none!important}.spc-item.is-on{min-height:460px}.spc-card{min-width:0}
.spc-spine{flex-direction:row;padding:0 20px;gap:12px;justify-content:flex-start}.spc-vert{writing-mode:horizontal-tb;transform:none}
.spc-dots button{position:relative}.spc-dots button::after{content:"";position:absolute;inset:-12px -4px}}
@media (prefers-reduced-motion:reduce){.spc-item,.spc-dots button{transition:none}.spc-card{animation:none}}`;
