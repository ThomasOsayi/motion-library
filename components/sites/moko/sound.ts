/* A tiny generated "track" for the player pill: bouncy bass, plucks and a hat, all WebAudio
   oscillators (no audio files). Each chapter gets its own key and tempo. */
export function makeTrack() {
  let ctx: AudioContext | null = null, master: GainNode | null = null, timer = 0, step = 0, nextT = 0, playing = false, chapter = 0, started = 0, offset = 0;
  const KEYS = [0, 3, 5, -2, 7];
  const BPM = [112, 104, 96, 120, 90];
  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.0001; master.connect(ctx.destination);
  }
  const note = (f: number, t: number, d: number, type: OscillatorType, v: number) => {
    const o = ctx!.createOscillator(), g = ctx!.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(master!); o.start(t); o.stop(t + d + 0.05);
  };
  const hat = (t: number) => {
    const len = Math.floor(ctx!.sampleRate * 0.05), buf = ctx!.createBuffer(1, len, ctx!.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), g = ctx!.createGain();
    f.type = "highpass"; f.frequency.value = 7000; g.gain.value = 0.08;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(master!); s.start(t);
  };
  const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
  const BASS = [0, 0, 12, 0, 7, 0, 10, 12], MEL = [12, 15, 19, 17, 15, 12, 10, 12, 19, 17, 15, 17, 12, -1, 10, -1];
  function tick() {
    if (!ctx || !playing) return;
    const spb = 60 / BPM[chapter] / 2;
    while (nextT < ctx.currentTime + 0.12) {
      const k = 45 + KEYS[chapter];
      if (step % 2 === 0) note(mtof(k + BASS[(step / 2) % 8]), nextT, spb * 1.6, "triangle", 0.22);
      const m = MEL[step % 16];
      if (m >= 0 && step % 4 !== 3) note(mtof(k + 12 + m), nextT, spb * 0.9, "square", 0.045);
      if (step % 2 === 1) hat(nextT);
      nextT += spb; step++;
    }
  }
  return {
    get playing() { return playing; },
    elapsed() { return playing && ctx ? offset + (ctx.currentTime - started) : offset; },
    setChapter(i: number) { chapter = Math.max(0, Math.min(4, i)); offset = 0; },
    play() {
      ensure(); if (!ctx || !master) return;
      ctx.resume(); playing = true; nextT = ctx.currentTime + 0.05; started = ctx.currentTime;
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.7, ctx.currentTime, 0.08);
      clearInterval(timer); timer = window.setInterval(tick, 40);
    },
    pause() {
      if (!ctx || !master) return;
      offset += ctx.currentTime - started; playing = false;
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); clearInterval(timer);
    },
    kill() { clearInterval(timer); playing = false; ctx?.close().catch(() => {}); ctx = null; },
  };
}
