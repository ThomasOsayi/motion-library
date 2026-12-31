// Renders the Saddlecut sample wallet "commission" stills (public/saddlecut/models/*.jpg) as original SVG scenes:
// leather from the generated swatch textures, burnished edges, saddle-stitch lines, card pockets, a debossed badge,
// on generated concrete, timber or slate. No photos are used.
// Run: node tools/saddlecut-renders/render.js public/saddlecut   (needs playwright)
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const root = process.argv[2] || "public/saddlecut";
const tex = (nm) => "data:image/webp;base64," + fs.readFileSync(path.join(root, "leathers", nm.toLowerCase() + ".webp")).toString("base64");
const HEX = { SAND: "#d3a874", TOFFEE: "#9a5b2e", CONKER: "#6c4227", PEAT: "#4b3324", SLATE: "#18181b", BONE: "#e6e0d4", GORSE: "#dca322", EMBER: "#c0581b", ROSEHIP: "#a62f27", SLOE: "#5c222d", MOSS: "#61623b", FIR: "#2b5646", TIDE: "#294663", HEATHER: "#56476b" };
let pid = 0;
const pat = (nm, s = 4.2) => { const id = "p" + pid++; return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${320 * s}" height="${320 * s}"><image href="${tex(nm)}" width="${320 * s}" height="${320 * s}"/></pattern>` }; };
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k)))); return `rgb(${c.join(",")})`; };

const BADGE = `<path d="M66 4 L118 20 Q122 21 122 26 L122 70 Q122 104 66 128 Q10 104 10 70 L10 26 Q10 21 14 20 Z M66 18 L108 30.5 L108 70 Q108 94 66 112.5 Q24 94 24 70 L24 30.5 Z" fill-rule="evenodd"/><path d="M8 58 L124 58 L118 66 L124 74 L8 74 L14 66 Z"/><path d="M30 88 Q42 78 54 86 T78 86 T102 84" fill="none" stroke-width="5" stroke-linecap="round"/>`;
const deboss = (x, y, s, hex) => `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(1.2 1.6)" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.18)">${BADGE}</g><g fill="${shade(hex, .62)}" stroke="${shade(hex, .62)}" opacity=".85">${BADGE}</g></g>`;

// a leather panel: rect with rounded corners, texture fill, burnished edge, stitch line
function panel(x, y, w, h, r, nm, o = {}) {
  const p = pat(nm); const hex = HEX[nm]; const inset = o.inset ?? 11;
  const edge = o.edge ?? shade(hex, .55);
  const thread = o.thread ?? "#e9dcb8";
  return { defs: p.def, svg: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${p.id})" stroke="${edge}" stroke-width="${o.edgeW ?? 5}"/>` +
    (o.noStitch ? "" : `<rect x="${x + inset}" y="${y + inset}" width="${w - 2 * inset}" height="${h - 2 * inset}" rx="${Math.max(2, r - inset)}" fill="none" stroke="${thread}" stroke-width="2.6" stroke-dasharray="7 5" stroke-linecap="round" opacity=".92"/>`) };
}
const sheen = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#sheen)"/>`;

