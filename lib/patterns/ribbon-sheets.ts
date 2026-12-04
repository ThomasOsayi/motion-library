/* Pattern: ribbon-sheets (see PATTERNS.md). Needs three.
   A generated stand-in for a "brushed metal sheets" hero film: a row of thin curled sheets in
   perspective, each one rising from the floor, cresting and falling away, with fine streaks running
   along the sheet (anisotropic highlight), a bright lip on the crest and fog into the background.
   The sheets breathe and roll slowly, lean toward the pointer, and `setProgress(p)` lets scroll push
   the camera in. One draw call per sheet, all deformation in the vertex shader, DPR capped.

   const rs = makeRibbonSheets(canvas, { count: 7, tint: [0.78, 0.78, 0.8], bg: "#0d0d0d" });
   rs.setProgress(0.3); rs.kill();
   Pauses when the canvas is off screen. `reduced: true` renders one still frame. */

import * as THREE from "three";

export type RibbonSheetsOpts = {
  count?: number;          // sheets in the row (default 7)
  tint?: [number, number, number]; // metal colour 0..1 (default neutral grey)
  bg?: string;             // clear / fog colour
  speed?: number;          // motion speed multiplier (default 1)
  dpr?: number;            // device pixel ratio cap (default 1.5)
  reduced?: boolean;       // still frame, no loop
  pointer?: boolean;       // lean toward pointer (default false)
  light?: [number, number, number]; // light direction (default from upper right)
  rotY?: number;           // yaw of the row (default -.42)
  mirror?: boolean;        // flip the row left-right (default false)
};

