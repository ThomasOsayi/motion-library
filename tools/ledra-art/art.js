// Renders the Ledra product cut-outs: mkdir -p svg png && node tools/ledra-art/art.js tools/ledra-art/items.json (then crop and save as WebP, max 880px).
// Generates original product cut-outs for the Ledra replica as SVG and renders them to transparent PNGs.
const { chromium } = require('playwright');
const fs = require('fs');
const shade = (hex, amt) => { // amt -1..1
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return '#' + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, '0')).join('');
};
const defs = (id, base, grain = 0.9, strength = 0.55) => `
<defs>
  <filter id="lea${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="${grain}" numOctaves="3" seed="${id.length * 7}" result="n"/>
    <feDiffuseLighting in="n" surfaceScale="${strength}" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>
    <feComposite in="l" in2="SourceAlpha" operator="in" result="lm"/>
    <feBlend in="SourceGraphic" in2="lm" mode="multiply" result="t"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
    <feOffset in="b" dx="-3" dy="-5" result="ob"/>
    <feComposite in="SourceAlpha" in2="ob" operator="out" result="edge"/>
    <feFlood flood-color="#000" flood-opacity=".28"/><feComposite in2="edge" operator="in" result="edgeS"/>
    <feMerge><feMergeNode in="t"/><feMergeNode in="edgeS"/></feMerge>
    <feComposite in2="SourceAlpha" operator="in"/>
  </filter>
  <radialGradient id="sheen${id}" cx="35%" cy="25%" r="85%">
    <stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/>
  </radialGradient>
  <linearGradient id="brass${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f6e2a4"/><stop offset=".35" stop-color="#c9a24f"/><stop offset=".6" stop-color="#8a6624"/><stop offset=".8" stop-color="#e8cc80"/><stop offset="1" stop-color="#9b7430"/>
  </linearGradient>
  <linearGradient id="foil${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#d9b66a"/><stop offset=".5" stop-color="#f7e3a8"/><stop offset="1" stop-color="#b38a3e"/>
  </linearGradient>
</defs>`;
const stitch = (d, col, w = 2.2) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="7 6" stroke-linecap="round" opacity=".75"/>`;
const rr = (x, y, w, h, r) => `M${x + r},${y}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 -${r},${r}h-${w - 2 * r}a${r},${r} 0 0 1 -${r},-${r}v-${h - 2 * r}a${r},${r} 0 0 1 ${r},-${r}z`;
const mark = (id, x, y, size, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${size}" letter-spacing="${size * 0.28}" fill="${col}" opacity=".95">LEDRA</text><text x="${x}" y="${y + size * 0.85}" text-anchor="middle" font-family="Georgia,serif" font-size="${size * 0.38}" letter-spacing="${size * 0.12}" fill="${col}" opacity=".8">HANDSEWN</text>`;

