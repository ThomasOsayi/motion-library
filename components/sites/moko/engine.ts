/* Moko Mania WebGL engine (three.js, kept light: DPR cap 1.5, one canvas, no post-processing).
   - home: the frog-head window (stencil portal) with illustration layers at real depths; the camera
     and the window lean with the pointer, characters bob, the read-now exit sinks the scene.
   - chapters: album covers on a 3D carousel (snap rail), plastic-wrap sheen, grainy gradient + disc.
   - chapter: comic boards in a row; panels are clipped layer stacks that animate; drag / wheel /
     keys with snap, mouse tilt, click a panel to blow it up, bubbles pop when a board settles,
     the last board is the next track's cover. Background blobs drift with reading progress. */
import * as THREE from "three";
import gsap from "gsap";
import { makePortal, svgPathToShape, type Portal } from "@/lib/patterns/stencil-portal";
import { makeTextureQueue, rasterize, type TexJob } from "@/lib/patterns/svg-texture";
import { snapRail, type SnapRail } from "@/lib/patterns/snap-rail";
import { bubble, caption, frogHeadPath, type Fonts } from "./art";
import { BOARDS, CHAPTERS, HOME, coverLetters, coverSVG, wavyPath, type Anim, type Board, type Lang, type Panel } from "./content";

export type Mode = "home" | "chapters" | "chapter";
export type EngineEvents = {
  progress?: (p: number) => void;
  album?: (i: number) => void;
  openAlbum?: (i: number) => void;
  board?: (i: number, n: number, progress: number) => void;
  panel?: (selected: boolean, canPrev: boolean, canNext: boolean) => void;
  nextTrack?: () => void;
  cursor?: (c: "" | "pointer" | "grab" | "grabbing") => void;
  homeHit?: (key: string) => void;
};

const hex = (c: string) => new THREE.Color(c);
const FOV = 35, CAMZ = 10;

/* ---------------------------------------------------------------- shaders */
const BG_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const BG_FS = `
precision highp float;
varying vec2 vUv;
uniform float uKind, uAlpha, uTime, uScroll, uAspect;
uniform vec3 uA, uB, uC;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++){ v += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return v; }
void main(){
  vec2 uv = vUv; vec2 p = (uv - .5) * vec2(uAspect, 1.);
  float g = h21(floor(gl_FragCoord.xy) * .713 + fract(floor(uTime * 12.) * .1731) * 91.7);
  vec3 col;
  if (uKind < .5) {
    col = uA;
  } else if (uKind < 1.5) {
    float r = length(p * vec2(.9, 1.));
    col = mix(uB, uA, smoothstep(.15, 1.1, length(p - vec2(.5, -.3))));
    float disc = .47 + fbm(p * 3. + uTime * .05) * .025;
    float e = smoothstep(disc + .012, disc - .012, r);
    col = mix(col, uC, step(g, e));
    col += (g - .5) * .07;
  } else {
    vec2 q = p * 1.25 + vec2(uScroll * .55, 0.);
    float f = fbm(q + vec2(uTime * .02, uTime * .013)) + .35 * sin(q.x * 1.3 + uTime * .1);
    float e = smoothstep(.5, .56, f);
    col = mix(uA, uB, step(g, e));
    col += (g - .5) * .06;
  }
  gl_FragColor = vec4(col, uAlpha);
  #include <colorspace_fragment>
}`;

