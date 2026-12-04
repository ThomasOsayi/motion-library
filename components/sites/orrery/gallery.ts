/* Orrery gallery engine: one three.js scene with a generated room per chapter (only the current one
   is visible), a generated watch in each, camera dolly transitions through a veil, a white "product"
   mode for the Discover view, and studio stills rendered from the same watch for the editorial page.
   Everything is primitives + canvas textures: no models, no HDR files. DPR capped at 1.5. */

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { makeWatch, type Watch, type WatchOpts } from "@/lib/patterns/watch-3d";
import type { Chapter } from "./content";

type Room = { group: THREE.Group; decor: THREE.Object3D[]; watches: Watch[]; hero: THREE.Object3D; tick: (t: number) => void; bg: string; dark: boolean };

const W = 14, H = 8, D = 28;
const CAM_Z = 9, CAM_Y = 1.75, HERO_Y = 1.95;

function shade(hex: string, k: number) {
  const c = new THREE.Color(hex);
  if (k < 0) c.multiplyScalar(1 + k); else c.lerp(new THREE.Color("#fff"), k);
  return c;
}

function archPath(path: THREE.Path | THREE.Shape, cx: number, y0: number, w: number, h: number, hole = false) {
  const r = w / 2, top = y0 + h - r;
  if (!hole) {
    path.moveTo(cx - r, y0); path.lineTo(cx + r, y0); path.lineTo(cx + r, top);
    path.absarc(cx, top, r, 0, Math.PI, false); path.lineTo(cx - r, y0);
  } else {
    path.moveTo(cx - r, y0); path.lineTo(cx - r, top);
    path.absarc(cx, top, r, Math.PI, 0, true); path.lineTo(cx + r, y0); path.lineTo(cx - r, y0);
  }
  return path;
}

function blobTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(0,0,0,.55)"); r.addColorStop(0.5, "rgba(0,0,0,.22)"); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); return t;
}

function glowTexture(color = "255,255,255") {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!;
  g.filter = "blur(10px)";
  g.fillStyle = `rgba(${color},1)`; g.fillRect(22, 22, 84, 84);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function sketchTexture(seed: number) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 340;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 256, 340);
  g.strokeStyle = "rgba(40,36,30,.75)"; g.fillStyle = "rgba(40,36,30,.75)"; g.lineWidth = 1;
  const cx = 128, cy = 150 + (seed % 3) * 6;
  const rr = [86, 74, 62, 20 + seed * 3];
  rr.forEach((r) => { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke(); });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.sin(a) * 62, cy - Math.cos(a) * 62); g.lineTo(cx + Math.sin(a) * 74, cy - Math.cos(a) * 74); g.stroke(); }
  g.setLineDash([4, 4]); g.beginPath(); g.moveTo(20, cy); g.lineTo(236, cy); g.moveTo(cx, 40); g.lineTo(cx, 270); g.stroke(); g.setLineDash([]);
  g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(seed) * 50, cy - Math.cos(seed) * 50); g.stroke();
  g.font = "10px Georgia, serif"; g.fillText(`PL. ${seed + 11}  ·  1:1`, 20, 300); g.fillText("ORRERY ATELIER", 150, 300);
  g.strokeRect(12, 12, 232, 316);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export type GalleryOpts = {
  chapters: Chapter[];
  reduced?: boolean;
  phone?: boolean;
  onVeil?: (opacity: number, color: string) => void;
};

