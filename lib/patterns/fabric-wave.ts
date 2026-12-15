/* Pattern: hero-fabric-wave (see PATTERNS.md). Needs three.
   A real-time 3D sheet of patterned cloth that rolls in slow swells and rises out of the bottom of a hero, standing in
   for a pre-rendered fabric film. A subdivided plane lying in XZ is displaced on the CPU every frame by layered
   travelling sines plus a value-noise term (normals recomputed), lit by a hemisphere light, a warm key and a cool rim,
   and textured with a procedural repeat drawn to a canvas (default "marble": domain-warped periodic noise cut into
   colour bands with pale outlines, like a swirling print; "damask" and "paisley" draw motif repeats) plus a crinkle bump
   map. The canvas is transparent so the page colour shows behind the cloth.

   const wave = makeFabricWave(host, { palette: { ground: "#e9dcc6", motifs: ["#8b7a3c", "#c98d80", "#9aa39c"] }, pattern: "marble" });
   wave.rise(2.4);          // the sheet climbs from below (or opts.rise = 1 to start in place)
   wave.setScroll(p);       // optional 0..1, e.g. hero scroll progress: tips the camera down a little
   wave.kill();

   Pauses off screen (IntersectionObserver) and in hidden tabs; prefers-reduced-motion draws one still frame;
   phones (or opts.lite) get a coarser mesh, a smaller texture, a standard material and DPR 1. */

import * as THREE from "three";

export type FabricPalette = { ground: string; motifs: string[]; ink?: string };
export type FabricOpts = {
  palette?: FabricPalette;
  pattern?: "marble" | "damask" | "paisley";
  seed?: number;
  segments?: [number, number]; // desktop mesh resolution (x, z)
  liteSegments?: [number, number];
  lite?: boolean; // force the phone path
  amplitude?: number; // fold height multiplier
  speed?: number; // swell speed multiplier
  repeat?: [number, number]; // pattern repeats across the sheet
  rise?: number; // starting rise (0 = below the frame, 1 = in place)
  fov?: number;
  dpr?: number;
};

