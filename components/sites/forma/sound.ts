// A quiet generated gym beat for the sound toggle (Web Audio, no files): kick, hat and a low pulse.
export function makeBeat(bpm = 118) {
  let ac: AudioContext | null = null, timer = 0, next = 0, step = 0, master: GainNode | null = null;
  const spb = 60 / bpm / 2;
  const kick = (t: number) => {
    const o = ac!.createOscillator(), g = ac!.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(master!); o.start(t); o.stop(t + 0.34);
  };
  const hat = (t: number) => {
    const len = 0.04 * ac!.sampleRate, buf = ac!.createBuffer(1, len, ac!.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ac!.createBufferSource(), f = ac!.createBiquadFilter(), g = ac!.createGain();
    f.type = "highpass"; f.frequency.value = 7000; g.gain.value = 0.25;
    s.buffer = buf; s.connect(f).connect(g).connect(master!); s.start(t);
  };
  const bass = (t: number, n: number) => {
    const o = ac!.createOscillator(), g = ac!.createGain(), f = ac!.createBiquadFilter();
    o.type = "sawtooth"; o.frequency.value = n; f.type = "lowpass"; f.frequency.value = 380;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + spb * 0.9);
    o.connect(f).connect(g).connect(master!); o.start(t); o.stop(t + spb);
  };
  const sched = () => {
    while (next < ac!.currentTime + 0.2) {
      const s = step % 16;
      if (s % 4 === 0) kick(next);
      if (s % 2 === 1) hat(next);
      if (s % 4 === 2) bass(next, s === 10 ? 49 : 55);
      next += spb; step++;
    }
  };
  return {
    start() {
      if (!ac) { ac = new AudioContext(); master = ac.createGain(); master.gain.value = 0.12; master.connect(ac.destination); }
      ac.resume(); next = ac.currentTime + 0.05; step = 0;
      clearInterval(timer); timer = window.setInterval(sched, 50);
    },
    stop() { clearInterval(timer); ac?.suspend(); },
  };
}