export function makeGallery(canvas: HTMLCanvasElement, o: GalleryOpts) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.fog = new THREE.Fog("#d9c6ae", 12, 34);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  camera.position.set(0, CAM_Y, CAM_Z);
  const look = new THREE.Vector3(0, CAM_Y + 0.15, 0);

  const hemi = new THREE.HemisphereLight("#fff6ea", "#bfa98f", 2.2);
  const sun = new THREE.DirectionalLight("#fff1dc", 1.6);
  sun.position.set(-4, 9, 7);
  const fill = new THREE.PointLight("#ffe9cf", 6, 12, 1.6);
  fill.position.set(2, 3.5, 4.5);
  scene.add(hemi, sun, fill);

  const disposables: { dispose: () => void }[] = [env, pmrem];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);
  const blob = keep(blobTexture());
  const lam = (c: THREE.ColorRepresentation, extra: THREE.MeshLambertMaterialParameters = {}) => keep(new THREE.MeshLambertMaterial({ color: c, ...extra }));
  const std = (p: THREE.MeshStandardMaterialParameters) => keep(new THREE.MeshStandardMaterial(p));
  const geo = <T extends THREE.BufferGeometry>(g: T) => keep(g);

  /* ---------- shared bits ---------- */
  const shell = (c: Chapter, opts: { back?: boolean; ceiling?: boolean } = {}) => {
    const g = new THREE.Group();
    const floor = new THREE.Mesh(geo(new THREE.PlaneGeometry(W * 3, D * 2)), lam(shade(c.wall, -0.08)));
    floor.rotation.x = -Math.PI / 2; g.add(floor);
    if (opts.ceiling !== false) {
      const ceil = new THREE.Mesh(geo(new THREE.PlaneGeometry(W, D)), lam(shade(c.wall, 0.06)));
      ceil.rotation.x = Math.PI / 2; ceil.position.y = H; g.add(ceil);
      for (const s of [-1, 1]) {
        const wall = new THREE.Mesh(geo(new THREE.PlaneGeometry(D, H)), lam(shade(c.wall, s < 0 ? -0.02 : -0.05)));
        wall.rotation.y = s * -Math.PI / 2; wall.position.set(s * W / 2, H / 2, 0); g.add(wall);
      }
    }
    if (opts.back !== false) {
      const back = new THREE.Mesh(geo(new THREE.PlaneGeometry(W, H)), lam(shade(c.wall, 0.03)));
      back.position.set(0, H / 2, -D / 2 + 4); g.add(back);
    }
    return g;
  };
  const shadowUnder = (x: number, z: number, s: number, y = 0.01) => {
    const m = new THREE.Mesh(geo(new THREE.PlaneGeometry(s, s * 0.7)), keep(new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false })));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return m;
  };
  const curtain = (w: number, h: number, color: string, amp = 0.18, opacity = 0.6) => {
    const pg = geo(new THREE.PlaneGeometry(w, h, 48, 1));
    const p = pg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 7) * amp + Math.sin(p.getX(i) * 2.3) * amp * 0.6);
    pg.computeVertexNormals();
    return new THREE.Mesh(pg, lam(color, { transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }));
  };
  const archWall = (c: Chapter, arches: { x: number; w: number; h: number }[], depth = 0.5, color?: THREE.Color) => {
    const s = new THREE.Shape(); s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(W / 2, H); s.lineTo(-W / 2, H); s.lineTo(-W / 2, 0);
    arches.forEach((a) => s.holes.push(archPath(new THREE.Path(), a.x, 0, a.w, a.h, true) as THREE.Path));
    const m = new THREE.Mesh(geo(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3, curveSegments: 24 })), lam(color ?? shade(c.wall, 0.04)));
    return m;
  };
  const archFrame = (w: number, h: number, t: number, depth: number, mat: THREE.Material) => {
    // one closed U-shaped contour: outer arch up and over, inner arch back
    const r = w / 2, top = h - r, ri = r - t, s = new THREE.Shape();
    s.moveTo(-r, 0); s.lineTo(-r, top); s.absarc(0, top, r, Math.PI, 0, true); s.lineTo(r, 0);
    s.lineTo(ri, 0); s.lineTo(ri, top); s.absarc(0, top, ri, 0, Math.PI, false); s.lineTo(-ri, 0); s.lineTo(-r, 0);
    return new THREE.Mesh(geo(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 24 })), mat);
  };
  const niche = (w: number, h: number, color: THREE.Color) => {
    const s = archPath(new THREE.Shape(), 0, 0, w, h) as THREE.Shape;
    return new THREE.Mesh(geo(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 20 })), lam(color));
  };
  const plinth = (r: number, h: number, color: THREE.Color) => {
    const m = new THREE.Mesh(geo(new THREE.CylinderGeometry(r, r, h, 48)), lam(color));
    m.position.y = h / 2; return m;
  };
  const addWatch = (room: Room, opts: WatchOpts, scale: number, pos: [number, number, number]) => {
    const w = makeWatch({ texSize: o.phone ? 384 : 512, ...opts });
    w.group.scale.setScalar(scale); w.group.position.set(...pos);
    room.group.add(w.group); room.watches.push(w); disposables.push(w);
    return w;
  };

  /* ---------- rooms ---------- */
  const build = (c: Chapter | null, i: number): Room => {
    const group = new THREE.Group();
    const room: Room = { group, decor: [], watches: [], hero: group, tick: () => {}, bg: c?.bg ?? "#d9c6ae", dark: false };
    const kind = c?.room ?? "hall";
    const C = c ?? ({ wall: "#eadbc7", bg: "#d9c6ae", accent: "#c9a464" } as Chapter);
    const decor = new THREE.Group(); group.add(decor);
    const brass = std({ color: C.accent, metalness: 1, roughness: 0.28 });

    if (kind === "hall") {
      decor.add(shell(C, { back: false }));
      const back = archWall(C, [{ x: -3.6, w: 2.4, h: 4.4 }, { x: 0, w: 3, h: 5.2 }, { x: 3.6, w: 2.4, h: 4.4 }], 0.7);
      back.position.z = -6; decor.add(back);
      const glow = new THREE.Mesh(geo(new THREE.PlaneGeometry(W, H)), keep(new THREE.MeshBasicMaterial({ color: "#fbf3e8" })));
      glow.position.set(0, H / 2, -9); decor.add(glow);
      for (const x of [-3.6, 3.6]) { const cu = curtain(2.3, 4.6, "#f6eee3", 0.08, 0.7); cu.position.set(x, 2.3, -6.6); decor.add(cu); }
      const pillar = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.55, 0.55, H, 32)), lam(shade(C.wall, 0.02)));
      pillar.position.set(0, H / 2, -3.2); decor.add(pillar);
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
        const n = niche(1.6, 3.8, shade(C.wall, 0.07)); n.rotation.y = s * -Math.PI / 2; n.position.set(s * (W / 2 - 0.02), 0, 4 - k * 3.4 + s * 0.8); decor.add(n);
      }
      room.hero = pillar;
    }

    if (kind === "orbits") {
      decor.add(shell(C));
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
        const cu = curtain(3.2, H, "#fbf6ef", 0.16, 0.55); cu.rotation.y = s * -Math.PI / 2 + s * 0.12; cu.position.set(s * (W / 2 - 1.4 - k * 0.15), H / 2, 3 - k * 3.6); decor.add(cu);
      }
      const rings = new THREE.Group(); rings.position.set(0, HERO_Y, 0);
      const ringDefs = [[1.45, 0.25, 0.1], [1.95, -0.55, 0.5], [2.5, 0.9, -0.3]];
      ringDefs.forEach(([r, rx, rz], k) => {
        const ring = new THREE.Group();
        const t = new THREE.Mesh(geo(new THREE.TorusGeometry(r, 0.018, 8, 128)), brass); ring.add(t);
        const planet = new THREE.Mesh(geo(new THREE.SphereGeometry(0.07 + k * 0.03, 24, 16)), brass); planet.position.x = r; ring.add(planet);
        ring.rotation.set(Math.PI / 2 + rx, 0, rz); ring.userData.speed = 0.22 / (k + 1); rings.add(ring);
      });
      decor.add(rings);
      const stand = plinth(0.5, 0.9, shade(C.wall, 0.05)); stand.position.set(0, 0.45, 0); decor.add(stand);
      const rod = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 8)), brass); rod.position.set(0, 1.2, 0); decor.add(rod);
      decor.add(shadowUnder(0, 0, 2.4));
      room.tick = () => rings.children.forEach((r) => { r.rotateZ(r.userData.speed * 0.016); });
    }

    if (kind === "hoops") {
      decor.add(shell(C));
      const hoops = new THREE.Group();
      for (let k = 0; k < 9; k++) {
        const r = 2.4 + (k % 2) * 0.12;
        const t = new THREE.Mesh(geo(new THREE.TorusGeometry(r, 0.035, 10, 120)), brass);
        t.position.set(0, HERO_Y, -0.8 - k * 1.5); t.userData.z = t.position.z; hoops.add(t);
      }
      decor.add(hoops);
      for (let k = 0; k < 10; k++) for (const s of [-1, 1]) {
        const tile = new THREE.Mesh(geo(new THREE.BoxGeometry(0.1, 1.6, 1.6)), lam(shade(C.wall, (k + (s > 0 ? 1 : 0)) % 2 ? -0.1 : 0.05)));
        tile.position.set(s * (W / 2 - 0.05), 1, 6 - k * 1.7); decor.add(tile);
      }
      room.tick = (t) => hoops.children.forEach((h, k) => { h.position.z = h.userData.z + Math.sin(t * 0.6 + k * 0.5) * 0.12; });
    }

    if (kind === "sheets") {
      decor.add(shell(C));
      for (const s of [-1, 1]) { const col = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.9, 0.9, H, 40)), lam(shade(C.wall, 0.05))); col.position.set(s * 5.4, H / 2, -2); decor.add(col); }
      const band = new THREE.Mesh(geo(new THREE.BoxGeometry(W, 0.2, 0.5)), lam(shade(C.wall, 0.1))); band.position.set(0, 0.1, -9.8); decor.add(band);
      const sheets = new THREE.Group(); sheets.position.set(0, HERO_Y, 0);
      for (let k = 0; k < 7; k++) {
        const pg = geo(new THREE.PlaneGeometry(1.25, 1.65, 10, 1));
        const p = pg.attributes.position as THREE.BufferAttribute;
        for (let v = 0; v < p.count; v++) p.setZ(v, Math.pow(p.getX(v), 2) * 0.35 * (k % 2 ? 1 : -1));
        pg.computeVertexNormals();
        const m = new THREE.Mesh(pg, lam("#ffffff", { map: keep(sketchTexture(k)), side: THREE.DoubleSide }));
        const a = (k / 7) * Math.PI * 2;
        m.userData = { a, r: 2.6 + (k % 3) * 0.5, y: Math.sin(k * 1.7) * 1.3, spin: 0.2 + (k % 3) * 0.1 };
        sheets.add(m);
      }
      decor.add(sheets);
      room.tick = (t) => sheets.children.forEach((m) => {
        const u = m.userData; const a = u.a + t * 0.08;
        m.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 0.5 + u.a) * 0.15, Math.sin(a) * u.r * 0.8 - 0.8);
        m.rotation.set(Math.sin(t * u.spin + u.a) * 0.5, -a + Math.PI / 2, Math.cos(t * u.spin) * 0.4);
      });
    }

    if (kind === "night") {
      room.dark = true;
      const stars = geo(new THREE.BufferGeometry());
      const n = o.phone ? 350 : 700, arr = new Float32Array(n * 3);
      for (let k = 0; k < n; k++) { arr[k * 3] = (Math.random() - 0.5) * 40; arr[k * 3 + 1] = Math.random() * 22 - 4; arr[k * 3 + 2] = -6 - Math.random() * 20; }
      stars.setAttribute("position", new THREE.BufferAttribute(arr, 3));
      decor.add(new THREE.Points(stars, keep(new THREE.PointsMaterial({ color: "#ffffff", size: 0.05, sizeAttenuation: true, transparent: true, opacity: 0.8, fog: false }))));
      const plat = new THREE.Mesh(geo(new THREE.BoxGeometry(30, 0.8, 3)), lam("#d9d5ce"));
      plat.position.set(0, 0.2, -3.5); plat.rotation.z = -0.26; decor.add(plat);
      const glow = new THREE.Mesh(geo(new THREE.PlaneGeometry(3.8, 4.4)), keep(new THREE.MeshBasicMaterial({ map: keep(glowTexture("238,234,228")), transparent: true, fog: false })));
      glow.position.set(0, HERO_Y + 0.1, -1.6); decor.add(glow);
      const sweep = new THREE.Mesh(geo(new THREE.TorusGeometry(2.2, 0.06, 8, 64, Math.PI * 0.7)), lam("#e8e4dd"));
      sweep.position.set(-0.6, HERO_Y + 1.4, -2.4); sweep.rotation.z = 0.9; decor.add(sweep);
      room.tick = (t) => { sweep.rotation.z = 0.9 + Math.sin(t * 0.3) * 0.08; };
    }

    if (kind === "ribbons") {
      decor.add(shell(C, { ceiling: false, back: false }));
      const back = new THREE.Mesh(geo(new THREE.PlaneGeometry(60, 30)), lam(shade(C.wall, 0.04))); back.position.set(0, 10, -14); decor.add(back);
      const arch = archFrame(3.6, 6.4, 0.25, 0.3, lam(shade(C.wall, 0.08))); arch.position.set(1.8, 0, -8); decor.add(arch);
      const rockMat = lam("#f1eee8");
      for (let k = 0; k < 7; k++) {
        const rg = geo(new THREE.IcosahedronGeometry(0.6 + (k % 3) * 0.35, 1));
        const p = rg.attributes.position as THREE.BufferAttribute;
        for (let v = 0; v < p.count; v++) { const f = 0.8 + ((Math.sin(v * 12.9 + k) + 1) / 2) * 0.35; p.setXYZ(v, p.getX(v) * f, p.getY(v) * f * 0.7, p.getZ(v) * f); }
        rg.computeVertexNormals();
        const rock = new THREE.Mesh(rg, rockMat);
        rock.position.set(((k * 2.3) % 9) - 4.5, 0.15, -1.5 - (k % 4) * 1.6); rock.rotation.y = k; decor.add(rock);
      }
      const helix = (r: number, turns: number, h: number, ph: number) => new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, k) => {
        const u = k / 39, a = ph + u * turns * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * r * (1 - u * 0.25), u * h - h * 0.45, Math.sin(a) * r * 0.85);
      }));
      const ribbons = new THREE.Group(); ribbons.position.set(0, HERO_Y, -1.1);
      const gold = std({ color: "#d9b268", metalness: 1, roughness: 0.18 });
      const white = lam("#f4f1ec");
      ribbons.add(new THREE.Mesh(geo(new THREE.TubeGeometry(helix(2.15, 1.3, 5.6, 0), 160, 0.16, 16, false)), gold));
      ribbons.add(new THREE.Mesh(geo(new THREE.TubeGeometry(helix(2.7, 1.1, 5.2, 2.4), 160, 0.22, 16, false)), white));
      decor.add(ribbons);
      room.tick = (t) => { ribbons.rotation.y = t * 0.12; };
    }

    if (kind === "arches") {
      decor.add(shell(C, { back: true }));
      const mat = lam(shade(C.wall, 0.06));
      for (let k = 0; k < 6; k++) { const a = archFrame(5.2 - k * 0.15, 6.6, 0.32, 0.45, mat); a.position.set(0, 0, 1 - k * 2.2); decor.add(a); }
      const stand = plinth(0.42, 1.1, shade(C.wall, 0.08)); decor.add(stand);
      decor.add(shadowUnder(0, 0, 2.2));
      const cu = curtain(5, H, "#fffaf4", 0.12, 0.5); cu.position.set(0, H / 2, -11); decor.add(cu);
    }

    if (kind === "pillars") {
      decor.add(shell(C));
      for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
        const p = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.42, 0.42, H, 32)), lam(shade(C.wall, 0.04)));
        p.position.set(s * 3.6, H / 2, 2 - k * 3.2); decor.add(p);
      }
      const pool = new THREE.Mesh(geo(new THREE.PlaneGeometry(5.2, 12)), std({ color: "#2c3a31", metalness: 0.2, roughness: 0.12 }));
      pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.02, -3); decor.add(pool);
      const rim = new THREE.Mesh(geo(new THREE.BoxGeometry(5.6, 0.12, 12.4)), lam(shade(C.wall, 0.08))); rim.position.set(0, 0.0, -3); decor.add(rim);
      pool.position.y = 0.07;
    }

    if (kind === "trio") {
      decor.add(shell(C));
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
        const n = niche(1.6, 3.6, shade(C.wall, 0.07)); n.rotation.y = s * -Math.PI / 2; n.position.set(s * (W / 2 - 0.02), 0, 3 - k * 3.4 + s * 0.8); decor.add(n);
      }
      const sx = o.phone ? 1.45 : 2.3;
      [[-sx, 0.85], [0, 1.15], [sx, 0.85]].forEach(([x, h]) => { const p = plinth(0.55, h, shade(C.wall, 0.06)); p.position.x = x; decor.add(p); decor.add(shadowUnder(x, 0, 2)); });
    }

    // the hero watch(es)
    if (c) {
      if (kind === "trio") {
        addWatch(room, { metal: "steel", dial: "#e8e9ea", ink: "#202226", indices: "bars", strap: "#232326", timeOffset: 0 }, o.phone ? 0.32 : 0.42, [o.phone ? -1.45 : -2.3, 1.9, 0]);
        const hero = addWatch(room, c.watch, 0.5, [0, 2.3, 0]);
        addWatch(room, { metal: "rose", dial: "#f2e2d8", ink: "#6b4436", indices: "dots", strap: "#6e4a3a" }, o.phone ? 0.32 : 0.42, [o.phone ? 1.45 : 2.3, 1.9, 0]);
        room.hero = hero.group;
      } else {
        const y = kind === "arches" ? 1.95 : kind === "orbits" ? HERO_Y : kind === "pillars" ? 1.7 : HERO_Y;
        room.hero = addWatch(room, c.watch, 0.58, [0, y, 0.3]).group;
      }
    }
    room.decor = [decor];
    group.visible = false;
    group.userData.index = i;
    scene.add(group);
    return room;
  };

  const rooms: Room[] = [build(null, 0), ...o.chapters.map((c, i) => build(c, i + 1))];

  // dust motes
  const dustGeo = geo(new THREE.BufferGeometry());
  const dn = o.phone ? 90 : 180, darr = new Float32Array(dn * 3);
  for (let k = 0; k < dn; k++) { darr[k * 3] = (Math.random() - 0.5) * 10; darr[k * 3 + 1] = Math.random() * 6; darr[k * 3 + 2] = Math.random() * 10 - 4; }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(darr, 3));
  const dust = new THREE.Points(dustGeo, keep(new THREE.PointsMaterial({ color: "#ffffff", size: 0.025, transparent: true, opacity: 0.7, depthWrite: false })));
  scene.add(dust);

  // product mode extras
  const productShadow = new THREE.Mesh(geo(new THREE.PlaneGeometry(2.4, 0.5)), keep(new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, opacity: 0.6, fog: false })));
  productShadow.visible = false; scene.add(productShadow);

  /* ---------- state ---------- */
  let current = 0, product = false, productScroll = 0, spin = 0, spinV = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const dolly = { z: 0, fov: 40 };
  const productAnim = { k: 0 };
  let saved: { pos: THREE.Vector3; scale: number } | null = null;

  const applyRoom = (i: number) => {
    rooms.forEach((r, k) => (r.group.visible = k === i));
    const r = rooms[i];
    const bg = new THREE.Color(r.bg);
    scene.background = bg;
    (scene.fog as THREE.Fog).color.copy(bg);
    (scene.fog as THREE.Fog).near = r.dark ? 14 : 12;
    (scene.fog as THREE.Fog).far = r.dark ? 60 : 34;
    hemi.intensity = r.dark ? 0.7 : 2.2;
    hemi.groundColor.copy(shade(r.bg, -0.15));
    sun.intensity = r.dark ? 2.2 : 1.6;
    fill.intensity = r.dark ? 14 : 6;
    dust.visible = !r.dark;
    current = i;
  };
  applyRoom(0);

  let w = 0, h = 0;
  const resize = () => {
    w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  // keep the watch filling a sensible share of the screen on tall phones
  const fitZ = () => (camera.aspect < 0.75 ? CAM_Z + (0.75 - camera.aspect) * 7 : CAM_Z);

  const clock = new THREE.Clock();
  let raf = 0, running = true, last = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!running) return;
    const now = performance.now();
    if (o.reduced && now - last < 250) return; // reduced motion: a few frames a second for the hands
    last = now;
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;
    const r = rooms[current];
    if (!o.reduced) r.tick(t);
    const date = new Date();
    r.watches.forEach((wt, k) => {
      wt.update(date);
      if (!product) { wt.group.rotation.y = Math.sin(t * 0.35 + k) * 0.22 + pointer.x * 0.25; wt.group.rotation.x = -0.08 + pointer.y * 0.1; }
    });
    if (product) {
      spin += spinV; spinV *= 0.92;
      if (!o.reduced && Math.abs(spinV) < 0.0005) spin += 0.002;
      const hero = r.hero;
      hero.rotation.y = spin; hero.rotation.x = 0;
      const k = productAnim.k;
      const vis = 2 * Math.tan((camera.fov * Math.PI) / 360) * 6.5;
      hero.position.y = 2.05 + productScroll * vis * 0.75 + (1 - k) * -0.3;
      hero.scale.setScalar((o.phone ? 0.42 : 0.4) * (0.75 + 0.25 * k));
      productShadow.position.set(0, hero.position.y - 0.95, 0.3);
      (productShadow.material as THREE.MeshBasicMaterial).opacity = 0.5 * k * Math.max(0, 1 - productScroll * 3);
      camera.position.set(0, 1.75, 6.5 + 0.3);
      camera.fov = 40; camera.updateProjectionMatrix();
      camera.lookAt(0, 1.75, 0);
    } else {
      const z = fitZ() + dolly.z;
      camera.position.set(pointer.x * 0.35, CAM_Y + pointer.y * 0.18, z);
      if (camera.fov !== dolly.fov) { camera.fov = dolly.fov; camera.updateProjectionMatrix(); }
      camera.lookAt(look);
      dust.rotation.y = t * 0.01;
      dust.position.y = Math.sin(t * 0.2) * 0.1;
    }
    renderer.render(scene, camera);
  };

  const compile = () => { rooms.forEach((r) => (r.group.visible = true)); renderer.compile(scene, camera); applyRoom(current); };

  return {
    rooms,
    get index() { return current; },
    start: () => { compile(); raf = requestAnimationFrame(frame); },
    resize,
    setPointer: (nx: number, ny: number) => { pointer.tx = nx; pointer.ty = ny; },
    pause: (v: boolean) => { running = !v; },
    show: (i: number) => applyRoom(i),
    dolly,
    nudgeSpin: (dx: number) => { spinV += dx; },
    productAnim,
    setProduct: (v: boolean) => {
      product = v;
      const r = rooms[current];
      r.decor.forEach((d) => (d.visible = !v));
      r.watches.forEach((wt) => (wt.group.visible = !v || wt.group === r.hero));
      productShadow.visible = v; dust.visible = !v && !r.dark;
      if (v) {
        saved = { pos: r.hero.position.clone(), scale: r.hero.scale.x };
        scene.background = new THREE.Color("#ffffff"); scene.fog = null;
        hemi.intensity = 2.4; hemi.groundColor.set("#d8d2ca"); sun.intensity = 1.8; spin = 0; spinV = 0; productScroll = 0;
        if (rooms[current].watches.length > 1) r.watches.forEach((wt) => { if (wt.group !== r.hero) wt.group.visible = false; });
        r.hero.position.x = 0; r.hero.position.z = 0.3;
      } else {
        if (saved) { r.hero.position.copy(saved.pos); r.hero.scale.setScalar(saved.scale); }
        r.hero.rotation.set(0, 0, 0);
        scene.fog = new THREE.Fog(r.bg, 12, 34);
        applyRoom(current);
      }
    },
    setProductScroll: (p: number) => { productScroll = p; },
    /* studio stills of a chapter watch, rendered once on a throwaway renderer */
    stills: (i: number, size: [number, number] = [720, 900]): string[] => {
      const c = rooms[i];
      if (!c || i === 0) return [];
      const ch = o.chapters[i - 1];
      const cv = document.createElement("canvas"); cv.width = size[0]; cv.height = size[1];
      const rr = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
      rr.toneMapping = THREE.NeutralToneMapping; rr.outputColorSpace = THREE.SRGBColorSpace;
      const sc = new THREE.Scene();
      const pm = new THREE.PMREMGenerator(rr); const ev = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environment = ev;
      sc.add(new THREE.HemisphereLight("#fff6ea", "#5a4a3a", 1.4));
      const key = new THREE.DirectionalLight("#fff0da", 3); key.position.set(-3, 4, 5); sc.add(key);
      const wt = makeWatch({ texSize: 1024, ...ch.watch });
      sc.add(wt.group);
      const cam = new THREE.PerspectiveCamera(30, size[0] / size[1], 0.1, 50);
      const shots: { bg: string; pos: [number, number, number]; rot: [number, number, number]; look: [number, number, number] }[] = [
        { bg: ch.bg, pos: [0, 0, 7.2], rot: [-0.25, 0.5, 0.1], look: [0, 0, 0] },
        { bg: "#171310", pos: [0.5, 0.3, 3.6], rot: [0, -0.25, 0], look: [0.25, 0.15, 0] },
        { bg: shade(ch.bg, 0.4).getStyle(), pos: [0, 0, 8.5], rot: [-0.85, 0.2, 0.5], look: [0, 0, 0] },
        { bg: "#2a2420", pos: [0, 0, 7], rot: [0.1, -1.05, 0], look: [0, 0, 0] },
        { bg: "#120f0d", pos: [1.7, 0, 6.6], rot: [0.12, -0.55, 0.05], look: [1.7, 0, 0] },
      ];
      const out: string[] = [];
      wt.update(new Date());
      for (const s of shots) {
        sc.background = new THREE.Color(s.bg);
        wt.group.rotation.set(...s.rot);
        cam.position.set(...s.pos); cam.lookAt(new THREE.Vector3(...s.look));
        rr.render(sc, cam);
        out.push(cv.toDataURL("image/jpeg", 0.86));
      }
      wt.dispose(); ev.dispose(); pm.dispose(); rr.dispose(); rr.forceContextLoss();
      return out;
    },
    kill: () => {
      cancelAnimationFrame(raf);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
export type Gallery = ReturnType<typeof makeGallery>;
