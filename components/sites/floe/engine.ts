import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { fbm2, ridge2, noise3, rng, smooth, span, lerp, clamp01 } from "./noise";

/* Floe engine: four real-time scenes stitched by white-outs, driven by one scroll progress value.
   A: igloo on a snow field (with a wireframe intro)  B: descent past ice crystals
   C: segmented rings assembling, fly-through        D: grooved floor, particle cloud forms a mascot
   Everything is generated here; the only files are CC0 Poly Haven snow textures. */

export const TL = { w1: 0.215, w2: 0.535, w3: 0.78 };
const W_HALF = 0.032;

export type Label = { x: number; y: number; on: boolean; o: number };

const FOG_A = new THREE.Color("#a7abb5");
const FOG_B = new THREE.Color("#9ea2ac");
const FOG_C = new THREE.Color("#aeb2bb");
const FOG_D = new THREE.Color("#b3b6bd");

const PostShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uWhite: { value: 0 },
    uCA: { value: 0 },
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uWhite, uCA, uTime; uniform vec2 uRes; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - .5; float r = length(d);
      vec2 off = d * (.004 + uCA * (.018 + r * .05));
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + off).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - off).b;
      // smeared rainbow fringe while transitioning
      float band = sin((vUv.y + vUv.x * .3) * 14. + uTime * 3.) * .5 + .5;
      c += uCA * .12 * vec3(band, 1. - band, .5 + .5 * sin(band * 6.28)) * smoothstep(.2, .7, r);
      c = mix(c, vec3(.82, .83, .86), clamp(uWhite, 0., 1.));
      c *= 1. - smoothstep(.45, .95, r) * .28;
      c += (h(vUv * uRes + fract(uTime) * 91.) - .5) * .035;
      gl_FragColor = vec4(c, 1.);
    }`,
};

function radialTex(stops: [number, string][]) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function basis(normal: THREE.Vector3, tangent: THREE.Vector3) {
  const z = normal.clone().normalize();
  const x = tangent.clone().sub(z.clone().multiplyScalar(tangent.dot(z))).normalize();
  const y = new THREE.Vector3().crossVectors(z, x);
  return new THREE.Matrix4().makeBasis(x, y, z);
}

export class Engine {
  renderer: THREE.WebGLRenderer;
  composer: EffectComposer;
  renderPass: RenderPass;
  bloom: UnrealBloomPass;
  post: ShaderPass;
  clock = new THREE.Clock();
  w = 1;
  h = 1;
  mobile = false;
  pointer = new THREE.Vector2();
  pSmooth = new THREE.Vector2();

  sceneA = new THREE.Scene();
  sceneB = new THREE.Scene();
  sceneC = new THREE.Scene();
  sceneD = new THREE.Scene();
  camA = new THREE.PerspectiveCamera(32, 1, 0.1, 400);
  camB = new THREE.PerspectiveCamera(35, 1, 0.1, 120);
  camC = new THREE.PerspectiveCamera(38, 1, 0.05, 120);
  camD = new THREE.PerspectiveCamera(36, 1, 0.1, 200);

  // A
  wire = new THREE.Group();
  wireIgloo!: THREE.LineSegments;
  wireNet!: THREE.LineSegments;
  wireDots!: THREE.Points;
  solidA = new THREE.Group();
  snowA!: THREE.Points;
  blocks: { pos: THREE.Vector3; quat: THREE.Quaternion; scale: THREE.Vector3; normal: THREE.Vector3; axis: THREE.Vector3; f: number; row: number; delay: number; drop: number; push: number }[] = [];
  igloo!: THREE.InstancedMesh;
  glowAttr!: THREE.InstancedBufferAttribute;
  innerLight!: THREE.PointLight;
  tunnelCount = 0;
  R = 2;
  H = 3;
  pointerPx = new THREE.Vector2(-9999, -9999);
  pointerOn = false;
  rebuild = Infinity; // seconds since the film looped back to the igloo
  tagIdx: number[] = [];
  // B
  crystals: THREE.Mesh[] = [];
  crystalY: number[] = [];
  snowB!: THREE.Points;
  // C
  segs: { m: THREE.Mesh; home: THREE.Vector3; homeRot: number; from: THREE.Vector3; fromRot: THREE.Euler; ring: number }[] = [];
  ringGroups: THREE.Group[] = [];
  core!: THREE.Sprite;
  halo!: THREE.Sprite;
  // D
  cloud!: THREE.Points;
  cloudMat!: THREE.ShaderMaterial;
  grooves: THREE.Mesh[] = [];

  labels: Record<string, Label> = {};
  section = 0;
  white = 0;

  constructor(canvas: HTMLCanvasElement, textures: Record<string, THREE.Texture>) {
    this.mobile = matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    r.setPixelRatio(Math.min(devicePixelRatio, this.mobile ? 1.25 : 1.5));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.82;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = r;

    const pmrem = new THREE.PMREMGenerator(r);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const T0 = performance.now();
    this.buildA(textures, env);
    const T1 = performance.now();
    this.buildB(textures, env);
    this.buildC(textures, env);
    this.buildD(textures, env);
    const T2 = performance.now();

    this.composer = new EffectComposer(r);
    this.renderPass = new RenderPass(this.sceneA, this.camA);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 1.05);
    this.composer.addPass(this.bloom);
    this.post = new ShaderPass(PostShader);
    this.composer.addPass(this.post);
    this.composer.addPass(new OutputPass());
    this.resize();
    // only the opening scene compiles up front; the rest warm up in the background (see warm())
    r.compile(this.sceneA, this.camA);
    console.info(`[floe] build A ${(T1 - T0) | 0}ms, B-D ${(T2 - T1) | 0}ms, compile A ${(performance.now() - T2) | 0}ms`);
  }

  /** Compile the later scenes without blocking, so the first switch does not hitch. */
  async warm() {
    const t = performance.now();
    for (const [s, c] of [
      [this.sceneB, this.camB],
      [this.sceneC, this.camC],
      [this.sceneD, this.camD],
    ] as const) {
      await this.renderer.compileAsync(s, c);
      await new Promise((res) => setTimeout(res, 30));
    }
    console.info(`[floe] warm ${(performance.now() - t) | 0}ms`);
  }

  /* ---------------- A: igloo ---------------- */
  terrainH(x: number, z: number) {
    const d = Math.hypot(x, z);
    // the igloo sits on a rounded rise; the land falls away, then climbs into big rounded ranges
    let y = -2.8 * smooth(3.3, 12, d);
    y += (fbm2(x * 0.32 + 4, z * 0.32, 4) - 0.5) * 1.1 * smooth(2.9, 6, d);
    y += (fbm2(x * 1.3, z * 1.3, 3) - 0.5) * 0.28 * smooth(3.0, 4.5, d);
    y += (fbm2(x * 0.06 + 3, z * 0.06, 5) - 0.45) * 4 * smooth(10, 26, d);
    const m = fbm2(x * 0.016 + 11, z * 0.016 - 4, 5);
    y += Math.pow(m, 1.3) * 95 * smooth(45, 120, d);
    return y;
  }

  buildA(tx: Record<string, THREE.Texture>, env: THREE.Texture) {
    const s = this.sceneA;
    s.background = FOG_A.clone();
    s.fog = new THREE.FogExp2(FOG_A.clone(), 0.0085);
    s.environment = env;
    s.environmentIntensity = 0.25;
    s.add(new THREE.HemisphereLight("#dfe5ef", "#454a56", 0.72));
    const sun = new THREE.DirectionalLight("#f4f7ff", 1.15);
    sun.position.set(-8, 13, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera as THREE.OrthographicCamera;
    sc.left = sc.bottom = -8;
    sc.right = sc.top = 8;
    sc.near = 1;
    sc.far = 45;
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.04;
    s.add(sun);
    s.add(this.solidA);
    s.add(this.wire);

    // --- igloo: a tall ellipsoid dome of big rectangular blocks ---
    const R = 2.15, H = 3.35, rows = 7, maxPhi = (Math.PI / 2) * 0.86;
    const tunnelTheta = 0.05; // opens toward the camera's right
    this.R = R;
    this.H = H;
    const rand = rng(7);
    const mats: THREE.Matrix4[] = [];
    const add = (pos: THREE.Vector3, normal: THREE.Vector3, tangent: THREE.Vector3, sx: number, sy: number, sz: number, row: number) => {
      const m = basis(normal, tangent);
      m.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.05)));
      m.scale(new THREE.Vector3(sx, sy, sz));
      m.setPosition(pos);
      mats.push(m);
      const b = { pos: pos.clone(), quat: new THREE.Quaternion(), scale: new THREE.Vector3(), normal: normal.clone().normalize(), axis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(), f: 0, row, delay: row * 0.12 + rand() * 0.35, drop: 5 + rand() * 5, push: 0.8 + rand() * 0.7 };
      m.decompose(new THREE.Vector3(), b.quat, b.scale);
      this.blocks.push(b);
    };
    // arc-length spacing on the ellipse so rows are even
    const prof = (ph: number) => new THREE.Vector2(R * Math.cos(ph), H * Math.sin(ph));
    const samples: number[] = [0];
    const N = 200;
    for (let i = 1; i <= N; i++) samples.push(samples[i - 1] + prof((i / N) * maxPhi).distanceTo(prof(((i - 1) / N) * maxPhi)));
    const total = samples[N];
    const phAt = (len: number) => {
      let i = 1;
      while (i < N && samples[i] < len) i++;
      return (i / N) * maxPhi;
    };
    const rowH = total / rows;
    for (let r = 0; r < rows; r++) {
      const ph = phAt((r + 0.5) * rowH);
      const pr = prof(ph);
      const ringR = pr.x, y = pr.y;
      const circ = Math.PI * 2 * ringR;
      const n = Math.max(3, Math.round(circ / 1.25));
      for (let k = 0; k < n; k++) {
        const th = ((k + (r % 2) * 0.5) / n) * Math.PI * 2 + (rand() - 0.5) * 0.02;
        const dt = Math.abs(((th - tunnelTheta + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (r < 2 && dt < 0.36) continue;
        // ellipsoid surface normal
        const normal = new THREE.Vector3((Math.cos(ph) / R) * Math.cos(th), Math.sin(ph) / H, (Math.cos(ph) / R) * Math.sin(th)).normalize();
        const tangent = new THREE.Vector3(-Math.sin(th), 0, Math.cos(th));
        const pos = new THREE.Vector3(ringR * Math.cos(th), y, ringR * Math.sin(th));
        pos.addScaledVector(normal, (rand() - 0.4) * 0.05);
        add(pos, normal, tangent, (circ / n) * (0.9 + rand() * 0.04), rowH * (0.88 + rand() * 0.04), 0.58 + rand() * 0.06, r);
      }
    }
    add(new THREE.Vector3(0, H * 0.985, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), 1.0, 1.0, 0.45, rows);
    // entrance tunnel: arched slices of blocks
    const tdir = new THREE.Vector3(Math.cos(tunnelTheta), 0, Math.sin(tunnelTheta));
    const tside = new THREE.Vector3(-tdir.z, 0, tdir.x);
    for (let sl = 0; sl < 2; sl++) {
      const dist = R * 0.98 + sl * 0.72;
      const ar = 0.98, cnt = 5;
      for (let k = 0; k < cnt; k++) {
        const a = ((k + 0.5) / cnt) * Math.PI;
        const nrm = tside.clone().multiplyScalar(Math.cos(a)).add(new THREE.Vector3(0, Math.sin(a), 0));
        const pos = tdir.clone().multiplyScalar(dist).addScaledVector(nrm, ar);
        pos.y += 0.05;
        add(pos, nrm, tdir, 0.66, ((Math.PI * ar) / cnt) * 0.9, 0.46, 0);
      }
    }
    this.tunnelCount = 10;

    const blockGeo = new RoundedBoxGeometry(1, 1, 1, 3, 0.07);
    const nor = tx.rock_nor.clone();
    nor.wrapS = nor.wrapT = THREE.RepeatWrapping;
    nor.repeat.set(0.5, 0.5);
    nor.needsUpdate = true;
    const blockMat = new THREE.MeshStandardMaterial({ color: "#8d939e", normalMap: nor, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.9 });
    const glowCol = { value: new THREE.Color(0.85, 0.9, 1.05) };
    blockMat.onBeforeCompile = (sh) => {
      sh.uniforms.uGlowCol = glowCol;
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute float aGlow; varying float vGlow; varying vec3 vLP; varying vec3 vLN;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGlow = aGlow; vLP = position; vLN = normal;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform vec3 uGlowCol; varying float vGlow; varying vec3 vLP; varying vec3 vLN;")
        .replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
          float side = 1. - abs(normalize(vLN).z);
          float inner = smoothstep(.5, -.5, vLP.z);
          // joints and inner faces catch the light inside; lifted blocks glow
          totalEmissiveRadiance += uGlowCol * (side * smoothstep(.0, 1., inner) * 1.0 + vGlow * (.25 + .8 * inner));`,
        );
    };
    const im = new THREE.InstancedMesh(blockGeo, blockMat, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.glowAttr = new THREE.InstancedBufferAttribute(new Float32Array(mats.length), 1);
    this.glowAttr.setUsage(THREE.DynamicDrawUsage);
    blockGeo.setAttribute("aGlow", this.glowAttr);
    im.castShadow = true;
    im.receiveShadow = true;
    im.frustumCulled = false;
    this.igloo = im;
    this.solidA.add(im);

    // inner light that leaks through the joints and floods out where blocks lift
    const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 2.45, 2.8), toneMapped: false, side: THREE.BackSide });
    const inner = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), glowMat);
    inner.scale.set(R * 0.84, H * 0.86, R * 0.84);
    this.solidA.add(inner);
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, "rgba(255,255,255,1)"], [0.4, "rgba(240,245,255,.6)"], [1, "rgba(240,245,255,0)"]]), color: new THREE.Color(1.4, 1.45, 1.6), toneMapped: false, transparent: true, depthWrite: false, fog: false }));
    core.position.set(0, H * 0.45, 0);
    core.scale.setScalar(R * 1.8);
    this.solidA.add(core);
    const floorGlow = new THREE.Mesh(new THREE.CircleGeometry(R * 0.95, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2.1, 2.4), toneMapped: false }));
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.y = 0.02;
    this.solidA.add(floorGlow);
    const tunnelGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.72, 1.6, 24, 1, true, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.8, 2.1), toneMapped: false, side: THREE.BackSide }),
    );
    tunnelGlow.rotation.z = Math.PI / 2;
    tunnelGlow.rotation.y = -tunnelTheta;
    tunnelGlow.position.copy(tdir.clone().multiplyScalar(R * 1.2));
    this.solidA.add(tunnelGlow);
    const door = new THREE.PointLight("#dfe8ff", 5, 6, 1.6);
    door.position.copy(tdir.clone().multiplyScalar(R + 1.9)).setY(0.55);
    this.solidA.add(door);
    this.innerLight = new THREE.PointLight("#e4ecff", 0, 9, 1.4);
    this.innerLight.position.set(0, H * 0.5, 0);
    this.solidA.add(this.innerLight);

    // --- terrain: a detailed near patch over a wide far field ---
    const nor2 = tx.rock_nor;
    const rep = (t: THREE.Texture, n: number) => {
      const c = t.clone();
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(n, n);
      c.needsUpdate = true;
      return c;
    };
    const snowC = new THREE.Color("#c3c7cf"), rockC = new THREE.Color("#50555f"), tmp = new THREE.Color();
    const makeLand = (size: number, seg: number, drop: number, texRep: number, ns = 0.85) => {
      const g = new THREE.PlaneGeometry(size, size, seg, seg);
      g.rotateX(-Math.PI / 2);
      const p = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i);
        p.setY(i, this.terrainH(x, z) - drop * (1 - smooth(size === 64 ? 0 : 26, 30, Math.hypot(x, z))));
      }
      g.computeVertexNormals();
      const nrm = g.attributes.normal as THREE.BufferAttribute;
      const cols = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i);
        const slope = 1 - nrm.getY(i);
        const n = fbm2(x * 0.12, z * 0.12, 3);
        const k = clamp01(smooth(0.12, 0.4, slope + (n - 0.5) * 0.3) * smooth(3.2, 6, Math.hypot(x, z)) + smooth(8, 30, p.getY(i)) * 0.5 * n);
        tmp.copy(snowC).lerp(rockC, k * 0.85).multiplyScalar(0.92 + n * 0.16);
        cols.set([tmp.r, tmp.g, tmp.b], i * 3);
      }
      g.setAttribute("color", new THREE.BufferAttribute(cols, 3));
      const mesh = new THREE.Mesh(
        g,
        new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, normalMap: rep(nor2, texRep), normalScale: new THREE.Vector2(ns, ns), roughness: 0.95 }),
      );
      mesh.receiveShadow = true;
      this.solidA.add(mesh);
    };
    makeLand(64, this.mobile ? 150 : 240, 0, 9);
    makeLand(520, this.mobile ? 150 : 220, 0.35, 40, 0.4);

    // drifting snow
    this.snowA = this.makeSnow(1800, 30, 14, 0.06);
    s.add(this.snowA);

    // --- wireframe intro ---
    const box = [
      [-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5],
      [-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5],
    ];
    const edges = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7];
    const sorted = mats.map((m, i) => ({ m, y: new THREE.Vector3().setFromMatrixPosition(m).y, i })).sort((a, b) => a.y - b.y);
    const wp: number[] = [];
    const v = new THREE.Vector3();
    sorted.forEach(({ m }) => {
      for (const e of edges) {
        v.fromArray(box[e]).applyMatrix4(m);
        wp.push(v.x, v.y, v.z);
      }
    });
    const wg = new THREE.BufferGeometry();
    wg.setAttribute("position", new THREE.Float32BufferAttribute(wp, 3));
    this.wireIgloo = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85, fog: false }));
    this.wire.add(this.wireIgloo);
    // glowing core for the wire stage
    const wcore = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex([[0, "rgba(255,255,255,1)"], [0.25, "rgba(255,255,255,.5)"], [1, "rgba(255,255,255,0)"]]), transparent: true, depthWrite: false, fog: false }));
    wcore.position.set(0, H * 0.55, 0);
    wcore.scale.setScalar(2.2);
    this.wire.add(wcore);
    // network lattice
    const nodes: THREE.Vector3[] = [];
    const nr = rng(11);
    for (let x = -16; x <= 16; x += 4)
      for (let z = -16; z <= 16; z += 4)
        for (let y = 0; y <= 8; y += 4) {
          if (nr() < 0.4) continue;
          nodes.push(new THREE.Vector3(x + (nr() - 0.5) * 2.4, y + (nr() - 0.5) * 2, z + (nr() - 0.5) * 2.4));
        }
    const np: number[] = [];
    nodes.forEach((a, i) => {
      nodes.forEach((b, j) => {
        if (j <= i) return;
        const d = a.distanceTo(b);
        if (d < 5.2 && nr() < 0.55) np.push(a.x, a.y, a.z, b.x, b.y, b.z);
      });
    });
    const ng = new THREE.BufferGeometry();
    ng.setAttribute("position", new THREE.Float32BufferAttribute(np, 3));
    this.wireNet = new THREE.LineSegments(ng, new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.45, fog: false }));
    this.wire.add(this.wireNet);
    const dg = new THREE.BufferGeometry().setFromPoints(nodes);
    this.wireDots = new THREE.Points(dg, new THREE.PointsMaterial({ color: "#ffffff", size: 0.12, transparent: true, opacity: 0.9, fog: false }));
    this.wire.add(this.wireDots);
  }

  makeSnow(n: number, spread: number, height: number, size: number) {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(n * 3);
    const r = rng(n);
    for (let i = 0; i < n; i++) {
      p[i * 3] = (r() - 0.5) * spread;
      p[i * 3 + 1] = r() * height;
      p[i * 3 + 2] = (r() - 0.5) * spread;
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const flake = radialTex([[0, "rgba(255,255,255,1)"], [0.4, "rgba(255,255,255,.5)"], [1, "rgba(255,255,255,0)"]]);
    return new THREE.Points(
      g,
      new THREE.PointsMaterial({ color: "#ffffff", size, map: flake, transparent: true, depthWrite: false, opacity: 0.85 }),
    );
  }

  /* ---------------- B: crystals ---------------- */
  buildB(tx: Record<string, THREE.Texture>, env: THREE.Texture) {
    const s = this.sceneB;
    s.background = FOG_B.clone();
    s.fog = new THREE.FogExp2(FOG_B.clone(), 0.06);
    s.environment = env;
    s.environmentIntensity = 0.45;
    s.add(new THREE.HemisphereLight("#eef2fa", "#4a4f5b", 0.7));
    const key = new THREE.DirectionalLight("#ffffff", 1.5);
    key.position.set(-4, 6, 5);
    s.add(key);
    const rim = new THREE.DirectionalLight("#cfe0ff", 2.2);
    rim.position.set(5, -2, -6);
    s.add(rim);

    const rnor = tx.rock_nor.clone();
    rnor.wrapS = rnor.wrapT = THREE.RepeatWrapping;
    rnor.repeat.set(2, 2);
    rnor.needsUpdate = true;
    const rmap = tx.rock_diff.clone();
    rmap.wrapS = rmap.wrapT = THREE.RepeatWrapping;
    rmap.repeat.set(1.5, 1.5);
    rmap.needsUpdate = true;
    const ice = new THREE.MeshPhysicalMaterial({
      color: "#9aa2b2",
      roughness: 0.22,
      metalness: 0,
      transmission: this.mobile ? 0 : 0.55,
      thickness: 1.4,
      ior: 1.31,
      iridescence: 1,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [180, 620],
      normalMap: rnor,
      normalScale: new THREE.Vector2(0.6, 0.6),
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
      flatShading: true,
    });
    const rock = new THREE.MeshStandardMaterial({ color: "#7d8390", normalMap: rnor, normalScale: new THREE.Vector2(1.4, 1.4), roughness: 0.62, metalness: 0.05, flatShading: true });
    void rmap;

    const xs = [0.15, -0.7, 0.75, -0.45, 0.35];
    for (let i = 0; i < 3; i++) {
      const g = new THREE.IcosahedronGeometry(1, 5);
      const p = g.attributes.position as THREE.BufferAttribute;
      const elong = 1.25 + (i % 3) * 0.25;
      for (let j = 0; j < p.count; j++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, j);
        const n1 = noise3(v.x * 1.6 + i * 4, v.y * 1.6, v.z * 1.6);
        const n2 = noise3(v.x * 5 + i, v.y * 5, v.z * 5);
        // terrace the big shape so it reads as fractured facets
        const terr = Math.round(n1 * 5) / 5;
        v.multiplyScalar(0.72 + terr * 0.45 + n2 * 0.08);
        v.y *= elong;
        p.setXYZ(j, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, i % 2 === 0 ? ice : rock);
      const y = -6 - i * 9;
      m.position.set(xs[i], y, 0);
      m.rotation.set(i * 0.7, i * 1.3, i * 0.4);
      const sc = 1.1 + (i % 2) * 0.25;
      m.scale.setScalar(sc);
      m.userData.idx = i;
      this.crystals.push(m);
      this.crystalY.push(y);
      s.add(m);
    }
    // small fragments drifting between the hero pieces
    const fr = rng(41);
    for (let i = 0; i < 14; i++) {
      const g = new THREE.IcosahedronGeometry(0.22 + fr() * 0.3, 1);
      const p = g.attributes.position as THREE.BufferAttribute;
      for (let j = 0; j < p.count; j++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, j);
        v.multiplyScalar(0.75 + noise3(v.x * 6 + i, v.y * 6, v.z * 6) * 0.5);
        p.setXYZ(j, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, fr() < 0.5 ? ice : rock);
      const side = fr() < 0.5 ? -1 : 1;
      m.position.set(side * (2.2 + fr() * 2.5), -2 - fr() * 30, -1.5 - fr() * 4);
      m.rotation.set(fr() * 6, fr() * 6, fr() * 6);
      s.add(m);
    }
    this.snowB = this.makeSnow(1400, 16, 60, 0.05);
    this.snowB.position.y = -54;
    s.add(this.snowB);
  }

  /* ---------------- C: rings ---------------- */
  buildC(tx: Record<string, THREE.Texture>, env: THREE.Texture) {
    const s = this.sceneC;
    s.background = FOG_C.clone();
    s.fog = new THREE.Fog(FOG_C.clone(), 6, 30);
    s.environment = env;
    s.environmentIntensity = 0.35;
    s.add(new THREE.HemisphereLight("#f0f3f9", "#4c515e", 0.6));
    const k = new THREE.DirectionalLight("#ffffff", 1.2);
    k.position.set(-3, 5, 6);
    s.add(k);
    const back = new THREE.PointLight("#e8f0ff", 18, 10, 1.5);
    back.position.set(0, 0, -1.2);
    s.add(back);

    const nor = tx.rock_nor.clone();
    nor.wrapS = nor.wrapT = THREE.RepeatWrapping;
    nor.repeat.set(0.6, 0.6);
    nor.needsUpdate = true;
    const mat = new THREE.MeshStandardMaterial({ color: "#9097a3", roughness: 0.6, metalness: 0.05, normalMap: nor, normalScale: new THREE.Vector2(0.8, 0.8) });

    const rings = [
      { r0: 2.35, r1: 3.0, n: 10, gap: 0.05, depth: 0.55, arcs: null as null | number[] },
      { r0: 1.25, r1: 1.62, n: 7, gap: 0.12, depth: 0.42, arcs: [1, 1, 0, 1, 1, 0, 1] },
      { r0: 0.62, r1: 0.88, n: 5, gap: 0.16, depth: 0.34, arcs: [1, 0, 1, 1, 0] },
    ];
    const rand = rng(21);
    rings.forEach((rg, ri) => {
      const grp = new THREE.Group();
      this.ringGroups.push(grp);
      s.add(grp);
      const step = (Math.PI * 2) / rg.n;
      for (let i = 0; i < rg.n; i++) {
        if (rg.arcs && !rg.arcs[i]) continue;
        const a0 = i * step + rg.gap / 2, a1 = (i + 1) * step - rg.gap / 2;
        const sh = new THREE.Shape();
        sh.absarc(0, 0, rg.r1, a0, a1, false);
        sh.absarc(0, 0, rg.r0, a1, a0, true);
        sh.closePath();
        const g = new THREE.ExtrudeGeometry(sh, { depth: rg.depth, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 18 });
        g.translate(0, 0, -rg.depth / 2);
        const m = new THREE.Mesh(g, mat);
        grp.add(m);
        const mid = (a0 + a1) / 2;
        const out = new THREE.Vector3(Math.cos(mid), Math.sin(mid), 0);
        const from = out.multiplyScalar(3 + rand() * 4).add(new THREE.Vector3(0, 0, 4 + rand() * 6 - ri * 2));
        this.segs.push({
          m,
          home: new THREE.Vector3(),
          homeRot: 0,
          from,
          fromRot: new THREE.Euler((rand() - 0.5) * 3, (rand() - 0.5) * 3, (rand() - 0.5) * 2),
          ring: ri,
        });
      }
    });
    const glowTex = radialTex([[0, "rgba(255,255,255,1)"], [0.18, "rgba(240,246,255,.85)"], [0.5, "rgba(220,230,255,.18)"], [1, "rgba(220,230,255,0)"]]);
    this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0.95, 0.97, 1.05), transparent: true, depthWrite: false, fog: false }));
    this.halo.position.z = -0.9;
    this.halo.scale.setScalar(8);
    s.add(this.halo);
    this.core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(3, 3.1, 3.4), transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    this.core.position.z = -0.4;
    this.core.scale.setScalar(1.2);
    s.add(this.core);
  }

  /* ---------------- D: floor + particle mascot ---------------- */
  buildD(tx: Record<string, THREE.Texture>, env: THREE.Texture) {
    const s = this.sceneD;
    s.background = FOG_D.clone();
    s.fog = new THREE.Fog(FOG_D.clone(), 10, 46);
    s.environment = env;
    s.environmentIntensity = 0.3;
    s.add(new THREE.HemisphereLight("#f3f5fa", "#454a56", 0.8));
    const k = new THREE.DirectionalLight("#ffffff", 1.1);
    k.position.set(-4, 10, 6);
    s.add(k);

    const map = tx.rock_diff.clone();
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(7, 7);
    map.needsUpdate = true;
    const nor = tx.rock_nor.clone();
    nor.wrapS = nor.wrapT = THREE.RepeatWrapping;
    nor.repeat.set(7, 7);
    nor.needsUpdate = true;
    const floorMat = new THREE.MeshStandardMaterial({ color: "#6f747f", normalMap: nor, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.8 });
    void map;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 96), floorMat);
    floor.rotation.x = -Math.PI / 2;
    s.add(floor);
    // stepped pedestal
    const ped1 = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.2, 0.22, 96), floorMat);
    ped1.position.y = 0.11;
    s.add(ped1);
    const ped2 = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.8, 0.38, 96), floorMat);
    ped2.position.y = 0.41;
    s.add(ped2);
    // grooves: thin bright rings, the outer one glows
    [
      [1.9, 0.02, 0.6, 0.23],
      [2.5, 0.02, 0.5, 0.23],
      [4.2, 0.03, 0.55, 0.01],
      [5.6, 0.03, 0.55, 0.01],
      [7.3, 0.05, 1.0, 0.01],
      [9.8, 0.12, 2.2, 0.01],
    ].forEach(([r, w, b, y]) => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(r, r + w, 160),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(b, b * 1.02, b * 1.1), toneMapped: b < 1, transparent: true }),
      );
      m.rotation.x = -Math.PI / 2;
      m.position.y = y + 0.005;
      this.grooves.push(m);
      s.add(m);
    });
    // ring lamp overhead (seen at the top of frame in the final shot)
    const lamp = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.08, 8, 128), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.3, 2.6), toneMapped: false }));
    lamp.rotation.x = Math.PI / 2;
    lamp.position.y = 7.6;
    s.add(lamp);

    // particle cloud: cube volume -> mascot surface
    const N = this.mobile ? 14000 : 26000;
    const a = new Float32Array(N * 3), b = new Float32Array(N * 3), rnd = new Float32Array(N * 2);
    const r = rng(5);
    type E = { c: [number, number, number]; r: [number, number, number] };
    // an original snow owl built from ellipsoids
    const parts: E[] = [
      { c: [0, 0.95, 0], r: [0.82, 0.98, 0.72] },
      { c: [0, 2.0, 0.02], r: [0.68, 0.6, 0.6] },
      { c: [-0.36, 2.55, -0.02], r: [0.13, 0.26, 0.11] },
      { c: [0.36, 2.55, -0.02], r: [0.13, 0.26, 0.11] },
      { c: [-0.76, 1.02, -0.06], r: [0.24, 0.72, 0.48] },
      { c: [0.76, 1.02, -0.06], r: [0.24, 0.72, 0.48] },
      { c: [-0.26, 0.04, 0.34], r: [0.17, 0.08, 0.22] },
      { c: [0.26, 0.04, 0.34], r: [0.17, 0.08, 0.22] },
      { c: [-0.24, 2.04, 0.55], r: [0.15, 0.15, 0.07] },
      { c: [0.24, 2.04, 0.55], r: [0.15, 0.15, 0.07] },
      { c: [0, 1.88, 0.62], r: [0.07, 0.1, 0.08] },
    ];
    const inside = (p: THREE.Vector3, skip: number) =>
      parts.some((e, k) => {
        if (k === skip) return false;
        const dx = (p.x - e.c[0]) / e.r[0], dy = (p.y - e.c[1]) / e.r[1], dz = (p.z - e.c[2]) / e.r[2];
        return dx * dx + dy * dy + dz * dz < 0.97;
      });
    const area = parts.map((e) => e.r[0] * e.r[1] + e.r[1] * e.r[2] + e.r[0] * e.r[2]);
    const tot = area.reduce((x, y) => x + y, 0);
    const v = new THREE.Vector3();
    let filled = 0;
    let guard = 0;
    while (filled < N && guard++ < N * 20) {
      let pick = r() * tot, k = 0;
      while (pick > area[k]) pick -= area[k++];
      const e = parts[k];
      const u = r() * 2 - 1, th = r() * Math.PI * 2, sq = Math.sqrt(1 - u * u);
      v.set(e.c[0] + e.r[0] * sq * Math.cos(th), e.c[1] + e.r[1] * u, e.c[2] + e.r[2] * sq * Math.sin(th));
      if (inside(v, k)) continue;
      const i = filled++;
      b[i * 3] = v.x;
      b[i * 3 + 1] = v.y + 0.6;
      b[i * 3 + 2] = v.z;
      a[i * 3] = (r() - 0.5) * 2.6;
      a[i * 3 + 1] = 1.8 + (r() - 0.5) * 2.6;
      a[i * 3 + 2] = (r() - 0.5) * 2.6;
      rnd[i * 2] = r();
      rnd[i * 2 + 1] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(a, 3));
    g.setAttribute("aTarget", new THREE.BufferAttribute(b, 3));
    g.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 2));
    g.setDrawRange(0, filled);
    this.cloudMat = new THREE.ShaderMaterial({
      uniforms: { uMorph: { value: 0 }, uTime: { value: 0 }, uSize: { value: 26 * Math.min(devicePixelRatio, 1.5) }, uSpin: { value: 0 } },
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec3 aTarget; attribute vec2 aRnd;
        uniform float uMorph, uTime, uSize, uSpin;
        varying float vB; varying float vM;
        mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
        void main(){
          float m = smoothstep(aRnd.x * .45, aRnd.x * .45 + .55, uMorph);
          vec3 p = mix(position, aTarget, m);
          // swirl in flight
          float fl = sin(m * 3.14159);
          p.xz = rot(fl * (aRnd.y - .5) * 2.2 + uSpin) * p.xz;
          p += vec3(sin(uTime * .7 + aRnd.x * 40.), cos(uTime * .6 + aRnd.y * 40.), sin(uTime * .5 + aRnd.y * 20.)) * (.025 + fl * .18);
          vec4 mv = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (.55 + aRnd.y * .7) / -mv.z;
          vB = aRnd.y; vM = m;
        }`,
      fragmentShader: `
        varying float vB; varying float vM;
        void main(){
          vec2 c = gl_PointCoord - .5; float d = length(c);
          if (d > .5) discard;
          float a = smoothstep(.5, .1, d);
          vec3 bright = vec3(1.25, 1.28, 1.35);
          vec3 dark = mix(vec3(.045,.05,.065), vec3(.5,.54,.62), step(.9, vB));
          gl_FragColor = vec4(mix(bright, dark, vM), a * mix(.85, 1., vM));
        }`,
    });
    this.cloud = new THREE.Points(g, this.cloudMat);
    s.add(this.cloud);
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloom.resolution.set(w / 2, h / 2);
    (this.post.uniforms.uRes.value as THREE.Vector2).set(w, h);
    for (const c of [this.camA, this.camB, this.camC, this.camD]) {
      c.aspect = w / h;
      // keep the subject framed on tall screens
      c.fov = w / h < 0.8 ? (c === this.camA ? 50 : 52) : c === this.camA ? 32 : c === this.camB ? 35 : c === this.camC ? 38 : 36;
      c.updateProjectionMatrix();
    }
  }

  project(v: THREE.Vector3, cam: THREE.Camera, key: string, on: boolean) {
    const p = v.clone().project(cam);
    const l = this.labels[key] || (this.labels[key] = { x: 0, y: 0, on: false, o: 0 });
    l.x = (p.x * 0.5 + 0.5) * this.w;
    l.y = (-p.y * 0.5 + 0.5) * this.h;
    l.on = on && p.z < 1;
  }

  pick(x: number, y: number) {
    if (this.section !== 1) return -1;
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2((x / this.w) * 2 - 1, -(y / this.h) * 2 + 1), this.camB);
    const hit = rc.intersectObjects(this.crystals)[0];
    return hit ? (hit.object.userData.idx as number) : -1;
  }

  /** Cursor-driven break-apart, rebuild after a loop, and the numbered tags on lifted blocks. */
  updateIgloo(cam: THREE.PerspectiveCamera, dt: number, interactive: boolean) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sp = new THREE.Vector3();
    const camDir = new THREE.Vector3().subVectors(cam.position, new THREE.Vector3(0, 1.5, 0)).normalize();
    const radius = Math.max(150, this.w * 0.13);
    if (this.rebuild < 10) this.rebuild += dt;
    let lifted = 0;
    const ranks: [number, number][] = [];
    this.blocks.forEach((b, i) => {
      let target = 0;
      if (interactive && this.pointerOn && i < this.blocks.length - this.tunnelCount) {
        sp.copy(b.pos).project(cam);
        const sx = (sp.x * 0.5 + 0.5) * this.w, sy = (-sp.y * 0.5 + 0.5) * this.h;
        const d = Math.hypot(sx - this.pointerPx.x, sy - this.pointerPx.y);
        const facing = b.normal.dot(camDir);
        target = smooth(radius, radius * 0.25, d) * smooth(-0.05, 0.3, facing);
      }
      b.f += (target - b.f) * (target > b.f ? 0.09 : 0.035);
      const f = b.f * b.f * (3 - 2 * b.f);
      v.copy(b.pos)
        .addScaledVector(b.normal, f * (0.55 + b.push * 0.75))
        .add(new THREE.Vector3(0, f * 0.35 * b.push, 0));
      // rebuild after a loop: blocks drop back into place, bottom rows first
      if (this.rebuild < 10) {
        const k = smooth(b.delay, b.delay + 0.9, this.rebuild);
        v.y += (1 - k) * (1 - k) * b.drop;
        v.addScaledVector(b.normal, (1 - k) * 0.8);
      }
      q.copy(b.quat).multiply(new THREE.Quaternion().setFromAxisAngle(b.axis, f * 0.75 * b.push));
      m.compose(v, q, b.scale);
      this.igloo.setMatrixAt(i, m);
      this.glowAttr.setX(i, f);
      lifted += f;
      if (f > 0.3) ranks.push([f, i]);
    });
    this.igloo.instanceMatrix.needsUpdate = true;
    this.glowAttr.needsUpdate = true;
    this.innerLight.intensity = Math.min(1, lifted / 4) * 9;
    // tags follow the four most lifted blocks
    ranks.sort((x, y) => y[0] - x[0]);
    this.tagIdx = ranks.slice(0, 4).map((r) => r[1]);
    for (let k = 0; k < 4; k++) {
      const i = this.tagIdx[k];
      if (i === undefined) {
        this.project(new THREE.Vector3(), cam, "tag" + k, false);
        continue;
      }
      this.igloo.getMatrixAt(i, m);
      this.project(new THREE.Vector3().setFromMatrixPosition(m), cam, "tag" + k, true);
    }
  }

  /** p: scroll progress 0..1. intro: seconds since the intro started (Infinity once done). */
  update(p: number, intro: number) {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    this.pSmooth.lerp(this.pointer, 0.05);
    const px = this.pSmooth.x, py = this.pSmooth.y;

    // white-outs between sections
    const bump = (c: number, w = W_HALF) => 1 - smooth(0, w, Math.abs(p - c));
    let white = Math.max(bump(TL.w1), bump(TL.w2), bump(TL.w3, 0.028));
    let ca = white * 1.1;
    // intro: wire draws (0-2.4s), white flash swaps to solid (2.4-3.8s)
    const wireOn = intro < 3.05;
    if (intro < 3.8) {
      const f = intro < 3.05 ? smooth(2.3, 3.05, intro) : 1 - smooth(3.05, 3.8, intro);
      white = Math.max(white, f * 0.92);
      ca = Math.max(ca, f * 0.6);
    }
    // loop: end of the film whites out, the igloo rebuilds behind the fade
    white = Math.max(white, smooth(0.955, 0.995, p));
    if (this.rebuild < 1.2) white = Math.max(white, 1 - smooth(0.05, 1.1, this.rebuild));
    this.white = white;
    this.post.uniforms.uWhite.value = white;
    this.post.uniforms.uCA.value = ca;
    this.post.uniforms.uTime.value = t;

    let scene: THREE.Scene, cam: THREE.PerspectiveCamera;
    for (const k in this.labels) this.labels[k].on = false;

    if (p < TL.w1) {
      this.section = 0;
      scene = this.sceneA;
      cam = this.camA;
      const a = span(0, TL.w1, p);
      const e = a * a * (3 - 2 * a);
      const plunge = smooth(0.62, 1, a);
      const ang = 0.96 + px * 0.05;
      const dist = lerp(18.5, 15.5, e);
      const pos = new THREE.Vector3(Math.cos(ang) * dist, lerp(2.4, 2.0, e), Math.sin(ang) * dist);
      pos.lerp(new THREE.Vector3(6.6, 0.3, 9.4), plunge);
      // slow breathing drift so the hero is never static
      pos.y += Math.sin(t * 0.21) * 0.05 + py * 0.15;
      cam.position.copy(pos);
      const look = new THREE.Vector3(0.45, 1.55, -0.3);
      // portrait screens: centre the igloo
      look.lerp(new THREE.Vector3(0, 1.7, 0), 1 - clamp01((cam.aspect - 0.6) / 0.8));
      look.lerp(new THREE.Vector3(2.4, -2.6, 4.6), plunge);
      cam.lookAt(look);
      if (wireOn) {
        this.wire.visible = true;
        this.solidA.visible = false;
        this.snowA.visible = false;
        const draw = smooth(0.2, 2.2, intro);
        const ig = this.wireIgloo.geometry;
        ig.setDrawRange(0, Math.floor((ig.attributes.position.count / 2) * draw) * 2);
        (this.wireNet.material as THREE.LineBasicMaterial).opacity = 0.42 * smooth(0, 1.6, intro);
        (this.wireDots.material as THREE.PointsMaterial).opacity = smooth(0, 0.8, intro);
        this.wire.rotation.y = -0.12 + intro * 0.03;
        (scene.fog as THREE.FogExp2).density = 0;
        (scene.background as THREE.Color).set("#a4a8b2");
      } else {
        this.wire.visible = false;
        this.solidA.visible = true;
        this.snowA.visible = true;
        (scene.fog as THREE.FogExp2).density = 0.0085 + plunge * 0.09 + smooth(0.8, 1, a) * 0.2;
        (scene.background as THREE.Color).copy(FOG_A);
        // snowfall
        const sp = this.snowA.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < sp.count; i++) {
          let y = sp.getY(i) - dt * (0.45 + (i % 7) * 0.06) * (1 + plunge * 6);
          if (y < 0) y += 14;
          sp.setY(i, y);
          sp.setX(i, sp.getX(i) + Math.sin(t * 0.4 + i) * dt * 0.08);
        }
        sp.needsUpdate = true;
        this.snowA.position.set(cam.position.x - 4, 0, cam.position.z - 4);
        this.updateIgloo(cam, dt, intro > 3.9 && a < 0.5);
      }
      this.bloom.strength = 0.55;
    } else if (p < TL.w2) {
      this.section = 1;
      scene = this.sceneB;
      cam = this.camB;
      const b = span(TL.w1, TL.w2, p);
      const y = lerp(1, -30, b);
      cam.position.set(px * 0.5, y + py * 0.3, 7.2);
      cam.lookAt(px * 0.2, y - 1.3, 0);
      this.crystals.forEach((m, i) => {
        m.rotation.y += dt * (0.12 + i * 0.02);
        m.rotation.x = i * 0.7 + Math.sin(t * 0.2 + i) * 0.15;
        m.position.y = this.crystalY[i] + Math.sin(t * 0.5 + i * 2) * 0.12;
        const near = Math.abs(m.position.y - (y - 1.3));
        const anchor = m.position.clone().add(new THREE.Vector3(0.2, 0.3, 0.6));
        this.project(anchor, cam, "c" + i, near < 3.2);
      });
      const sp = this.snowB.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < sp.count; i++) {
        let yy = sp.getY(i) + dt * (0.2 + (i % 5) * 0.05);
        if (yy > 60) yy -= 60;
        sp.setY(i, yy);
      }
      sp.needsUpdate = true;
      this.bloom.strength = 0.4;
    } else if (p < TL.w3) {
      this.section = 2;
      scene = this.sceneC;
      cam = this.camC;
      const c = span(TL.w2, TL.w3, p);
      const asm = smooth(0.02, 0.42, c);
      const spin = smooth(0.3, 0.75, c);
      const fly = smooth(0.58, 1, c);
      this.segs.forEach((sg, i) => {
        const k = smooth(i * 0.012, i * 0.012 + 0.7, asm);
        sg.m.position.lerpVectors(sg.from, sg.home, k);
        sg.m.rotation.set(sg.fromRot.x * (1 - k), sg.fromRot.y * (1 - k), sg.fromRot.z * (1 - k));
      });
      this.ringGroups.forEach((g, i) => {
        g.rotation.z = (i % 2 ? -1 : 1) * (spin * (1.2 + i * 0.6) + t * 0.04 * (i + 1));
        g.rotation.x = (1 - asm) * 0.5 * (i - 1) + py * 0.06;
        g.rotation.y = px * 0.08;
      });
      cam.position.set(px * 0.3, py * 0.2, lerp(14, 9.6, asm) - fly * 11.4);
      cam.lookAt(0, 0, -6);
      const glow = 0.15 + spin * 0.45 + fly * 0.6;
      this.halo.scale.setScalar(4.5 + spin * 2.5 + fly * 8);
      (this.halo.material as THREE.SpriteMaterial).opacity = clamp01(glow);
      this.core.scale.setScalar(0.5 + spin * 0.8 + fly * 5);
      this.bloom.strength = 0.35 + spin * 0.35 + fly * 0.7;
    } else {
      this.section = 3;
      scene = this.sceneD;
      cam = this.camD;
      const d = span(TL.w3, 1, p);
      const tilt = smooth(0.12, 0.58, d);
      const rise = smooth(0.8, 1, d);
      const pos = new THREE.Vector3(0, lerp(14, 2.9, tilt) + rise * 5, lerp(0.01, 9.2, tilt) - rise * 2);
      pos.x += px * 0.6 * tilt;
      pos.y += py * 0.3 * tilt;
      cam.position.copy(pos);
      cam.lookAt(0, lerp(0, 1.85, tilt), 0);
      this.cloudMat.uniforms.uMorph.value = smooth(0.16, 0.66, d);
      this.cloudMat.uniforms.uTime.value = t;
      this.cloudMat.uniforms.uSpin.value = (1 - smooth(0.16, 0.66, d)) * t * 0.15 + px * 0.25;
      this.bloom.strength = 0.5;
    }

    this.renderPass.scene = scene;
    this.renderPass.camera = cam;
    this.composer.render(dt);
  }

  dispose() {
    this.renderer.dispose();
    for (const s of [this.sceneA, this.sceneB, this.sceneC, this.sceneD])
      s.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
  }
}
