/* Pattern: credential-table (see PATTERNS.md). No dependencies (IntersectionObserver + CSS transitions).
   A two-column ledger of credentials (label in small spaced caps, value in medium weight) whose hairline rules
   draw in from the left as each row enters, the cells fading in .15s behind their rule. Rows are staggered per
   section, not per page: row n waits min(n x 90ms, 450ms). Built after a valuer's "registration details" table.

   <CredentialTable rows={[["Registration", "Registered valuer 0000"], ...]} line="#e3e0d6" />
   const kill = ledgerReveal(sectionEl);   // reveals every [data-ledger-row] inside, also cards, list rows

   Any element with data-ledger-row gets the drawn rule and the child fade (cards in a grid too). Safety nets
   reveal rows near the fold after 1.2s and everything after 3s, and printing never loses a row.
   Reduced motion: rules and cells show at once. */

import type { CSSProperties } from "react";

export type CredentialRow = [label: string, value: string];
export type CredentialTableProps = {
  rows: CredentialRow[];
  line?: string;          // rule colour
  labelColor?: string;
  valueColor?: string;
  labelWidth?: string;    // first column width
  maxWidth?: string;
  stackBelow?: number;    // px: stack label over value under this width (via container query)
  className?: string;
};

export function CredentialTable({ rows, line = "#e3e0d6", labelColor = "#5f6977", valueColor = "#131a24", labelWidth = "minmax(0, 1fr)", maxWidth = "30rem", className }: CredentialTableProps) {
  const dl: CSSProperties = { maxWidth, borderTop: `1px solid ${line}`, margin: 0, containerType: "inline-size" };
  return (
    <dl className={`cred-table ${className ?? ""}`} style={dl}>
      <style>{`
        .cred-table > div { display: grid; grid-template-columns: ${labelWidth} minmax(0, 2fr); gap: 1.25rem; padding: 1.1rem 0; position: relative; }
        .cred-table dt { font-size: .82rem; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: ${labelColor}; line-height: 1.65; }
        .cred-table dd { margin: 0; font-weight: 500; color: ${valueColor}; line-height: 1.65; }
        @container (max-width: 26rem) { .cred-table > div { grid-template-columns: 1fr; gap: .3rem; } }
      `}</style>
      {rows.map(([k, v]) => (
        <div key={k} data-ledger-row="" data-ledger-line={line}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export type LedgerOpts = { selector?: string; step?: number; max?: number; ease?: string; line?: string; margin?: string };

export function ledgerReveal(root: HTMLElement, o: LedgerOpts = {}) {
  const ease = o.ease ?? "cubic-bezier(0.22, 1, 0.36, 1)";
  const rows = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-ledger-row]")];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rules: HTMLElement[] = [];
  const groups = new Map<Element, number>();
  rows.forEach((row) => {
    if (getComputedStyle(row).position === "static") row.style.position = "relative";
    const rule = document.createElement("span");
    rule.setAttribute("aria-hidden", "true");
    rule.dataset.ledgerRule = "1";
    Object.assign(rule.style, { position: "absolute", left: "0", right: "0", bottom: "-1px", height: "1px", background: row.dataset.ledgerLine || o.line || "#e3e0d6", transformOrigin: "left center", pointerEvents: "none" });
    row.appendChild(rule);
    rules.push(rule);
    const sec = row.closest("section") || document.body;
    const idx = groups.get(sec) ?? 0;
    groups.set(sec, idx + 1);
    const delay = Math.min(idx * (o.step ?? 90), o.max ?? 450);
    row.style.setProperty("--row-delay", `${delay}ms`);
    if (rm) return;
    rule.style.transform = "scaleX(0)";
    [...row.children].forEach((c) => { if (c !== rule) (c as HTMLElement).style.opacity = "0"; });
  });
  if (rm || !("IntersectionObserver" in window)) return () => rules.forEach((r) => r.remove());
  const show = (row: HTMLElement) => {
    if (row.dataset.ledgerIn) return;
    row.dataset.ledgerIn = "1";
    const d = row.style.getPropertyValue("--row-delay") || "0ms";
    [...row.children].forEach((c) => {
      const el = c as HTMLElement;
      if (el.dataset.ledgerRule) {
        el.style.transition = `transform .8s ${ease} ${d}`;
        el.style.transform = "none";
      } else {
        el.style.transition = `opacity .7s ${ease} calc(${d} + .15s)`;
        el.style.opacity = "1";
      }
    });
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target as HTMLElement); io.unobserve(e.target); } }), { rootMargin: o.margin ?? "0px 0px 12% 0px" });
  rows.forEach((r) => io.observe(r));
  const t1 = setTimeout(() => rows.forEach((r) => { if (r.getBoundingClientRect().top < innerHeight * 1.15) show(r); }), 1200);
  const t2 = setTimeout(() => rows.forEach(show), 3000);
  const pr = () => rows.forEach(show);
  addEventListener("beforeprint", pr);
  return () => { io.disconnect(); clearTimeout(t1); clearTimeout(t2); removeEventListener("beforeprint", pr); rules.forEach((r) => r.remove()); };
}
