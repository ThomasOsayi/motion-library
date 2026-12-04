/* Pattern: lathe-vessel (see PATTERNS.md). Needs three.
   A generated glass vessel (a fluted bottle with a stopper and label band, or a coupe glass) built from
   LatheGeometry profiles, with a cheap glass shader (fresnel rim, two streak highlights, flutes bent
   into the normal) and a coloured liquid whose level and colour can be animated. No textures to load,
   no transmission pass: three draw orders (glass back faces, liquid, glass front faces).

   const v = makeLatheVessel(canvas, { kind: "bottle", liquid: "#e0662c", fill: .86, label: { title: "VELLARA", sub: "N. 01" } });
   v.setPose({ y: -.4, rotY: .6, tiltZ: -.15 }); v.setLiquid("#c8281f"); v.setFill(.5); v.kill();

   DPR capped (default 1.5), renders only while on screen, `reduced: true` renders still frames on demand. */

import * as THREE from "three";

export type VesselKind = "bottle" | "coupe";
export type VesselLabel = { title: string; sub?: string; bg?: string; ink?: string };
export type LatheVesselOpts = {
  kind?: VesselKind;
  liquid?: string;          // liquid colour
  fill?: number;            // 0..1 of the usable inside height
  ribs?: number;            // vertical flutes around the body (0 = smooth). default 26 for bottles
  tint?: string;            // glass tint
  rim?: string;             // colour the glass edges fade to (white on dark grounds, grey on paper)
  cap?: string;             // stopper colour (bottle)
  label?: VesselLabel | false;
  dpr?: number;             // pixel ratio cap (default 1.5)
  reduced?: boolean;        // no loop, render on change
  pointer?: boolean;        // lean toward the pointer
  spin?: number;            // idle spin in rad/s (default .25)
  frame?: number;           // fraction of canvas height the vessel fills (default .86)
  light?: [number, number, number];
};
export type VesselPose = { x?: number; y?: number; rotY?: number; tiltZ?: number; tiltX?: number; scale?: number };

type P = [number, number];
const BOTTLE: P[] = [[0, .02], [.5, 0], [.6, .03], [.63, .12], [.64, .5], [.67, 2.6], [.68, 2.84], [.63, 3.0], [.43, 3.12], [.28, 3.22], [.245, 3.32], [.245, 3.72], [.285, 3.76], [.285, 3.84], [.22, 3.86]];
const BOTTLE_IN = { yMin: .1, yMax: 2.8, inset: .05 };
const COUPE: P[] = [[0, .01], [.62, 0], [.66, .03], [.6, .06], [.16, .12], [.07, .3], [.05, 1.0], [.05, 1.45], [.09, 1.62], [.3, 1.72], [.62, 1.86], [.92, 2.06], [1.1, 2.3], [1.18, 2.52], [1.2, 2.62]];
const COUPE_IN = { yMin: 1.66, yMax: 2.54, inset: .03 };

const rAt = (pts: P[], y: number) => {
  for (let i = 1; i < pts.length; i++) {
    const [r0, y0] = pts[i - 1], [r1, y1] = pts[i];
    if ((y >= y0 && y <= y1) || (y <= y0 && y >= y1)) { const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0); return r0 + (r1 - r0) * t; }
  }
  return pts[pts.length - 1][0];
};

