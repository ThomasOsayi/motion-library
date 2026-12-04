/* Generated street ambience for the sound toggle: soft filtered noise (distant traffic) plus the
   odd synthesised bird chirp. Nothing is downloaded; it all comes from Web Audio nodes. */

export function makeAmbience() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // brown-ish noise loop
  const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
  const ng = ctx.createGain(); ng.gain.value = 0.5;
  src.connect(lp).connect(ng).connect(master);
  src.start();

  let timer = 0;
  const chirp = () => {
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    const f = 2400 + Math.random() * 1600;
    o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * (1.3 + Math.random() * 0.4), t + 0.07);
    o.frequency.exponentialRampToValueAtTime(f * 0.9, t + 0.14);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.18);
    timer = window.setTimeout(chirp, Math.random() < 0.4 ? 180 : 1800 + Math.random() * 3500);
  };

  return {
    start() { ctx.resume(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.8); clearTimeout(timer); chirp(); },
    stop() { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4); clearTimeout(timer); },
    close() { clearTimeout(timer); ctx.close().catch(() => {}); },
  };
}
