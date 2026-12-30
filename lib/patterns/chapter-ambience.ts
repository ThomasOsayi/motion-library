/* Pattern: chapter-ambience (see PATTERNS.md). Web Audio only, no files.
   A generated ambient bed per chapter of a scrolling story, crossfaded as the chapters pass. Each voice is a soft
   chord of detuned sine / triangle oscillators through a low-pass filter with a slow tremolo, plus optional filtered
   noise for air or water. Nothing makes a sound until `start()` is called from a click (browsers need a gesture);
   after that `setActive(i)` fades the chapter in and the others out with an exponential approach (time constant
   .45s, about what a "volume += (target - volume) x .1 every 50ms" fade gives), and `setMuted` fades the master and
   suspends the context while muted so nothing runs in the background.

   const amb = chapterAmbience({ voices: [{ notes: [220, 277.2, 329.6], cutoff: 900, noise: 0.02 }, ...] });
   button.onclick = () => (amb.started ? amb.setMuted(!amb.muted) : amb.start(mostVisible(sections)));

   `mostVisible(els, min)` returns the index of the element covering most of the viewport (over `min`, default .3).
   Call `destroy()` on unmount. */

export type AmbienceVoice = {
  notes: number[];            // Hz
  wave?: OscillatorType;      // default "sine"
  cutoff?: number;            // low-pass Hz, default 1200
  noise?: number;             // noise level 0..1, default 0
  noiseBand?: number;         // band-pass centre for the noise, default 600
  tremolo?: number;           // Hz, default .12
  level?: number;             // default .16
};

export type Ambience = {
  readonly started: boolean;
  readonly muted: boolean;
  start: (index: number) => void;
  setActive: (index: number) => void;
  setMuted: (m: boolean) => void;
  destroy: () => void;
};

export function mostVisible(els: Element[], min = 0.3) {
  const vh = innerHeight;
  let best = 0, at = 0;
  els.forEach((e, i) => {
    const r = e.getBoundingClientRect();
    const v = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh;
    if (v > best && v > min) { best = v; at = i; }
  });
  return at;
}

export function chapterAmbience(o: { voices: AmbienceVoice[]; master?: number; tau?: number }): Ambience {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let gains: GainNode[] = [];
  let started = false, muted = true, active = -1;
  const tau = o.tau ?? 0.45;
  const nodes: AudioScheduledSourceNode[] = [];

  const noiseBuffer = (c: AudioContext) => {
    const len = c.sampleRate * 4, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    let l = 0;
    for (let i = 0; i < len; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } // brown-ish
    return b;
  };

  const build = () => {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const nb = noiseBuffer(ctx);
    gains = o.voices.map((v) => {
      const c = ctx!;
      const g = c.createGain(); g.gain.value = 0; g.connect(master!);
      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = v.cutoff ?? 1200; lp.Q.value = 0.4;
      const trem = c.createGain(); trem.gain.value = 1;
      lp.connect(trem); trem.connect(g);
      const lfo = c.createOscillator(); lfo.frequency.value = v.tremolo ?? 0.12;
      const lfoAmt = c.createGain(); lfoAmt.gain.value = 0.35;
      lfo.connect(lfoAmt); lfoAmt.connect(trem.gain); lfo.start(); nodes.push(lfo);
      const lvl = (v.level ?? 0.16) / Math.max(1, v.notes.length);
      v.notes.forEach((f, k) => {
        [-4, 4].forEach((cents) => {
          const os = c.createOscillator(); os.type = v.wave ?? "sine"; os.frequency.value = f; os.detune.value = cents + k;
          const og = c.createGain(); og.gain.value = lvl / 2;
          os.connect(og); og.connect(lp); os.start(); nodes.push(os);
        });
      });
      if (v.noise) {
        const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true;
        const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = v.noiseBand ?? 600; bp.Q.value = 0.7;
        const ng = c.createGain(); ng.gain.value = v.noise;
        ns.connect(bp); bp.connect(ng); ng.connect(g); ns.start(); nodes.push(ns);
      }
      return g;
    });
  };

  const setActive = (i: number) => {
    if (!ctx || i === active) return;
    active = i;
    const t = ctx.currentTime;
    gains.forEach((g, k) => g.gain.setTargetAtTime(k === i ? 1 : 0, t, tau));
  };

  const setMuted = (m: boolean) => {
    muted = m;
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    if (!m) ctx.resume();
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(m ? 0 : o.master ?? 0.5, t, m ? 0.12 : tau);
    if (m) {
      const c = ctx;
      setTimeout(() => { if (muted && c.state === "running") c.suspend(); }, 900);
    }
  };

  return {
    get started() { return started; },
    get muted() { return muted; },
    start(i: number) {
      if (!started) { build(); started = true; }
      setActive(i);
      setMuted(false);
    },
    setActive,
    setMuted,
    destroy() {
      nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } });
      ctx?.close();
      ctx = null;
    },
  };
}