const smooth = (pts: P[], n = 6) => {
  // Catmull-Rom through the control points so the lathe reads as blown glass, not facets
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([Math.max(0, f(p0[0], p1[0], p2[0], p3[0])), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

const GLASS_V = /* glsl */ `
uniform float uRibs; uniform float uRibTop;
varying vec3 vN; varying vec3 vV; varying float vY;
void main(){
  vec3 n = normal;
  float a = uv.x * 6.2831853 * uRibs;
  vec3 t = normalize(cross(vec3(0.0,1.0,0.0), n + vec3(1e-4)));
  float k = (position.y < uRibTop ? 1.0 : 0.0) * step(.5, uRibs);
  n = normalize(n + t * sin(a) * .35 * k);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * n); vV = -mv.xyz; vY = position.y;
  gl_Position = projectionMatrix * mv;
}`;
const GLASS_F = /* glsl */ `
precision highp float;
uniform vec3 uTint; uniform vec3 uRim; uniform vec3 uL; uniform float uFront;
varying vec3 vN; varying vec3 vV; varying float vY;
void main(){
  vec3 N = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); vec3 V = normalize(vV);
  float fr = pow(1.0 - abs(dot(N, V)), 2.2);
  vec3 L = normalize(uL);
  float sp = pow(max(dot(reflect(-L, N), V), 0.0), 70.0);
  float st = smoothstep(.62, .7, N.x) * (1.0 - smoothstep(.74, .82, N.x));
  float st2 = smoothstep(-.5, -.45, N.x) * (1.0 - smoothstep(-.42, -.36, N.x)) * .5;
  vec3 c = mix(uTint, uRim, clamp(fr * .9, 0.0, 1.0));
  c = mix(c, vec3(1.0), clamp(sp + st + st2, 0.0, 1.0));
  float a = (.05 + fr * .55 + sp * .9 + (st + st2) * .55) * mix(.55, 1.0, uFront);
  gl_FragColor = vec4(c, clamp(a, 0.0, .95));
}`;
const LIQ_V = /* glsl */ `
uniform float uRibs;
varying vec3 vN; varying vec3 vV; varying float vY; varying float vRib;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal); vV = -mv.xyz; vY = position.y;
  vRib = sin(uv.x * 6.2831853 * max(uRibs, 1.0));
  gl_Position = projectionMatrix * mv;
}`;
const LIQ_F = /* glsl */ `
precision highp float;
uniform vec3 uCol; uniform vec3 uL; uniform float uTop; uniform float uBot;
varying vec3 vN; varying vec3 vV; varying float vY; varying float vRib;
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(vV);
  float facing = abs(dot(N, V));
  float h = clamp((vY - uBot) / max(uTop - uBot, .001), 0.0, 1.0);
  vec3 c = uCol * (.62 + .5 * facing);
  c = mix(c, c * 1.18 + .05, (1.0 - h) * .35);
  c += vRib * .035;
  float sp = pow(max(dot(reflect(-normalize(uL), N), V), 0.0), 40.0);
  c += sp * .35;
  c = mix(c, uCol * .45, pow(1.0 - facing, 3.0) * .7);
  gl_FragColor = vec4(c, 1.0);
}`;

function labelTexture(l: VesselLabel) {
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 160;
  const g = cv.getContext("2d")!;
  g.fillStyle = l.bg ?? "#4a1c17"; g.fillRect(0, 0, 1024, 160);
  g.strokeStyle = l.ink ?? "#d9b98a"; g.fillStyle = l.ink ?? "#d9b98a"; g.lineWidth = 2;
  g.strokeRect(10, 12, 1004, 136);
  // the front of the band sits at u = .25 on a lathe/cylinder seam at the back
  const cx = 512;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "600 40px Georgia, 'Times New Roman', serif";
  g.fillText(l.title, cx, 70);
  g.font = "700 20px Arial, sans-serif";
  if (l.sub) g.fillText(l.sub, cx, 118);
  g.font = "italic 22px Georgia, serif";
  g.fillText("aperitivo", cx - 190, 76); g.fillText("70cl", cx + 190, 76);
  g.beginPath(); g.moveTo(cx - 130, 32); g.lineTo(cx + 130, 32); g.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function makeLatheVessel(canvas: HTMLCanvasElement, o: LatheVesselOpts = {}) {
  const kind = o.kind ?? "bottle";
  const isB = kind === "bottle";
  const prof = smooth(isB ? BOTTLE : COUPE);
  const inner = isB ? BOTTLE_IN : COUPE_IN;
  const H = isB ? 4.3 : 2.62;
  const reduced = !!o.reduced;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, o.dpr ?? 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 100);
  const L = new THREE.Vector3(...(o.light ?? [.6, .7, .8]));
  scene.add(new THREE.AmbientLight(0xffffff, .9));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe2c8, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);

  const root = new THREE.Group(); scene.add(root);
  const body = new THREE.Group(); root.add(body);
  body.position.y = -H / 2;

  const pts2 = prof.map(([r, y]) => new THREE.Vector2(r, y));
  const glassGeo = new THREE.LatheGeometry(pts2, 72);
  const gu = (front: number, side: THREE.Side) => new THREE.ShaderMaterial({
    vertexShader: GLASS_V, fragmentShader: GLASS_F, transparent: true, depthWrite: false, side,
    uniforms: { uTint: { value: new THREE.Color(o.tint ?? "#e9eef0") }, uRim: { value: new THREE.Color(o.rim ?? "#ffffff") }, uL: { value: L }, uFront: { value: front }, uRibs: { value: isB ? (o.ribs ?? 26) : (o.ribs ?? 0) }, uRibTop: { value: isB ? 2.95 : 9 } },
  });
  const back = new THREE.Mesh(glassGeo, gu(0, THREE.BackSide)); back.renderOrder = 1;
  const front = new THREE.Mesh(glassGeo, gu(1, THREE.FrontSide)); front.renderOrder = 3;
  body.add(back, front);

  const liqMat = new THREE.ShaderMaterial({
    vertexShader: LIQ_V, fragmentShader: LIQ_F,
    uniforms: { uCol: { value: new THREE.Color(o.liquid ?? "#e0662c") }, uL: { value: L }, uTop: { value: inner.yMax }, uBot: { value: inner.yMin }, uRibs: { value: isB ? (o.ribs ?? 26) : 0 } },
  });
  const liq = new THREE.Mesh(new THREE.BufferGeometry(), liqMat); liq.renderOrder = 2; body.add(liq);
  let fill = o.fill ?? (isB ? .86 : .8);
  const buildLiquid = () => {
    const yTop = inner.yMin + (inner.yMax - inner.yMin) * Math.max(.002, Math.min(1, fill));
    const lp: THREE.Vector2[] = [new THREE.Vector2(0, inner.yMin)];
    const N = 28;
    for (let i = 0; i <= N; i++) {
      const y = inner.yMin + (yTop - inner.yMin) * (i / N);
      lp.push(new THREE.Vector2(Math.max(.001, rAt(prof, y) - inner.inset), y));
    }
    lp.push(new THREE.Vector2(0, yTop));
    liq.geometry.dispose();
    liq.geometry = new THREE.LatheGeometry(lp, 64);
    liq.visible = fill > .003;
  };
  buildLiquid();

  const disposables: { dispose(): void }[] = [glassGeo, back.material as THREE.Material, front.material as THREE.Material, liqMat];
  let labelMesh: THREE.Mesh | null = null;
  if (isB) {
    const capMat = new THREE.MeshStandardMaterial({ color: o.cap ?? "#5a1d18", roughness: .45, metalness: .05 });
    const capGeo = new THREE.LatheGeometry(smooth([[0, 0], [.27, 0], [.3, .05], [.46, .12], [.52, .26], [.48, .4], [.34, .5], [0, .54]]).map(([r, y]) => new THREE.Vector2(r, y)), 48);
    const cap = new THREE.Mesh(capGeo, capMat); cap.position.y = 3.8; body.add(cap);
    const corkMat = new THREE.MeshStandardMaterial({ color: "#d8c9ac", roughness: .9 });
    const corkGeo = new THREE.CylinderGeometry(.205, .205, .5, 32);
    const cork = new THREE.Mesh(corkGeo, corkMat); cork.position.y = 3.56; cork.renderOrder = 2; body.add(cork);
    disposables.push(capMat, capGeo, corkMat, corkGeo);
    if (o.label !== false) {
      const y0 = 1.45, y1 = 2.0;
      const lg = new THREE.CylinderGeometry(rAt(prof, y1) + .012, rAt(prof, y0) + .012, y1 - y0, 72, 1, true);
      const lm = new THREE.MeshStandardMaterial({ map: labelTexture(o.label ?? { title: "VELLARA", sub: "N. 01" }), roughness: .7, side: THREE.DoubleSide });
      labelMesh = new THREE.Mesh(lg, lm); labelMesh.position.y = (y0 + y1) / 2; labelMesh.rotation.y = Math.PI; labelMesh.renderOrder = 4;
      body.add(labelMesh);
      disposables.push(lg, lm);
    }
  }

  const pose: Required<VesselPose> = { x: 0, y: 0, rotY: 0, tiltZ: 0, tiltX: 0, scale: 1 };
  let W = 1, Hh = 1, dist = 10;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); Hh = Math.max(1, r.height);
    renderer.setSize(W, Hh, false);
    camera.aspect = W / Hh;
    const frame = o.frame ?? .86;
    const vFov = (camera.fov * Math.PI) / 180;
    // fit the height, but never let a wide vessel overflow a narrow canvas
    const needH = H / frame, needW = (isB ? 1.5 : 2.6) / frame / camera.aspect;
    dist = Math.max(needH, needW) / 2 / Math.tan(vFov / 2);
    camera.position.set(0, 0, dist); camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    if (reduced || !running) draw();
  };

  let px = 0, py = 0, sx = 0, sy = 0, t = 0, last = performance.now(), raf = 0, visible = true, running = false;
  const col = liqMat.uniforms.uCol.value as THREE.Color;
  let colFrom = col.clone(), colTo = col.clone(), colT = 1, colDur = .6;
  let fillFrom = fill, fillTo = fill, fillT = 1, fillDur = .8;

  function draw() {
    root.position.set(pose.x, pose.y, 0);
    root.scale.setScalar(pose.scale);
    root.rotation.set(pose.tiltX + sy * .12, 0, pose.tiltZ - sx * .06);
    body.rotation.y = pose.rotY + t * (o.spin ?? .25) + sx * .35;
    renderer.render(scene, camera);
  }
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!visible) return;
    t += dt;
    sx += (px - sx) * Math.min(1, dt * 4); sy += (py - sy) * Math.min(1, dt * 4);
    if (colT < 1) { colT = Math.min(1, colT + dt / colDur); col.copy(colFrom).lerp(colTo, colT * colT * (3 - 2 * colT)); }
    if (fillT < 1) { fillT = Math.min(1, fillT + dt / fillDur); const e = 1 - Math.pow(1 - fillT, 3); fill = fillFrom + (fillTo - fillFrom) * e; buildLiquid(); }
    draw();
  };
  const onPtr = (e: PointerEvent) => { px = (e.clientX / innerWidth) * 2 - 1; py = (e.clientY / innerHeight) * 2 - 1; };
  if (o.pointer && !reduced) addEventListener("pointermove", onPtr, { passive: true });
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
  io.observe(canvas);
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  resize();
  if (!reduced) { running = true; raf = requestAnimationFrame(loop); } else draw();

  return {
    canvas,
    setPose(p: VesselPose) { Object.assign(pose, p); if (reduced) draw(); },
    setLiquid(hex: string, dur = .6) {
      colFrom = col.clone(); colTo = new THREE.Color(hex); colDur = Math.max(.001, dur);
      if (reduced || dur === 0) { col.copy(colTo); colT = 1; draw(); } else colT = 0;
    },
    setFill(f: number, dur = 0) {
      f = Math.max(0, Math.min(1, f));
      if (reduced || dur === 0) { fill = f; fillT = 1; buildLiquid(); if (reduced) draw(); }
      else { fillFrom = fill; fillTo = f; fillDur = dur; fillT = 0; }
    },
    setLabel(l: VesselLabel) {
      if (!labelMesh) return;
      const m = labelMesh.material as THREE.MeshStandardMaterial;
      m.map?.dispose(); m.map = labelTexture(l); m.needsUpdate = true; if (reduced) draw();
    },
    get fill() { return fill; },
    render: draw,
    resize,
    kill() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onPtr);
      liq.geometry.dispose(); disposables.forEach((d) => d.dispose());
      if (labelMesh) (labelMesh.material as THREE.MeshStandardMaterial).map?.dispose();
      renderer.dispose();
    },
  };
}
export type LatheVessel = ReturnType<typeof makeLatheVessel>;