function wallet(model, view, ext, int, thread) {
  let d = "", s = "";
  const add = (q) => { d += q.defs; s += q.svg; };
  const hx = HEX[ext];
  if (model === "slip") {
    const W = 600, H = 400;
    add(panel(-W / 2, -H / 2, W, H, 26, int, { thread, noStitch: true }));
    add(panel(-W / 2, -H / 2 + 120, W, H - 120, 26, ext, { thread }));
    s += `<path d="M-90 -80 Q0 -10 90 -80" fill="${shade(HEX[int], .4)}" opacity=".9"/>`;
    add(panel(-W / 2, -H / 2 + 120, W, 28, 0, ext, { noStitch: true, edgeW: 3 }));
    s += deboss(-62, 20, 1, hx) + sheen(-W / 2, -H / 2, W, H, 26);
    if (view === 2) s += `<rect x="-210" y="-232" width="400" height="120" rx="12" fill="#efe9dc"/><rect x="-200" y="-226" width="380" height="18" fill="#2c4a66" opacity=".7"/>`;
  } else if (model === "drifter") {
    const W = 380, H = 600;
    add(panel(-W / 2, -H / 2 + 80, W, H - 80, 24, ext, { thread }));
    s += `<path d="M-60 ${-H / 2 + 80} V${-H / 2 + 20} Q-60 ${-H / 2 - 30} 0 ${-H / 2 - 30} Q60 ${-H / 2 - 30} 60 ${-H / 2 + 20} V${-H / 2 + 80}" fill="url(#${(() => { const p = pat(ext); d += p.def; return p.id; })()})" stroke="${shade(hx, .55)}" stroke-width="5"/>`;
    s += `<circle cx="120" cy="${-H / 2 + 140}" r="26" fill="#b9a27a" stroke="#6f5d40" stroke-width="4"/><circle cx="120" cy="${-H / 2 + 140}" r="8" fill="#6f5d40"/>`;
    s += `<rect x="-140" y="${H / 2 - 150}" width="280" height="80" rx="10" fill="none" stroke="${thread}" stroke-width="2.6" stroke-dasharray="7 5"/>`;
    s += deboss(-52, -40, .8, hx) + sheen(-W / 2, -H / 2 + 80, W, H - 80, 24);
    if (view >= 2) s += `<path d="M-40 ${-H / 2 - 10} Q-130 ${-H / 2 - 120} -40 ${-H / 2 - 180} Q60 ${-H / 2 - 220} 90 ${-H / 2 - 130}" fill="none" stroke="#d9572a" stroke-width="7" stroke-linecap="round"/>`;
  } else {
    const long = model === "ledger";
    const W = long ? 760 : 560, H = long ? 380 : 470;
    if (view === 1) {
      add(panel(-W / 2, -H / 2, W, H, 24, ext, { thread }));
      s += `<path d="M${-W / 2 + 4} ${-H / 2 + 30} Q${-W / 2 - 6} 0 ${-W / 2 + 4} ${H / 2 - 30}" stroke="${shade(hx, .4)}" stroke-width="8" fill="none" opacity=".6"/>`;
      s += deboss(-62, -60, 1, hx) + sheen(-W / 2, -H / 2, W, H, 24);
    } else {
      const OW = long ? 1120 : 1040, OH = long ? 360 : 460, hw = OW / 2;
      add(panel(-hw, -OH / 2, OW, OH, 24, ext, { thread, noStitch: true }));
      // interior panels
      const ih = HEX[int];
      add(panel(-hw + 6, -OH / 2 + 6, hw - 12, OH - 12, 18, int, { thread, inset: 10 }));
      add(panel(6, -OH / 2 + 6, hw - 12, OH - 12, 18, int, { thread, inset: 10 }));
      // card pockets on the left (and right for fold / ledger)
      const pockets = (x0) => { let q = ""; const n = long ? 4 : 3; for (let i = 0; i < n; i++) { const y = -OH / 2 + 60 + i * (long ? 56 : 80); q += `<rect x="${x0 + 30}" y="${y - 26}" width="${hw - 72}" height="22" rx="4" fill="${["#e9e4da", "#d14b3a", "#2c4a66", "#e0b13a"][i % 4]}" opacity=".9"/>`; q += `<path d="M${x0 + 20} ${y} H${x0 + hw - 32}" stroke="${shade(ih, .5)}" stroke-width="4"/><path d="M${x0 + 26} ${y + 8} H${x0 + hw - 38}" stroke="${thread}" stroke-width="2.4" stroke-dasharray="7 5"/>`; } return q; };
      s += pockets(-hw + 6);
      if (model === "flap") {
        const f = pat(ext); d += f.def;
        s += `<path d="M30 ${-OH / 2 + 40} H${hw - 50} Q${hw - 30} ${-OH / 2 + 40} ${hw - 30} ${-OH / 2 + 60} V40 Q${hw - 30} 70 ${hw - 60} 70 H150 Q110 70 110 110 V${OH / 2 - 40} H30 Z" fill="url(#${f.id})" stroke="${shade(hx, .55)}" stroke-width="4"/>`;
        s += `<path d="M48 ${-OH / 2 + 56} H${hw - 60} Q${hw - 46} ${-OH / 2 + 56} ${hw - 46} ${-OH / 2 + 70} V36 Q${hw - 46} 54 ${hw - 70} 54 H150" fill="none" stroke="${thread}" stroke-width="2.4" stroke-dasharray="7 5"/>`;
      } else s += pockets(6);
      s += `<path d="M0 ${-OH / 2} V${OH / 2}" stroke="${shade(ih, .45)}" stroke-width="5"/>` + sheen(-hw, -OH / 2, OW, OH, 24);
      if (long) s += `<rect x="${-hw + 40}" y="${OH / 2 - 70}" width="${OW - 80}" height="12" rx="6" fill="${shade(ih, .5)}"/>`;
    }
  }
  return { d, s };
}

