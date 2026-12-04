/* Pattern: drift-gallery (see PATTERNS.md). Needs three.
   A light three.js field of floating artworks: image planes (optionally framed) scattered in depth,
   far ones fading into the page colour as pale ghosts, drifting with scroll at depth-correct parallax
   and wrapping so the field never runs out. It also plays an intro: the planes stream along a sine
   wave like a riffled deck, gather into a cluster, then burst out into the field.

   1 unit = 1 CSS px at z = 0, so layout maths stays in pixels. DPR is capped (default 1.5).

   const g = makeDriftGallery({ canvas, items: [{ src, w: 3, h: 4, near: true, framed: true, meta }] });
   g.setIntro(t)     // 0 wave, 1 cluster, 2 field (scrub with gsap)
   g.setFlow(p)      // advance the wave stream
   g.setScroll(px)   // page scroll, drives the drift
   g.setAlpha(a)     // fade the whole field (0 hides and stops rendering it)
   g.pick(x, y)      // item under a client point (near planes only) or null
   g.register(obj, { x, y, z }) // drift any Object3D with the field (a sculpture, say)
   g.dispose() */

import * as THREE from "three";

export type DriftItem = { src: string; w: number; h: number; near?: boolean; framed?: boolean; meta?: Record<string, string> };
export type DriftOpts = {
  canvas: HTMLCanvasElement;
  items: DriftItem[];
  dprCap?: number;
  fov?: number;
  /** column height of the field in viewport heights before it wraps */
  column?: number;
  /** share of scroll the camera follows (1 = near planes move with the page) */
  follow?: number;
  /** keep near planes out of a centre band this wide (share of viewport width) */
  clearCentre?: number;
  ghostAlpha?: [number, number];
  frameColor?: string;
  framePad?: number;
  placeholder?: string;
  /** wave orientation: horizontal on wide screens, vertical on phones */
  vertical?: boolean;
  /** seed for repeatable layouts */
  seed?: number;
  onFrame?: (dt: number) => void;
};

