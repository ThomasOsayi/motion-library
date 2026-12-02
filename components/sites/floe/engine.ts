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
  blockTags: THREE.Vector3[] = [];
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

    this.buildA(textures, env);
    this.buildB(textures, env);
    this.buildC(textures, env);
    this.buildD(textures, env);

    this.composer = new EffectComposer(r);
    this.renderPass = new RenderPass(this.sceneA, this.camA);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 1.05);
    this.composer.addPass(this.bloom);
    this.post = new ShaderPass(PostShader);
    this.composer.addPass(this.post);
    this.composer.addPass(new OutputPass());
    this.resize();
    // compile every scene now so the first switch does not hitch
    for (const [s, c] of [
      [this.sceneA, this.camA],
      [this.sceneB, this.camB],
      [this.sceneC, this.camC],
      [this.sceneD, this.camD],
    ] as const)
      r.compile(s, c);
  }

  /* ---------------- A: igloo ---------------- */
  buildA(tx: Record<string, THREE.Texture>, env: THREE.Texture) {
    const s = this.sceneA;
    s.background = FOG_A.clone();
    s.fog = new THREE.FogExp2(FOG_A.clone(), 0.011);
    s.environment = env;
    s.environmentIntensity = 0.2;
    s.add(new THREE.HemisphereLight("#e3e8f2", "#5d6270", 0.95));
    const sun = new THREE.DirectionalLight("#ffffff", 1.55);
    sun.position.set(-9, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const sc = sun.shadow.camera as THREE.OrthographicCamera;
    sc.left = sc.bottom = -7;
    sc.right = sc.top = 7;
    sc.near = 1;
    sc.far = 40;
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.03;
    s.add(sun);
    s.add(this.solidA);
    s.add(this.wire);

    // --- igloo blocks ---
    const R = 2.45, rows = 7, maxPhi = (Math.PI / 2) * 0.9;
    const tunnelTheta = -0.08; // points off to the camera's right, like the reference
    const rand = rng(7);
    const mats: THREE.Matrix4[] = [];
    const tint: number[] = [];
    const add = (pos: THREE.Vector3, normal: THREE.Vector3, tangent: THREE.Vector3, sx: number, sy: number, sz: number, shade: number) => {
      const m = basis(normal, tangent);
      const rot = new THREE.Matrix4().makeRotationFromEuler(
        new THREE.Euler((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06),
      );
      m.multiply(rot);
      m.scale(new THREE.Vector3(sx, sy, sz));
      m.setPosition(pos);
      mats.push(m);
      tint.push(shade);
    };
    for (let r = 0; r < rows; r++) {
      const p0 = (r / rows) * maxPhi, p1 = ((r + 1) / rows) * maxPhi, ph = (p0 + p1) / 2;
      const ringR = R * Math.cos(ph), y = R * Math.sin(ph);
      const circ = Math.PI * 2 * ringR;
      const n = Math.max(4, Math.round(circ / (r === 0 ? 1.15 : 0.98)));
      for (let k = 0; k < n; k++) {
        const th = ((k + (r % 2) * 0.5) / n) * Math.PI * 2 + (rand() - 0.5) * 0.03;
        let dt = Math.abs(((th - tunnelTheta + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (r < 3 && dt < 0.42) continue;
        const normal = new THREE.Vector3(Math.cos(ph) * Math.cos(th), Math.sin(ph), Math.cos(ph) * Math.sin(th));
        const tangent = new THREE.Vector3(-Math.sin(th), 0, Math.cos(th));
        const pos = new THREE.Vector3(ringR * Math.cos(th), y, ringR * Math.sin(th));
        const out = (rand() - 0.3) * 0.06;
        pos.addScaledVector(normal, out);
        const sx = (circ / n) * (0.86 + rand() * 0.05);
        const sy = R * (p1 - p0) * (0.83 + rand() * 0.06);
        const sz = 0.5 + rand() * 0.08;
        dt = 0;
        add(pos, normal, tangent, sx, sy, sz, r === 0 ? 0.62 + rand() * 0.08 : 0.9 + rand() * 0.1);
      }
    }
    // cap
    add(new THREE.Vector3(0, R * 0.99, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), 0.75, 0.75, 0.4, 0.95);
    // entrance tunnel: three arched slices
    const tdir = new THREE.Vector3(Math.cos(tunnelTheta), 0, Math.sin(tunnelTheta));
    const tside = new THREE.Vector3(-tdir.z, 0, tdir.x);
    for (let sl = 0; sl < 3; sl++) {
      const dist = R * 0.92 + sl * 0.62;
      const ar = 1.0;
      const cnt = 5;
      for (let k = 0; k < cnt; k++) {
        const a = ((k + 0.5) / cnt) * Math.PI;
        const nrm = tside.clone().multiplyScalar(Math.cos(a)).add(new THREE.Vector3(0, Math.sin(a), 0));
        const pos = tdir.clone().multiplyScalar(dist).addScaledVector(nrm, ar);
        pos.y += 0.04;
        add(pos, nrm, tdir, 0.6, (Math.PI * ar) / cnt * 0.9, 0.42, sl === 2 ? 0.8 : 0.92);
      }
    }
    const blockGeo = new RoundedBoxGeometry(1, 1, 1, 3, 0.09);
    const snowMap = tx.snow_diff, snowNor = tx.snow_nor;
    const blockMat = new THREE.MeshStandardMaterial({
      color: "#cdd2db",
      normalMap: snowNor,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughness: 0.72,
      emissive: new THREE.Color("#9fb0cc"),
      emissiveIntensity: 0.08,
    });
    const blocks = new THREE.InstancedMesh(blockGeo, blockMat, mats.length);
    mats.forEach((m, i) => {
      blocks.setMatrixAt(i, m);
      blocks.setColorAt(i, new THREE.Color().setScalar(tint[i]));
    });
    blocks.castShadow = true;
    blocks.receiveShadow = true;
    this.solidA.add(blocks);

    // inner light that leaks through the joints, plus the doorway glow
    const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.55, 2.9), toneMapped: false, side: THREE.BackSide });
    const inner = new THREE.Mesh(new THREE.SphereGeometry(R * 0.85, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), glowMat);
    this.solidA.add(inner);
    const floorGlow = new THREE.Mesh(new THREE.CircleGeometry(R * 0.95, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2.1, 2.4), toneMapped: false }));
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.y = 0.02;
    this.solidA.add(floorGlow);
    const tunnelGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.78, 1.9, 24, 1, true, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.9, 2.2), toneMapped: false, side: THREE.BackSide }),
    );
    tunnelGlow.rotation.z = Math.PI / 2;
    tunnelGlow.rotation.y = -tunnelTheta;
    tunnelGlow.position.copy(tdir.clone().multiplyScalar(R * 1.25));
    this.solidA.add(tunnelGlow);
    const door = new THREE.PointLight("#dfe8ff", 6, 7, 1.6);
    door.position.copy(tdir.clone().multiplyScalar(R * 2.1)).setY(0.6);
    this.solidA.add(door);

    // label anchors on a few blocks
    for (const i of [Math.floor(mats.length * 0.22), Math.floor(mats.length * 0.43), Math.floor(mats.length * 0.12), Math.floor(mats.length * 0.6)]) {
      this.blockTags.push(new THREE.Vector3().setFromMatrixPosition(mats[i]));
    }

    // --- terrain ---
    const size = 320, seg = this.mobile ? 160 : 230;
    const tg = new THREE.PlaneGeometry(size, size, seg, seg);
    tg.rotateX(-Math.PI / 2);
    const pos = tg.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const d = Math.hypot(x, z);
      // behind the igloo (away from camera) the range rises much higher
      const back = smooth(0.2, -0.9, (x + z) / Math.max(d, 1e-3));
      let y = (fbm2(x * 0.11, z * 0.11, 4) - 0.5) * 1.3 * smooth(3.2, 9, d);
      y += (fbm2(x * 0.035 + 9, z * 0.035, 5) - 0.35) * 6 * smooth(10, 30, d);
      y += ridge2(x * 0.018 + 3, z * 0.018 - 7, 6) * (12 + back * 40) * smooth(24, 100, d);
      y -= 0.25 * (1 - smooth(2.6, 4.2, d));
      pos.setY(i, y);
    }
    tg.computeVertexNormals();
    // rock shows through on steep faces and high ridges
    const nrm = tg.attributes.normal as THREE.BufferAttribute;
    const cols = new Float32Array(pos.count * 3);
    const snowC = new THREE.Color("#e6e9ef"), rockC = new THREE.Color("#5f6470"), tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i);
      const slope = 1 - nrm.getY(i);
      const n = fbm2(x * 0.09, z * 0.09, 3);
      const k = smooth(0.16, 0.42, slope + (n - 0.5) * 0.25) * smooth(4, 14, Math.hypot(x, z)) * (0.55 + 0.45 * smooth(2, 20, y));
      tmp.copy(snowC).lerp(rockC, k);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    tg.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const rep = (t: THREE.Texture, n: number) => {
      const c = t.clone();
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(n, n);
      c.needsUpdate = true;
      return c;
    };
    const ground = new THREE.Mesh(
      tg,
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        vertexColors: true,
        normalMap: rep(snowNor, 60),
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughnessMap: rep(tx.snow_rough, 60),
        roughness: 1,
      }),
    );
    ground.receiveShadow = true;
    this.solidA.add(ground);

    // foreground drift mounds for depth
    const moundMat = (ground.material as THREE.MeshStandardMaterial).clone();
    moundMat.vertexColors = false;
    moundMat.color.set("#e2e5eb");
    const rr = rng(3);
    for (let i = 0; i < 7; i++) {
      const g = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
      const p = g.attributes.position as THREE.BufferAttribute;
      for (let j = 0; j < p.count; j++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, j);
        const n = noise3(v.x * 2.2 + i, v.y * 2.2, v.z * 2.2);
        v.multiplyScalar(0.8 + n * 0.45);
        p.setXYZ(j, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, moundMat);
      const ang = 0.15 + rr() * 1.2;
      const dist = 6 + rr() * 5;
      m.position.set(Math.cos(ang) * dist + 1.5, -0.35, Math.sin(ang) * dist + 1.5);
      m.scale.set(1.6 + rr() * 2.2, 0.5 + rr() * 0.8, 1.4 + rr() * 2);
      m.castShadow = m.receiveShadow = true;
      this.solidA.add(m);
    }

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
    wcore.position.set(0, R * 0.95, 0);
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
    for (let i = 0; i < 5; i++) {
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
      const y = -5 - i * 7.6;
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
      m.position.set(side * (2.2 + fr() * 2.5), -2 - fr() * 40, -1.5 - fr() * 4);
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
      const pos = new THREE.Vector3(lerp(11.5, 8.6, e), lerp(3.0, 2.3, e), lerp(10.8, 8.0, e));
      pos.lerp(new THREE.Vector3(10.2, 1.0, 9.6), plunge);
      // slow breathing drift so the hero is never static
      pos.x += Math.sin(t * 0.15) * 0.12 + px * 0.35;
      pos.y += Math.sin(t * 0.21) * 0.05 + py * 0.18;
      cam.position.copy(pos);
      const look = new THREE.Vector3(lerp(-3.4, -2.4, e), lerp(1.9, 1.5, e), lerp(-1.4, -1.0, e));
      // portrait screens: keep the igloo centred instead of offset right
      look.lerp(new THREE.Vector3(0.4, 1.3, 0.2), 1 - clamp01((cam.aspect - 0.6) / 0.8));
      look.lerp(new THREE.Vector3(5.5, -1.6, 4.6), plunge);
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
        (scene.fog as THREE.FogExp2).density = 0.011 + plunge * 0.09 + smooth(0.8, 1, a) * 0.2;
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
        const tags = intro > 3.9 && a < 0.42;
        this.blockTags.forEach((v, i) => this.project(v, cam, "tag" + i, tags));
      }
      this.bloom.strength = 0.55;
    } else if (p < TL.w2) {
      this.section = 1;
      scene = this.sceneB;
      cam = this.camB;
      const b = span(TL.w1, TL.w2, p);
      const y = lerp(1, -40, b);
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
      const tilt = smooth(0.18, 0.78, d);
      const pos = new THREE.Vector3(0, lerp(14, 2.9, tilt), lerp(0.01, 9.2, tilt));
      pos.x += px * 0.6 * tilt;
      pos.y += py * 0.3 * tilt;
      cam.position.copy(pos);
      cam.lookAt(0, lerp(0, 1.85, tilt), 0);
      this.cloudMat.uniforms.uMorph.value = smooth(0.22, 0.85, d);
      this.cloudMat.uniforms.uTime.value = t;
      this.cloudMat.uniforms.uSpin.value = (1 - smooth(0.22, 0.85, d)) * t * 0.15 + px * 0.25;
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
