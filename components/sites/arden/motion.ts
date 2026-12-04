import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

/** the reference's easing family, as named GSAP eases */
export function makeEases() {
  CustomEase.create("arOut", "0.19,1,0.22,1"); // long soft settle, menus and reveals
  CustomEase.create("arInOut", "0.77,0,0.175,1");
  CustomEase.create("arQuint", "0.23,1,0.32,1"); // hover fills
}

/** replace the text of `el` with a vertical roll: old text leaves up, new arrives from below */
export function roll(el: HTMLElement, text: string, delay = 0) {
  if (el.textContent === text) return;
  gsap.killTweensOf(el);
  gsap.timeline({ delay })
    .to(el, { yPercent: -115, duration: 0.32, ease: "power2.in" })
    .add(() => { el.textContent = text; })
    .fromTo(el, { yPercent: 115 }, { yPercent: 0, duration: 0.75, ease: "arOut" });
}

/** tiny Web Audio kit, all synthesized (no audio files); silent until unlock() runs on a click */
export function makeSfx() {
  let ctx: AudioContext | null = null, out: GainNode | null = null, muted = false, lastTick = 0;
  let noiseBuf: AudioBuffer | null = null;
  const noise = () => {
    if (!ctx) return null;
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
  };
  const env = (g: GainNode, t: number, peak: number, a: number, r: number) => {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r);
  };
  return {
    unlock() {
      if (ctx) return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx = new AC(); out = ctx.createGain(); out.gain.value = muted ? 0 : 0.5; out.connect(ctx.destination);
      } catch { ctx = null; }
    },
    get muted() { return muted; },
    setMuted(m: boolean) { muted = m; if (out && ctx) out.gain.setTargetAtTime(m ? 0 : 0.5, ctx.currentTime, 0.05); },
    /** short projector-click for hovers */
    tick() {
      if (!ctx || !out || muted) return;
      const now = performance.now(); if (now - lastTick < 60) return; lastTick = now;
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(2100, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.05);
      env(g, t, 0.06, 0.004, 0.06); o.connect(g).connect(out); o.start(t); o.stop(t + 0.1);
    },
    /** paper-like swish for panels */
    menu() {
      if (!ctx || !out || muted) return;
      const t = ctx.currentTime, s = noise(); if (!s) return;
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.28);
      env(g, t, 0.12, 0.04, 0.3); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + 0.4);
    },
    /** reel spin-up for the intro: filtered noise sweep plus a low motor hum */
    whoosh(dur = 3) {
      if (!ctx || !out || muted) return;
      const t = ctx.currentTime, s = noise(); if (!s) return;
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = "lowpass"; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(4200, t + dur * 0.25); f.frequency.exponentialRampToValueAtTime(220, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + dur * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + dur + 0.1);
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(38, t); o.frequency.exponentialRampToValueAtTime(110, t + dur * 0.25); o.frequency.exponentialRampToValueAtTime(30, t + dur);
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 260;
      og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.05, t + dur * 0.2); og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(lp).connect(og).connect(out); o.start(t); o.stop(t + dur + 0.1);
    },
    destroy() { ctx?.close().catch(() => {}); ctx = null; },
  };
}
