/* Pattern: drift-tunnel (see PATTERNS.md). Needs three.
   Product photos drift along a central line toward the camera: each photo is a flat card that starts
   small and faint near the vanishing point, travels forward and slides out past the screen edges, then
   respawns far away at a new angle. Far cards fade into the page colour (fog), so the stream reads as
   coming out of the background. Cards shot on a plain light backdrop can be "keyed": the shader divides
   by the backdrop colour, lifts it to the page colour and feathers the card edges, so a studio photo looks
   like a cut-out. The pointer leans the camera, scroll velocity speeds the drift, `onHover`/`onPick`
   report the card under the pointer (raycast) for tags and detail panels.
   Renders only while visible, DPR capped, `still: true` draws one composed frame for reduced motion. */
import * as THREE from "three";

export type DriftItem = {
  src: string;
  key?: boolean;                         // plain light backdrop: blend it into the page colour
  backdrop?: [number, number, number];   // backdrop colour 0..255 (sampled from a corner) for keyed cards
  data?: unknown;                        // anything you want back in onHover / onPick
};

export type DriftTunnelOpts = {
  items: DriftItem[];
  count?: number;           // cards in flight (default 46)
  background?: string;      // page colour used for the fog and keyed backdrops (default #f2efea)
  depth?: number;           // tunnel length in world units (default 46)
  radius?: [number, number]; // min/max distance from the central line (default [0.7, 3.4])
  stretchY?: number;        // vertical spread factor (default 1; >1 on portrait screens)
  size?: number;            // card height in world units (default 1.05)
  speed?: number;           // world units per second (default 3.2)
  lean?: number;            // camera lean toward the pointer in radians (default .05)
  intro?: boolean;          // cards burst out of the vanishing point on start (default true)
  still?: boolean;          // draw one frame, no loop
  dpr?: number;             // max device pixel ratio (default 1.5)
  onHover?: (item: DriftItem | null, x: number, y: number) => void;
  onPick?: (item: DriftItem) => void;
};

type Card = { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; item: DriftItem; a: number; r: number; z: number; aspect: number };

const vert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const frag = /* glsl */ `
uniform sampler2D map; uniform vec3 uBg; uniform vec3 uBack; uniform float uKey; uniform float uFog; uniform float uAlpha;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(map, vUv).rgb;
  float edge = 1.0;
  if (uKey > 0.5) {
    vec3 n = clamp(c / max(uBack, vec3(0.05)), 0.0, 1.2);          // backdrop -> white
    float lum = min(n.r, min(n.g, n.b));
    float k = smoothstep(0.84, 0.98, lum);                          // near-backdrop pixels
    c = mix(min(n, vec3(1.0)) * uBg, uBg, k);                        // white -> page colour (multiply)
    vec2 e = smoothstep(vec2(0.0), vec2(0.14), vUv) * smoothstep(vec2(0.0), vec2(0.14), 1.0 - vUv);
    edge = e.x * e.y;                                                 // feather the card edges
  }
  c = mix(c, uBg, uFog);
  gl_FragColor = vec4(c, uAlpha * edge);
  #include <colorspace_fragment>
}`;

