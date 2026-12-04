/* Generated sound (Web Audio, no files): a pad per stage, ice scrape while drawing, shatter,
   whoosh, hold riser, XP chime, ember crackle. Starts on the first user gesture. */

type Pad = { gain: GainNode; oscs: OscillatorNode[]; filter: BiquadFilterNode };
const CHORDS: Record<number, number[]> = {
  0: [110, 164.8, 220, 329.6],
  1: [146.8, 220, 293.7, 370, 440],
  2: [130.8, 196, 261.6, 329.6, 392],
  3: [55, 82.4, 110, 130.8],
  4: [164.8, 246.9, 329.6, 415.3, 493.9],
  5: [174.6, 261.6, 349.2, 440, 523.3],
};

export function makeAudio() {
  let ac: AudioContext | null = null, master: GainNode | null = null, noiseBuf: AudioBuffer | null = null;
  let on = true, started = false;
  const pads: Record<number, Pad> = {};
  let current = -1;
  let scrape: { g: GainNode; f: BiquadFilterNode } | null = null;
  let riser: { o: OscillatorNode; g: GainNode } | null = null;
  let crackle: { g: GainNode } | null = null;

  function init() {
    if (ac) return;
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ac = new C();
    master = ac.createGain(); master.gain.value = on ? 0.8 : 0; master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // looping scrape for the ice
    const n = noise(true); const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400; f.Q.value = 1.2;
    const g = ac.createGain(); g.gain.value = 0; n.connect(f).connect(g).connect(master); n.start();
    scrape = { g, f };
    const cn = noise(true); const cf = ac.createBiquadFilter(); cf.type = "highpass"; cf.frequency.value = 1800;
    const cg = ac.createGain(); cg.gain.value = 0; cn.connect(cf).connect(cg).connect(master); cn.start();
    crackle = { g: cg };
  }
  function noise(loop = false) { const s = ac!.createBufferSource(); s.buffer = noiseBuf; s.loop = loop; return s; }
  function env(g: GainNode, a: number, peak: number, d: number, t0 = ac!.currentTime) {
    g.gain.cancelScheduledValues(t0); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
  }
  function tone(freq: number, dur: number, vol = 0.1, type: OscillatorType = "sine", delay = 0) {
    if (!ac || !master) return;
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = freq;
    o.connect(g).connect(master); const t0 = ac.currentTime + delay; env(g, 0.01, vol, dur, t0); o.start(t0); o.stop(t0 + dur + 0.1);
  }
  function burst(dur: number, vol: number, from: number, to: number, type: BiquadFilterType = "bandpass") {
    if (!ac || !master) return;
    const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = type; f.Q.value = 0.8;
    const t0 = ac.currentTime; f.frequency.setValueAtTime(from, t0); f.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    n.connect(f).connect(g).connect(master); env(g, dur * 0.3, vol, dur * 0.7, t0); n.start(t0); n.stop(t0 + dur + 0.1);
  }
  function pad(stage: number): Pad {
    const g = ac!.createGain(); g.gain.value = 0;
    const filter = ac!.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = stage === 3 ? 500 : 1300; filter.Q.value = 0.6;
    const lfo = ac!.createOscillator(); lfo.frequency.value = 0.08; const lg = ac!.createGain(); lg.gain.value = 300; lfo.connect(lg).connect(filter.frequency); lfo.start();
    const oscs = (CHORDS[stage] ?? CHORDS[1]).flatMap((f, i) => [0, 1].map((k) => {
      const o = ac!.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (k ? 7 : -7) + i * 1.5;
      const og = ac!.createGain(); og.gain.value = 0.035 / (1 + i * 0.25); o.connect(og).connect(filter); o.start(); return o;
    }));
    filter.connect(g).connect(master!);
    return { gain: g, oscs, filter };
  }

  return {
    get on() { return on; },
    start() { init(); if (ac && ac.state === "suspended") ac.resume(); started = true; },
    get started() { return started; },
    toggle(v?: boolean) {
      on = v ?? !on; if (!ac) init();
      if (ac && master) { if (ac.state === "suspended") ac.resume(); master.gain.setTargetAtTime(on ? 0.8 : 0, ac.currentTime, 0.2); }
      window.dispatchEvent(new CustomEvent("np:audio", { detail: on }));
      return on;
    },
    stage(s: number) {
      if (!ac) return;
      const k = Math.floor(s);
      if (k === current) return;
      if (pads[current]) pads[current].gain.gain.setTargetAtTime(0, ac.currentTime, 0.8);
      current = k;
      if (!pads[k]) pads[k] = pad(k);
      pads[k].gain.gain.setTargetAtTime(1, ac.currentTime, 1.2);
      if (crackle) crackle.g.gain.setTargetAtTime(k === 3 ? 0.012 : 0, ac.currentTime, 0.5);
    },
    drawing(v: boolean, speed = 0) { if (scrape && ac) { scrape.g.gain.setTargetAtTime(v ? 0.04 + Math.min(0.1, speed * 0.002) : 0, ac.currentTime, 0.05); scrape.f.frequency.setTargetAtTime(1800 + speed * 20, ac.currentTime, 0.05); } },
    holding(v: boolean) {
      if (!ac || !master) return;
      if (v && !riser) {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth"; o.frequency.value = 110;
        const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
        o.connect(f).connect(g).connect(master); g.gain.value = 0; g.gain.setTargetAtTime(0.05, ac.currentTime, 0.1);
        o.frequency.exponentialRampToValueAtTime(440, ac.currentTime + 1.6); o.start(); riser = { o, g };
      } else if (!v && riser) { const r = riser; r.g.gain.setTargetAtTime(0, ac.currentTime, 0.06); r.o.stop(ac.currentTime + 0.4); riser = null; }
    },
    sfx(name: string) {
      if (!ac) return;
      switch (name) {
        case "click": tone(880, 0.08, 0.05, "triangle"); break;
        case "zero": [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, 1.2, 0.06, "sine", i * 0.07)); burst(2.5, 0.12, 6000, 400); break;
        case "near": tone(1318, 0.3, 0.03); break;
        case "xp": [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.35, 0.05, "triangle", i * 0.06)); break;
        case "holdDone": burst(1.2, 0.2, 300, 5000, "lowpass"); tone(220, 1.4, 0.08, "sine"); break;
        case "gate:gate12": setTimeout(() => { burst(0.8, 0.35, 8000, 1200, "highpass"); for (let i = 0; i < 14; i++) tone(2000 + Math.random() * 4000, 0.4 + Math.random() * 0.6, 0.02, "sine", 0.05 + Math.random() * 0.5); }, 1000); break;
        case "gate:gate34": burst(2.4, 0.25, 120, 4000, "lowpass"); break;
        case "gate:gate45": burst(1.5, 0.12, 400, 2400); break;
        case "whoosh": burst(0.9, 0.12, 400, 2600); break;
        case "hand": burst(1.1, 0.08, 200, 1200, "lowpass"); break;
      }
    },
    dispose() { try { ac?.close(); } catch { /* closed */ } ac = null; },
  };
}
export type Audio = ReturnType<typeof makeAudio>;