const P = {
  cardholder: (id, c) => {
    const W = 900, H = 620, th = shade(c, -0.25), st = shade(c, 0.35);
    return { W, H, svg: `${defs(id, c)}
      <g filter="url(#lea${id})">
        <path d="${rr(10, 10, 880, 600, 26)}" fill="${c}"/>
        <path d="${rr(10, 10, 880, 600, 26)}" fill="url(#sheen${id})"/>
      </g>
      <g filter="url(#lea${id})">
        <path d="M10,92 h880 v120 a26,26 0 0 1 0,0 h-880z" fill="${shade(c, 0.04)}"/>
        <path d="M10,180 h880 v430 a0,0 0 0 1 0,0 h-880z" fill="${shade(c, -0.03)}"/>
      </g>
      <path d="M10,92 h880" stroke="${th}" stroke-width="3" opacity=".55"/>
      <path d="M10,96 h880" stroke="#000" stroke-width="7" opacity=".08"/>
      <path d="M10,180 h880" stroke="${th}" stroke-width="3" opacity=".6"/>
      <path d="M10,184 h880" stroke="#000" stroke-width="9" opacity=".1"/>
      <path d="${rr(10, 10, 880, 600, 26)}" fill="url(#sheen${id})" opacity=".6"/>
      ${stitch(rr(30, 30, 840, 560, 14), st)}
      ${stitch('M30,112 h840', st)}${stitch('M30,200 h840', st)}
      <g>${mark(id, 450, 400, 30, `url(#foil${id})`)}</g>
      <path d="${rr(10, 10, 880, 600, 26)}" fill="none" stroke="${th}" stroke-width="4"/>` };
  },
  keyfob: (id, c) => {
    const W = 360, H = 900, th = shade(c, -0.25), st = shade(c, 0.35);
    const body = 'M180,250 C255,250 300,330 305,470 C312,640 280,800 180,860 C80,800 48,640 55,470 C60,330 105,250 180,250z';
    return { W, H, svg: `${defs(id, c, 0.85)}
      <g fill="none" stroke="url(#brass${id})" stroke-width="16"><circle cx="180" cy="120" r="95"/></g>
      <circle cx="180" cy="120" r="95" fill="none" stroke="#5c4316" stroke-width="2" opacity=".5"/>
      <path d="M150,205 h60 v60 h-60z" fill="url(#brass${id})"/>
      <g filter="url(#lea${id})"><path d="${body}" fill="${c}"/><path d="${body}" fill="url(#sheen${id})"/></g>
      <path d="M115,330 Q180,300 245,330" stroke="${th}" stroke-width="4" fill="none" opacity=".6"/>
      ${stitch('M180,285 C238,288 270,350 273,470 C278,630 252,770 180,822 C108,770 82,630 87,470 C90,350 122,288 180,285z', st, 2)}
      <circle cx="180" cy="420" r="12" fill="url(#brass${id})"/>
      ${mark(id, 180, 610, 26, `url(#foil${id})`)}
      <path d="${body}" fill="none" stroke="${th}" stroke-width="3"/>` };
  },
  tray: (id, c) => {
    const W = 1000, H = 560, th = shade(c, 0.12), st = shade(c, 0.28);
    return { W, H, svg: `${defs(id, c, 0.8, 0.4)}
      <g filter="url(#lea${id})">
        <path d="M70,170 Q500,90 930,170 L970,420 Q500,560 30,420 Z" fill="${shade(c, 0.06)}"/>
        <path d="M150,210 Q500,150 850,210 L880,380 Q500,470 120,380 Z" fill="${shade(c, -0.05)}"/>
      </g>
      <path d="M150,210 Q500,150 850,210 L880,380 Q500,470 120,380 Z" fill="url(#sheen${id})" opacity=".8"/>
      <path d="M70,170 Q500,90 930,170 L970,420 Q500,560 30,420 Z" fill="none" stroke="${th}" stroke-width="3"/>
      ${stitch('M95,190 Q500,115 905,190 L940,410 Q500,530 60,410 Z', st, 2)}
      ${[[70, 170], [930, 170], [970, 420], [30, 420]].map(([x, y]) => `<circle cx="${x + (x < 500 ? 38 : -38)}" cy="${y + (y < 300 ? 22 : -22)}" r="13" fill="url(#brass${id})"/>`).join('')}
      ${mark(id, 500, 330, 24, `url(#foil${id})`)}` };
  },
  pouch: (id, c) => {
    const W = 960, H = 620, th = shade(c, 0.12), st = shade(c, 0.3);
    return { W, H, svg: `${defs(id, c, 0.8, 0.45)}
      <g filter="url(#lea${id})"><path d="${rr(20, 40, 920, 560, 40)}" fill="${c}"/><path d="${rr(20, 40, 920, 560, 40)}" fill="url(#sheen${id})"/></g>
      <path d="M40,120 h880" stroke="#000" stroke-width="20" opacity=".35"/>
      <path d="M40,120 h880" stroke="#9a9a9a" stroke-width="8" stroke-dasharray="5 4" opacity=".9"/>
      ${stitch('M44,96 h872', st, 2)}${stitch('M44,144 h872', st, 2)}
      <g transform="translate(760,108)"><rect x="-26" y="-6" width="52" height="24" rx="6" fill="url(#brass${id})"/><path d="M-14,16 h28 l-6,90 h-16z" fill="${shade(c, 0.05)}" stroke="${th}" stroke-width="2"/></g>
      ${stitch(rr(52, 170, 856, 398, 26), st, 2)}
      ${mark(id, 480, 400, 30, `url(#foil${id})`)}
      <path d="${rr(20, 40, 920, 560, 40)}" fill="none" stroke="${th}" stroke-width="3"/>` };
  },
  wallet: (id, c) => {
    const W = 860, H = 700, th = shade(c, -0.3), st = shade(c, 0.35);
    return { W, H, svg: `${defs(id, c, 0.85)}
      <g filter="url(#lea${id})"><path d="M40,20 h780 a30,30 0 0 1 30,30 v600 a30,30 0 0 1 -30,30 h-780 a36,36 0 0 1 -30,-36 v-588 a36,36 0 0 1 30,-36z" fill="${c}"/>
      <path d="M40,20 h780 a30,30 0 0 1 30,30 v600 a30,30 0 0 1 -30,30 h-780 a36,36 0 0 1 -30,-36 v-588 a36,36 0 0 1 30,-36z" fill="url(#sheen${id})"/></g>
      <path d="M60,24 v652" stroke="#000" stroke-width="16" opacity=".12"/>
      <path d="M64,24 v652" stroke="${shade(c, 0.25)}" stroke-width="3" opacity=".6"/>
      ${stitch('M92,48 h724 a12,12 0 0 1 12,12 v580 a12,12 0 0 1 -12,12 h-724', st, 2.2)}
      ${mark(id, 470, 560, 30, `url(#foil${id})`)}
      <path d="M40,20 h780 a30,30 0 0 1 30,30 v600 a30,30 0 0 1 -30,30 h-780 a36,36 0 0 1 -30,-36 v-588 a36,36 0 0 1 30,-36z" fill="none" stroke="${th}" stroke-width="4"/>` };
  },
  belt: (id, c) => {
    const W = 900, H = 820, st = shade(c, 0.35), th = shade(c, -0.3);
    let d = ''; const cx = 450, cy = 450;
    for (let a = 0; a <= Math.PI * 2 * 3.2; a += 0.05) { const r = 80 + a * 12.5; const x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r; d += (d ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }
    return { W, H, svg: `${defs(id, c, 0.85)}
      <g filter="url(#lea${id})"><path d="${d}" fill="none" stroke="${c}" stroke-width="58" stroke-linecap="round"/></g>
      <path d="${d}" fill="none" stroke="${th}" stroke-width="60" stroke-linecap="round" opacity=".25" style="mix-blend-mode:multiply"/>
      <g filter="url(#lea${id})"><path d="${d}" fill="none" stroke="${c}" stroke-width="52" stroke-linecap="round"/></g>
      <path d="${d}" fill="none" stroke="${st}" stroke-width="2" stroke-dasharray="7 6" opacity=".6" transform="translate(0,-18)"/>
      <path d="${d}" fill="none" stroke="${st}" stroke-width="2" stroke-dasharray="7 6" opacity=".6" transform="translate(0,18)"/>
      <g transform="translate(450,64)"><rect x="-120" y="-40" width="240" height="96" rx="22" fill="none" stroke="url(#brass${id})" stroke-width="22"/><rect x="-6" y="-40" width="12" height="96" fill="url(#brass${id})"/></g>` };
  },
  lanyard: (id, c) => {
    const W = 420, H = 900, st = shade(c, 0.4), th = shade(c, -0.3);
    const d = 'M120,40 C40,40 40,560 160,700 M300,40 C380,40 380,560 260,700';
    return { W, H, svg: `${defs(id, c, 0.85)}
      <g filter="url(#lea${id})"><path d="M120,40 C40,40 40,560 170,700 L250,700 C380,560 380,40 300,40 Q210,10 120,40z" fill="none" stroke="${c}" stroke-width="44" stroke-linejoin="round"/></g>
      ${stitch('M120,40 C40,40 40,560 170,700 L250,700 C380,560 380,40 300,40 Q210,10 120,40z', st, 2)}
      <path d="M150,690 h120 v70 h-120z" fill="${shade(c, -0.05)}" stroke="${th}" stroke-width="2"/>
      <g transform="translate(210,800)"><rect x="-22" y="-44" width="44" height="30" rx="6" fill="url(#brass${id})"/><path d="M-30,-14 h60 v18 a40,40 0 0 1 -18,70 h-24 a40,40 0 0 1 -18,-70z" fill="none" stroke="url(#brass${id})" stroke-width="12"/></g>` };
  },
  apron: (id, c) => {
    const W = 760, H = 960, st = shade(c, 0.35), th = shade(c, -0.3);
    const body = 'M250,140 h260 l20,220 Q560,360 680,330 L700,900 Q380,950 60,900 L80,330 Q200,360 230,360 z';
    return { W, H, svg: `${defs(id, c, 0.8, 0.5)}
      <path d="M260,140 C230,20 530,20 500,140" fill="none" stroke="${shade(c, -0.15)}" stroke-width="22"/>
      <path d="M80,340 C20,380 0,470 30,560 M680,340 C740,380 760,470 730,560" fill="none" stroke="${shade(c, -0.15)}" stroke-width="18" stroke-linecap="round"/>
      <g filter="url(#lea${id})"><path d="${body}" fill="${c}"/><path d="${body}" fill="url(#sheen${id})"/></g>
      ${stitch('M268,160 h224 l18,215 Q560,380 660,352 L678,880 Q380,925 82,880 L100,352 Q200,380 250,375 z', st, 2)}
      <g filter="url(#lea${id})"><path d="${rr(190, 560, 380, 220, 16)}" fill="${shade(c, -0.06)}"/></g>
      ${stitch(rr(204, 574, 352, 192, 10), st, 2)}
      <path d="M380,574 v192" stroke="${st}" stroke-width="2" stroke-dasharray="7 6" opacity=".7"/>
      ${[[260, 150], [500, 150], [88, 342], [672, 342]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="url(#brass${id})"/>`).join('')}
      ${mark(id, 380, 300, 24, `url(#foil${id})`)}` };
  },
  tote: (id, c) => {
    const W = 760, H = 900, th = shade(c, -0.25), h = '#8a5a34';
    return { W, H, svg: `${defs(id, c, 1.6, 0.9)}
      <path d="M220,330 C220,90 330,60 330,330" fill="none" stroke="${h}" stroke-width="26"/>
      <path d="M430,330 C430,90 540,60 540,330" fill="none" stroke="${h}" stroke-width="26"/>
      <g filter="url(#lea${id})"><path d="M80,300 h600 l30,580 h-660z" fill="${c}"/><path d="M80,300 h600 l30,580 h-660z" fill="url(#sheen${id})"/></g>
      <path d="M80,360 h600" stroke="${th}" stroke-width="2" opacity=".5"/>
      ${[200, 300, 460, 560].map((x) => `<rect x="${x - 26}" y="300" width="52" height="90" rx="6" fill="${h}" filter="url(#lea${id})"/><circle cx="${x}" cy="370" r="7" fill="url(#brass${id})"/>`).join('')}
      <g filter="url(#lea${id})"><path d="${rr(300, 560, 160, 120, 12)}" fill="${h}"/></g>
      ${mark(id, 380, 625, 22, `url(#foil${id})`)}
      <path d="M80,300 h600 l30,580 h-660z" fill="none" stroke="${th}" stroke-width="3"/>` };
  },
};
const ITEMS = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 1 });
  const out = {};
  for (const it of ITEMS) {
    const { W, H, svg } = P[it.kind](it.key.replace(/[^a-z0-9]/gi, ''), it.color);
    const doc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${svg}</svg>`;
    fs.writeFileSync(`svg/${it.key}.svg`, doc);
    await p.setViewportSize({ width: W, height: H });
    await p.setContent(`<html><body style="margin:0;background:transparent">${doc}</body></html>`);
    await p.screenshot({ path: `png/${it.key}.png`, omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
    out[it.key] = +(W / H).toFixed(3);
  }
  fs.writeFileSync('aspects.json', JSON.stringify(out, null, 1));
  await b.close();
})();
