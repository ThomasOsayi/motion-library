/* Pattern: xray-skeleton (see PATTERNS.md). No dependencies (Canvas 2D).
   A procedural human skeleton crawling on hands and knees in profile, rendered like a VHS x-ray:
   glowing bones, RGB channel split, sliced and displaced scanline bands, a rolling tracking bar,
   grain, frame jumps and the odd inverted flash. Every bone is drawn from code (two-bone IK for the
   limbs, a diagonal crawl gait, a chattering jaw), so there is no asset to license.

   const xr = makeXraySkeleton(640, 360);
   // in a rAF loop, draw a frame into any 2D context of that size:
   xr.draw(ctx, timeSeconds, { glitch: 0.6, x: 0.3 });   // x = where the pelvis starts (0..1 of width)
   Use the canvas as a WebGL texture, a <canvas> on the page, or a video-like tile. */

type V = { x: number; y: number };
const v = (x: number, y: number): V => ({ x, y });
const add = (a: V, b: V) => v(a.x + b.x, a.y + b.y);
const sub = (a: V, b: V) => v(a.x - b.x, a.y - b.y);
const len = (a: V) => Math.hypot(a.x, a.y);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type XrayOpts = { glitch?: number; x?: number; speed?: number; tint?: [string, string]; bg?: string };