type Node = {
  item: DriftItem;
  root: THREE.Group;
  mats: THREE.MeshBasicMaterial[];
  mesh: THREE.Mesh;
  field: THREE.Vector3;
  cluster: THREE.Vector3;
  size: number; // field scale (px tall)
  alpha: number;
  s: number; // position along wave 0..1
  rnd: number;
  hover: number;
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export function makeDriftGallery(o: DriftOpts) {
  const canvas = o.canvas;
  let seed = o.seed ?? 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const fov = o.fov ?? 35;
  const camera = new THREE.PerspectiveCamera(fov, 1, 10, 6000);
  const field = new THREE.Group();
  scene.add(field);
  const geo = new THREE.PlaneGeometry(1, 1);
  const loader = new THREE.TextureLoader();
  const ghost = o.ghostAlpha ?? [0.07, 0.16];
  const pad = o.framePad ?? 0.045;

  let W = 1, H = 1, dist = 1000;
  let scroll = 0, alpha = 1, intro = 2, flow = 0, mx = 0, my = 0, cmx = 0, cmy = 0;
  const extras: { obj: THREE.Object3D; base: THREE.Vector3 }[] = [];

  const nodes: Node[] = o.items.map((item) => {
    const root = new THREE.Group();
    const mats: THREE.MeshBasicMaterial[] = [];
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.placeholder ?? "#e9e9e9"), transparent: true, depthWrite: false });
    mats.push(mat);
    const mesh = new THREE.Mesh(geo, mat);
    const aspect = item.w / item.h;
    mesh.scale.set(aspect, 1, 1);
    if (item.framed) {
      const fm = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.frameColor ?? "#3b2c1e"), transparent: true, depthWrite: false });
      mats.push(fm);
      const frame = new THREE.Mesh(geo, fm);
      frame.scale.set(aspect + pad * 2, 1 + pad * 2, 1);
      frame.position.z = -0.6;
      root.add(frame);
    }
    root.add(mesh);
    field.add(root);
    loader.load(item.src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 2;
      mat.map = tex;
      mat.color.set("#ffffff");
      mat.needsUpdate = true;
    });
    return { item, root, mats, mesh, field: new THREE.Vector3(), cluster: new THREE.Vector3(), size: 1, alpha: 1, s: 0, rnd: rand(), hover: 0 };
  });

  function layout() {
    dist = H / 2 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
    camera.position.set(0, 0, dist);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    const col = (o.column ?? 3) * H;
    const cc = (o.clearCentre ?? 0.34) * W;
    const n = nodes.length;
    const nearList = nodes.filter((nd) => nd.item.near), farList = nodes.filter((nd) => !nd.item.near);
    nodes.forEach((nd, i) => {
      const near = !!nd.item.near;
      const z = near ? -40 - nd.rnd * 380 : -900 - nd.rnd * 1300;
      const k = (dist - z) / dist; // world span per screen px at this depth
      // stratified: near works alternate sides down the column, ghosts spread evenly behind them
      const list = near ? nearList : farList, j = list.indexOf(nd), m = list.length;
      let x: number;
      if (near) {
        const side = j % 2 ? 1 : -1;
        x = side * (cc / 2 + rand() * (W / 2 - cc / 2) * 0.92) * k;
      } else x = (((j * 0.618) % 1) - 0.5 + (rand() - 0.5) * 0.15) * W * 1.2 * k;
      const y = ((j + 0.2 + rand() * 0.6) / m - 0.5) * col * k;
      nd.field.set(x, y, z);
      nd.size = near ? (W < 700 ? 90 : 130) + rand() * (W < 700 ? 50 : 90) : (W < 700 ? 120 : 160) + rand() * 120;
      nd.alpha = near ? 1 : ghost[0] + rand() * (ghost[1] - ghost[0]);
      const r = Math.sqrt(rand()) * Math.min(W, H) * 0.32;
      const a = rand() * Math.PI * 2;
      nd.cluster.set(Math.cos(a) * r * 1.15, Math.sin(a) * r, -rand() * 120);
      nd.s = i / n;
    });
  }

  function resize() {
    W = canvas.clientWidth || innerWidth;
    H = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, o.dprCap ?? 1.5));
    renderer.setSize(W, H, false);
    layout();
  }

  const tmp = new THREE.Vector3();
  function wavePos(nd: Node, out: THREE.Vector3) {
    const s = (nd.s + flow) % 1;
    const span = o.vertical ? H * 0.5 : W * 0.4;
    const amp = o.vertical ? W * 0.12 : H * 0.2;
    const t = s * 2 - 1;
    if (o.vertical) out.set(Math.sin(s * Math.PI * 2) * amp, -t * span * 0.5, s * 40);
    else out.set(t * span * 0.5, Math.sin(s * Math.PI * 2) * amp, s * 40);
    return out;
  }

  function place() {
    const camY = -scroll * (o.follow ?? 1);
    camera.position.y = camY;
    cmx += (mx - cmx) * 0.06;
    cmy += (my - cmy) * 0.06;
    camera.position.x = cmx * 18;
    camera.lookAt(camera.position.x * 0.6, camY - cmy * 10, 0);
    const col = (o.column ?? 3) * H;
    const tWave = clamp(intro); // 0..1 wave -> cluster
    const tOut = clamp(intro - 1); // 0..1 cluster -> field
    nodes.forEach((nd, i) => {
      const f = nd.field;
      const k = (dist - f.z) / dist;
      const span = col * k;
      // wrapped field position around the camera
      let y = f.y - camY;
      y = ((((y + span / 2) % span) + span) % span) - span / 2 + camY;
      const fieldX = f.x, fieldY = y, fieldZ = f.z;
      if (intro >= 2) {
        nd.root.position.set(fieldX, fieldY, fieldZ);
        nd.root.rotation.set(0, 0, 0);
        const sc = nd.size * (1 + nd.hover * 0.05);
        nd.root.scale.set(sc, sc, 1);
        setA(nd, nd.alpha * alpha);
        return;
      }
      // intro states (screen-locked, relative to camera)
      wavePos(nd, tmp);
      const st = clamp((tWave - nd.rnd * 0.25) / 0.75);
      const e1 = ease(st);
      const wx = tmp.x, wy = tmp.y, wz = tmp.z;
      let x = wx + (nd.cluster.x - wx) * e1;
      let yy = wy + (nd.cluster.y - wy) * e1;
      let z = wz + (nd.cluster.z - wz) * e1;
      let rotY = (o.vertical ? 0 : -1.05) * (1 - e1);
      let rotX = (o.vertical ? -1.05 : 0) * (1 - e1);
      let sc = (o.vertical ? 46 : 52) + (110 - (o.vertical ? 46 : 52)) * e1;
      let a = 1;
      if (tOut > 0) {
        const so = clamp((tOut - (i % 9) * 0.03) / 0.73);
        const e2 = ease(so);
        x += (fieldX - x) * e2;
        yy += (fieldY - camY - yy) * e2;
        z += (fieldZ - z) * e2;
        sc += (nd.size - sc) * e2;
        rotY *= 1 - e2; rotX *= 1 - e2;
        a = 1 + (nd.alpha - 1) * e2;
      }
      nd.root.position.set(x, yy + camY, z);
      nd.root.rotation.set(rotX, rotY, 0);
      nd.root.scale.set(sc, sc, 1);
      setA(nd, a * alpha);
    });
    extras.forEach(({ obj, base }) => {
      const k = (dist - base.z) / dist;
      const span = col * k;
      let y = base.y - camY;
      y = ((((y + span / 2) % span) + span) % span) - span / 2 + camY;
      obj.position.set(base.x, y, base.z);
      obj.visible = alpha > 0.01 && intro >= 1.6;
    });
  }

  function setA(nd: Node, a: number) {
    nd.root.visible = a > 0.004;
    nd.mats.forEach((m) => (m.opacity = a));
  }

  const ray = new THREE.Raycaster();
  const v2 = new THREE.Vector2();
  function pick(cx: number, cy: number): DriftItem | null {
    if (alpha < 0.5 || intro < 2) return null;
    const r = canvas.getBoundingClientRect();
    v2.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v2, camera);
    const hits = ray.intersectObjects(nodes.filter((n) => n.item.near && n.root.visible).map((n) => n.mesh), false);
    if (!hits.length) return null;
    const nd = nodes.find((n) => n.mesh === hits[0].object);
    return nd ? nd.item : null;
  }
  let hovered: DriftItem | null = null;
  function hover(it: DriftItem | null) { hovered = it; }

  let raf = 0, last = performance.now(), dead = false, cleared = false;
  function frame(now: number) {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    nodes.forEach((n) => { n.hover += ((hovered === n.item ? 1 : 0) - n.hover) * 0.12; });
    o.onFrame?.(dt);
    const extraVisible = scene.children.some((c) => c !== field && c.visible && c.userData.live);
    if (alpha <= 0.002 && !extraVisible) {
      if (!cleared) { renderer.clear(); cleared = true; }
      return;
    }
    cleared = false;
    place();
    renderer.render(scene, camera);
  }

  const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  addEventListener("pointermove", onMove, { passive: true });
  resize();
  raf = requestAnimationFrame(frame);

  return {
    renderer, scene, camera, field,
    get size() { return { W, H, dist }; },
    setIntro(t: number) { intro = t; },
    setFlow(p: number) { flow = ((p % 1) + 1) % 1; },
    setScroll(px: number) { scroll = px; },
    setAlpha(a: number) { alpha = clamp(a); },
    get alpha() { return alpha; },
    pick, hover, resize,
    register(obj: THREE.Object3D, at: { x: number; y: number; z: number }) {
      field.add(obj);
      extras.push({ obj, base: new THREE.Vector3(at.x, at.y, at.z) });
    },
    dispose() {
      dead = true;
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      nodes.forEach((n) => n.mats.forEach((m) => { m.map?.dispose(); m.dispose(); }));
      geo.dispose();
      renderer.dispose();
    },
  };
}

export type DriftGallery = ReturnType<typeof makeDriftGallery>;
