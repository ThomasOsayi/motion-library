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
  left?: number; // chunks still being written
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
  sx?: number; // timed flights: start point and duration (swoop in, park, swoop out)
  sy?: number;
  dur?: number;
  from?: number; // chunk writers: char range [from, to] and own caret
  to?: number;
  pos?: number;
};

/** Most cursors visible at once; extra blocks are written by invisible "ghost" writers. */
const MAX_LIVE = 40; // the reference bursts to 10-43 cursors as a section enters, all gone within ~1.5s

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
    return { el, x: 0, y: 0, tx: 0, ty: 0, ease: 0.12, state: "in", rate: 0, acc: 0, t: 0, life: 0, scale, ghost };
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

  /** Splits a block's characters into short phrases (word boundaries), like the reference,
      where many cursors each type a few words in place rather than one cursor racing across lines. */
  private chunks(b: Block): [number, number][] {
    const out: [number, number][] = [];
    const n = b.chars.length;
    let start = 0;
    let target = Math.round(rand(14, 30));
    for (let i = 1; i <= n; i++) {
      const atWord = i === n || !(b.chars[i].previousSibling && b.chars[i].previousSibling!.nodeType === 1);
      if (i === n || (i - start >= target && atWord)) {
        out.push([start, i - 1]);
        start = i;
        target = Math.round(rand(14, 30));
      }
    }
    return out;
  }

  private spawnWriter(b: Block, from: number, to: number, dur: number, delay: number) {
    setTimeout(() => {
      const a = this.makeAgent(undefined, this.live() >= MAX_LIVE);
      a.block = b;
      a.from = from;
      a.to = to;
      a.pos = from;
      const target = this.charPos(b, from);
      if (!target) {
        for (let i = from; i <= to; i++) b.chars[i]?.classList.add("on");
        this.chunkDone(b);
        a.el.remove();
        return;
      }
      // measured on the reference: cursors swoop in from ~300-700px away (often off-screen),
      // decelerate, park while their phrase types, then swoop away
      const ang = rand(0, Math.PI * 2);
      const dist = rand(420, 900);
      a.sx = a.x = target.x + Math.cos(ang) * dist;
      a.sy = a.y = target.y + Math.sin(ang) * dist * 0.75;
      a.tx = target.x;
      a.ty = target.y;
      a.dur = rand(0.28, 0.42);
      a.rate = (to - from + 1) / dur;
      a.state = "in";
      this.agents.push(a);
    }, delay);
  }

  private charPos(b: Block, i: number): { x: number; y: number } | null {
    const c = b.chars[i];
    if (!c) return null;
    const r = c.getBoundingClientRect();
    const { ox, oy } = this.origin();
    return { x: r.left - ox, y: r.top - oy + r.height * 0.55 };
  }

  private chunkDone(b: Block) {
    b.left = (b.left ?? 1) - 1;
    if (b.left <= 0) this.complete(b);
  }

  private reveal(b: Block, i: number, rate: number) {
    const c = b.chars[i];
    if (!c) return;
    c.classList.add("on");
    for (const m of b.marks) {
      if (!m.drawn && i >= m.start && i <= m.end) {
        m.drawn = true;
        m.el.style.setProperty("--hl-d", `${Math.max(0.12, (m.end - m.start + 1) / rate)}s`);
        m.el.classList.add("drawn");
      }
    }
  }

  /** Writes a block: pills get one cursor (their fill follows it), everything else is split
      into phrases written in parallel by several cursors. */
  write(b: Block, delay = 0) {
    if (b.started) return;
    b.started = true;
    if (this.reduce || b.chars.length === 0) {
      this.finish(b);
      return;
    }
    if (b.pill) {
      b.el.style.setProperty("--pw", "0px");
      setTimeout(() => {
        const a = this.makeAgent(undefined, this.live() >= MAX_LIVE);
        const target = this.caret(b);
        if (!target) return this.finish(b);
        const ang = rand(0, Math.PI * 2);
        const dist = rand(40, 110);
        a.x = target.x + Math.cos(ang) * dist;
        a.y = target.y + Math.sin(ang) * dist * 0.6;
        a.tx = target.x;
        a.ty = target.y;
        a.block = b;
        a.rate = b.chars.length / rand(0.3, 0.45);
        a.state = "in";
        this.agents.push(a);
      }, delay);
      return;
    }
    const parts = this.chunks(b);
    b.left = parts.length;
    parts.forEach(([f, t], k) => {
      // phrases land within ~0.15-0.35s each, staggered slightly, so a block finishes inside ~0.7s
      const dur = Math.min(0.35, Math.max(0.12, (t - f + 1) / 90)) * rand(0.85, 1.1);
      this.spawnWriter(b, f, t, dur, delay + k * rand(10, 35) + rand(0, 60));
    });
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
        a.tx = a.x;
        a.ty = a.y;
        a.ease = 0.2;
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
    const ang = rand(0, Math.PI * 2);
    const dist = rand(350, 750);
    a.sx = a.x;
    a.sy = a.y;
    a.tx = a.x + Math.cos(ang) * dist;
    a.ty = a.y + Math.sin(ang) * dist * 0.75;
    a.dur = rand(0.32, 0.45);
    a.el.classList.add("gone");
  }

  private loop(now: number) {
    const dt = Math.min(0.05, this.last ? (now - this.last) / 1000 : 0.016);
    this.last = now;
    for (let i = this.agents.length - 1; i >= 0; i--) {
      const a = this.agents[i];
      a.t += dt;
      if (a.state === "in" && a.block && a.pos !== undefined) {
        const c = this.charPos(a.block, a.pos);
        if (c) {
          a.tx = c.x;
          a.ty = c.y;
        }
        if (a.ghost || a.t >= (a.dur ?? 0.3)) {
          a.state = "write";
          a.t = 0;
          a.x = a.tx;
          a.y = a.ty;
          a.dur = undefined;
          a.ease = 0;
        }
      } else if (a.state === "write" && a.block && a.pos !== undefined && a.to !== undefined) {
        const b = a.block;
        a.acc += a.rate * dt;
        let n = Math.floor(a.acc);
        a.acc -= n;
        // the reference's cursors park while their phrase types in (median speed 0), then leave
        while (n-- > 0 && a.pos <= a.to) this.reveal(b, a.pos++, a.rate);
        if (a.pos > a.to) {
          this.chunkDone(b);
          this.dismiss(a);
        }
      } else if (a.state === "in" && a.block) {
        const c = this.caret(a.block);
        if (c) {
          a.tx = c.x;
          a.ty = c.y;
        }
        if (a.ghost || a.t > 0.2 || Math.hypot(a.tx - a.x, a.ty - a.y) < 14) {
          a.state = "write";
          a.t = 0;
          a.ease = 0.1;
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
        else if (Math.random() < 0.006) {
          // occasional short hop, like an idle cursor repositioning
          a.tx += rand(-40, 40);
          a.ty += rand(-24, 24);
        }
      } else if (a.state === "out") {
        if (a.t > (a.dur ?? 0.4)) {
          a.el.remove();
          this.agents.splice(i, 1);
          continue;
        }
      }
      if (a.dur !== undefined && a.sx !== undefined && a.sy !== undefined && (a.state === "in" || a.state === "out")) {
        const k = Math.min(1, a.t / a.dur);
        const e = a.state === "in" ? 1 - Math.pow(1 - k, 3) : k * k * k;
        a.x = a.sx + (a.tx - a.sx) * e;
        a.y = a.sy + (a.ty - a.sy) * e;
      } else {
        a.x += (a.tx - a.x) * a.ease;
        a.y += (a.ty - a.y) * a.ease;
      }
      a.el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) scale(${a.scale})`;
      if (a.state !== "out" && !a.el.classList.contains("on")) a.el.classList.add("on");
    }
    this.raf = requestAnimationFrame(this.loop);
  }
}