export function makeXraySkeleton(W: number, H: number) {
  const mk = (w = W, h = H) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const bones = mk(), bctx = bones.getContext("2d")!;
  const tR = mk(), tRc = tR.getContext("2d")!;
  const tB = mk(), tBc = tB.getContext("2d")!;
  // grain tiles and scanlines, made once
  const grains = [0, 1, 2].map(() => {
    const c = mk(W >> 1, H >> 1), x = c.getContext("2d")!, d = x.createImageData(c.width, c.height);
    for (let i = 0; i < d.data.length; i += 4) { const g = Math.random() * 255; d.data[i] = g * 0.8; d.data[i + 1] = g * 0.75; d.data[i + 2] = g; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return c;
  });
  const scan = mk(), sx = scan.getContext("2d")!;
  sx.fillStyle = "rgba(0,0,0,0.55)";
  for (let y = 0; y < H; y += 3) sx.fillRect(0, y, W, 1);

  const U = H * 1.05;              // standing height in px
  const ground = H * 0.78;
  const P = (p: V, ox: number) => v(ox + p.x * U, ground - p.y * U); // body units -> px

  function ik(a: V, target: V, l1: number, l2: number, bendBack: boolean) {
    const d = sub(target, a); let D = len(d);
    const maxD = l1 + l2 - 1e-4;
    let t = target;
    if (D > maxD) { t = add(a, v(d.x / D * maxD, d.y / D * maxD)); D = maxD; }
    const ang = Math.atan2(t.y - a.y, t.x - a.x);
    const c = Math.min(1, Math.max(-1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D)));
    const off = Math.acos(c) * (bendBack ? 1 : -1);
    const e = v(a.x + Math.cos(ang + off) * l1, a.y + Math.sin(ang + off) * l1);
    return { joint: e, end: t };
  }

  function bone(c: CanvasRenderingContext2D, a: V, b: V, w: number) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const m1 = v(a.x + dx * 0.25, a.y + dy * 0.25), m2 = v(a.x + dx * 0.75, a.y + dy * 0.75);
    const k = w * 0.55;
    c.beginPath();
    c.moveTo(a.x + nx * w, a.y + ny * w);
    c.quadraticCurveTo(m1.x + nx * k, m1.y + ny * k, (a.x + b.x) / 2 + nx * k * 0.9, (a.y + b.y) / 2 + ny * k * 0.9);
    c.quadraticCurveTo(m2.x + nx * k, m2.y + ny * k, b.x + nx * w, b.y + ny * w);
    c.arc(b.x, b.y, w, Math.atan2(ny, nx), Math.atan2(ny, nx) - Math.PI, true);
    c.quadraticCurveTo(m2.x - nx * k, m2.y - ny * k, (a.x + b.x) / 2 - nx * k * 0.9, (a.y + b.y) / 2 - ny * k * 0.9);
    c.quadraticCurveTo(m1.x - nx * k, m1.y - ny * k, a.x - nx * w, a.y - ny * w);
    c.arc(a.x, a.y, w, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) - Math.PI, true);
    c.closePath();
    c.fill(); c.stroke();
    // marrow
    c.save(); c.globalAlpha *= 0.35; c.beginPath(); c.moveTo(a.x + dx * 0.15, a.y + dy * 0.15); c.lineTo(a.x + dx * 0.85, a.y + dy * 0.85); c.stroke(); c.restore();
  }
  const blob = (c: CanvasRenderingContext2D, p: V, rx: number, ry: number, rot: number) => { c.beginPath(); c.ellipse(p.x, p.y, rx, ry, rot, 0, Math.PI * 2); c.fill(); c.stroke(); };

  function limbPhase(q: number, S: number, L: number) {
    q = ((q % 1) + 1) % 1;
    if (q < 0.62) return { off: S / 2 - S * (q / 0.62), lift: 0 };
    const k = (q - 0.62) / 0.38, e = k * k * (3 - 2 * k);
    return { off: -S / 2 + S * e, lift: Math.sin(Math.PI * k) * L };
  }

  function drawSkeleton(t: number, x0: number) {
    const c = bctx;
    c.clearRect(0, 0, W, H);
    const T = 1.25, S = 0.13, p = t / T;
    const bob = Math.sin(p * Math.PI * 4) * 0.008;
    const hipB = v(0, 0.275 + bob * 0.6), shB = v(0.3, 0.315 - bob);
    const ox = x0;
    const hip = P(hipB, ox), sh = P(shB, ox);
    const lw = U * 0.011;
    c.lineJoin = "round"; c.lineCap = "round";
    const limb = (far: boolean) => {
      c.save();
      c.globalAlpha = far ? 0.42 : 1;
      const shift = far ? v(-U * 0.012, -U * 0.008) : v(0, 0);
      // arm
      const ap = limbPhase(p + (far ? 0.5 : 0), S, 0.05);
      const sp = add(sh, shift);
      const hand = P(v(shB.x + 0.05 + ap.off, 0.012 + ap.lift), ox);
      const arm = ik(sp, add(hand, shift), 0.172 * U, 0.157 * U, false);
      bone(c, sp, arm.joint, lw * 1.05); bone(c, arm.joint, arm.end, lw * 0.85);
      const wr = arm.end;
      for (let f = 0; f < 4; f++) {
        const a = -0.15 + f * 0.09 + (ap.lift > 0 ? 0.5 : 0);
        const k1 = v(wr.x + Math.cos(a) * U * 0.045, wr.y + Math.sin(a) * U * 0.02 + U * 0.006);
        const k2 = v(k1.x + Math.cos(a) * U * 0.035, k1.y + Math.sin(a) * U * 0.012);
        bone(c, wr, k1, lw * 0.32); bone(c, k1, k2, lw * 0.26);
      }
      // leg
      const lp = limbPhase(p + (far ? 0 : 0.5), S, 0.035);
      const hp = add(hip, shift);
      const knee = P(v(hipB.x + 0.03 + lp.off, 0.025 + lp.lift), ox);
      const leg = ik(hp, add(knee, shift), 0.245 * U, 0.001, true);
      const k = leg.end;
      bone(c, hp, k, lw * 1.35);
      c.beginPath(); c.ellipse(k.x, k.y, lw * 1.3, lw * 1.1, 0, 0, Math.PI * 2); c.fill(); c.stroke(); // patella
      const ank = v(k.x - U * 0.24, k.y - U * (0.035 + lp.lift * 0.6));
      bone(c, k, ank, lw * 1.05);
      bone(c, ank, v(ank.x - U * 0.03, ank.y + U * 0.035), lw * 0.7);
      for (let f = 0; f < 3; f++) bone(c, v(ank.x - U * 0.03, ank.y + U * 0.035), v(ank.x - U * (0.06 + f * 0.004), ank.y + U * (0.05 + f * 0.006)), lw * 0.3);
      c.restore();
    };
    // soft tissue: a faint body glow, the way flesh reads on an x-ray
    c.save(); c.filter = `blur(${Math.round(U * 0.03)}px)`; c.fillStyle = "rgba(120,150,255,0.13)";
    c.beginPath(); c.ellipse((hip.x + sh.x) / 2, (hip.y + sh.y) / 2 + U * 0.04, U * 0.22, U * 0.09, Math.atan2(sh.y - hip.y, sh.x - hip.x), 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(sh.x + U * 0.1, sh.y - U * 0.07, U * 0.07, U * 0.06, 0, 0, Math.PI * 2); c.fill();
    c.restore();
    c.fillStyle = "rgba(225,238,255,0.2)"; c.strokeStyle = "rgba(240,248,255,0.95)"; c.lineWidth = Math.max(1, U * 0.0028);
    limb(true);
    // spine: curve from sacrum to C7 with a slight arch
    const sac = P(v(hipB.x - 0.02, hipB.y + 0.012), ox), c7 = P(v(shB.x - 0.015, shB.y + 0.035), ox);
    const ctl = P(v((hipB.x + shB.x) / 2, Math.max(hipB.y, shB.y) + 0.055 + bob), ox);
    const at = (s: number) => v(lerp(lerp(sac.x, ctl.x, s), lerp(ctl.x, c7.x, s), s), lerp(lerp(sac.y, ctl.y, s), lerp(ctl.y, c7.y, s), s));
    const verts: V[] = [];
    for (let i = 0; i <= 17; i++) verts.push(at(i / 17));
    // ribs (far side first, dimmer)
    for (const far of [true, false]) {
      c.save(); c.globalAlpha = far ? 0.35 : 0.85;
      for (let r = 0; r < 11; r++) {
        const vi = verts[17 - 1 - r];
        const dropF = 0.085 + Math.sin((r / 10) * Math.PI) * 0.04;
        const end = v(vi.x + U * (0.05 - r * 0.004) + (far ? -U * 0.01 : 0), vi.y + U * dropF);
        const cp = v(vi.x - U * 0.04, vi.y + U * dropF * 0.85);
        c.beginPath(); c.moveTo(vi.x, vi.y); c.quadraticCurveTo(cp.x, cp.y, end.x, end.y);
        c.lineWidth = U * 0.0085; c.strokeStyle = "rgba(235,245,255,0.75)"; c.stroke();
        c.lineWidth = U * 0.003; c.strokeStyle = "rgba(255,255,255,0.9)"; c.stroke();
      }
      c.restore();
    }
    // sternum
    c.save(); c.globalAlpha = 0.8;
    const s0 = add(verts[15], v(U * 0.06, U * 0.1)), s1 = add(verts[8], v(U * 0.035, U * 0.13));
    bone(c, s0, s1, lw * 0.8);
    c.restore();
    c.lineWidth = Math.max(1, U * 0.0028); c.strokeStyle = "rgba(240,248,255,0.95)";
    verts.forEach((pt, i) => {
      const nxt = verts[Math.min(17, i + 1)], prv = verts[Math.max(0, i - 1)];
      const ang = Math.atan2(nxt.y - prv.y, nxt.x - prv.x);
      c.save(); c.translate(pt.x, pt.y); c.rotate(ang);
      const s = U * (0.011 - i * 0.0002);
      c.beginPath(); c.roundRect(-s * 0.9, -s * 0.7, s * 1.8, s * 1.4, s * 0.4); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, -s * 0.7); c.lineTo(-s * 0.6, -s * 1.9); c.stroke(); // spinous process
      c.restore();
    });
    // pelvis
    c.save();
    { const pc = P(v(hipB.x + 0.005, hipB.y + 0.02), ox);
      c.beginPath(); c.moveTo(pc.x - U * 0.07, pc.y - U * 0.035); c.quadraticCurveTo(pc.x - U * 0.01, pc.y - U * 0.075, pc.x + U * 0.065, pc.y - U * 0.03);
      c.quadraticCurveTo(pc.x + U * 0.03, pc.y + U * 0.0, pc.x + U * 0.02, pc.y + U * 0.05); c.lineTo(pc.x - U * 0.02, pc.y + U * 0.06);
      c.quadraticCurveTo(pc.x - U * 0.03, pc.y + U * 0.01, pc.x - U * 0.07, pc.y - U * 0.035); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "rgba(10,14,30,0.85)"; blob(c, v(pc.x + U * 0.005, pc.y + U * 0.032), U * 0.016, U * 0.011, -0.3); }
    c.restore();
    c.beginPath(); c.moveTo(sac.x, sac.y); c.lineTo(sac.x - U * 0.05, sac.y + U * 0.035); c.lineTo(sac.x - U * 0.005, sac.y + U * 0.045); c.closePath(); c.fill(); c.stroke();
    // scapula + clavicle
    c.save(); c.globalAlpha = 0.7;
    c.beginPath(); c.moveTo(sh.x - U * 0.09, sh.y - U * 0.02); c.lineTo(sh.x + U * 0.005, sh.y - U * 0.035); c.lineTo(sh.x - U * 0.055, sh.y + U * 0.045); c.closePath(); c.fill(); c.stroke();
    c.restore();
    bone(c, sh, add(sh, v(U * 0.075, U * 0.04)), lw * 0.55);
    // neck + skull
    const look = Math.sin(t * 1.7) * 0.04;
    const base = add(c7, v(U * 0.045, -U * 0.04));
    for (let i = 1; i <= 4; i++) {
      const q = v(lerp(c7.x, base.x, i / 5), lerp(c7.y, base.y, i / 5));
      c.beginPath(); c.roundRect(q.x - U * 0.009, q.y - U * 0.007, U * 0.018, U * 0.014, U * 0.004); c.fill(); c.stroke();
    }
    c.save();
    c.translate(base.x + U * 0.05, base.y - U * 0.03); c.rotate(0.3 + look);
    const k = U * 0.78;
    c.beginPath(); c.ellipse(-k * 0.015, -k * 0.012, k * 0.08, k * 0.064, -0.2, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); // face
    c.moveTo(k * 0.03, -k * 0.035); c.quadraticCurveTo(k * 0.09, -k * 0.02, k * 0.085, k * 0.03); c.lineTo(k * 0.06, k * 0.05); c.lineTo(k * 0.0, k * 0.045); c.closePath(); c.fill(); c.stroke();
    c.save(); c.fillStyle = "rgba(4,6,16,0.95)";
    c.beginPath(); c.ellipse(k * 0.048, -k * 0.012, k * 0.02, k * 0.018, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(k * 0.078, k * 0.008); c.lineTo(k * 0.07, k * 0.028); c.lineTo(k * 0.083, k * 0.026); c.fill();
    c.restore();
    const jaw = 0.12 + Math.max(0, Math.sin(t * 9)) * 0.12;
    c.save(); c.translate(-k * 0.005, k * 0.035); c.rotate(jaw);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(k * 0.012, k * 0.04); c.quadraticCurveTo(k * 0.05, k * 0.05, k * 0.075, k * 0.03); c.lineTo(k * 0.07, k * 0.02); c.quadraticCurveTo(k * 0.04, k * 0.03, k * 0.02, k * 0.02); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = "rgba(255,255,255,0.9)";
    for (let i = 0; i < 6; i++) c.fillRect(k * (0.028 + i * 0.0075), k * 0.014, k * 0.005, k * 0.008);
    c.restore();
    c.fillStyle = "rgba(255,255,255,0.9)";
    for (let i = 0; i < 6; i++) c.fillRect(k * (0.03 + i * 0.008), k * 0.04, k * 0.005, k * 0.008);
    c.restore();
    c.fillStyle = "rgba(225,238,255,0.2)";
    limb(false);
  }

  let jump = 0, flash = 0, seed = 1;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function draw(ctx: CanvasRenderingContext2D, t: number, o: XrayOpts = {}) {
    const g = o.glitch ?? 0.6;
    seed = (Math.floor(t * 24) * 7919 + 13) % 2147483647 || 1;
    const speed = o.speed ?? 1;
    const T = 1.25, S = 0.13;
    const x0 = W * (o.x ?? 0.3) + (S / (0.62 * T)) * U * t * speed;
    drawSkeleton(t * speed, ((x0 + U * 0.6) % (W + U * 0.9)) - U * 0.6);
    // background
    ctx.save();
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; ctx.filter = "none";
    const bgG = ctx.createLinearGradient(0, 0, 0, H);
    bgG.addColorStop(0, o.bg ?? "#07080f"); bgG.addColorStop(0.7, "#0d0f1c"); bgG.addColorStop(1, "#05060a");
    ctx.fillStyle = bgG; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.18; ctx.fillStyle = "#3a4a7a"; ctx.fillRect(0, ground + H * 0.005, W, 1.5);
    // channel split
    if (rand() < 0.04 * (1 + g * 2)) jump = 3 + ((rand() * 4) | 0);
    if (rand() < 0.012 * (1 + g)) flash = 2;
    const shake = jump > 0 ? (rand() - 0.5) * H * 0.08 : 0;
    const split = (2 + g * 6) * (W / 640) * (jump > 0 ? 2.5 : 1) * (0.6 + 0.4 * Math.sin(t * 13));
    const [cA, cB] = o.tint ?? ["rgba(255,40,90,1)", "rgba(40,170,255,1)"];
    for (const [c, cc, col] of [[tR, tRc, cA], [tB, tBc, cB]] as const) {
      cc.globalCompositeOperation = "source-over"; cc.clearRect(0, 0, W, H); cc.drawImage(bones, 0, 0);
      cc.globalCompositeOperation = "source-in"; cc.fillStyle = col; cc.fillRect(0, 0, W, H);
      void c;
    }
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.55; ctx.filter = `blur(${Math.round(H / 60)}px)`; ctx.drawImage(bones, 0, shake); ctx.filter = "none";
    ctx.globalAlpha = 0.7; ctx.drawImage(tR, -split, shake); ctx.drawImage(tB, split, shake);
    ctx.globalAlpha = 0.75; ctx.drawImage(bones, 0, shake);
    // grain
    ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = 0.16 + g * 0.08;
    ctx.drawImage(grains[(t * 24 | 0) % 3], -rand() * 20, -rand() * 20, W + 20, H + 20);
    // tracking bar
    const by = ((t * 0.37) % 1.3) * H - H * 0.15, bh = H * 0.07;
    const bar = ctx.createLinearGradient(0, by, 0, by + bh);
    bar.addColorStop(0, "rgba(120,140,255,0)"); bar.addColorStop(0.5, "rgba(170,180,255,0.22)"); bar.addColorStop(1, "rgba(120,140,255,0)");
    ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1; ctx.fillStyle = bar; ctx.fillRect(0, by, W, bh);
    ctx.restore();
    // displaced slices (read back from the frame itself)
    const n = (jump > 0 ? 6 : 1) + Math.round(g * 3 * rand());
    for (let i = 0; i < n; i++) {
      if (rand() > 0.35 + g * 0.5 && jump <= 0) continue;
      const y = rand() * H, h = H * (0.008 + rand() * (jump > 0 ? 0.08 : 0.03)), dx = (rand() - 0.5) * W * (jump > 0 ? 0.12 : 0.04) * (0.5 + g);
      ctx.drawImage(ctx.canvas, 0, y, W, h, dx, y, W, h);
    }
    {
      const y = by + bh * 0.3, h = bh * 0.4;
      ctx.drawImage(ctx.canvas, 0, y, W, h, (rand() - 0.5) * W * 0.03, y, W, h);
    }
    ctx.save();
    ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = 0.45; ctx.drawImage(scan, 0, 0);
    if (flash > 0) { ctx.globalCompositeOperation = "difference"; ctx.globalAlpha = 0.85; ctx.fillStyle = "#e8e2ff"; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    if (jump > 0) jump--;
    if (flash > 0) flash--;
  }
  return { draw, width: W, height: H };
}
