/* "Agent build" engine: text blocks are split into character spans and written in by a swarm of
   labelled cursors. Highlight marks sweep in as the caret passes them. Pure DOM, no React state. */

export type AgentColor = "cream" | "magenta" | "green" | "lime" | "blush";
const COLORS: AgentColor[] = ["cream", "magenta", "green", "lime", "blush"];

type MarkRange = { el: HTMLElement; start: number; end: number; drawn: boolean };

export type Block = {
  el: HTMLElement;
  chars: HTMLElement[];
  idx: number;
  marks: MarkRange[];
  pill: boolean;
  started: boolean;
  done: boolean;
  onDone?: () => void;
};

export type Agent = {
  el: HTMLElement;
  x: number;
  y: number;
  tx: number;
  ty: number;
  ease: number;
  state: "in" | "write" | "out" | "wander" | "script";
  block?: Block;
  rate: number;
  acc: number;
  t: number; // seconds in current state
  life: number;
  scale: number;
  ghost: boolean;
};

/** Most cursors visible at once; extra blocks are written by invisible "ghost" writers. */
const MAX_LIVE = 12;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

const ARROW =
  '<svg viewBox="0 0 14 20" aria-hidden="true"><path d="M1 1 L1 16.5 L5 12.8 L8 19 L10.6 17.8 L7.7 11.7 L13 11.7 Z" stroke-linejoin="round"/></svg>';

export class Swarm {
  layer: HTMLElement;
  root: HTMLElement;
  agents: Agent[] = [];
  counter = 1;
  raf = 0;
  last = 0;
  reduce: boolean;

  constructor(root: HTMLElement, layer: HTMLElement) {
    this.root = root;
    this.layer = layer;
    this.reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.agents.forEach((a) => a.el.remove());
    this.agents = [];
  }

  /** Wraps every non-space character of a block in a span so it can be revealed one by one. */
  split(el: HTMLElement): Block {
    const chars: HTMLElement[] = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => ((n.parentElement?.closest("[data-nobuild]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)),
    });
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      const text = node.data;
      const frag = document.createDocumentFragment();
      let buf = "";
      for (const c of text) {
        if (c === " " || c === "\n" || c === "\t" || c === " ") {
          buf += c;
          continue;
        }
        if (buf) {
          frag.appendChild(document.createTextNode(buf));
          buf = "";
        }
        const s = document.createElement("span");
        s.className = "bc";
        s.textContent = c;
        frag.appendChild(s);
        chars.push(s);
      }
      if (buf) frag.appendChild(document.createTextNode(buf));
      node.replaceWith(frag);
    }
    const marks: MarkRange[] = [];
    el.querySelectorAll<HTMLElement>("mark").forEach((m) => {
      let start = -1, end = -1;
      chars.forEach((c, i) => {
        if (m.contains(c)) {
          if (start < 0) start = i;
          end = i;
        }
      });
      if (start >= 0) marks.push({ el: m, start, end, drawn: false });
    });
    el.classList.add("is-split");
    return { el, chars, idx: 0, marks, pill: el.dataset.build === "pill", started: false, done: false };
  }

  /** Instantly completes a block (reduced motion or failsafe). */
  finish(b: Block) {
    b.chars.forEach((c) => c.classList.add("on"));
    b.marks.forEach((m) => m.el.classList.add("drawn"));
    b.idx = b.chars.length;
    this.complete(b);
  }

  private complete(b: Block) {
    if (b.done) return;
    b.done = true;
    b.el.classList.add("is-built");
    b.el.style.removeProperty("--pw");
    b.onDone?.();
  }

  /** Cursors currently on their way in, writing or drifting (not leaving, not ghosts). */
  live() {
    return this.agents.filter((a) => a.state !== "out" && !a.ghost).length;
  }

  private makeAgent(color?: AgentColor, ghost = false): Agent {
    const el = document.createElement("div");
    const c = color ?? pick(COLORS);
    el.className = `agent a-${c}${ghost ? " ghost" : ""}`;
    el.innerHTML = ghost ? "" : `${ARROW}<span>AGENT ${String(this.counter++).padStart(2, "0")}</span>`;
    this.layer.appendChild(el);
    const scale = Math.random() < 0.18 ? rand(1.12, 1.3) : Math.random() < 0.15 ? rand(0.78, 0.9) : 1;
    return { el, x: 0, y: 0, tx: 0, ty: 0, ease: 0.2, state: "in", rate: 0, acc: 0, t: 0, life: 0, scale, ghost };
  }

  private origin(): { ox: number; oy: number } {
    const r = this.root.getBoundingClientRect();
    return { ox: r.left, oy: r.top };
  }

  private caret(b: Block): { x: number; y: number } | null {
    const i = Math.max(0, Math.min(b.chars.length - 1, b.idx - 1));
    const c = b.chars[i];
    if (!c) return null;
    const r = c.getBoundingClientRect();
    const { ox, oy } = this.origin();
    const x = b.idx === 0 ? r.left : r.right;
    return { x: x - ox, y: r.top - oy + r.height * 0.55 };
  }