export function makeDriftTunnel(canvas: HTMLCanvasElement, o: DriftTunnelOpts) {
  const count = o.count ?? 46, depth = o.depth ?? 46, size = o.size ?? 1.05, lean = o.lean ?? 0.05;
  const [rMin, rMax] = o.radius ?? [0.7, 3.4];
  let stretchY = o.stretchY ?? 1;
  const bg = new THREE.Color(o.background ?? "#f2efea");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(bg, 1);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, o.dpr ?? 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, depth + 10);
  const loader = new THREE.TextureLoader();
  const geo = new THREE.PlaneGeometry(1, 1);
  const texCache = new Map<string, THREE.Texture>();
  const cards: Card[] = [];
  const near = 1.2;
  const bgLin = bg.clone(); // colours in the shader are linear; THREE.Color stores linear already

  const rand = (a: number, b: number) => a + Math.random() * (b - a);
  const place = (c: Card, z: number) => {
    c.a = Math.random() * Math.PI * 2;
    c.r = Math.sqrt(rand(rMin * rMin, rMax * rMax)); // even spread over the ring area
    c.z = z;
  };

  for (let i = 0; i < count; i++) {
    const item = o.items[i % o.items.length];
    let tex = texCache.get(item.src);
    if (!tex) {
      tex = loader.load(item.src, (t) => {
        const img = t.image as HTMLImageElement;
        const asp = img.width / img.height;
        cards.forEach((c) => { if (c.item.src === item.src) { c.aspect = asp; } });
        dirty = true;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      texCache.set(item.src, tex);
    }
    const back = item.backdrop ?? [235, 235, 235];
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false,
      uniforms: {
        map: { value: tex }, uBg: { value: bgLin }, uKey: { value: item.key ? 1 : 0 }, uFog: { value: 1 }, uAlpha: { value: 0 },
        uBack: { value: new THREE.Color(`rgb(${back[0]},${back[1]},${back[2]})`) },
      },
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.i = i;
    scene.add(mesh);
    const c: Card = { mesh, mat, item, a: 0, r: 0, z: 0, aspect: 0.8 };
    // spread through the tunnel; with intro they all start bunched up far away
    place(c, -rand(near + 0.5, depth));
    cards.push(c);
  }

  let w = 1, h = 1, dirty = true;
  void w; void h;
  const resize = () => {
    w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    dirty = true;
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  // pointer lean + picking
  let px = 0, py = 0, lx = 0, ly = 0, mx = -1, my = -1, hoverI = -1, pointerIn = false;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width) * 2 - 1; py = ((e.clientY - r.top) / r.height) * 2 - 1;
    mx = e.clientX; my = e.clientY; pointerIn = e.clientY >= r.top && e.clientY <= r.bottom;
  };
  const pick = (): Card | null => {
    if (!pointerIn) return null;
    const r = canvas.getBoundingClientRect();
    ndc.set(((mx - r.left) / r.width) * 2 - 1, -((my - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(cards.filter((c) => (c.mat.uniforms.uAlpha.value as number) > 0.6 && (c.mat.uniforms.uFog.value as number) < 0.4).map((c) => c.mesh));
    return hits.length ? cards[hits[0].object.userData.i as number] : null;
  };
  const onClick = () => { const c = pick(); if (c && o.onPick) o.onPick(c.item); };
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("click", onClick);

  let boost = 0, visible = true, raf = 0, last = performance.now(), introT = o.intro === false || o.still ? 1 : 0;
  const update = (dt: number) => {
    const introK = introT < 1 ? 1 + 2.5 * Math.pow(1 - introT, 3) : 1;
    const v = (o.speed ?? 3.2) * (introK + boost);
    lx += (px - lx) * Math.min(1, dt * 3); ly += (py - ly) * Math.min(1, dt * 3);
    camera.rotation.set(-ly * lean, -lx * lean, 0);
    const halfH = Math.tan((camera.fov * Math.PI) / 360);
    for (const c of cards) {
      c.z += v * dt;
      const d = -c.z;
      // recycle once the card has left the frustum (or is about to pass the lens)
      const onScreenR = c.r / (Math.max(d, 0.01) * halfH);
      if (d < near || onScreenR > 1.9 * Math.max(1, camera.aspect)) place(c, -depth + rand(0, 4));
      const dd = -c.z;
      c.mesh.position.set(Math.cos(c.a) * c.r * Math.max(1, camera.aspect * 0.8), Math.sin(c.a) * c.r * stretchY, c.z);
      c.mesh.scale.set(size * c.aspect, size, 1);
      const fog = THREE.MathUtils.smoothstep(dd, depth * 0.2, depth * 0.95);
      c.mat.uniforms.uFog.value = fog;
      // intro: the far end of the line fills first, then the cards closer to the lens
      const reveal = introT >= 1 ? 1 : THREE.MathUtils.clamp(introT * 2.2 - (1 - dd / depth) * 1.2, 0, 1);
      c.mat.uniforms.uAlpha.value = reveal * THREE.MathUtils.smoothstep(dd, near, near + 2.2) * (1 - THREE.MathUtils.smoothstep(dd, depth * 0.9, depth));
    }
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible) return;
    if (introT < 1) introT = Math.min(1, introT + dt / 2.4);
    boost *= Math.pow(0.04, dt);
    update(dt);
    renderer.render(scene, camera);
    if (o.onHover) {
      const c = pick(); const i = c ? (c.mesh.userData.i as number) : -1;
      if (i !== hoverI || c) { hoverI = i; o.onHover(c ? c.item : null, mx, my); }
      canvas.style.cursor = c ? "pointer" : "";
    }
  };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); }, { threshold: 0 });
  io.observe(canvas);

  if (o.still) {
    const draw = () => { if (!dirty) return; dirty = false; update(0); renderer.render(scene, camera); };
    const iv = window.setInterval(draw, 250);
    draw();
    return {
      boost() {}, setStretch(v: number) { stretchY = v; dirty = true; draw(); }, pause() {}, resume() {},
      kill() { clearInterval(iv); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", onMove); canvas.removeEventListener("click", onClick); dispose(); },
    };
  }
  raf = requestAnimationFrame(frame);
  let paused = false;

  function dispose() {
    cards.forEach((c) => c.mat.dispose());
    texCache.forEach((t) => t.dispose());
    geo.dispose(); renderer.dispose();
  }

  return {
    /** add speed (e.g. from scroll velocity); decays on its own */
    boost(v: number) { boost = Math.min(6, boost + Math.abs(v)); },
    setStretch(v: number) { stretchY = v; },
    pause() { if (!paused) { paused = true; cancelAnimationFrame(raf); } },
    resume() { if (paused) { paused = false; last = performance.now(); raf = requestAnimationFrame(frame); } },
    kill() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove); canvas.removeEventListener("click", onClick);
      dispose();
    },
  };
}