function backdrop(kind) {
  if (kind === "wood") return `<filter id="bg"><feTurbulence type="fractalNoise" baseFrequency=".004 .09" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .38  0 0 0 0 .24  .7 0 0 0 .3"/></filter><rect width="1200" height="1200" fill="#8a6440"/><rect width="1200" height="1200" filter="url(#bg)" opacity=".9"/>`;
  if (kind === "slate") return `<filter id="bg"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="5" seed="9"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .21  0 0 0 0 .22  0 0 0 .9 0"/></filter><rect width="1200" height="1200" fill="#25282a"/><rect width="1200" height="1200" filter="url(#bg)" opacity=".8"/>`;
  return `<filter id="bg"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="5" seed="5"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .56  0 0 0 0 .56  0 0 0 1.1 -.2"/></filter><rect width="1200" height="1200" fill="#7b7e7f"/><rect width="1200" height="1200" filter="url(#bg)" opacity=".7"/>`;
}

function scene({ model, view, ext, int, thread = "#e9dcb8", bg = "concrete", rot = -12, x = 600, y = 610, scale = 1.2, extra = "" }) {
  pid = 0;
  const w = wallet(model, view, ext, int, thread);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200"><defs>${w.d}
<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="14" dy="22" stdDeviation="16" flood-color="#000" flood-opacity=".45"/></filter>
<radialGradient id="vig" cx=".42" cy=".38" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
${backdrop(bg)}${extra}<g filter="url(#sh)" transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${w.s}</g><rect width="1200" height="1200" fill="url(#vig)"/></svg>`;
}

const AWL = `<g transform="translate(980 260) rotate(38)"><ellipse cx="0" cy="0" rx="40" ry="56" fill="#5a3b22"/><ellipse cx="-12" cy="-14" rx="10" ry="22" fill="#fff" opacity=".18"/><rect x="-14" y="50" width="28" height="24" fill="#a9a39a"/><path d="M-5 74 L5 74 L2 280 L-2 280 Z" fill="#c9c4bb"/></g>`;
const SPOOL = `<g transform="translate(200 1010)"><ellipse cx="0" cy="0" rx="110" ry="110" fill="#3a2a1c"/><circle r="88" fill="#d9572a"/><circle r="88" fill="none" stroke="#a63c18" stroke-width="2" stroke-dasharray="3 4"/><circle r="26" fill="#2a1d12"/></g>`;
const SHOTS = {
  "slip-1": { model: "slip", view: 1, ext: "TIDE", int: "EMBER", thread: "#e3c98d", bg: "concrete", rot: -16 },
  "slip-2": { model: "slip", view: 2, ext: "SAND", int: "CONKER", bg: "wood", rot: 8, extra: AWL },
  "fold-1": { model: "fold", view: 1, ext: "TOFFEE", int: "BONE", bg: "concrete", rot: -10 },
  "fold-2": { model: "fold", view: 2, ext: "TOFFEE", int: "BONE", bg: "wood", rot: -6, scale: .86 },
  "fold-3": { model: "fold", view: 1, ext: "SLATE", int: "GORSE", thread: "#dca322", bg: "slate", rot: 14, extra: SPOOL },
  "flap-1": { model: "flap", view: 1, ext: "EMBER", int: "PEAT", bg: "concrete", rot: 12 },
  "flap-2": { model: "flap", view: 2, ext: "EMBER", int: "PEAT", bg: "wood", rot: 5, scale: .86 },
  "flap-3": { model: "flap", view: 2, ext: "FIR", int: "SAND", bg: "slate", rot: -8, scale: .9 },
  "ledger-1": { model: "ledger", view: 1, ext: "CONKER", int: "TOFFEE", bg: "wood", rot: -9, extra: AWL },
  "ledger-2": { model: "ledger", view: 2, ext: "CONKER", int: "TOFFEE", bg: "concrete", rot: 6, scale: .84 },
  "ledger-3": { model: "ledger", view: 1, ext: "HEATHER", int: "BONE", bg: "slate", rot: 18, scale: .9 },
  "drifter-1": { model: "drifter", view: 1, ext: "GORSE", int: "GORSE", thread: "#2b2b2b", bg: "concrete", rot: -14 },
  "drifter-2": { model: "drifter", view: 2, ext: "ROSEHIP", int: "ROSEHIP", bg: "wood", rot: 10, extra: SPOOL },
  "drifter-3": { model: "drifter", view: 2, ext: "MOSS", int: "MOSS", thread: "#e3c98d", bg: "slate", rot: -22 },
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  const only = process.argv[3];
  for (const [k, o] of Object.entries(SHOTS)) {
    if (only && !k.startsWith(only)) continue;
    await p.setContent(`<html><body style="margin:0">${scene(o)}</body></html>`);
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(root, "models", k + ".jpg"), type: "jpeg", quality: 78 });
    console.log(k);
  }
  await b.close();
})();
