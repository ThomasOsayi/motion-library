/* Pattern: pixel-arrow-button (see PATTERNS.md). Needs gsap.
   Call-to-action made of a rounded text pill and a square colour box holding a 3 x 5 pixel chevron. On hover the
   pill's letters hop: they rise 20px out of their word masks (.2s power4.in, .01 stagger), jump to 20px below and
   rise back into place (.3s power4.out, .02 stagger); leaving plays it backwards. At the same time the chevron's
   five dark pixels flash to the box colour and back one after another (.08s each, .01s apart), like a cursor blink.
   Colours come from CSS (--pab-pill, --pab-ink, --pab-box, --pab-px). Reduced motion: pass animate=false.

   <PixelArrowButton label="See the recipes" href="#" className="my-btn" />
   const kill = pixelArrowButtons(root.querySelectorAll("[data-pab]"), { flash: "#b69aec", ink: "#2d1711" }); */

import gsap from "gsap";

export const ARROW_MAP = ["#..", ".#.", "..#", ".#.", "#.."];

export function PixelArrowButton({ label, href = "#", className = "", onClick, box = true }: { label: string; href?: string; className?: string; onClick?: React.MouseEventHandler; box?: boolean }) {
  return (
    <span className={`pab ${className}`} data-pab aria-label={label}>
      <a href={href} className="pab-pill" onClick={onClick}>
        <span className="pab-sr">{label}</span>
        {label.split(" ").map((w, i) => (
          <span key={i} className="pab-word" aria-hidden="true">
            {w.split("").map((ch, k) => <span key={k} className="pab-ch">{ch}</span>)}
          </span>
        ))}
      </a>
      {box && <a href={href} className="pab-box" aria-hidden="true" tabIndex={-1} onClick={onClick}>
        <span className="pab-grid">
          {ARROW_MAP.join("").split("").map((c, i) => <span key={i} className={c === "#" ? "pab-px" : undefined} />)}
        </span>
      </a>}
    </span>
  );
}

/** Base CSS for the button (scope it yourself if needed). */
export const pixelArrowCss = `
.pab { display: inline-flex; align-items: center; }
.pab-pill { display: inline-flex; gap: .28em; padding: 15px 25px; border-radius: 50px; font-size: 16px; line-height: 20px; font-weight: 500; background: var(--pab-pill, #e5e1dc); color: var(--pab-ink, #2d1711); white-space: nowrap; }
.pab-word { display: inline-flex; overflow: clip; position: relative; }
.pab-ch { display: inline-block; position: relative; }
.pab-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.pab-box { width: 50px; aspect-ratio: 1; display: flex; align-items: center; justify-content: center; background: var(--pab-box, #b69aec); }
.pab-grid { width: 15px; height: 25px; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(5, 1fr); }
.pab-grid span { display: block; width: 5px; aspect-ratio: 1; background: var(--pab-box, #b69aec); }
.pab-grid .pab-px { background: var(--pab-px, #2d1711); }
`;

export function pixelArrowButtons(btns: ArrayLike<HTMLElement>, o: { flash?: string; ink?: string; animate?: boolean } = {}) {
  if (o.animate === false) return () => {};
  const offs = Array.from(btns).map((b) => {
    const chars = b.querySelectorAll(".pab-ch");
    const tl = gsap.timeline({ paused: true });
    tl.to(chars, { y: -20, opacity: 1, stagger: 0.01, ease: "power4.in", duration: 0.2 })
      .set(chars, { y: 20, opacity: 0 })
      .to(chars, { y: 0, opacity: 1, stagger: 0.02, ease: "power4.out", duration: 0.3 });
    const cells = Array.from(b.querySelectorAll<HTMLElement>(".pab-grid span"));
    const enter = () => {
      tl.play();
      cells.forEach((c, i) => {
        if (!c.classList.contains("pab-px")) return;
        gsap.timeline()
          .to(c, { duration: 0.08, delay: 0.01 * i + 0.03, backgroundColor: o.flash ?? "#b69aec", ease: "power3.out" })
          .to(c, { duration: 0.08, delay: 0.01 * i + 0.06, backgroundColor: o.ink ?? "#2d1711", ease: "power3.out" });
      });
    };
    const leave = () => tl.reverse();
    b.addEventListener("mouseenter", enter);
    b.addEventListener("mouseleave", leave);
    return () => { b.removeEventListener("mouseenter", enter); b.removeEventListener("mouseleave", leave); tl.kill(); gsap.set([...chars, ...cells], { clearProps: "all" }); };
  });
  return () => offs.forEach((k) => k());
}
