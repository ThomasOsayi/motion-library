/* Pattern: ticket-tab (see PATTERNS.md). No deps beyond React.
   A ticket-stub shaped button: a flat rectangle with a round notch punched out of the middle of each short
   side and a dashed perforation line just inside each notch. The notches are real holes (CSS mask with two
   radial gradients), so whatever sits behind (photo, colour panel, header) shows through them; no clip-path,
   no SVG, scales with its box. Works as a link or a button.

   <TicketTab href="#" bg="#d7a900" color="#fff" notch={12} perf={28}>Book Tickets</TicketTab>
   <TicketTab as="button" bg="#fff" color="#83afb4" dash="#c9d7da" onClick={...}>Book here</TicketTab>

   Hover: the label fades to `hoverColor` (0.3s) and, with `lift`, the stub rises 2px. */

import type { CSSProperties, MouseEventHandler, ReactNode } from "react";

export type TicketTabProps = {
  children: ReactNode;
  href?: string;
  as?: "a" | "button";
  bg: string;
  color: string;
  hoverColor?: string;
  dash?: string;               // perforation colour (defaults to the label colour at 70%)
  notch?: number;              // notch radius in px
  perf?: number;               // distance of each perforation line from its short edge, px
  dashGap?: number;            // vertical inset of the perforation lines, px
  lift?: boolean;
  className?: string;
  style?: CSSProperties;
  target?: string;
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLElement>;
};

export function ticketMask(notch: number) {
  const n = `${notch}px`, m = `${notch + 0.6}px`;
  return (
    `radial-gradient(circle at 0 50%, transparent ${n}, #000 ${m}) left / 50.5% 100% no-repeat, ` +
    `radial-gradient(circle at 100% 50%, transparent ${n}, #000 ${m}) right / 50.5% 100% no-repeat`
  );
}

export default function TicketTab({
  children, href = "#", as = "a", bg, color, hoverColor, dash, notch = 12, perf = 30, dashGap = 6,
  lift = false, className = "", style, target, ariaLabel, onClick,
}: TicketTabProps) {
  const mask = ticketMask(notch);
  const vars = {
    "--tt-bg": bg, "--tt-col": color, "--tt-hover": hoverColor ?? color, "--tt-dash": dash ?? color,
    "--tt-perf": `${perf}px`, "--tt-gap": `${dashGap}px`, "--tt-notch": `${notch}px`,
    WebkitMask: mask, mask,
    ...style,
  } as CSSProperties;
  const inner = (
    <>
      <i aria-hidden className="tt-perf tt-perf-l" />
      <span className="tt-label">{children}</span>
      <i aria-hidden className="tt-perf tt-perf-r" />
      {/* React 19 hoists and dedupes styles that carry href + precedence */}
      <style href="ticket-tab" precedence="medium">{CSS}</style>
    </>
  );
  const cls = `ticket-tab${lift ? " ticket-tab-lift" : ""} ${className}`.trim();
  if (as === "button") return <button type="button" className={cls} style={vars} aria-label={ariaLabel} onClick={onClick}>{inner}</button>;
  return <a href={href} className={cls} style={vars} target={target} aria-label={ariaLabel} onClick={onClick}>{inner}</a>;
}

const CSS = `
.ticket-tab.ticket-tab{position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;
  padding:0 calc(var(--tt-perf) + 14px);background:var(--tt-bg);color:var(--tt-col);text-decoration:none;border:0;
  font:inherit;cursor:pointer;transition:color .3s,transform .3s cubic-bezier(.34,1.56,.64,1)}
.ticket-tab.ticket-tab:hover,.ticket-tab.ticket-tab:focus-visible{color:var(--tt-hover)}
.ticket-tab-lift:hover{transform:translateY(-2px)}
.ticket-tab .tt-label{position:relative;white-space:nowrap}
.ticket-tab .tt-perf{position:absolute;top:var(--tt-gap);bottom:var(--tt-gap);width:0;border-left:2px dashed var(--tt-dash);opacity:.85}
.ticket-tab .tt-perf-l{left:var(--tt-perf)}
.ticket-tab .tt-perf-r{right:var(--tt-perf)}
`;