const LAYER_VS = `
uniform mat4 uLocal;
varying vec2 vUv; varying vec2 vP;
void main(){ vUv = uv; vP = (uLocal * vec4(position, 1.)).xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const LAYER_FS = `
uniform sampler2D map; uniform vec2 uClip; uniform float uOpacity;
varying vec2 vUv; varying vec2 vP;
void main(){
  if (abs(vP.x) > uClip.x || abs(vP.y) > uClip.y) discard;
  vec4 c = texture2D(map, vUv);
  gl_FragColor = vec4(c.rgb, c.a * uOpacity);
  #include <colorspace_fragment>
}`;

const PAPER_FS = `
uniform vec3 uColor; uniform float uOpacity; uniform vec2 uTilt; uniform float uSeed;
varying vec2 vUv;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
void main(){
  vec2 q = vUv * 9. + uSeed;
  float n = noise(q) * .5 + noise(q * 2.3) * .3 + noise(q * 7.) * .2;
  float dx = noise(q + vec2(.05, 0.)) - noise(q - vec2(.05, 0.)), dy = noise(q + vec2(0., .05)) - noise(q - vec2(0., .05));
  float light = .965 + n * .05 + (dx * uTilt.x + dy * uTilt.y) * .5 + (vUv.y - .5) * .03;
  float fib = step(.996, h21(floor(vUv * 600.))) * .06;
  gl_FragColor = vec4(uColor * (light - fib), uOpacity);
  #include <colorspace_fragment>
}`;

const COVER_FS = `
uniform sampler2D map; uniform float uTime, uOpacity, uGray, uHover; uniform vec2 uMouse;
varying vec2 vUv;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
void main(){
  vec4 c = texture2D(map, vUv);
  vec3 col = c.rgb;
  float l = dot(col, vec3(.299, .587, .114));
  col = mix(col, vec3(l) * .9 + .05, uGray);
  /* plastic wrap: wrinkles + a sweeping glare that follows the pointer */
  float w = noise(vUv * vec2(6., 14.) + 3.) * noise(vUv * vec2(18., 5.));
  float band = vUv.x * .8 + vUv.y * .6 - .7 - uMouse.x * .25 + sin(uTime * .4) * .06;
  float glare = smoothstep(.12, 0., abs(band)) * .35 + smoothstep(.03, 0., abs(band - .18)) * .18;
  col += (glare + w * .22) * (.7 + uHover * .3);
  col = mix(col, col * .92, smoothstep(.45, .5, max(abs(vUv.x - .5), abs(vUv.y - .5))));
  gl_FragColor = vec4(col, uOpacity);
  #include <colorspace_fragment>
}`;
const STD_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;

/* ---------------------------------------------------------------- types */
type LayerObj = { mesh: THREE.Mesh; bx: number; by: number; anim?: Anim; depth: number; ph: number };
type BubbleObj = { mesh: THREE.Mesh; d: number; shown: boolean; sx: number; sy: number };
type PanelObj = { spec: Panel; group: THREE.Group; layers: LayerObj[]; bubbles: BubbleObj[]; bx: number; by: number; brot: number; w: number; h: number; orderBase: number; meshes: THREE.Mesh[] };
type BoardObj = { spec: Board; group: THREE.Group; paper: THREE.Mesh; panels: PanelObj[]; cover?: THREE.Mesh; tilt: { x: number; y: number }; current: boolean; enterT: number; index: number };

export function makeEngine(canvas: HTMLCanvasElement, o: { fonts: Fonts; lang: Lang; phone: boolean; ev: EngineEvents }) {
  const ev = o.ev;
  let lang = o.lang;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
  renderer.autoClear = false;
  renderer.setClearColor(0x8183ff, 1);
  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  /* ---------- background quads ---------- */
  const bgScene = new THREE.Scene(), bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mkBg = () => new THREE.ShaderMaterial({
    vertexShader: BG_VS, fragmentShader: BG_FS, transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uKind: { value: 0 }, uAlpha: { value: 1 }, uTime: { value: 0 }, uScroll: { value: 0 }, uAspect: { value: 1 }, uA: { value: hex("#8183ff") }, uB: { value: hex("#8183ff") }, uC: { value: hex("#ff7a12") } },
  });
  const bgBaseMat = mkBg(), bgOverMat = mkBg();
  const quad = new THREE.PlaneGeometry(2, 2);
  const bgBase = new THREE.Mesh(quad, bgBaseMat), bgOver = new THREE.Mesh(quad, bgOverMat);
  bgOverMat.uniforms.uAlpha.value = 0;
  const bgScene2 = new THREE.Scene();
  bgScene.add(bgBase); bgScene2.add(bgOver);
  const setBgKind = (m: THREE.ShaderMaterial, kind: number, a: string, b: string, c = "#ff7a12") => {
    m.uniforms.uKind.value = kind; (m.uniforms.uA.value as THREE.Color).set(a); (m.uniforms.uB.value as THREE.Color).set(b); (m.uniforms.uC.value as THREE.Color).set(c);
  };

  /* ---------- cameras ---------- */
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  cam.position.set(0, 0, CAMZ);
  const homeCam = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
  homeCam.position.set(0, 0, 6);
  let VW = 1, VH = 1, worldH = 1, worldW = 1;

  /* ---------- texture queue ---------- */
  const textures: THREE.Texture[] = [];
  const queue = makeTextureQueue({ concurrency: 3, onProgress: (p) => ev.progress?.(p) });
  const relabelBase: (() => void)[] = [], relabelCh: (() => void)[] = [];
  /* things with words in them get re-drawn when the language changes */
  const relabeler = (list: (() => void)[], tex: THREE.Texture, job: () => TexJob) => list.push(() => {
    rasterize(job()).then((c2) => { const c = tex.image as HTMLCanvasElement, x = c.getContext("2d")!; x.clearRect(0, 0, c.width, c.height); x.drawImage(c2, 0, 0); tex.needsUpdate = true; });
  });
  const toTex = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.needsUpdate = true;
    textures.push(t);
    return t;
  };

  /* =================================================================== HOME */
  const homeScene = new THREE.Scene();
  const frogD = frogHeadPath(0, 0, 200, 145);
  const portal: Portal = makePortal(svgPathToShape(frogD, 1 / 100), { border: 0.009, borderColor: 0x171717 });
  homeScene.add(portal.group);
  const homeLayers: { mesh: THREE.Mesh; base: THREE.Vector3; anim?: Anim; key?: string; pop: { y: number; s: number } }[] = [];
  const home = { open: 0.0001, mx: 0, my: 0, tmx: 0, tmy: 0, camY: 0, sink: 0, hover: 0, visible: true, intro: 0 };

  async function buildHome() {
    const K = o.phone ? 70 : 90;
    await Promise.all(HOME.map(async (L, i) => {
      const W = Math.min(2600, L.w * K), H = Math.min(2600, L.h * K);
      const c = await queue.add({ w: W, h: H, svg: L.svg(Math.round(W), Math.round(H)) });
      const mat = new THREE.MeshBasicMaterial({ map: toTex(c), transparent: true });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(L.w, L.h), mat);
      mesh.position.set(L.x ?? 0, L.y ?? 0, L.z);
      portal.add(mesh, i);
      homeScene.add(mesh);
      homeLayers[i] = { mesh, base: mesh.position.clone(), anim: L.anim, key: L.key, pop: { y: L.key ? -3 : 0, s: 1 } };
    }));
  }
  function homeIntro() {
    home.visible = true;
    gsap.fromTo(home, { open: 0.0001 }, { open: 0.62, duration: 0.9, ease: "back.out(1.4)" });
    gsap.to(home, { open: 1, duration: 2.2, delay: 0.9, ease: "elastic.out(1, 0.75)" });
    homeLayers.forEach((l, i) => { if (l.key) gsap.fromTo(l.pop, { y: -3 }, { y: 0, duration: 1.4, delay: 1.0 + i * 0.06, ease: "elastic.out(1, 0.8)" }); });
  }
  function homeShow() { home.visible = true; home.sink = 0; home.open = 1; homeLayers.forEach((l) => { l.pop.y = 0; }); }
  function homeExit(): Promise<void> {
    return new Promise((res) => {
      const tl = gsap.timeline({ onComplete: () => res() });
      tl.to(home, { sink: 1, duration: 1.3, ease: "power2.inOut" }, 0);
      tl.to(home, { open: 1.25, duration: 1.3, ease: "power2.inOut" }, 0);
    });
  }
  function homeBounce(key: string) {
    const l = homeLayers.find((h) => h.key === key);
    if (!l) return;
    gsap.timeline().to(l.pop, { y: 0.5, duration: 0.18, ease: "power2.out" }).to(l.pop, { y: 0, duration: 0.8, ease: "bounce.out" });
  }
  const homeRay = new THREE.Raycaster();
  function homeHitTest(nx: number, ny: number) {
    homeRay.setFromCamera(new THREE.Vector2(nx, ny), homeCam);
    const keyed = homeLayers.filter((l) => l.key === "left" || l.key === "right");
    for (const l of keyed.reverse()) {
      const hit = homeRay.intersectObject(l.mesh)[0];
      if (hit && hit.uv) {
        const tex = (l.mesh.material as THREE.MeshBasicMaterial).map!.image as HTMLCanvasElement;
        const px = Math.floor(hit.uv.x * tex.width), py = Math.floor((1 - hit.uv.y) * tex.height);
        const a = tex.getContext("2d", { willReadFrequently: true })!.getImageData(px, py, 1, 1).data[3];
        if (a > 20) return l.key!;
      }
    }
    return "";
  }
  function updateHome(t: number, dt: number) {
    const k = 1 - Math.pow(0.92, dt / 16.67);
    home.mx += (home.tmx - home.mx) * k; home.my += (home.tmy - home.my) * k;
    portal.setOpen(home.open * (o.phone ? 5.6 : 4.7));
    portal.group.position.y = -0.34 + (o.phone ? 0.6 : 0) - home.sink * 0.5;
    portal.group.rotation.y = home.mx * 0.12; portal.group.rotation.x = -home.my * 0.08;
    homeCam.position.x = home.mx * 0.55; homeCam.position.y = -home.my * 0.32 + home.sink * 1.6;
    homeCam.lookAt(home.mx * 0.1, home.sink * 2.6, -4);
    for (const l of homeLayers) {
      if (!l) continue;
      const a = l.anim; let ox = 0, oy = 0, s = 1;
      if (a) {
        const ph = a.ph ?? 0;
        if (a.t === "bob") oy = Math.sin(t * (a.s ?? 1) * 2 + ph) * (a.a ?? 0.03) * 3;
        if (a.t === "slide") ox = Math.sin(t * (a.s ?? 0.05) * 2 + ph) * (a.a ?? 0.2) * 3;
      }
      if (l.key && l.key !== "stage") s = 1 + home.hover * 0.06;
      const sinkY = l.key ? -home.sink * 4.5 : l.base.z > -2 ? -home.sink * 2.4 : 0;
      const xk = o.phone && l.key && l.key !== "stage" ? 0.42 : 1;
      l.mesh.position.set(l.base.x * xk + ox, l.base.y + oy + l.pop.y + sinkY, l.base.z);
      l.mesh.scale.setScalar(s);
    }
  }

  /* =================================================================== CHAPTERS (albums) */
  const albumScene = new THREE.Scene();
  const albums: { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; pop: { s: number } }[] = [];
  let albumRail: SnapRail | null = null;
  const alb = { visible: false, hover: 0, mx: 0, my: 0 };
  async function buildAlbums() {
    const S = o.phone ? 720 : 900;
    await Promise.all(CHAPTERS.map(async (ch, i) => {
      const job = (): TexJob => ({ w: S, h: S, svg: coverSVG(ch.n, S), draw: (ctx, w) => coverLetters(ctx, w, ch.n, o.fonts, lang) });
      const c = await queue.add(job());
      const tex = toTex(c); relabeler(relabelBase, tex, job);
      const mat = new THREE.ShaderMaterial({ vertexShader: STD_VS, fragmentShader: COVER_FS, transparent: true, depthTest: false, depthWrite: false,
        uniforms: { map: { value: tex }, uTime: { value: 0 }, uOpacity: { value: 1 }, uGray: { value: ch.locked ? 0.55 : 0 }, uHover: { value: 0 }, uMouse: { value: new THREE.Vector2() } } });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      albumScene.add(mesh);
      albums[i] = { mesh, mat, pop: { s: 0 } };
    }));
  }
  function albumsShow(start = 0) {
    alb.visible = true;
    if (!albumRail) {
      albumRail = snapRail(canvas, { count: albums.length, wheel: 2.2, locked: () => mode !== "chapters" || busy,
        onIndex: (i) => ev.album?.(i), onDrag: (d) => ev.cursor?.(d ? "grabbing" : "grab"),
        onTap: (e) => { if (albumHit(e)) ev.openAlbum?.(albumRail!.index); } });
    }
    albumRail.set(start); ev.album?.(start);
    albums.forEach((a, i) => gsap.fromTo(a.pop, { s: 0 }, { s: 1, duration: 1.4, delay: 0.15 + Math.abs(i - start) * 0.08, ease: "elastic.out(1, 0.7)" }));
  }
  function albumLayoutSize() { return Math.min(worldH * 0.6, worldW * (o.phone ? 0.8 : 0.72)); }
  function albumHit(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
    const i = albumRail?.index ?? 0;
    return !!ray.intersectObject(albums[i].mesh)[0];
  }
  function updateAlbums(t: number, dt: number) {
    if (!albumRail) return;
    albumRail.update(dt);
    const S = albumLayoutSize(), x = albumRail.x;
    const k = 1 - Math.pow(0.9, dt / 16.67);
    alb.mx += (pointer.nx - alb.mx) * k; alb.my += (pointer.ny - alb.my) * k;
    albums.forEach((a, i) => {
      const off = i - x, ao = Math.abs(off), sg = Math.sign(off);
      const px = sg * (ao <= 1 ? ao * 0.92 : 0.92 + (ao - 1) * 0.42) * S;
      const pz = -Math.min(ao, 2.5) * S * 0.42;
      a.mesh.position.set(px, S * 0.04 + Math.sin(t * 1.1 + i) * S * 0.008, pz);
      a.mesh.rotation.set(ao < 0.5 ? alb.my * 0.1 : 0, -Math.max(-1, Math.min(1, off)) * 0.5 + (ao < 0.5 ? alb.mx * 0.14 : 0), Math.sin(t * 0.8 + i * 2) * 0.012 + sg * Math.min(ao, 1) * 0.03);
      const s = S * (1 - Math.min(ao, 1) * 0.3) * a.pop.s * (ao < 0.5 ? 1 + alb.hover * 0.025 : 1);
      a.mesh.scale.set(s, s, 1);
      a.mesh.renderOrder = 100 - Math.round(ao * 10);
      a.mat.uniforms.uTime.value = t; a.mat.uniforms.uOpacity.value = Math.max(0, 1 - Math.max(0, ao - 1.6) * 1.2);
      a.mat.uniforms.uHover.value = ao < 0.5 ? alb.hover : 0; (a.mat.uniforms.uMouse.value as THREE.Vector2).set(alb.mx, alb.my);
      a.mesh.visible = ao < 3;
    });
  }

  /* =================================================================== CHAPTER (boards) */
  const chapterScene = new THREE.Scene();
  const pageGroup = new THREE.Group();
  chapterScene.add(pageGroup);
  let boards: BoardObj[] = [];
  let boardRail: SnapRail | null = null;
  let chapterIdx = 0;
  const chap = { intro: 0, rx: 0, ry: 0, selected: null as PanelObj | null, selBoard: null as BoardObj | null, mx: 0, my: 0, c1: hex("#f08fc4"), c2: hex("#ff7a12") };
  const BS = () => Math.min(worldH * 0.74, worldW * (o.phone ? 0.97 : 0.8));
  const SP_UNIT = o.phone ? 1.04 : 1.17;
  const K_TEX = o.phone ? 820 : 1150;

  const layerMat = (tex: THREE.Texture, clip: THREE.Vector2, local: THREE.Matrix4) => new THREE.ShaderMaterial({
    vertexShader: LAYER_VS, fragmentShader: LAYER_FS, transparent: true, depthTest: false, depthWrite: false,
    uniforms: { map: { value: tex }, uClip: { value: clip }, uOpacity: { value: 1 }, uLocal: { value: local } },
  });
  const flatMat = (color: string, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthTest: false, depthWrite: false });
  const unitPlane = new THREE.PlaneGeometry(1, 1);

  async function buildChapter(ci: number) {
    disposeChapter();
    chapterIdx = ci;
    const specs = BOARDS[ci] || [];
    const bs = 1; // build in unit board size, scale the page group
    boards = await Promise.all(specs.map(async (spec, bi) => {
      const group = new THREE.Group();
      pageGroup.add(group);
      const paperMat = new THREE.ShaderMaterial({ vertexShader: STD_VS, fragmentShader: PAPER_FS, transparent: true, depthTest: false, depthWrite: false,
        uniforms: { uColor: { value: hex("#f4e3da") }, uOpacity: { value: 1 }, uTilt: { value: new THREE.Vector2() }, uSeed: { value: bi * 3.1 } } });
      const paper = new THREE.Mesh(unitPlane, paperMat);
      paper.renderOrder = bi * 1000;
      const b: BoardObj = { spec, group, paper, panels: [], tilt: { x: 0, y: 0 }, current: false, enterT: 0, index: bi };
      if (spec.cover) {
        const S = o.phone ? 720 : 1000;
        const job = (): TexJob => ({ w: S, h: S, svg: coverSVG(spec.cover!, S), draw: (ctx, w) => coverLetters(ctx, w, spec.cover!, o.fonts, lang) });
        const c = await queue.add(job());
        const tex = toTex(c); relabeler(relabelCh, tex, job);
        const mat = new THREE.ShaderMaterial({ vertexShader: STD_VS, fragmentShader: COVER_FS, transparent: true, depthTest: false, depthWrite: false,
          uniforms: { map: { value: tex }, uTime: { value: 0 }, uOpacity: { value: 1 }, uGray: { value: CHAPTERS[spec.cover - 1].locked ? 0.4 : 0 }, uHover: { value: 0 }, uMouse: { value: new THREE.Vector2() } } });
        const cover = new THREE.Mesh(unitPlane, mat);
        cover.renderOrder = bi * 1000 + 1;
        group.add(cover);
        b.cover = cover;
        return b;
      }
      group.add(paper);
      b.panels = await Promise.all(spec.panels.map(async (p, pi) => {
        const pg = new THREE.Group();
        const pw = p.w * bs, ph = p.h * bs;
        const bx = (p.x + p.w / 2 - 0.5) * bs, by = (0.5 - p.y - p.h / 2) * bs, brot = ((p.rot ?? 0) * Math.PI) / 180;
        pg.position.set(bx, by, 0); pg.rotation.z = -brot;
        group.add(pg);
        const orderBase = bi * 1000 + 10 + pi * 40;
        const meshes: THREE.Mesh[] = [];
        const fw = 0.0085;
        if (p.frame === "polaroid") {
          const sh = new THREE.Mesh(unitPlane, flatMat("#000000", 0.18)); sh.scale.set(pw + 0.05, ph + 0.11, 1); sh.position.set(0.012, -0.03 - 0.012, 0); sh.renderOrder = orderBase; pg.add(sh); meshes.push(sh);
          const fr = new THREE.Mesh(unitPlane, flatMat("#ffffff")); fr.scale.set(pw + 0.05, ph + 0.11, 1); fr.position.set(0, -0.03, 0); fr.renderOrder = orderBase + 1; pg.add(fr); meshes.push(fr);
          const ln = new THREE.Mesh(unitPlane, flatMat("#171717")); ln.scale.set(pw + 0.006, ph + 0.006, 1); ln.renderOrder = orderBase + 2; pg.add(ln); meshes.push(ln);
        } else if (p.frame !== "wavy") {
          const fr = new THREE.Mesh(unitPlane, flatMat("#171717")); fr.scale.set(pw + fw * 2, ph + fw * 2, 1); fr.renderOrder = orderBase + 2; pg.add(fr); meshes.push(fr);
        }
        const bg = new THREE.Mesh(unitPlane, flatMat(p.bg)); bg.scale.set(pw, ph, 1); bg.renderOrder = orderBase + 3; pg.add(bg); meshes.push(bg);
        const clip = new THREE.Vector2(pw / 2, ph / 2);
        const layers: LayerObj[] = await Promise.all(p.layers.map(async (L, li) => {
          const lw = (L.w ?? 1) * pw, lh = (L.h ?? 1) * ph;
          const W = Math.min(2048, Math.round(lw * K_TEX)), H = Math.min(2048, Math.round(lh * K_TEX));
          const job = (): TexJob => ({ w: W, h: H, svg: L.svg ? L.svg(W, H) : undefined, draw: L.draw ? (ctx, w, h) => L.draw!(ctx, w, h, o.fonts, lang) : undefined });
          const c = await queue.add(job());
          const mesh = new THREE.Mesh(unitPlane, undefined as unknown as THREE.Material);
          const tex = toTex(c); if (L.lang) relabeler(relabelCh, tex, job);
          mesh.material = layerMat(tex, clip, mesh.matrix);
          mesh.scale.set(lw, lh, 1);
          const lx = ((L.x ?? 0) + (L.w ?? 1) / 2 - 0.5) * pw, ly = (0.5 - (L.y ?? 0) - (L.h ?? 1) / 2) * ph;
          mesh.position.set(lx, ly, 0);
          mesh.renderOrder = orderBase + 5 + li;
          pg.add(mesh); meshes.push(mesh);
          return { mesh, bx: lx, by: ly, anim: L.anim, depth: L.depth ?? 0, ph: li * 1.3 + pi };
        }));
        if (p.frame === "wavy") {
          const W = Math.round(pw * K_TEX), H = Math.round(ph * K_TEX);
          const m = Math.min(W, H) * 0.05;
          const c = await queue.add({ w: W + m * 2, h: H + m * 2, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W + m * 2}" height="${H + m * 2}"><path fill-rule="evenodd" d="M0,0H${W + m * 2}V${H + m * 2}H0Z ${wavyPath(W + m * 2, H + m * 2, pi + bi * 7)}" fill="#f4e3da"/><path d="${wavyPath(W + m * 2, H + m * 2, pi + bi * 7)}" fill="none" stroke="#171717" stroke-width="${Math.max(10, W * 0.018)}" stroke-linejoin="round"/></svg>` });
          const ov = new THREE.Mesh(unitPlane, layerMat(toTex(c), new THREE.Vector2(9, 9), new THREE.Matrix4()));
          ov.scale.set(pw * (1 + (2 * m) / W), ph * (1 + (2 * m) / H), 1); ov.renderOrder = orderBase + 30; pg.add(ov); meshes.push(ov);
        }
        const bubbles: BubbleObj[] = await Promise.all((p.bubbles || []).map(async (bb, k) => {
          const W = Math.round(bb.w * pw * K_TEX), H = Math.round(bb.h * ph * K_TEX);
          const job = (): TexJob => ({ w: W, h: H, draw: (ctx, w, h) => bb.cap ? caption(ctx, w, h, bb.text[lang], o.fonts) : bubble(ctx, w, h, bb.text[lang], o.fonts, { tail: bb.tail, box: bb.box }) });
          const c = await queue.add(job());
          const tex = toTex(c); relabeler(relabelCh, tex, job);
          const mesh = new THREE.Mesh(unitPlane, layerMat(tex, new THREE.Vector2(9, 9), new THREE.Matrix4()));
          const sx = bb.w * pw, sy = bb.h * ph;
          mesh.position.set((bb.x + bb.w / 2 - 0.5) * pw, (0.5 - bb.y - bb.h / 2) * ph, 0);
          mesh.scale.set(0.0001, 0.0001, 1);
          mesh.renderOrder = orderBase + 35 + k;
          pg.add(mesh); meshes.push(mesh);
          return { mesh, d: bb.d ?? k * 0.35, shown: false, sx, sy };
        }));
        return { spec: p, group: pg, layers, bubbles, bx, by, brot, w: pw, h: ph, orderBase, meshes };
      }));
      return b;
    }));
    boards.forEach((b, i) => { b.group.position.x = i * SP_UNIT; });
    if (!boardRail) {
      boardRail = snapRail(canvas, { count: boards.length, wheel: 3, locked: () => mode !== "chapter" || busy || chap.intro > 0.02,
        onIndex: (i) => { unselect(); ev.board?.(i, boards.length, boardRail ? boardRail.x / Math.max(1, boards.length - 1) : 0); },
        onDrag: (d) => ev.cursor?.(d ? "grabbing" : "grab"),
        onKeyStep: (dir) => { if (chap.selected) { stepPanel(dir); return true; } return false; },
        onTap: (e) => chapterTap(e) });
    } else boardRail.setCount(boards.length);
    boardRail.set(0);
    const t0 = boards[0]?.spec.tint;
    if (t0) { chap.c1.set(t0[0]); chap.c2.set(t0[1]); }
  }
  function disposeChapter() {
    unselect();
    chap.intro = 0;
    relabelCh.length = 0;
    boards.forEach((b) => { pageGroup.remove(b.group); b.group.traverse((m) => { const mm = m as THREE.Mesh; if (mm.material) { const mat = mm.material as THREE.ShaderMaterial; const tx = mat.uniforms?.map?.value as THREE.Texture | undefined; if (tx) tx.dispose(); mat.dispose(); } }); });
    boards = [];
  }
  function chapterIntro() {
    chap.intro = 1; chap.rx = 0.35; chap.ry = -0.6;
    gsap.to(chap, { rx: 0, ry: 0, delay: 0.3, duration: 1, ease: "power2.out" });
    gsap.to(chap, { intro: 0, delay: 0.3, duration: 2, ease: "expo.out" });
  }
  function chapterExit(): Promise<void> {
    return new Promise((res) => { unselect(); gsap.to(chap, { intro: -1.2, duration: 0.8, ease: "power2.in", onComplete: () => res() }); });
  }

  /* panel picking: pointer -> board-local coords via the paper plane */
  const ray = new THREE.Raycaster();
  function boardLocal(e: { clientX: number; clientY: number }, b: BoardObj) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
    const target = b.cover ?? b.paper;
    const hit = ray.intersectObject(target)[0];
    return hit?.uv ? { u: hit.uv.x, v: 1 - hit.uv.y } : null;
  }
  function panelAt(b: BoardObj, u: number, v: number) {
    for (let i = b.panels.length - 1; i >= 0; i--) {
      const p = b.panels[i].spec;
      if (u >= p.x && u <= p.x + p.w && v >= p.y && v <= p.y + p.h) return b.panels[i];
    }
    return null;
  }
  function chapterTap(e: PointerEvent) {
    const b = boards[boardRail?.index ?? 0];
    if (!b) return;
    const L = boardLocal(e, b);
    if (b.cover) { if (L) ev.nextTrack?.(); return; }
    if (!L) { unselect(); return; }
    if (chap.selected) { unselect(); return; }
    const p = panelAt(b, L.u, L.v);
    if (p) select(b, p);
  }
  function select(b: BoardObj, p: PanelObj) {
    if (chap.selected === p) return;
    unselect(true);
    chap.selected = p; chap.selBoard = b;
    const s = Math.min(0.93 / p.w, 0.93 / p.h);
    gsap.to(p.group.position, { x: 0, y: 0, duration: 0.55, ease: "power3.inOut" });
    gsap.to(p.group.scale, { x: s, y: s, duration: 0.55, ease: "power3.inOut" });
    gsap.to(p.group.rotation, { z: 0, duration: 0.55, ease: "power3.inOut" });
    p.meshes.forEach((m) => { m.renderOrder += 500; });
    const pi = b.panels.indexOf(p);
    ev.panel?.(true, pi > 0 || b.index > 0, pi < b.panels.length - 1 || b.index < boards.length - 1);
  }
  function unselect(silent = false) {
    const p = chap.selected;
    if (!p) return;
    gsap.to(p.group.position, { x: p.bx, y: p.by, duration: 0.45, ease: "power3.inOut" });
    gsap.to(p.group.scale, { x: 1, y: 1, duration: 0.45, ease: "power3.inOut", onComplete: () => { p.meshes.forEach((m) => { if (m.renderOrder >= p.orderBase + 500) m.renderOrder -= 500; }); } });
    gsap.to(p.group.rotation, { z: -p.brot, duration: 0.45, ease: "power3.inOut" });
    chap.selected = null; chap.selBoard = null;
    if (!silent) ev.panel?.(false, false, false);
  }
  function stepPanel(dir: 1 | -1) {
    const b = chap.selBoard;
    if (!b || !chap.selected) return;
    const pi = b.panels.indexOf(chap.selected) + dir;
    if (pi >= 0 && pi < b.panels.length) { select(b, b.panels[pi]); return; }
    const nb = boards[b.index + dir];
    unselect(true); ev.panel?.(false, false, false);
    if (!nb) return;
    boardRail?.go(b.index + dir, 400);
    if (nb.panels.length) setTimeout(() => select(nb, dir > 0 ? nb.panels[0] : nb.panels[nb.panels.length - 1]), 420);
  }

  function animLayer(L: LayerObj, t: number, par: { x: number; y: number }, pw: number, ph: number) {
    const a = L.anim, m = L.mesh;
    let x = L.bx, y = L.by, rot = 0, sc = 1, op = 1;
    if (a) {
      const s = a.s ?? 1, amp = a.a ?? 0.02, ph0 = (a.ph ?? 0) + L.ph;
      switch (a.t) {
        case "bob": y += Math.abs(Math.sin(t * s * Math.PI + ph0)) * amp * ph; break;
        case "sway": rot = Math.sin(t * s * 2 + ph0) * (amp * Math.PI) / 180; break;
        case "pulse": sc = 1 + Math.sin(t * s * 2 + ph0) * amp; break;
        case "spin": rot = t * s * 2; break;
        case "shake": x += Math.sin(t * s * 7.1 + ph0) * amp * pw; y += Math.cos(t * s * 6.3 + ph0) * amp * ph; break;
        case "slide": x += (((t * s + ph0 * 0.1) % 1) - 0.5) * -amp * pw * 0 + Math.sin(t * s * 2 + ph0) * amp * pw; break;
        case "flash": op = Math.sin(t * s * 3 + ph0) > -0.2 ? 1 : 0.15; break;
        case "float": y += Math.sin(t * s * 2 + ph0) * amp * ph; x += Math.cos(t * s * 1.3 + ph0) * amp * 0.5 * pw; break;
      }
    }
    x += par.x * L.depth * pw * 0.02; y += par.y * L.depth * ph * 0.02;
    m.position.set(x, y, 0); m.rotation.z = rot; m.scale.set(m.scale.x, m.scale.y, 1);
    const base = (m.userData.base ??= { w: m.scale.x, h: m.scale.y }) as { w: number; h: number };
    m.scale.set(base.w * sc, base.h * sc, 1);
    (m.material as THREE.ShaderMaterial).uniforms.uOpacity.value = op;
  }
  function updateChapter(t: number, dt: number) {
    if (!boardRail || !boards.length) return;
    boardRail.update(dt);
    const bs = BS(), sp = SP_UNIT;
    pageGroup.scale.set(bs, bs, bs);
    const introX = chap.intro * (worldW / bs) * 1.5;
    pageGroup.position.x = (-boardRail.x * sp + introX) * bs;
    pageGroup.position.y = (o.phone ? 0.05 : 0.03) * worldH;
    pageGroup.rotation.set(chap.rx, chap.ry, 0);
    const k = 1 - Math.pow(0.9, dt / 16.67);
    chap.mx += (pointer.nx - chap.mx) * k; chap.my += (pointer.ny - chap.my) * k;
    const cur = boardRail.index;
    const progress = boardRail.x / Math.max(1, boards.length - 1);
    bgBaseMat.uniforms.uScroll.value = boardRail.x;
    /* blend the background tints between boards */
    const b0 = boards[Math.floor(Math.max(0, Math.min(boards.length - 1, boardRail.x)))], b1 = boards[Math.ceil(Math.max(0, Math.min(boards.length - 1, boardRail.x)))];
    if (b0?.spec.tint && b1?.spec.tint) {
      const f = boardRail.x - Math.floor(boardRail.x);
      const A = hex(b0.spec.tint[0]).lerp(hex(b1.spec.tint[0]), f), Bc = hex(b0.spec.tint[1]).lerp(hex(b1.spec.tint[1]), f);
      chap.c1.lerp(A, k); chap.c2.lerp(Bc, k);
      (bgBaseMat.uniforms.uA.value as THREE.Color).copy(chap.c1); (bgBaseMat.uniforms.uB.value as THREE.Color).copy(chap.c2);
    }
    ev.board?.(cur, boards.length, progress);
    boards.forEach((b, i) => {
      const off = i - boardRail!.x;
      const vis = Math.abs(off + chap.intro * 2) < 2.2 || Math.abs(off) < 2.2;
      b.group.visible = vis;
      if (!vis) return;
      const isCur = i === cur && Math.abs(off) < 0.5 && chap.intro < 0.05;
      if (isCur !== b.current) {
        b.current = isCur; b.enterT = t;
        if (!isCur) b.panels.forEach((p) => p.bubbles.forEach((bb) => { if (bb.shown) { bb.shown = false; gsap.killTweensOf(bb.mesh.scale); gsap.to(bb.mesh.scale, { x: 0.0001, y: 0.0001, duration: 0.15 }); } }));
      }
      if (b.current) b.panels.forEach((p) => p.bubbles.forEach((bb) => {
        if (!bb.shown && t - b.enterT > 0.25 + bb.d) { bb.shown = true; gsap.fromTo(bb.mesh.scale, { x: 0.0001, y: 0.0001 }, { x: bb.sx, y: bb.sy, duration: 0.5, ease: "back.out(2.2)" }); }
      }));
      const hover = isCur && !o.phone ? 1 : 0;
      b.tilt.x += ((hover ? chap.mx : 0) - b.tilt.x) * k; b.tilt.y += ((hover ? chap.my : 0) - b.tilt.y) * k;
      b.group.rotation.set(-b.tilt.y * Math.PI * 0.025, b.tilt.x * Math.PI * 0.03 - Math.max(-1, Math.min(1, off)) * 0.12, 0);
      b.group.position.z = -Math.min(1, Math.abs(off)) * 0.12;
      (b.paper.material as THREE.ShaderMaterial).uniforms.uTilt.value.set(b.tilt.x, b.tilt.y);
      if (b.cover) { const m = b.cover.material as THREE.ShaderMaterial; m.uniforms.uTime.value = t; (m.uniforms.uMouse.value as THREE.Vector2).set(chap.mx, chap.my); m.uniforms.uHover.value = hover; }
      const par = { x: hover ? chap.mx : 0, y: hover ? -chap.my : 0 };
      b.panels.forEach((p) => {
        if (chap.selected && chap.selected !== p && chap.selBoard === b) { /* keep animating underneath */ }
        p.layers.forEach((L) => animLayer(L, t, par, p.w, p.h));
      });
    });
  }

  /* =================================================================== loop, input, resize */
  let mode: Mode = "home", busy = false, raf = 0, last = performance.now(), alive = true, t0 = performance.now();
  const pointer = { nx: 0, ny: 0, inside: false };
  let lastOver = false;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.nx = ((e.clientX - r.left) / r.width) * 2 - 1; pointer.ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (e.pointerType === "touch") return;
    home.tmx = pointer.nx; home.tmy = pointer.ny;
    if (mode === "home") ev.cursor?.(homeHitTest(pointer.nx, -pointer.ny) ? "pointer" : "");
    else if (mode === "chapters") {
      const over = albums.length && albumRail ? albumHit(e) : false;
      if (over !== lastOver) { lastOver = over; gsap.to(alb, { hover: over ? 1 : 0, duration: 0.3, overwrite: true }); }
      if (!albumRail?.dragging) ev.cursor?.(over ? "pointer" : "grab");
    }
    else if (mode === "chapter" && boardRail && !boardRail.dragging) {
      const b = boards[boardRail.index]; const L = b ? boardLocal(e, b) : null;
      ev.cursor?.(L && (b.cover || panelAt(b, L.u, L.v)) ? "pointer" : "grab");
    }
  };
  const onHomeClick = (e: MouseEvent) => {
    if (mode !== "home" || busy) return;
    const r = canvas.getBoundingClientRect();
    const key = homeHitTest(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
    if (key) { homeBounce(key); ev.homeHit?.(key); }
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("click", onHomeClick);

  function resize() {
    VW = innerWidth; VH = innerHeight;
    renderer.setSize(VW, VH, false);
    cam.aspect = VW / VH; cam.updateProjectionMatrix();
    homeCam.aspect = VW / VH; homeCam.updateProjectionMatrix();
    worldH = 2 * CAMZ * Math.tan((FOV * Math.PI) / 360); worldW = worldH * cam.aspect;
    [bgBaseMat, bgOverMat].forEach((m) => (m.uniforms.uAspect.value = VW / VH));
  }
  resize();
  window.addEventListener("resize", resize);

  function frame(now: number) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(64, now - last); last = now;
    const t = (now - t0) / 1000;
    if (document.hidden) return;
    [bgBaseMat, bgOverMat].forEach((m) => (m.uniforms.uTime.value = t));
    renderer.clear(true, true, true);
    renderer.render(bgScene, bgCam);
    if (home.visible) { updateHome(t, dt); renderer.clearStencil(); renderer.render(homeScene, homeCam); }
    if (bgOverMat.uniforms.uAlpha.value > 0.001) renderer.render(bgScene2, bgCam);
    if (alb.visible) { updateAlbums(t, dt); renderer.render(albumScene, cam); }
    if (mode === "chapter" || chap.intro < 0) { updateChapter(t, dt); renderer.render(chapterScene, cam); }
  }
  raf = requestAnimationFrame(frame);

  /* =================================================================== public API */
  return {
    renderer,
    async loadBase() { await Promise.all([buildHome(), buildAlbums()]); },
    async loadChapter(ci: number) { await buildChapter(ci); },
    get mode() { return mode; },
    setBusy(v: boolean) { busy = v; },
    homeIntro, homeShow, homeExit, homeBounce,
    setHomeHover(v: boolean) { gsap.to(home, { hover: v ? 1 : 0, duration: 0.6, ease: "elastic.out(1, 0.6)" }); },
    /* switch the background + which layers draw */
    toHome() { mode = "home"; alb.visible = false; setBgKind(bgBaseMat, 0, "#8183ff", "#8183ff"); bgOverMat.uniforms.uAlpha.value = 0; homeShow(); disposeChapter(); },
    async toChapters(start = 0, fromHome = false) {
      setBgKind(bgOverMat, 1, "#f08fc4", "#ff8a2a", "#ff7a12");
      if (fromHome) { await new Promise<void>((r) => gsap.to(bgOverMat.uniforms.uAlpha, { value: 1, duration: 0.5, ease: "power1.inOut", onComplete: () => r() })); }
      mode = "chapters"; home.visible = false;
      setBgKind(bgBaseMat, 1, "#f08fc4", "#ff8a2a", "#ff7a12"); bgOverMat.uniforms.uAlpha.value = 0;
      disposeChapter(); albumsShow(start);
    },
    albumNav(d: number) { albumRail?.go((albumRail?.index ?? 0) + d, 420); },
    albumGo(i: number) { albumRail?.go(i, 500); },
    get albumIndex() { return albumRail?.index ?? 0; },
    async albumsOut() { await new Promise<void>((r) => { albums.forEach((a, i) => gsap.to(a.pop, { s: 0, duration: 0.3, delay: i * 0.02, ease: "back.in(1.6)" })); setTimeout(r, 420); }); alb.visible = false; },
    toChapter() {
      mode = "chapter"; home.visible = false; alb.visible = false;
      const t = boards[0]?.spec.tint || ["#f08fc4", "#ff7a12"];
      setBgKind(bgBaseMat, 2, t[0], t[1]); chapterIntro();
    },
    chapterExit, boardNav(d: number) { if (chap.selected) stepPanel(d as 1 | -1); else boardRail?.go((boardRail?.index ?? 0) + d, 400); },
    boardGo(p: number) { boardRail?.go(Math.round(p * (boards.length - 1)), 600); },
    panelStep: stepPanel, unselect: () => unselect(),
    get boardCount() { return boards.length; }, get chapter() { return chapterIdx; },
    setLang(l: Lang) { if (l === lang) return; lang = l; relabelBase.forEach((f) => f()); relabelCh.forEach((f) => f()); },
    kill() {
      alive = false; cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove); window.removeEventListener("resize", resize); canvas.removeEventListener("click", onHomeClick);
      albumRail?.kill(); boardRail?.kill(); disposeChapter();
      textures.forEach((t) => t.dispose()); portal.dispose(); renderer.dispose();
    },
  };
}
export type Engine = ReturnType<typeof makeEngine>;