  /** Sends one agent to write a block. */
  write(b: Block, delay = 0) {
    if (b.started) return;
    b.started = true;
    if (this.reduce || b.chars.length === 0) {
      this.finish(b);
      return;
    }
    if (b.pill) b.el.style.setProperty("--pw", "0px");
    setTimeout(() => {
      const a = this.makeAgent(undefined, this.live() >= MAX_LIVE);
      const target = this.caret(b);
      if (!target) return this.finish(b);
      const ang = rand(0, Math.PI * 2);
      const dist = rand(90, 260);
      a.x = target.x + Math.cos(ang) * dist;
      a.y = target.y + Math.sin(ang) * dist * 0.6;
      a.tx = target.x;
      a.ty = target.y;
      a.block = b;
      const len = b.chars.length;
      const pre = b.el.tagName === "PRE";
      // measured on the reference: headings land almost at once, paragraphs and tables inside ~0.7s
      // capped so any block, however long, is written within ~0.6s of its writer arriving
      const dur = (pre ? Math.min(0.5, Math.max(0.25, len / 2400)) : Math.min(0.6, Math.max(0.12, len / 520))) * rand(0.9, 1.05);
      a.rate = len / dur;
      a.state = "in";
      this.agents.push(a);
    }, delay);
  }

  /** Idle agents that drift through an area of the page (page-relative rect). */
  wander(area: { x: number; y: number; w: number; h: number }, n: number) {
    if (this.reduce) return;
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        if (this.live() >= MAX_LIVE / 2) return;
        const a = this.makeAgent();
        a.x = area.x + rand(0, area.w);
        a.y = area.y + rand(0, area.h);
        a.tx = a.x + rand(-160, 160);
        a.ty = a.y + rand(-120, 120);
        a.ease = 0.035;
        a.state = "wander";
        a.life = rand(0.5, 1.0);
        this.agents.push(a);
      }, i * rand(40, 140));
    }
  }

  /** An agent driven by external code (the notes demo). */
  scripted(color: AgentColor = "magenta"): Agent {
    const a = this.makeAgent(color);
    a.state = "script";
    a.ease = 0.12;
    this.agents.push(a);
    return a;
  }

  dismiss(a: Agent) {
    a.state = "out";
    a.t = 0;
    a.tx = a.x + rand(-140, 140);
    a.ty = a.y + rand(40, 120);
    a.ease = 0.06;
    a.el.classList.add("gone");
  }

  private loop(now: number) {
    const dt = Math.min(0.05, this.last ? (now - this.last) / 1000 : 0.016);
    this.last = now;
    for (let i = this.agents.length - 1; i >= 0; i--) {
      const a = this.agents[i];
      a.t += dt;
      if (a.state === "in" && a.block) {
        const c = this.caret(a.block);
        if (c) {
          a.tx = c.x;
          a.ty = c.y;
        }
        if (a.ghost || a.t > 0.2 || Math.hypot(a.tx - a.x, a.ty - a.y) < 14) {
          a.state = "write";
          a.t = 0;
          a.ease = 0.45;
        }
      } else if (a.state === "write" && a.block) {
        const b = a.block;
        a.acc += a.rate * dt;
        let n = Math.floor(a.acc);
        a.acc -= n;
        while (n-- > 0 && b.idx < b.chars.length) {
          b.chars[b.idx].classList.add("on");
          for (const m of b.marks) {
            if (!m.drawn && b.idx >= m.start) {
              m.drawn = true;
              m.el.style.setProperty("--hl-d", `${Math.max(0.12, (m.end - m.start + 1) / a.rate)}s`);
              m.el.classList.add("drawn");
            }
          }
          b.idx++;
        }
        const c = this.caret(b);
        if (c) {
          a.tx = c.x;
          a.ty = c.y;
          if (b.pill) {
            const r = b.el.getBoundingClientRect();
            const { ox } = this.origin();
            b.el.style.setProperty("--pw", `${Math.max(0, c.x + ox - r.left + 10)}px`);
          }
        }
        if (b.idx >= b.chars.length) {
          this.complete(b);
          this.dismiss(a);
        }
      } else if (a.state === "wander") {
        if (a.t > a.life) this.dismiss(a);
        else if (Math.random() < 0.02) {
          a.tx += rand(-180, 180);
          a.ty += rand(-120, 120);
        }
      } else if (a.state === "out") {
        if (a.t > 0.4) {
          a.el.remove();
          this.agents.splice(i, 1);
          continue;
        }
      }
      a.x += (a.tx - a.x) * a.ease;
      a.y += (a.ty - a.y) * a.ease;
      a.el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) scale(${a.scale})`;
      if (a.state !== "out" && !a.el.classList.contains("on")) a.el.classList.add("on");
    }
    this.raf = requestAnimationFrame(this.loop);
  }
}
