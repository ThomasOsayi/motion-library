/* Pattern: film-stack (see PATTERNS.md). three.js, no other deps.
   A vertical reel of rounded photo frames drawn in WebGL and moved by a virtual scroll: wheel,
   drag (mouse or touch) and keys move a target that the reel eases toward, and it snaps to the
   nearest frame when input stops. The reel loops. A post pass adds a lens bulge (edges stretch
   away from the centre), film grain, a vignette, and speed effects driven by the reel's velocity:
   vertical motion blur and RGB split. `burn` (0..1) over-exposes the picture like a light-struck
   film leader, used for an intro whoosh. DOM overlays can follow the frames through `onFrame`.
   Light by design: one draw per frame per visible photo plus one post pass, DPR capped, no
   extra render passes. Callers handle reduced motion by not creating it (render a static list). */

import * as THREE from "three";

export type StackLayout = { w: number; h: number; step: number; radius: number; y?: number }; // y: centre offset, px down
export type StackFrame = { pos: number; vel: number; speed: number; layout: StackLayout; offsets: number[] };
export type FilmStackOpts = {
  images: string[];
  layout: (vw: number, vh: number) => StackLayout;
  dpr?: number; // max pixel ratio (default 1.5)
  bg?: [number, number, number]; // 0..1 page colour behind the frames
  bulge?: number; // lens bulge strength (default 0.035)
  grain?: number; // grain amount (default 0.09)
  vignette?: number; // 0..1 (default 0.55)
  speedFx?: number; // scales blur + RGB split (default 1)
  zoom?: number; // image zoom inside the frame, leaves room for parallax (default 1.12)
  parallax?: number; // image drift inside the frame, share of its height (default 0.06)
  ease?: number; // follow factor per 60fps frame (default 0.09)
  snapDelay?: number; // ms of no wheel input before snapping (default 140)
  input?: HTMLElement; // element that takes drag / touch; wheel + keys go to window
  onFrame?: (s: StackFrame) => void;
  onIndex?: (i: number, prev: number) => void;
  onDrag?: (dragging: boolean, dir: number) => void;
};

const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const FRAME_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex; uniform float uHas; uniform vec2 uSize; uniform vec2 uImg;
uniform float uRadius; uniform float uPar; uniform float uZoom; uniform vec3 uBg; uniform float uSpeed;
float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 p = (vUv - 0.5) * uSize;
  float d = box(p, uSize * 0.5, uRadius);
  float a = 1.0 - smoothstep(-1.0, 1.0, d);
  float fr = uSize.x / uSize.y, ir = uImg.x / uImg.y;
  vec2 s = fr > ir ? vec2(1.0, ir / fr) : vec2(fr / ir, 1.0);
  vec2 uv = (vUv - 0.5) * s / uZoom + 0.5;
  uv.y += uPar;
  vec3 col = uHas > 0.5 ? texture2D(uTex, uv).rgb : vec3(0.07, 0.065, 0.06);
  // frames dim a touch away from the centre of the viewport
  col *= 1.0 - 0.12 * uSpeed;
  gl_FragColor = vec4(mix(uBg, col, a), 1.0);
}`;

const POST_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime; uniform float uSpeed; uniform float uDir;
uniform float uBurn; uniform float uBulge; uniform float uGrain; uniform float uVig; uniform float uFx;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 tap(vec2 uv, float ab){
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec3(0.0);
  return vec3(texture2D(tDiffuse, uv + vec2(0.0, ab)).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - vec2(0.0, ab)).b);
}
void main(){
  vec2 c = vUv - 0.5;
  float dist = length(c * vec2(uRes.x / uRes.y, 1.0)) / length(vec2(uRes.x / uRes.y, 1.0) * 0.5);
  float b = pow(dist, 4.0) * uBulge; // little at the middle of the edges, most in the corners
  vec2 uv = vUv - normalize(c + 1e-5) * b * vec2(uRes.y / uRes.x, 1.0) * 0.8;
  float sp = uSpeed * uFx;
  float ab = (0.004 * sp + 0.006 * uBurn) * uDir;
  vec3 col;
  if (sp + uBurn > 0.02) {
    // vertical motion blur, 7 taps along the scroll direction
    float len = 0.035 * sp + 0.02 * uBurn;
    col = vec3(0.0);
    for (int i = -3; i <= 3; i++) col += tap(uv + vec2(0.0, float(i) / 3.0 * len), ab);
    col /= 7.0;
  } else {
    col = tap(uv, 0.0);
  }
  // light-struck leader: blown highlights and a warm cast
  col = col * (1.0 + uBurn * 2.6) + uBurn * vec3(0.32, 0.16, 0.04) * (0.6 + 0.4 * sin(uTime * 11.0 + vUv.y * 9.0));
  col = min(col, vec3(1.0));
  float v = smoothstep(1.05, 0.25, length(c * vec2(1.0, 1.35)));
  col *= mix(1.0, v, uVig);
  float n = hash(vUv * uRes + fract(uTime * 7.13) * 91.7);
  col += (n - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`;