const DEF_PALETTE: FabricPalette = { ground: "#e8dcc5", motifs: ["#8a7a3a", "#c78b7f", "#98a29b", "#6f6a3c"], ink: "#f4ecdc" };

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/* ---------- procedural textile repeat ---------- */
function drawRepeat(size: number, pal: FabricPalette, kind: "damask" | "paisley", seed: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const R = rng(seed);
  const u = size / 512;
  g.fillStyle = pal.ground;
  g.fillRect(0, 0, size, size);
  // woven ground: faint warp and weft
  g.globalAlpha = 0.06;
  g.fillStyle = "#000";
  for (let i = 0; i < size; i += 3 * u) g.fillRect(i, 0, u, size);
  g.globalAlpha = 0.04;
  for (let i = 0; i < size; i += 4 * u) g.fillRect(0, i, size, u);
  g.globalAlpha = 1;

  const ink = pal.ink ?? "#f4ecdc";
  const m = pal.motifs;
  const pick = (i: number) => m[i % m.length];

  /* a paisley teardrop with a curled tip, drawn around (x, y) with scale s and rotation r */
  const paisley = (x: number, y: number, s: number, r: number, col: string, flip = 1) => {
    g.save();
    g.translate(x, y);
    g.rotate(r);
    g.scale(s * flip, s);
    g.beginPath();
    g.moveTo(0, 60);
    g.bezierCurveTo(-58, 58, -62, -10, -20, -40);
    g.bezierCurveTo(10, -62, 46, -74, 40, -102);
    g.bezierCurveTo(70, -70, 64, -10, 40, 22);
    g.bezierCurveTo(28, 44, 18, 60, 0, 60);
    g.fillStyle = col;
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = ink;
    g.globalAlpha = 0.85;
    g.beginPath();
    g.moveTo(-2, 42);
    g.bezierCurveTo(-36, 40, -40, -2, -12, -22);
    g.bezierCurveTo(8, -36, 30, -46, 30, -64);
    g.stroke();
    g.globalAlpha = 1;
    // inner drop
    g.beginPath();
    g.ellipse(4, 12, 12, 20, -0.5, 0, Math.PI * 2);
    g.fillStyle = ink;
    g.fill();
    g.beginPath();
    g.ellipse(4, 12, 6, 11, -0.5, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.restore();
  };

  /* an acanthus scroll: a thick tapered S-curve that ends in a spiral */
  const scroll = (x: number, y: number, s: number, r: number, col: string, flip = 1) => {
    g.save();
    g.translate(x, y);
    g.rotate(r);
    g.scale(s * flip, s);
    g.strokeStyle = col;
    g.lineCap = "round";
    const pts: [number, number][] = [];
    for (let t = 0; t <= 1; t += 0.02) {
      const a = t * Math.PI * 3.2;
      const rad = 70 * (1 - t * 0.85);
      pts.push([Math.cos(a) * rad + t * 40, Math.sin(a) * rad * 0.8 - t * 30]);
    }
    for (let i = 1; i < pts.length; i++) {
      g.lineWidth = 30 * (1 - i / pts.length) + 4;
      g.beginPath();
      g.moveTo(pts[i - 1][0], pts[i - 1][1]);
      g.lineTo(pts[i][0], pts[i][1]);
      g.stroke();
    }
    // leaf lobes along the outside
    g.fillStyle = col;
    for (let k = 0; k < 4; k++) {
      const p = pts[6 + k * 7];
      if (!p) break;
      g.beginPath();
      g.ellipse(p[0] * 1.18, p[1] * 1.18, 16 - k * 2.5, 7, Math.atan2(p[1], p[0]) + 1.2, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  };

  const wrapDraw = (fn: (dx: number, dy: number) => void) => {
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) fn(dx, dy);
  };

  // soft clouds of the motif colours underneath (printed-ground feel)
  for (let i = 0; i < 18; i++) {
    const x = R() * size, y = R() * size, rr = (50 + R() * 110) * u;
    const col = pick(i + 1);
    wrapDraw((dx, dy) => {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rr);
      gr.addColorStop(0, col + "a0");
      gr.addColorStop(1, col + "00");
      g.fillStyle = gr;
      g.fillRect(x + dx - rr, y + dy - rr, rr * 2, rr * 2);
    });
  }

  if (kind === "paisley") {
    const cells = 3;
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      const x = ((i + (j % 2) * 0.5) / cells) * size, y = (j / cells) * size + R() * 20 * u;
      const s = (0.75 + R() * 0.35) * u, r = R() * 6.28;
      wrapDraw((dx, dy) => paisley(x + dx, y + dy, s, r, pick(i + j), R() > 0.5 ? 1 : -1));
    }
    for (let k = 0; k < 6; k++) {
      const x = R() * size, y = R() * size, s = (0.45 + R() * 0.3) * u, r = R() * 6.28;
      wrapDraw((dx, dy) => scroll(x + dx, y + dy, s, r, pick(k + 2), R() > 0.5 ? 1 : -1));
    }
  } else {
    // damask: a mirrored stem with scrolls and a central drop, offset half a tile on alternate rows
    const motif = (cx: number, cy: number, s: number, ci: number) => {
      for (const f of [1, -1]) {
        scroll(cx + f * 18 * s, cy - 40 * s, 0.9 * s, f > 0 ? -0.4 : 0.4 + Math.PI, pick(ci), f);
        scroll(cx + f * 30 * s, cy + 70 * s, 0.6 * s, f > 0 ? 0.9 : Math.PI - 0.9, pick(ci + 1), f);
        paisley(cx + f * 58 * s, cy + 10 * s, 0.55 * s, f * 0.9, pick(ci + 2), f);
      }
      paisley(cx, cy + 20 * s, 0.7 * s, Math.PI, pick(ci + 3));
    };
    const pos: [number, number, number][] = [[0.25, 0.25, 1.35], [0.75, 0.75, 1.35], [0.75, 0.22, 0.8], [0.22, 0.75, 0.8]];
    pos.forEach(([px, py, sc], i) => wrapDraw((dx, dy) => motif(px * size + dx, py * size + dy, sc * u, i * 2 + 1)));
  }

  // pale outline glints, like a jacquard float catching light
  g.globalCompositeOperation = "soft-light";
  g.fillStyle = "#ffffff";
  for (let i = 0; i < 1400; i++) {
    g.globalAlpha = R() * 0.25;
    g.fillRect(R() * size, R() * size, (1 + R() * 3) * u, u);
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
  return c;
}


/* marbled swirl print: domain-warped periodic fbm cut into colour bands with pale outlines; tiles seamlessly */
function drawMarble(size: number, pal: FabricPalette, seed: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const img = g.createImageData(size, size);
  const R = rng(seed * 13 + 5);
  const N = 64, lat = new Float32Array(N * N);
  for (let i = 0; i < lat.length; i++) lat[i] = R() * 2 - 1;
  const pn = (x: number, y: number, P: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const m = (a: number) => ((a % P) + P) % P;
    const at = (a: number, b: number) => lat[(m(b) % N) * N + (m(a) % N)];
    const a = at(xi, yi), b = at(xi + 1, yi), cc = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * u + (cc - a) * v + (a - b - cc + d) * u * v;
  };
  const P0 = 4;
  const fbm = (x: number, y: number) => {
    let s = 0, a = 0.55, f = 1;
    for (let o = 0; o < 4; o++) { s += a * pn(x * f, y * f, P0 * f); a *= 0.5; f *= 2; }
    return s;
  };
  const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const ground = hex(pal.ground), ink = hex(pal.ink ?? "#f4ecdc");
  const cols = pal.motifs.map(hex);
  const bands = [ground, cols[0], ground, cols[1] ?? cols[0], cols[2] ?? cols[0], ground, cols[0], cols[1] ?? cols[0], ground, cols[3] ?? cols[0], cols[2] ?? cols[0]];
  const d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x / size) * P0, v = (y / size) * P0;
    const q1 = fbm(u + 0.3, v + 1.7), q2 = fbm(u + 3.1, v + 0.4);
    const f = fbm(u + 3.4 * q1, v + 3.4 * q2);
    const t = f * 7.5 + q1 * 3 + 40;
    const k = Math.floor(t), fr = t - k;
    const cA = bands[((k % bands.length) + bands.length) % bands.length];
    const edge = Math.min(fr, 1 - fr);
    const line = edge < 0.05 ? (1 - edge / 0.05) * 0.85 : 0;
    const i = (y * size + x) * 4;
    const shade = 0.92 + 0.16 * fr;
    d[i] = (cA[0] * shade) * (1 - line) + ink[0] * line;
    d[i + 1] = (cA[1] * shade) * (1 - line) + ink[1] * line;
    d[i + 2] = (cA[2] * shade) * (1 - line) + ink[2] * line;
    d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // woven ground: faint warp and weft
  const u = size / 512;
  g.globalAlpha = 0.035;
  g.fillStyle = "#000";
  for (let i = 0; i < size; i += 3 * u) g.fillRect(i, 0, u, size);
  g.globalAlpha = 1;
  return c;
}

