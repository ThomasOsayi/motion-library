/* Canvas-generated textures: counter, coins, banknotes, clippings, shard prints. No image assets. */
import * as THREE from "three";
import { canvasTex, rng } from "./gl";
import { CLIPPINGS, COIN_GLYPHS, SHARD_STATS } from "./content";

export const FONTS = { serif: "var(--np-serif)", script: "var(--np-script)", mono: "var(--np-mono)", sans: "var(--np-sans)", disp: "var(--np-disp)" };
/** resolve css font variables to family names so canvas can use them */
export function fam(v: string) {
  const name = v.replace(/var\((--[^)]+)\)/, "$1");
  const el = document.querySelector(".nullpoint") as HTMLElement | null;
  const f = el ? getComputedStyle(el).getPropertyValue(name).trim() : "";
  return f || "serif";
}

/* -------- loader counter (rolling digits) -------- */
export function makeCounter() {
  const W = 1024, H = 256;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  let last = "";
  function draw(value: number, logo: number) {
    const key = value.toFixed(2) + "|" + logo.toFixed(2);
    if (key === last) return; last = key;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#fff"; g.textBaseline = "alphabetic";
    const fs = 210;
    g.font = `700 ${fs}px ${fam(FONTS.disp)}`;
    if (logo < 1) {
      g.globalAlpha = 1 - logo;
      // two rolling columns: value 99 -> 0, fractional part rolls the ones digit
      const v = Math.max(0, value);
      const ones = v % 10, tens = Math.floor(v / 10);
      const dw = g.measureText("0").width * 0.98;
      const base = H - 30;
      g.save(); g.beginPath(); g.rect(0, base - fs * 0.8, W, fs * 0.86); g.clip();
      const f = ones - Math.floor(ones);
      const r = Math.max(0, Math.min(1, (0.22 - f) / 0.22));
      const ease = r * r * (3 - 2 * r);
      const drawCol = (x: number, digit: number, roll: number) => {
        g.fillText(String(digit), x, base + roll * fs * 0.9);
        if (roll > 0) g.fillText(String((digit + 9) % 10), x, base - fs * 0.9 + roll * fs * 0.9);
      };
      const od = Math.floor(ones);
      const showTens = v >= 10;
      if (showTens) drawCol(0, tens, od === 0 ? ease : 0);
      drawCol(showTens ? dw : 0, od, ease);
      g.restore();
    }
    if (logo > 0) {
      g.globalAlpha = logo;
      drawWordmark(g, 0, H - 40, 168, "#ffffff", logo);
    }
    g.globalAlpha = 1;
    tex.needsUpdate = true;
  }
  return { tex, draw, aspect: W / H };
}

/** the Nullpoint wordmark: rounded geometric lowercase with a slashed zero dot */
export function drawWordmark(g: CanvasRenderingContext2D, x: number, y: number, size: number, color: string | CanvasGradient, reveal = 1) {
  g.save();
  g.font = `600 ${size}px ${fam(FONTS.disp)}`;
  g.fillStyle = color;
  g.textBaseline = "alphabetic";
  const word = "nullpoint";
  let cx = x;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const a = Math.max(0, Math.min(1, reveal * word.length - i));
    g.globalAlpha *= 1;
    g.save(); g.globalAlpha = a * (g.globalAlpha || 1);
    g.fillText(ch, cx, y + (1 - a) * size * 0.3);
    g.restore();
    cx += g.measureText(ch).width - size * 0.02;
  }
  g.restore();
}

