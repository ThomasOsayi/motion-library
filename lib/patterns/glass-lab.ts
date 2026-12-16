/* Pattern: glass-lab (see PATTERNS.md). Needs three.
   A real-time "lab glass" scene that stands in for a pre-rendered product film: thin glass bubbles with bright rims,
   a dark inner ring and a faint iridescent edge (a cheap fresnel shader that refracts a screen-space gradient instead
   of a transmission pass, so it stays light on laptops and phones), a glass vial with liquid, label and crimp cap, and
   a twisting ladder of capped tubes. Nothing loops on its own: the host drives it with setProgress(p) (scroll scrub)
   and a frame is drawn only when p or the size changes.

   const lab = makeGlassLab(host, { scene: "bubbles" });   // "hero" | "bubbles" | "helix" | "vial" | "line"
   lab.setProgress(0.4);   // 0..1
   lab.kill();

   Scenes:
   - hero:    two large overlapping bubbles over a teal to mist gradient (static still)
   - bubbles: a dolly through a field of bubbles that ends on a tilted vial inside a glass ring (scrubbed)
   - helix:   capped tubes on a twisting ladder that turns and re-twists with p (transparent background)
   - vial:    one upright vial on a transparent background (for stills)
   - line:    rows of vials on a steel line (for stills)
   Phones (or opts.lite) get fewer bubbles, coarser meshes and DPR 1. prefers-reduced-motion is the host's call: it can
   simply keep p fixed. */

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type GlassScene = "hero" | "bubbles" | "helix" | "vial" | "line";
export type GlassLabOpts = {
  scene: GlassScene;
  lite?: boolean;
  dpr?: number;
  /** gradient stops top to bottom for the screen-space backdrop (ignored by helix and vial) */
  bg?: string[];
  liquid?: string;
  capTop?: string;
  preserve?: boolean; // keep the drawing buffer (for toDataURL stills)
};
export type GlassLab = { setProgress: (p: number) => void; render: () => void; resize: () => void; kill: () => void; canvas: HTMLCanvasElement };