/* crinkle bump map: many short creases at random angles, blurred together */
function drawCrinkle(size: number, seed: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const R = rng(seed * 7 + 3);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, size, size);
  const u = size / 512;
  for (let i = 0; i < 900; i++) {
    const x = R() * size, y = R() * size, a = R() * Math.PI, l = (8 + R() * 40) * u;
    g.strokeStyle = R() > 0.5 ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.18)";
    g.lineWidth = (1 + R() * 2.5) * u;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.5, y + Math.sin(a + 0.6) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  return c;
}

/* cheap 2D value noise */
function makeNoise(seed: number) {
  const N = 256, p = new Float32Array(N * N), R = rng(seed + 11);
  for (let i = 0; i < p.length; i++) p[i] = R();
  const at = (x: number, y: number) => p[((y & 255) << 8) | (x & 255)];
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
  };
}

export function makeFabricWave(host: HTMLElement, o: FabricOpts = {}) {
  const pal = o.palette ?? DEF_PALETTE;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = o.lite ?? matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const [nx, nz] = lite ? o.liteSegments ?? [72, 44] : o.segments ?? [150, 90];
  const amp = o.amplitude ?? 1.15;
  const speed = o.speed ?? 1;
  const seed = o.seed ?? 7;

  const renderer = new THREE.WebGLRenderer({ antialias: !lite, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, o.dpr ?? (lite ? 1 : 1.5)));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const cv = renderer.domElement;
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  host.appendChild(cv);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(o.fov ?? 32, 1, 0.1, 100);

  const kind = o.pattern ?? "marble";
  const texSize = kind === "marble" ? (lite ? 384 : 640) : lite ? 512 : 1024;
  const map = new THREE.CanvasTexture(kind === "marble" ? drawMarble(texSize, pal, seed) : drawRepeat(texSize, pal, kind, seed));
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  const rep = o.repeat ?? (kind === "marble" ? [1.5, 0.95] : [3.6, 2.3]);
  map.repeat.set(rep[0], rep[1]);
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const bump = new THREE.CanvasTexture(drawCrinkle(lite ? 256 : 512, seed));
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(rep[0] * 1.6, rep[1] * 1.6);

  const mat = lite
    ? new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide })
    : new THREE.MeshPhysicalMaterial({
        map, bumpMap: bump, bumpScale: 1.6, roughness: 0.62, metalness: 0.03, side: THREE.DoubleSide,
        sheen: 0.8, sheenRoughness: 0.45, sheenColor: new THREE.Color("#fff1dc"),
      });

  // sheet: 16 x 9 world units lying in XZ, its far edge forms the silhouette against the page colour
  const W = 16, D = 9;
  const geo = new THREE.PlaneGeometry(W, D, nx, nz);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const base = Float32Array.from(pos.array as Float32Array);
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  scene.add(new THREE.HemisphereLight(0xfff3e6, 0x3a2420, 0.6));
  const key = new THREE.DirectionalLight(0xffe7d0, 3.4);
  key.position.set(-7, 4.5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9d6e8, 0.9);
  rim.position.set(6, 3, -6);
  scene.add(rim);

  const noise = makeNoise(seed);
  let rise = rm ? 1 : o.rise ?? 1;
  let scroll = 0;

  /* height of the sheet at (x, z) and time t: a ramp toward the far right corner plus travelling swells and noise */
  const height = (x: number, z: number, t: number) => {
    const nx_ = (x + W / 2) / W, far = (D / 2 - z) / D; // 0..1 left to right, near to far
    const ramp = 6.2 * Math.pow(nx_, 2.4) * (0.15 + far * 1.2) + 1.1 * far * far + 0.4 * far;
    const s1 = Math.sin(x * 0.55 - z * 0.35 + t * 0.32) * 0.75;
    const s2 = Math.sin(x * 0.23 + z * 0.8 - t * 0.21 + 1.3) * 0.55;
    const s3 = Math.sin(x * 1.1 + z * 0.45 + t * 0.5) * 0.18;
    const n = noise(x * 0.32 + t * 0.06, z * 0.32 - t * 0.04) * 0.55;
    return (ramp + (s1 + s2 + s3 + n) * (0.55 + far * 0.6)) * amp;
  };

  const layout = () => {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the sheet filling the width on tall screens
    const narrow = w / h < 1;
    camera.fov = (o.fov ?? 32) * (narrow ? 1.5 : 1);
    camera.updateProjectionMatrix();
  };

  const update = (t: number) => {
    const a = pos.array as Float32Array;
    for (let i = 0; i < a.length; i += 3) a[i + 1] = height(base[i], base[i + 2], t);
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const e = 1 - Math.pow(1 - rise, 4); // quart out
    mesh.position.y = -4.2 * (1 - e);
    mesh.rotation.z = 0.08 * (1 - e);
    camera.position.set(0.6, 2.4 - scroll * 0.8, 9.6);
    camera.lookAt(0.6, 2.45 - scroll * 0.6, 0);
    renderer.render(scene, camera);
  };

  let raf = 0, visible = true, running = false, last = performance.now(), clock = 0;
  let riseFrom = rise, riseTo = rise, riseT0 = 0, riseDur = 0;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt * speed;
    if (riseDur > 0) {
      const k = Math.min(1, (now - riseT0) / (riseDur * 1000));
      rise = riseFrom + (riseTo - riseFrom) * k;
      if (k >= 1) riseDur = 0;
    }
    update(clock);
    if (running) raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (rm || running || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) start(); else stop();
  });
  io.observe(host);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => {
    layout();
    if (!running) update(clock);
  });
  ro.observe(host);

  layout();
  update(clock);
  start();

  return {
    canvas: cv,
    /** climb from below over `dur` seconds (quart out), from the current rise to 1 */
    rise(dur = 2.4) {
      if (rm) return;
      riseFrom = rise; riseTo = 1; riseT0 = performance.now(); riseDur = dur;
    },
    setScroll(p: number) {
      scroll = Math.max(0, Math.min(1, p));
      if (!running) update(clock);
    },
    kill() {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      geo.dispose(); map.dispose(); bump.dispose(); mat.dispose();
      renderer.dispose();
      cv.remove();
    },
  };
}
