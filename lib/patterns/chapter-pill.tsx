/* Pattern: chapter-pill (see PATTERNS.md). React, no other dependencies.
   A floating bottom-centre context pill for long reports: a translucent outer capsule holding the chapter
   counter ("02 / 08", the current number rolls up when it changes), a white pill with an uppercase link
   ("Full report") and a round arrow button that turns from north-east to north on hover. It slides up from
   below once `show` is true and takes a light or dark tone for the section underneath.

   <ChapterPill current={chapter} total={8} label="Full report" href="/report.pdf" show={pastHero} tone={dark ? "dark" : "light"} /> */

import { useEffect, useRef, useState } from "react";

export const CHAPTER_PILL_CSS = `
.cpill{position:fixed;left:50%;bottom:var(--cp-bottom,27px);z-index:60;display:flex;align-items:center;gap:2px;padding:3px;border-radius:999px;
  transform:translate(-50%,calc(100% + var(--cp-bottom,27px) + 10px));transition:transform .8s cubic-bezier(.65,0,.35,1),background-color .5s;
  background:rgba(18,17,14,.07);font-family:var(--cp-font,inherit);font-size:14px;font-weight:500;line-height:1.4;color:#12110e}
.cpill.is-on{transform:translate(-50%,0)}
.cpill.is-dark{background:rgba(255,252,248,.38)}
.cpill-count{display:flex;align-items:center;white-space:nowrap;gap:.35em;padding:0 12px 0 13px;height:32px;color:#4b4b4b;font-size:13px;font-variant-numeric:tabular-nums}
.cpill.is-dark .cpill-count{color:#2a2826}
.cpill-count i{font-style:normal;opacity:.45}
.cpill-roll{position:relative;display:inline-block;overflow:hidden;height:1.2em;line-height:1.2em}
.cpill-roll span{display:block;animation:cpill-up .55s cubic-bezier(.34,1.3,.64,1) both}
@keyframes cpill-up{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}
.cpill-link{display:flex;align-items:center;gap:2px;color:inherit;text-decoration:none}
.cpill-label{display:flex;align-items:center;white-space:nowrap;height:32px;padding:0 16px;border-radius:999px;background:#fffcf8;text-transform:uppercase;letter-spacing:.02em;transition:background-color .3s}
.cpill-arrow{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fffcf8}
.cpill-arrow svg{width:13px;height:13px;transform:rotate(0);transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
.cpill-link:hover .cpill-arrow svg{transform:rotate(-45deg)}
.cpill-link:hover .cpill-label{background:#fff}
@media (prefers-reduced-motion: reduce){.cpill,.cpill-arrow svg{transition:none}.cpill-roll span{animation:none}}
`;

const pad = (n: number) => String(n).padStart(2, "0");

export function ChapterPill({ current, total, label = "Full report", href = "#", show = true, tone = "light", onClick }: {
  current: number; total: number; label?: string; href?: string; show?: boolean; tone?: "light" | "dark"; onClick?: () => void;
}) {
  const [k, setK] = useState(0);
  const last = useRef(current);
  useEffect(() => { if (last.current !== current) { last.current = current; setK((v) => v + 1); } }, [current]);
  return (
    <div className={`cpill${show ? " is-on" : ""}${tone === "dark" ? " is-dark" : ""}`}>
      <style>{CHAPTER_PILL_CSS}</style>
      <span className="cpill-count" aria-label={`Chapter ${current} of ${total}`}>
        <span className="cpill-roll"><span key={k}>{pad(current)}</span></span><i>/</i><span>{pad(total)}</span>
      </span>
      <a className="cpill-link" href={href} onClick={(e) => { if (onClick) { e.preventDefault(); onClick(); } }}>
        <span className="cpill-label">{label}</span>
        <span className="cpill-arrow" aria-hidden="true">
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11 11 3M4.5 3H11v6.5" /></svg>
        </span>
      </a>
    </div>
  );
}