const VERT = /* glsl */ `
uniform float uTime;
uniform float uIndex;
uniform float uCount;
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
varying float vDepth;

// sheet surface: s across the profile (0 tail on the floor .. 1 the curled lip), t along the sheet (-1..1)
vec3 sheet(float s, float t) {
  float ph = uTime * 0.35 + uIndex * 0.9;
  float u = 1.0 - s;
  float lift = 1.0 + 0.07 * sin(ph + t * 1.1);
  // a long face that falls from the lip and flattens out onto the floor
  float x = u * 4.4;
  float y = 2.1 * lift * pow(1.0 - u, 2.3);
  // the lip rolls back over itself
  float c = smoothstep(0.14, 0.0, u);
  x -= c * c * 0.42;
  y += c * 0.1 - c * c * c * 0.16;
  // slow swell travelling down the length of the sheet
  y += 0.1 * sin(t * 1.6 - ph) * (1.0 - u);
  x += 0.07 * sin(t * 0.8 + ph * 0.6);
  return vec3(x, y, t * 5.5);
}

void main() {
  vUv = uv;
  float s = uv.x;
  float t = uv.y * 2.0 - 1.0;
  vec3 p = sheet(s, t);
  float e = 0.002;
  vec3 ds = sheet(s + e, t) - p;
  vec3 dt = sheet(s, t + e) - p;
  vec3 n = normalize(cross(dt, ds));
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vP = wp.xyz;
  vN = normalize(mat3(modelMatrix) * n);
  vec4 mv = viewMatrix * wp;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform vec3 uTint;
uniform vec3 uBg;
uniform vec3 uLight;
uniform vec3 uCam;
uniform float uIndex;
varying vec3 vN;
varying vec3 vP;
varying vec2 vUv;
varying float vDepth;

float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }

void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vP);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L = normalize(uLight);
  vec3 H = normalize(L + V);
  // brushed streaks run along the curl: frequency across t, slow wobble along s
  float tt = vUv.x * 1100.0 + n1(vUv.y * 5.0 + uIndex) * 16.0;
  float streak = 0.55 * n1(tt) + 0.3 * n1(tt * 2.7 + 3.0) + 0.15 * n1(tt * 7.1);
  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, H), 0.0), 38.0) * (0.45 + 0.9 * streak);
  float sheen = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.25;
  vec3 col = uTint * (0.05 + 0.55 * diff * (0.75 + 0.5 * streak)) + vec3(spec) * 0.9 + sheen;
  // bright lip on the crest edge, dark seam at the floor
  col += smoothstep(0.965, 1.0, vUv.x) * 0.35 * diff;
  col *= mix(0.25, 1.0, smoothstep(0.0, 0.4, vUv.x));
  // fade the ends of the sheet and the distance into the background
  float side = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
  float fog = smoothstep(13.0, 30.0, vDepth);
  col = mix(col, uBg, clamp(fog + (1.0 - side) * 0.6, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;

export function makeRibbonSheets(canvas: HTMLCanvasElement, o: RibbonSheetsOpts = {}) {
  const count = o.count ?? 7;
  const bg = new THREE.Color(o.bg ?? "#0d0d0d");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(bg, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  const group = new THREE.Group();
  scene.add(group);
  const geo = new THREE.PlaneGeometry(1, 1, 140, 60);
  geo.translate(0.5, 0.5, 0);
  const mats: THREE.ShaderMaterial[] = [];
  const rotY = o.rotY ?? -0.42;
  const light = new THREE.Vector3(...(o.light ?? [0.6, 0.9, 0.35]));
  for (let i = 0; i < count; i++) {
    const m = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 }, uIndex: { value: i }, uCount: { value: count },
        uTint: { value: new THREE.Vector3(...(o.tint ?? [0.8, 0.8, 0.82])) },
        uBg: { value: new THREE.Vector3(bg.r, bg.g, bg.b) },
        uLight: { value: light }, uCam: { value: new THREE.Vector3() },
      },
    });
    mats.push(m);
    const mesh = new THREE.Mesh(geo, m);
    mesh.frustumCulled = false;
    // the row marches left to right and away from the camera
    mesh.position.set(-6.2 + i * 2.05, -1.5 + i * 0.06, -i * 0.35);
    mesh.rotation.y = rotY;
    group.add(mesh);
  }
  group.rotation.set(0, 0, 0);
  if (o.mirror) group.scale.x = -1;

  let w = 0, h = 0, prog = 0, px = 0, py = 0, tx = 0, ty = 0, raf = 0, visible = true, t0 = performance.now(), last = 0;
  const speed = o.speed ?? 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(o.dpr ?? 1.5, devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the row framed on tall screens by pulling back
    camera.fov = w / h < 1 ? 46 : 32;
    camera.updateProjectionMatrix();
  };
  const place = () => {
    const portrait = w / h < 1;
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    const z = (portrait ? 10 : 15) - prog * 2.5;
    camera.position.set((portrait ? 1.2 : 2.2) + px * 0.6, (portrait ? 3.6 : 3.0) + py * 0.35 + prog * 0.6, z);
    camera.lookAt(portrait ? -0.4 : 1.0, (portrait ? 0.2 : 1.25) - prog * 0.4, 0);
    mats.forEach((m) => (m.uniforms.uCam.value as THREE.Vector3).copy(camera.position));
  };
  const frame = (now: number) => {
    raf = 0;
    if (!visible) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const time = ((now - t0) / 1000) * speed;
    mats.forEach((m) => (m.uniforms.uTime.value = time));
    place();
    renderer.render(scene, camera);
    if (!o.reduced) raf = requestAnimationFrame(frame);
    void dt;
  };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
  const onMove = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = 0.5 - e.clientY / innerHeight; };
  if (o.pointer !== false && !o.reduced) addEventListener("pointermove", onMove, { passive: true });
  const ro = new ResizeObserver(() => { resize(); if (o.reduced) { place(); renderer.render(scene, camera); } });
  ro.observe(canvas);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { last = 0; kick(); } }, { threshold: 0 });
  io.observe(canvas);
  resize();
  if (o.reduced) { mats.forEach((m) => (m.uniforms.uTime.value = 2)); place(); renderer.render(scene, camera); } else kick();

  return {
    setProgress(p: number) { prog = p; if (o.reduced) { place(); renderer.render(scene, camera); } },
    kill() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      removeEventListener("pointermove", onMove);
      geo.dispose(); mats.forEach((m) => m.dispose()); renderer.dispose();
    },
  };
}
