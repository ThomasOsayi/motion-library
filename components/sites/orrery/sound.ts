/* Generated sound for Orrery: a warm ambient pad (gallery), a lower pad (Discover view), a filtered
   noise whoosh for chapter transitions and a soft bell for Discover. Web Audio only, no files.
   The context is created on the first user gesture. */

export function makeSound() {
  let ctx: AudioContext | null = null, master: GainNode | null = null;
  let muted = true;
  let pad: { gain: GainNode; stop: () => void } | null = null;
  let mode: "full" | "low" = "full";

  const ensure = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    return ctx;
  };

  const makePad = (base: number) => {
    const c = ctx!, g = c.createGain(); g.gain.value = 0;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900; lp.Q.value = 0.4;
    const lfo = c.createOscillator(), lfoG = c.createGain(); lfo.frequency.value = 0.07; lfoG.gain.value = 380; lfo.connect(lfoG).connect(lp.frequency);
    const oscs = [1, 1.5, 2, 2.997, 4.01].map((m, i) => {
      const o = c.createOscillator(); o.type = i % 2 ? "sine" : "triangle"; o.frequency.value = base * m; o.detune.value = (i - 2) * 5;
      const og = c.createGain(); og.gain.value = 0.14 / (i + 1); o.connect(og).connect(lp); o.start(); return o;
    });
    lfo.start(); lp.connect(g).connect(master!);
    g.gain.linearRampToValueAtTime(1, c.currentTime + 2.5);
    return { gain: g, stop: () => { const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 1.5); setTimeout(() => { oscs.forEach((o) => o.stop()); lfo.stop(); g.disconnect(); }, 1700); } };
  };

  const setPad = (m: "full" | "low") => {
    mode = m;
    if (!ctx || muted) return;
    pad?.stop();
    pad = makePad(m === "full" ? 110 : 73.4);
  };

  const whoosh = () => {
    if (!ctx || muted) return;
    const c = ctx, len = 2.2, buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
    const src = c.createBufferSource(); src.buffer = buf;
    const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.9;
    const g = c.createGain(); const t = c.currentTime;
    bp.frequency.setValueAtTime(200, t); bp.frequency.exponentialRampToValueAtTime(2400, t + 1.0); bp.frequency.exponentialRampToValueAtTime(300, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.22, t + 0.9); g.gain.linearRampToValueAtTime(0, t + len);
    src.connect(bp).connect(g).connect(master!); src.start();
  };

  const bell = () => {
    if (!ctx || muted) return;
    const c = ctx, t = c.currentTime;
    [523.25, 1046.5, 1567.98, 2637].forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = "sine";
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12 / (i + 1), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4 - i * 0.4);
      o.connect(g).connect(master!); o.start(t); o.stop(t + 2.6);
    });
  };

  const setMuted = (v: boolean) => {
    muted = v;
    if (!v) { if (!ensure()) return; void ctx!.resume(); master!.gain.cancelScheduledValues(ctx!.currentTime); master!.gain.linearRampToValueAtTime(0.6, ctx!.currentTime + 1); if (!pad) pad = makePad(mode === "full" ? 110 : 73.4); }
    else if (ctx && master) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6); }
  };

  return {
    get muted() { return muted; },
    setMuted,
    setPad,
    whoosh,
    bell,
    blur: (v: boolean) => { if (ctx) void (v ? ctx.suspend() : ctx.resume()); },
    kill: () => { pad?.stop(); void ctx?.close(); ctx = null; },
  };
}
export type Sound = ReturnType<typeof makeSound>;
