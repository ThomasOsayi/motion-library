"use client";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { GLOSSARY, NOTE_FALLBACK } from "./content";
import type { Swarm } from "./agents";

/* Select-to-explain notes: select text, press Explain, and a draggable note writes itself in.
   The answers are canned (glossary), so the replica stays offline. */

type Note = { id: number; quote: string; text: string; x: number; y: number; shown: number; collapsed: boolean; copied: boolean };
type Chip = { x: number; y: number; quote: string } | null;

export type NotesHandle = { demo: (chars: HTMLElement[]) => void };

const explain = (q: string) => GLOSSARY.find((g) => g.match.test(q))?.text ?? NOTE_FALLBACK(q);
const FACE = "[◕‿◕]✎";

const Notes = forwardRef<NotesHandle, { swarm: React.RefObject<Swarm | null>; root: React.RefObject<HTMLDivElement | null> }>(
  function Notes({ swarm, root }, ref) {
    const [notes, setNotes] = useState<Note[]>([]);
    const [chip, setChip] = useState<Chip>(null);
    const [pressed, setPressed] = useState(false);
    const count = useRef(0);
    const demoDone = useRef(false);

    const rootXY = useCallback(() => {
      const r = root.current?.getBoundingClientRect();
      return { ox: r?.left ?? 0, oy: r?.top ?? 0 };
    }, [root]);

    const create = useCallback((quote: string, x: number, y: number) => {
      const id = ++count.current;
      const w = Math.min(360, Math.max(240, innerWidth * 0.23));
      const nx = Math.max(10, Math.min(x, innerWidth - w - 10));
      setNotes((n) => [...n, { id, quote, text: explain(quote), x: nx, y, shown: 0, collapsed: false, copied: false }]);
    }, []);

    // stream note text in
    useEffect(() => {
      if (!notes.some((n) => n.shown < n.text.length)) return;
      const t = setInterval(() => {
        setNotes((list) => list.map((n) => (n.shown < n.text.length ? { ...n, shown: Math.min(n.text.length, n.shown + 3) } : n)));
      }, 24);
      return () => clearInterval(t);
    }, [notes]);

    // visitor selections
    useEffect(() => {
      const onUp = (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest(".note, .explain")) return;
        setTimeout(() => {
          const sel = getSelection();
          const q = sel?.toString().trim().replace(/\s+/g, " ") ?? "";
          if (!sel || sel.isCollapsed || q.length < 2 || q.length > 140) return setChip(null);
          const r = sel.getRangeAt(0).getBoundingClientRect();
          const { ox, oy } = rootXY();
          setChip({ x: r.right - ox - 40, y: r.bottom - oy + 6, quote: q });
        }, 10);
      };
      addEventListener("pointerup", onUp);
      return () => removeEventListener("pointerup", onUp);
    }, [rootXY]);

    const press = (c: NonNullable<Chip>) => {
      setChip(null);
      getSelection()?.removeAllRanges();
      create(c.quote, Math.max(10, c.x - 260), c.y + 26);
    };

    useImperativeHandle(ref, () => ({
      demo(chars: HTMLElement[]) {
        const s = swarm.current;
        if (demoDone.current || !s || !chars.length) return;
        demoDone.current = true;
        const { ox, oy } = rootXY();
        const first = chars[0].getBoundingClientRect();
        const a = s.scripted("magenta");
        a.x = first.left - ox - 220;
        a.y = first.top - oy + 160;
        a.tx = first.left - ox;
        a.ty = first.top - oy + first.height * 0.6;
        const hlApi = typeof CSS !== "undefined" && "highlights" in CSS;
        let k = 0;
        setTimeout(() => {
          const drag = setInterval(() => {
            k++;
            const c = chars[Math.min(k, chars.length) - 1];
            const r = c.getBoundingClientRect();
            const o = rootXY();
            a.tx = r.right - o.ox;
            a.ty = r.top - o.oy + r.height * 0.6;
            if (hlApi) {
              const range = new Range();
              range.setStartBefore(chars[0]);
              range.setEndAfter(c);
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (CSS as any).highlights.set("mg-demo", new (window as any).Highlight(range));
            } else c.classList.add("sel");
            if (k >= chars.length) {
              clearInterval(drag);
              const last = chars[chars.length - 1].getBoundingClientRect();
              const text = phrase(chars);
              const cx = last.right - o.ox - 40;
              const cy = last.bottom - o.oy + 6;
              setTimeout(() => {
                setChip({ x: cx, y: cy, quote: text });
                a.tx = cx + 30;
                a.ty = cy + 10;
                setTimeout(() => {
                  setPressed(true);
                  setTimeout(() => {
                    setPressed(false);
                    setChip(null);
                    create(text, 10, cy + 20);
                    s.dismiss(a);
                  }, 220);
                }, 650);
              }, 250);
            }
          }, 45);
        }, 520);
      },
    }));

    const drag = (id: number) => (e: React.PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      el.setPointerCapture(e.pointerId);
      const sx = e.clientX, sy = e.clientY;
      const n0 = notes.find((n) => n.id === id);
      if (!n0) return;
      el.dataset.dragging = "";
      const mv = (ev: PointerEvent) =>
        setNotes((l) => l.map((n) => (n.id === id ? { ...n, x: n0.x + ev.clientX - sx, y: n0.y + ev.clientY - sy } : n)));
      const up = () => {
        delete el.dataset.dragging;
        el.removeEventListener("pointermove", mv);
        el.removeEventListener("pointerup", up);
      };
      el.addEventListener("pointermove", mv);
      el.addEventListener("pointerup", up);
    };

    return (
      <div className="notes" aria-label="Notes">
        {chip && (
          <button className={`explain ${pressed ? "pressed" : ""}`} style={{ left: chip.x, top: chip.y }} onClick={() => press(chip)}>
            Explain
          </button>
        )}
        {notes.map((n) => {
          const writing = n.shown < n.text.length;
          return (
            <aside key={n.id} className={`note ${n.collapsed ? "collapsed" : ""}`} style={{ left: n.x, top: n.y }}>
              <header>
                <button className="note-handle" onPointerDown={drag(n.id)} aria-label={`Note ${n.id}. Drag to move it.`}>
                  <span>NOTE {String(n.id).padStart(2, "0")} ·</span>
                  {n.collapsed ? null : <span className="note-q">&ldquo;{n.quote}&rdquo;</span>}
                </button>
                <button onClick={() => setNotes((l) => l.map((x) => (x.id === n.id ? { ...x, collapsed: !x.collapsed } : x)))} aria-label="Collapse note">
                  {n.collapsed ? "+" : "−"}
                </button>
                <button onClick={() => setNotes((l) => l.filter((x) => x.id !== n.id))} aria-label="Close note">
                  ×
                </button>
              </header>
              {!n.collapsed && (
                <>
                  <div className="note-body" data-lenis-prevent>
                    {n.shown < 8 ? (
                      <p className="note-writing">
                        <span>{FACE}</span> Writing
                      </p>
                    ) : (
                      <p>{n.text.slice(0, n.shown)}</p>
                    )}
                  </div>
                  <footer>
                    <span>Select any text to try it.</span>
                    <button
                      disabled={writing}
                      onClick={() => {
                        navigator.clipboard?.writeText(n.text).catch(() => {});
                        setNotes((l) => l.map((x) => (x.id === n.id ? { ...x, copied: true } : x)));
                        setTimeout(() => setNotes((l) => l.map((x) => (x.id === n.id ? { ...x, copied: false } : x))), 1400);
                      }}
                    >
                      {n.copied ? "Copied" : "Copy"}
                    </button>
                  </footer>
                </>
              )}
            </aside>
          );
        })}
      </div>
    );
  }
);

/** Rebuilds the selected words (with spaces) from a run of character spans. */
function phrase(chars: HTMLElement[]) {
  const r = new Range();
  r.setStartBefore(chars[0]);
  r.setEndAfter(chars[chars.length - 1]);
  return r.toString().replace(/\s+/g, " ").trim();
}

export default Notes;
