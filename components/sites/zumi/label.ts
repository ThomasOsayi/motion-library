// Paints an original Zumi Mate can label on a canvas (wrapped round the three.js can, u = .25 faces front).
import type { Flavor } from "./content";

export function paintLabel(f: Flavor, fonts: { logo: string; sans: string }) {
  const W = 1024, H = 900;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, f.label.top); grd.addColorStop(1, f.label.bottom);
  g.fillStyle = grd; g.fillRect(0, 0, W, H);

  // speckle
  g.globalAlpha = 0.12; g.fillStyle = "#fff";
  for (let i = 0; i < 260; i++) { const x = (i * 397) % W, y = (i * 233) % H; g.beginPath(); g.arc(x, y, 1 + (i % 3), 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 1;

  // top band with a running line
  g.fillStyle = f.deep; g.fillRect(0, 0, W, 64);
  g.fillStyle = "#fff"; g.font = `400 26px ${fonts.sans}`; g.textBaseline = "middle";
  const run = "ORGANIC SPARKLING ENERGY  ·  ";
  let x = 0; const step = g.measureText(run).width;
  while (x < W) { g.fillText(run, x, 34); x += step; }

  // motifs: flowers and leaves around the wordmark
  const flower = (cx: number, cy: number, r: number, c: string) => {
    g.fillStyle = c;
    for (let i = 0; i < 5; i++) { const t = (i / 5) * Math.PI * 2; g.beginPath(); g.arc(cx + Math.cos(t) * r * 0.55, cy + Math.sin(t) * r * 0.55, r * 0.5, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#fff"; g.beginPath(); g.arc(cx, cy, r * 0.28, 0, Math.PI * 2); g.fill();
  };
  const leaf = (cx: number, cy: number, s: number, rot: number, c: string) => {
    g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = c;
    g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(s * 0.7, s * 0.3, s * 0.6, -s * 0.5, 0, -s); g.bezierCurveTo(-s * 0.6, -s * 0.5, -s * 0.7, s * 0.3, 0, s); g.fill();
    g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, s); g.lineTo(0, -s * 0.8); g.stroke(); g.restore();
  };
  flower(122, 200, 46, f.label.motif); leaf(400, 240, 60, 0.5, f.deep); flower(398, 560, 40, f.label.motif);
  leaf(110, 520, 54, -0.4, f.deep); flower(140, 690, 30, "#fff");
  // back of the can
  flower(640, 180, 36, f.label.motif); leaf(900, 640, 56, 0.8, f.deep); flower(980, 300, 28, "#fff"); leaf(560, 720, 44, -0.6, f.deep);

  // vertical wordmark, silver-white
  g.save(); g.translate(262, 400); g.rotate(-Math.PI / 2);
  g.font = `400 250px ${fonts.logo}`; g.textAlign = "center"; g.textBaseline = "middle";
  const sg = g.createLinearGradient(-300, -90, 300, 90);
  sg.addColorStop(0, "#ffffff"); sg.addColorStop(0.45, "#eef1f4"); sg.addColorStop(0.55, "#d6dbe0"); sg.addColorStop(1, "#ffffff");
  g.lineWidth = 10; g.strokeStyle = "rgba(0,0,0,.16)"; g.strokeText("zumi", 6, 8);
  g.fillStyle = sg; g.fillText("zumi", 0, 0);
  g.restore();

  // bottom block
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  const pill = (cx: number, cy: number, t: string) => {
    g.font = `500 20px ${fonts.sans}`; const w = g.measureText(t).width + 32;
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(cx - w / 2, cy - 17, w, 30, 15); g.fill();
    g.fillStyle = "#0e0e0e"; g.fillText(t, cx, cy + 5);
  };
  pill(256, 742, "YERBA MATE");
  g.fillStyle = "#0e0e0e"; g.font = `400 30px ${fonts.sans}`;
  g.fillText(f.can[0], 256, 796); g.fillText(f.can[1], 256, 830);
  g.font = `400 22px ${fonts.sans}`; g.fillText("355 ml", 256, 866);

  // back panel copy
  g.textAlign = "left"; g.fillStyle = "#0e0e0e";
  g.font = `500 24px ${fonts.sans}`; g.fillText("ZUMI MATE", 620, 300);
  g.font = `400 18px ${fonts.sans}`;
  ["Sparkling water, organic yerba", "mate, fruit juice, a little cane", "sugar. Sample label for a", "design replica, not a real product."].forEach((t, i) => g.fillText(t, 620, 336 + i * 26));
  g.strokeStyle = "#0e0e0e"; g.lineWidth = 2; g.strokeRect(612, 460, 260, 150);
  g.font = `500 18px ${fonts.sans}`; g.fillText("Per can (sample)", 624, 490);
  g.font = `400 16px ${fonts.sans}`;
  ["Calories 45", "Sugar 9 g", "Caffeine 80 mg"].forEach((t, i) => { g.fillRect(624, 504 + i * 34, 236, 1); g.fillText(t, 624, 528 + i * 34); });
  return cv;
}
