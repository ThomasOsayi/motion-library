// Label art for the LULL. cans, painted on a canvas that wraps the can body (centre of the canvas faces the camera).
import { ACTIVES, TOTAL_MG, type Flavor } from "./content";

export type Fonts = { wide: string; serif: string; sans: string };
export const W = 2048, H = 1536; // painted for a 0.68 x 3.2 can, worn by a 0.74 can (art reads a touch wider)

export async function loadFonts(f: Fonts) {
  try {
    await Promise.all([
      document.fonts.load(`800 200px ${f.wide}`), document.fonts.load(`300 200px ${f.serif}`),
      document.fonts.load(`italic 300 60px ${f.serif}`), document.fonts.load(`500 40px ${f.sans}`), document.fonts.load(`400 40px ${f.sans}`),
    ]);
  } catch { /* system fallbacks are fine */ }
}

const spaced = (g: CanvasRenderingContext2D, text: string, x: number, y: number, track: number, align: "left" | "center" | "right" = "left") => {
  const chars = Array.from(text);
  const widths = chars.map((c) => g.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + track * (chars.length - 1);
  let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  g.textAlign = "left";
  chars.forEach((c, i) => { g.fillText(c, cx, y); cx += widths[i] + track; });
  return total;
};

export function paintLabel(fl: Flavor, f: Fonts) {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const ink = "#1b1c1e", mist = "#8c8a84";
  // base: warm white with a faint vertical sheen
  const bg = g.createLinearGradient(0, 0, W, 0);
  bg.addColorStop(0, "#ebe8e1"); bg.addColorStop(0.5, "#f7f5f0"); bg.addColorStop(1, "#ebe8e1");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // thin accent band at the very top and bottom
  g.fillStyle = fl.bloom; g.fillRect(0, 0, W, 26); g.fillRect(0, H - 26, W, 26);

  const cx = W / 2, L = cx - 300, Rt = cx + 300; // front panel (the part that reads flat on the cylinder)
  const stretch = (v: CanvasFontStretch) => { try { g.fontStretch = v; } catch { /* older canvas */ } };
  g.textBaseline = "alphabetic";
  g.fillStyle = mist; g.font = `500 24px ${f.sans}`;
  spaced(g, "BREWED IN HOBART · TASMANIA", cx, 96, 6, "center");

  // vertical wordmark down the left edge of the panel, letter tops facing right
  g.save(); g.translate(L + 4, 150); g.rotate(Math.PI / 2);
  g.fillStyle = ink; g.font = `800 150px ${f.wide}`; stretch("expanded");
  g.textAlign = "left"; g.fillText("LULL", 0, 0);
  g.restore(); stretch("normal");

  // big number, top right of the panel
  g.fillStyle = ink; g.font = `800 300px ${f.wide}`; stretch("expanded");
  g.textAlign = "right"; g.fillText(fl.sku, Rt, 420);
  stretch("normal");

  // name and flavour
  g.textAlign = "center"; g.font = `300 168px ${f.serif}`; g.fillText(fl.name, cx + 70, 640);
  g.fillStyle = fl.deep; g.font = `500 28px ${f.sans}`; spaced(g, fl.pairCaps, cx + 70, 708, 5, "center");

  // accent square, rule, line
  g.fillStyle = fl.bloom; g.fillRect(L + 4, 770, 46, 46);
  g.fillStyle = "rgba(27,28,30,.18)"; g.fillRect(L + 90, 792, Rt - L - 90, 2);
  g.fillStyle = ink; g.font = `italic 300 56px ${f.serif}`; g.fillText("Calm focus,", cx + 40, 900); g.fillText("steadily.", cx + 40, 964);

  // actives table
  g.font = `400 28px ${f.sans}`;
  ACTIVES.forEach((a, i) => {
    const y = 1070 + i * 50;
    g.fillStyle = ink; g.textAlign = "left"; g.fillText(a.name, L + 10, y);
    g.textAlign = "right"; g.fillText(`${a.mg}mg`, Rt, y);
    g.fillStyle = "rgba(27,28,30,.12)"; g.fillRect(L + 10, y + 16, Rt - L - 10, 2);
  });
  g.fillStyle = mist; g.font = `500 22px ${f.sans}`; g.textAlign = "left";
  spaced(g, `ACTIVE BLEND ${TOTAL_MG}MG · 0MG CAFFEINE`, L + 10, 1310, 4);
  spaced(g, "330ML · SAMPLE CAN", L + 10, 1400, 4);

  // back of the can: fine print and a barcode
  const bx = 110, bw = 420;
  g.fillStyle = mist; g.font = `400 26px ${f.sans}`; g.textAlign = "left";
  ["A fictional drink made for a design", "replica. Not a real product, not for", "sale and not health advice.", "", "Sparkling water, fruit juice,", "botanical extracts, natural flavour."]
    .forEach((t, i) => g.fillText(t, bx, 440 + i * 42));
  g.fillStyle = ink;
  let x = bx;
  for (let i = 0; i < 46; i++) { const wv = (i * 7) % 3 === 0 ? 8 : (i * 5) % 4 === 0 ? 3 : 5; g.fillRect(x, 1060, wv, 190); x += wv + 5; if (x > bx + bw) break; }
  g.font = `500 22px ${f.sans}`; spaced(g, "9 300000 00" + fl.sku + "8", bx, 1286, 7);
  g.save(); g.translate(W - bx - bw, 0); g.textAlign = "left";
  g.fillStyle = "rgba(27,28,30,.55)"; g.font = `800 70px ${f.wide}`; g.fillText("LULL.", 0, 600);
  g.font = `300 46px ${f.serif}`; g.fillText(fl.name + " · " + fl.number, 0, 676);
  g.fillStyle = mist; g.font = `400 26px ${f.sans}`; g.fillText("Keep cold. Best before: see base.", 0, 752);
  g.restore();
  return c;
}