const DEF_BG = ["#003b3b", "#0a5b5a", "#3f8a8c", "#9cc4c8"];

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function gradientTexture(stops: string[]) {
  const c = document.createElement("canvas");
  c.width = 8;
  c.height = 512;
  const g = c.getContext("2d")!;
  const lg = g.createLinearGradient(0, 0, 0, 512);
  stops.forEach((s, i) => lg.addColorStop(i / Math.max(1, stops.length - 1), s));
  g.fillStyle = lg;
  g.fillRect(0, 0, 8, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/* thin glass: refracts the backdrop gradient in screen space, dark ring inside the rim, bright rim, iridescent edge */
function glassMaterial(bg: THREE.Texture | null, res: THREE.Vector2, o: { refract?: number; opacity?: number; tint?: string; ring?: number } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uBg: { value: bg },
      uHasBg: { value: bg ? 1 : 0 },
      uRes: { value: res },
      uRefract: { value: o.refract ?? 0.05 },
      uOpacity: { value: o.opacity ?? 1 },
      uTint: { value: new THREE.Color(o.tint ?? "#ffffff") },
      uRing: { value: o.ring ?? 0.55 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vV = mv.xyz; vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uBg; uniform float uHasBg; uniform vec2 uRes; uniform float uRefract; uniform float uOpacity;
      uniform vec3 uTint; uniform float uRing;
      varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 n = normalize(vN); vec3 v = normalize(-vV);
        float ndv = clamp(abs(dot(n, v)), 0.0, 1.0);
        float f = pow(1.0 - ndv, 2.2);
        vec2 uv = gl_FragCoord.xy / uRes;
        vec2 ruv = clamp(uv - n.xy * uRefract * (0.35 + f), 0.001, 0.999);
        vec3 bg = uHasBg > 0.5 ? texture2D(uBg, ruv).rgb : vec3(0.86, 0.92, 0.92);
        vec3 col = bg * (1.03 + 0.10 * n.y) * uTint;
        float ring = smoothstep(0.10, 0.0, abs(ndv - 0.2));
        col = mix(col, col * 0.42, ring * uRing);
        col += vec3(1.0) * pow(1.0 - ndv, 7.0) * 1.15;
        vec3 iri = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + (1.0 - ndv) * 1.6));
        col += iri * pow(1.0 - ndv, 4.0) * 0.16;
        vec3 L = normalize(vec3(-0.45, 0.8, 0.55)); vec3 h = normalize(L + v);
        col += pow(max(dot(n, h), 0.0), 90.0) * 0.75;
        float a = uOpacity * (0.42 + 0.58 * f + ring * 0.25 * uRing);
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        #include <colorspace_fragment>
      }`,
  });
}

/* a vial: glass body (lathe), liquid, label band, aluminium crimp and a coloured flip-off top */
function makeVial(bg: THREE.Texture | null, res: THREE.Vector2, o: { liquid: string; capTop: string; seg: number; bubbles: number; seed: number }) {
  const g = new THREE.Group();
  const prof: THREE.Vector2[] = [];
  const push = (x: number, y: number) => prof.push(new THREE.Vector2(x, y));
  push(0.001, 0);
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; push(0.44 + Math.sin(a) * 0.06, 0.06 - Math.cos(a) * 0.06 + 0.0); }
  push(0.5, 1.22);
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI / 2; push(0.5 - Math.sin(a) * 0.2, 1.22 + Math.sin(a) * 0.18 + (1 - Math.cos(a)) * 0.02); }
  push(0.28, 1.5);
  push(0.33, 1.54);
  push(0.33, 1.6);
  push(0.001, 1.6);
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, o.seg), glassMaterial(bg, res, { refract: 0.07, ring: 0.35 }));
  body.renderOrder = 3;
  const liq = new THREE.Mesh(
    new THREE.CylinderGeometry(0.455, 0.455, 0.92, o.seg, 1),
    new THREE.MeshPhysicalMaterial({ color: o.liquid, transparent: true, opacity: 0.5, roughness: 0.15, metalness: 0, clearcoat: 1, depthWrite: false })
  );
  liq.position.y = 0.52;
  liq.renderOrder = 1;
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.506, 0.506, 0.62, o.seg, 1, true, Math.PI * 0.15, Math.PI * 1.7),
    new THREE.MeshStandardMaterial({ color: "#f4f6f6", roughness: 0.75, side: THREE.DoubleSide })
  );
  label.position.y = 0.52;
  label.renderOrder = 2;
  const metal = new THREE.MeshStandardMaterial({ color: "#d9dfe1", metalness: 1, roughness: 0.22 });
  const crimp = new THREE.Mesh(new THREE.CylinderGeometry(0.355, 0.355, 0.3, o.seg, 1), metal);
  crimp.position.y = 1.66;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.345, 0.025, 8, o.seg), metal);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 1.52;
  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.345, 0.1, o.seg, 1),
    new THREE.MeshPhysicalMaterial({ color: o.capTop, roughness: 0.35, clearcoat: 0.6 })
  );
  top.position.y = 1.86;
  g.add(liq, label, body, crimp, lip, top);
  const r = rng(o.seed);
  const bm = glassMaterial(bg, res, { refract: 0.02, ring: 0.2, opacity: 0.9 });
  const bgeo = new THREE.SphereGeometry(1, 12, 10);
  for (let i = 0; i < o.bubbles; i++) {
    const s = new THREE.Mesh(bgeo, bm);
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 0.36;
    s.position.set(Math.cos(a) * rr, 0.12 + r() * 0.82, Math.sin(a) * rr);
    s.scale.setScalar(0.012 + r() * 0.022);
    s.renderOrder = 2;
    g.add(s);
  }
  return g;
}

/* a capped tube for the ladder: white matte barrel, coloured cap, clear tip */
function makeTube(seg: number, cap: string) {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: "#f3f5f5", roughness: 0.32, metalness: 0 });
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 2.3, 4, seg), white);
  barrel.rotation.z = Math.PI / 2;
  const c = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.22, seg, 1),
    new THREE.MeshStandardMaterial({ color: cap, roughness: 0.4, metalness: 0.1 })
  );
  c.rotation.z = Math.PI / 2;
  c.position.x = 1.25;
  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(0.155, 0.155, 0.06, seg, 1),
    new THREE.MeshStandardMaterial({ color: "#9aa4a6", roughness: 0.25, metalness: 0.8 })
  );
  ring.rotation.z = Math.PI / 2;
  ring.position.x = -0.8;
  g.add(barrel, c, ring);
  return g;
}

export function makeGlassLab(host: HTMLElement, opts: GlassLabOpts): GlassLab {
  const lite = opts.lite ?? (window.matchMedia("(max-width: 767px)").matches || (navigator.hardwareConcurrency || 8) <= 4);
  const dpr = Math.min(window.devicePixelRatio || 1, opts.dpr ?? (lite ? 1 : 1.5));
  const seg = lite ? 28 : 48;
  const transparentBg = opts.scene === "helix" || opts.scene === "vial";
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: transparentBg, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.preserve });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  if (transparentBg) renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const res = new THREE.Vector2(1, 1);
  const bgTex = transparentBg ? null : gradientTexture(opts.bg ?? (opts.scene === "line" ? ["#e7eeee", "#cfdcdd", "#aebfc1"] : DEF_BG));
  if (bgTex) {
    // backdrop: a full-screen quad drawn first, the same texture the glass refracts
    const quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        depthWrite: false,
        depthTest: false,
        uniforms: { uBg: { value: bgTex } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: "uniform sampler2D uBg; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uBg, vUv); \n#include <colorspace_fragment>\n }",
      })
    );
    quad.frustumCulled = false;
    quad.renderOrder = -10;
    scene.add(quad);
  }
  const liquid = opts.liquid ?? "#5fb7b2";
  const capTop = opts.capTop ?? "#1f8f8b";
  let update: (p: number) => void = () => {};
  const disposables: { dispose: () => void }[] = [envRT, pmrem];

  if (opts.scene === "hero" || opts.scene === "bubbles") {
    const r = rng(7);
    const geo = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75));
    disposables.push(geo);
    const mat = glassMaterial(bgTex, res, { refract: 0.06 });
    disposables.push(mat);
    const bubbles: { m: THREE.Mesh; base: THREE.Vector3; drift: number }[] = [];
    const add = (x: number, y: number, z: number, s: number) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      scene.add(m);
      bubbles.push({ m, base: m.position.clone(), drift: r() * 2 - 1 });
    };
    if (opts.scene === "hero") {
      // two big shells: one high and centred, one rising from the bottom edge
      add(0.0, 1.6, -2, 4.3);
      add(0.6, -5.2, -1, 4.6);
      add(-3.2, -1.0, -6, 0.4);
      camera.position.set(0, 0, 18);
      update = () => {};
    } else {
      const n = lite ? 16 : 28;
      // opening close-up: two large overlapping shells, then a field along the dolly path
      add(-1.2, 0.2, 4, 2.6);
      add(1.0, -0.2, 3.4, 2.2);
      add(0.6, 0.9, 2.2, 0.8);
      for (let i = 0; i < n; i++) {
        const z = -2 - i * 2.1;
        const a = r() * Math.PI * 2, rad = 1.2 + r() * 3.2;
        add(Math.cos(a) * rad * 1.3, Math.sin(a) * rad * 0.8, z, 0.25 + Math.pow(r(), 2) * 1.9);
      }
      const ringGeo = new THREE.TorusGeometry(1.9, 0.07, 16, seg * 2);
      disposables.push(ringGeo);
      const ring = new THREE.Mesh(ringGeo, glassMaterial(bgTex, res, { refract: 0.12, ring: 0.2 }));
      ring.renderOrder = 4;
      const vial = makeVial(bgTex, res, { liquid, capTop, seg, bubbles: lite ? 14 : 30, seed: 3 });
      const vg = new THREE.Group();
      vial.position.y = -0.95;
      vg.add(vial);
      const endZ = -2 - n * 2.1 - 8;
      vg.position.set(0, 0, endZ);
      ring.position.set(0, 0, endZ - 0.4);
      scene.add(vg, ring);
      update = (p) => {
        // video timeline: 0 to .55 dolly through bubbles, .55 to 1 the vial turns inside the ring
        const d = Math.min(1, p / 0.55);
        const e = d * d * (3 - 2 * d);
        const camZ = 12 + (endZ + 5.4 - 12) * e;
        camera.position.set(Math.sin(d * 2.2) * 0.4, Math.cos(d * 1.7) * 0.25 - 0.1, camZ);
        camera.lookAt(0, 0, camZ - 10);
        bubbles.forEach((b, i) => {
          b.m.position.x = b.base.x + Math.sin(p * 6 + i) * 0.15 * b.drift;
          b.m.position.y = b.base.y + p * 1.2 * b.drift;
        });
        const v = Math.max(0, (p - 0.5) / 0.5);
        vg.rotation.set(0.25 - v * 0.2, 0.4 + v * 1.4, -0.55 + v * 0.3);
        const s = 1.7 - v * 0.95;
        vg.scale.setScalar(s);
        vg.position.y = -0.1 * v;
        ring.scale.setScalar(1.05 - v * 0.56);
        ring.rotation.set(0.05, -0.25 + v * 0.2, 0);
      };
    }
  } else if (opts.scene === "helix") {
    const group = new THREE.Group();
    const n = lite ? 13 : 16;
    const tubes: THREE.Group[] = [];
    for (let i = 0; i < n; i++) {
      const t = makeTube(lite ? 14 : 22, i % 3 === 0 ? "#e8605f" : i % 3 === 1 ? "#cfd5d6" : "#3b4547");
      tubes.push(t);
      group.add(t);
    }
    const key = new THREE.DirectionalLight("#ffffff", 1.2);
    key.position.set(-3, 5, 4);
    scene.add(key, group);
    camera.position.set(0, 0, 10.5);
    camera.lookAt(0, 0, 0);
    update = (p) => {
      const twist = 2.4 + Math.sin(p * Math.PI) * 1.8;
      const h = 4.3 - Math.sin(p * Math.PI * 2) * 0.5;
      tubes.forEach((t, i) => {
        const u = i / (n - 1);
        t.position.set(0, (u - 0.5) * h, 0);
        t.rotation.set(0, u * twist * Math.PI + p * Math.PI * 1.2, 0);
      });
      group.rotation.set(0.25 + p * 0.3, 0, -0.75 + p * 0.9);
    };
  } else if (opts.scene === "vial") {
    const v = makeVial(null, res, { liquid, capTop, seg, bubbles: 18, seed: 5 });
    v.position.y = -0.95;
    v.rotation.y = 0.5;
    scene.add(v);
    camera.position.set(0, 0.2, 4.6);
    camera.lookAt(0, 0, 0);
  } else if (opts.scene === "line") {
    const steel = new THREE.Mesh(new THREE.BoxGeometry(30, 0.2, 9), new THREE.MeshStandardMaterial({ color: "#c7cdd0", metalness: 0.9, roughness: 0.3 }));
    steel.position.y = -1.06;
    scene.add(steel);
    const proto = makeVial(bgTex, res, { liquid, capTop, seg, bubbles: 6, seed: 9 });
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 12; col++) {
        const v = proto.clone();
        v.position.set((col - 5.5) * 1.25 + (row % 2) * 0.62, -0.95, -row * 1.25 + 1.5);
        v.rotation.y = col * 0.7;
        scene.add(v);
      }
    camera.position.set(-1.5, 3.4, 8.5);
    camera.lookAt(0.4, -0.6, 0);
  }

  let p = 0;
  let w = 0, hgt = 0;
  let raf = 0;
  const draw = () => {
    raf = 0;
    update(p);
    renderer.render(scene, camera);
  };
  const render = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const resize = () => {
    const r = host.getBoundingClientRect();
    const nw = Math.max(1, Math.round(r.width)), nh = Math.max(1, Math.round(r.height));
    if (nw === w && nh === hgt) return;
    w = nw; hgt = nh;
    renderer.setSize(w, hgt, false);
    res.set(w * dpr, hgt * dpr);
    camera.aspect = w / hgt;
    // keep the composition: on tall screens widen the vertical FOV so the subject still fits
    camera.fov = camera.aspect < 0.8 ? 46 : camera.aspect < 1.2 ? 38 : 32;
    camera.updateProjectionMatrix();
    render();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  return {
    canvas,
    setProgress(np: number) {
      np = Math.min(1, Math.max(0, np));
      if (Math.abs(np - p) < 1e-4) return;
      p = np;
      render();
    },
    render,
    resize,
    kill() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mt = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mt)) mt.forEach((x) => x.dispose());
        else if (mt) mt.dispose();
      });
      bgTex?.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