/* -------- company coins: white discs with an invented mark -------- */
const COIN_COLS = ["#c8932a", "#2a8bb8", "#c43c3c", "#3a9a5b", "#7b4bc4", "#d06a2c", "#1f6f8b", "#b8336a", "#4a6cd4", "#8a8a2a", "#2aa79b", "#5b5b5b"];
export function coinFaces() {
  return COIN_GLYPHS.map((glyph, i) => canvasTex(256, 256, (g, w, h) => {
    const grd = g.createRadialGradient(w * 0.45, h * 0.4, 10, w / 2, h / 2, w / 2);
    grd.addColorStop(0, "#ffffff"); grd.addColorStop(0.85, "#f3f1ee"); grd.addColorStop(1, "#dedad6");
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(0,0,0,.06)"; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 10, 0, Math.PI * 2); g.stroke();
    const col = COIN_COLS[i % COIN_COLS.length];
    g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 14; g.lineCap = "round";
    const k = i % 4;
    g.save(); g.translate(w / 2, h / 2);
    if (k === 0) { g.font = `700 130px ${fam(FONTS.disp)}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(glyph, 0, 6); }
    else if (k === 1) { g.beginPath(); g.arc(0, 0, 52, 0.4, Math.PI * 1.8); g.stroke(); g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.fill(); }
    else if (k === 2) { for (let j = 0; j < 3; j++) { g.fillRect(-60, -46 + j * 34, 120 - j * 26, 18); } }
    else { g.beginPath(); g.moveTo(-50, 40); g.quadraticCurveTo(0, -80, 50, 40); g.stroke(); g.beginPath(); g.arc(0, 8, 12, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }));
}

/* -------- banknote (fictional "Nullpoint Reserve" note) -------- */
export function banknote(seed = 1) {
  const R = rng(seed * 97 + 3);
  return canvasTex(1024, 440, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#d9dcc6"); bg.addColorStop(0.5, "#c8ceb4"); bg.addColorStop(1, "#b7bfa2");
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // guilloche
    g.strokeStyle = "rgba(40,70,50,.18)"; g.lineWidth = 1;
    for (let k = 0; k < 60; k++) { g.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h / 2 + Math.sin(x * 0.02 + k * 0.3) * (40 + k * 2.6) * Math.cos(x * 0.004 + k); x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    g.strokeStyle = "#3e5b45"; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.lineWidth = 2; g.strokeRect(36, 36, w - 72, h - 72);
    // portrait medallion: an abstract bust (no real person)
    const cx = w * 0.5, cy = h * 0.5;
    const og = g.createRadialGradient(cx, cy, 10, cx, cy, 150); og.addColorStop(0, "#e8ead9"); og.addColorStop(1, "#9aa688");
    g.fillStyle = og; g.beginPath(); g.ellipse(cx, cy, 130, 150, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(30,60,40,.35)"; g.lineWidth = 1.2;
    for (let r = 20; r < 150; r += 6) { g.beginPath(); g.ellipse(cx, cy, r * 0.87, r, 0, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = "rgba(38,64,46,.75)";
    g.beginPath(); g.ellipse(cx, cy - 28, 44, 56, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(cx - 100, cy + 140); g.quadraticCurveTo(cx, cy + 10, cx + 100, cy + 140); g.fill();
    // numerals and seals
    g.fillStyle = "#2f4a37"; g.font = `700 120px ${fam(FONTS.serif)}`; g.textBaseline = "middle";
    g.fillText("0", 70, 110); g.fillText("0", w - 140, h - 100);
    g.font = `600 30px ${fam(FONTS.serif)}`; g.fillText("RESERVE NOTE", 120, 60);
    g.font = `italic 34px ${fam(FONTS.serif)}`; g.fillText("The Nullpoint Reserve", w - 400, 80);
    g.font = `600 26px ${fam(FONTS.mono)}`; g.fillText("NP " + Math.floor(R() * 90000000 + 10000000) + " A", 80, h - 70);
    g.fillStyle = "#3f7a4d"; g.beginPath(); g.arc(w * 0.8, h * 0.52, 60, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#d9dcc6"; g.font = `700 64px ${fam(FONTS.disp)}`; g.textAlign = "center"; g.fillText("N", w * 0.8, h * 0.54);
    g.fillStyle = "#3e5b45"; g.beginPath(); g.arc(w * 0.2, h * 0.52, 54, 0, Math.PI * 2); g.lineWidth = 4; g.stroke(); g.font = `600 22px ${fam(FONTS.serif)}`; g.fillText("ZERO", w * 0.2, h * 0.53);
    // grime
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(40,50,30,${R() * 0.05})`; g.fillRect(R() * w, R() * h, 2 + R() * 6, 2 + R() * 6); }
  });
}

/* -------- newspaper clipping with a quote -------- */
export function clipping(i: number) {
  const c = CLIPPINGS[i % CLIPPINGS.length];
  const R = rng(i * 31 + 7);
  return canvasTex(512, 640, (g, w, h) => {
    g.fillStyle = "#e9e6d6"; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(90,80,50,${R() * 0.05})`; g.fillRect(R() * w, R() * h, 3, 3); }
    g.fillStyle = "#1d1c18";
    g.font = `italic 120px ${fam(FONTS.script)}`; g.fillText(c.q[0], 26, 150);
    g.font = `400 40px ${fam(FONTS.serif)}`;
    const words = c.q.slice(1).split(" ");
    let line = "", y = 96; const x0 = 96;
    for (const wd of words) {
      const t = line + wd + " ";
      const lim = y < 170 ? w - x0 - 30 : w - 60;
      if (g.measureText(t).width > lim) { g.fillText(line, y < 170 ? x0 : 34, y); line = wd + " "; y += 44; } else line = t;
    }
    g.fillText(line, y < 170 ? x0 : 34, y);
    // portrait block + byline
    y += 40;
    g.fillStyle = "#6d6a5c"; g.fillRect(34, y, 86, 100);
    g.fillStyle = "#3d3b33"; g.beginPath(); g.ellipse(77, y + 40, 22, 26, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(77, y + 104, 40, 34, 0, Math.PI, 0); g.fill();
    g.fillStyle = "#1d1c18"; g.font = `600 26px ${fam(FONTS.serif)}`; g.fillText(c.who, 140, y + 40);
    g.font = `400 21px ${fam(FONTS.serif)}`; g.fillStyle = "#4a473d"; g.fillText(c.role, 140, y + 70);
    // tiny column text
    g.fillStyle = "rgba(30,30,25,.35)";
    for (let k = y + 130; k < h - 20; k += 14) g.fillRect(34, k, (w - 68) * (0.7 + R() * 0.3), 6);
    // torn edges
    g.globalCompositeOperation = "destination-out";
    g.beginPath(); g.moveTo(0, 0);
    for (let x = 0; x <= w; x += 12) g.lineTo(x, R() * 14);
    g.lineTo(w, 0); g.fill();
    g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 10) g.lineTo(x, h - R() * 22);
    g.lineTo(w, h); g.fill();
  });
}

/* -------- printed stat on a glass shard -------- */
export function shardPrint(i: number) {
  const s = SHARD_STATS[i % SHARD_STATS.length];
  return canvasTex(1024, 640, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,0.96)";
    g.font = `400 230px ${fam(FONTS.serif)}`; g.textBaseline = "alphabetic";
    g.fillText(s.big, 80, 330);
    const bw = g.measureText(s.big).width;
    g.font = `400 54px ${fam(FONTS.serif)}`;
    const words = s.small.split(" ");
    let line = "", y = 210; const x0 = Math.min(w - 380, 110 + bw);
    for (const wd of words) { const t = line + wd + " "; if (g.measureText(t).width > w - x0 - 40) { g.fillText(line, x0, y); line = wd + " "; y += 60; } else line = t; }
    g.fillText(line, x0, y);
  });
}

/* -------- certificate card used in stage 4 -------- */
export function trackCard(t: { t: string; d: string; tag: string }, i: number) {
  return canvasTex(640, 820, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, "#fbfbf8"); grd.addColorStop(1, "#eef2ee");
    g.fillStyle = grd; g.beginPath(); g.roundRect(0, 0, w, h, 36); g.fill();
    g.strokeStyle = "rgba(26,110,72,.25)"; g.lineWidth = 3; g.beginPath(); g.roundRect(18, 18, w - 36, h - 36, 26); g.stroke();
    g.fillStyle = "#1a6e48"; g.beginPath(); g.arc(80, 84, 30, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.font = `700 34px ${fam(FONTS.disp)}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("0", 80, 86);
    g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillStyle = "#6b7a72"; g.font = `500 24px ${fam(FONTS.mono)}`; g.fillText(`BRIEF ${String(i + 1).padStart(2, "0")}  /  ${t.tag.toUpperCase()}`, 130, 94);
    g.fillStyle = "#1f2a25"; g.font = `400 76px ${fam(FONTS.serif)}`;
    g.fillText(t.t.split(" ")[0], 48, 300); if (t.t.split(" ")[1]) g.fillText(t.t.split(" ").slice(1).join(" "), 48, 380);
    g.font = `400 34px ${fam(FONTS.serif)}`; g.fillStyle = "#3b4842";
    const words = t.d.split(" "); let line = "", y = 470;
    for (const wd of words) { const tt = line + wd + " "; if (g.measureText(tt).width > w - 100) { g.fillText(line, 48, y); line = wd + " "; y += 44; } else line = tt; }
    g.fillText(line, 48, y);
    g.fillStyle = "#1a6e48"; g.beginPath(); g.roundRect(48, h - 130, w - 96, 70, 35); g.fill();
    g.fillStyle = "#fff"; g.font = `500 28px ${fam(FONTS.sans)}`; g.textAlign = "center"; g.fillText("Start the brief", w / 2, h - 86);
  });
}