export function makeFilmStack(canvas: HTMLCanvasElement, o: FilmStackOpts) {
  const n = o.images.length;
  const bg = new THREE.Color(...(o.bg ?? [0, 0, 0]));
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // pass sRGB bytes straight through
  renderer.setClearColor(bg, 1);
  const dpr = Math.min(window.devicePixelRatio || 1, o.dpr ?? 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  const rt = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  const post = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pu = {
    tDiffuse: { value: rt.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
    uSpeed: { value: 0 }, uDir: { value: 1 }, uBurn: { value: 0 }, uBulge: { value: o.bulge ?? 0.035 },
    uGrain: { value: o.grain ?? 0.09 }, uVig: { value: o.vignette ?? 0.55 }, uFx: { value: o.speedFx ?? 1 },
  };
  post.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: POST_FRAG, uniforms: pu, depthTest: false })));

  const geo = new THREE.PlaneGeometry(1, 1);
  const loader = new THREE.TextureLoader();
  const meshes = o.images.map((src) => {
    const u = {
      uTex: { value: null as THREE.Texture | null }, uHas: { value: 0 }, uSize: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(16, 9) }, uRadius: { value: 0 }, uPar: { value: 0 }, uZoom: { value: o.zoom ?? 1.12 },
      uBg: { value: new THREE.Vector3(bg.r, bg.g, bg.b) }, uSpeed: { value: 0 },
    };
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAME_FRAG, uniforms: u, depthTest: false }));
    loader.load(src, (t) => {
      if (dead) { t.dispose(); return; }
      t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
      const im = t.image as HTMLImageElement;
      u.uTex.value = t; u.uHas.value = 1; u.uImg.value.set(im.width, im.height);
    });
    scene.add(m);
    return { m, u };
  });

  let vw = 1, vh = 1, L: StackLayout = { w: 1, h: 1, step: 1, radius: 0 };
  let pos = 0, target = 0, vel = 0, index = 0, enabled = true, dead = false, raf = 0, last = performance.now();
  let tween: { from: number; to: number; t0: number; dur: number } | null = null;
  let burn = 0;
  const wrap = (d: number) => ((((d + n / 2) % n) + n) % n) - n / 2;
  const mod = (i: number) => ((i % n) + n) % n;

  function resize() {
    vw = canvas.clientWidth || innerWidth; vh = canvas.clientHeight || innerHeight;
    renderer.setSize(vw, vh, false);
    rt.setSize(Math.round(vw * dpr), Math.round(vh * dpr));
    cam.left = -vw / 2; cam.right = vw / 2; cam.top = vh / 2; cam.bottom = -vh / 2; cam.updateProjectionMatrix();
    pu.uRes.value.set(vw * dpr, vh * dpr);
    L = o.layout(vw, vh);
    meshes.forEach(({ m, u }) => { m.scale.set(L.w, L.h, 1); u.uSize.value.set(L.w, L.h); u.uRadius.value = L.radius; });
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  /* ---------- snapping ---------- */
  let snapTimer = 0;
  const base = () => Math.round(pos);
  function snap(bias = 0) {
    const b = base(), diff = target + bias - b;
    target = Math.abs(diff) > 0.16 ? b + Math.sign(diff) * Math.max(1, Math.round(Math.abs(diff))) : b;
  }
  const queueSnap = () => { clearTimeout(snapTimer); snapTimer = window.setTimeout(() => snap(), o.snapDelay ?? 140); };

  /* ---------- input ---------- */
  const onWheel = (e: WheelEvent) => {
    if (!enabled || tween) return;
    e.preventDefault();
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * vh : e.deltaY;
    target += Math.max(-0.6, Math.min(0.6, dy / L.step));
    queueSnap();
  };
  window.addEventListener("wheel", onWheel, { passive: false });

  let drag: { id: number; y: number; t0: number; vy: number; ly: number; lt: number; moved: boolean } | null = null;
  const el = o.input;
  const onDown = (e: PointerEvent) => {
    if (!enabled || tween || (e.pointerType === "mouse" && e.button !== 0)) return;
    if ((e.target as HTMLElement).closest("a,button,input,label,[data-no-drag]")) return;
    clearTimeout(snapTimer);
    drag = { id: e.pointerId, y: e.clientY, t0: target, vy: 0, ly: e.clientY, lt: performance.now(), moved: false };
    el!.setPointerCapture?.(e.pointerId);
    o.onDrag?.(true, 0);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const now = performance.now(), dt = Math.max(1, now - drag.lt);
    drag.vy = drag.vy * 0.6 + ((e.clientY - drag.ly) / dt) * 0.4; drag.ly = e.clientY; drag.lt = now;
    const dy = e.clientY - drag.y;
    if (Math.abs(dy) > 3) drag.moved = true;
    target = drag.t0 - dy / L.step;
    o.onDrag?.(true, Math.sign(-dy));
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const fling = -drag.vy * 180 / L.step; // px/ms projected over ~180ms
    drag = null;
    snap(Math.max(-0.9, Math.min(0.9, fling)));
    o.onDrag?.(false, 0);
  };
  if (el) {
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
  }
  const onKey = (e: KeyboardEvent) => {
    if (!enabled || tween) return;
    const t = e.target as HTMLElement;
    if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); api.goTo(index + 1); }
    else if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); api.goTo(index - 1); }
  };
  window.addEventListener("keydown", onKey);

  /* ---------- loop ---------- */
  const offsets = new Array(n).fill(0);
  const outEase = (t: number) => 1 - Math.pow(1 - t, 4);
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const prev = pos;
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.dur);
      pos = tween.from + (tween.to - tween.from) * outEase(t);
      target = pos;
      if (t >= 1) tween = null;
    } else {
      const k = 1 - Math.pow(1 - (o.ease ?? 0.09), dt * 60);
      pos += (target - pos) * k;
      if (Math.abs(target - pos) < 1e-4) pos = target;
    }
    const v = dt > 0 ? (pos - prev) / dt : 0;
    vel += (v - vel) * Math.min(1, dt * 12);
    const speed = Math.min(1, Math.abs(vel) / 5);
    const i = mod(Math.round(pos));
    if (i !== index) { const p = index; index = i; o.onIndex?.(i, p); }

    for (let k = 0; k < n; k++) {
      const d = wrap(k - pos), y = d * L.step;
      offsets[k] = y;
      const { m, u } = meshes[k];
      const vis = Math.abs(y) < vh / 2 + L.h / 2 + 4;
      m.visible = vis;
      if (!vis) continue;
      m.position.set(0, -(y + (L.y ?? 0)), 0);
      m.scale.set(L.w, L.h * (1 + speed * 0.05), 1);
      u.uPar.value = Math.max(-1, Math.min(1, d)) * (o.parallax ?? 0.06);
      u.uSpeed.value = Math.min(1, Math.abs(d));
    }
    pu.uTime.value = now / 1000;
    pu.uSpeed.value = speed;
    pu.uDir.value = vel >= 0 ? 1 : -1;
    pu.uBurn.value = burn;
    renderer.setRenderTarget(rt); renderer.render(scene, cam);
    renderer.setRenderTarget(null); renderer.render(post, postCam);
    o.onFrame?.({ pos, vel, speed, layout: L, offsets });
  }
  raf = requestAnimationFrame(frame);
  const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener("visibilitychange", onVis);

  const api = {
    get index() { return index; },
    get pos() { return pos; },
    get layout() { return L; },
    /** move to frame i by the shortest way round the loop */
    goTo(i: number, immediate = false) {
      const d = wrap(i - pos);
      target = Math.round(pos + d);
      if (immediate) pos = target;
    },
    /** fly through `loops` full turns of the reel and land on frame `to` */
    whoosh(loops = 1, dur = 3000, to = 0) {
      const end = Math.round(pos) + wrap(to - pos) ;
      tween = { from: end - loops * n, to: end, t0: performance.now(), dur };
      pos = tween.from; target = pos;
    },
    set burn(v: number) { burn = v; },
    get burn() { return burn; },
    setEnabled(v: boolean) { enabled = v; if (!v && drag) { drag = null; snap(); o.onDrag?.(false, 0); } },
    resize,
    destroy() {
      dead = true;
      cancelAnimationFrame(raf); clearTimeout(snapTimer); ro.disconnect();
      window.removeEventListener("wheel", onWheel); window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVis);
      if (el) { el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointercancel", onUp); }
      meshes.forEach(({ m, u }) => { (m.material as THREE.Material).dispose(); u.uTex.value?.dispose(); });
      geo.dispose(); rt.dispose(); renderer.dispose();
    },
  };
  return api;
}

export type FilmStack = ReturnType<typeof makeFilmStack>;
