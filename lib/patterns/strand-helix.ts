/* Pattern: strand-helix (see PATTERNS.md). Needs three.
   A glossy two-strand helix that travels a whole page on one fixed canvas. Every frame it blends three shapes and
   rebuilds two tubes on the CPU (about 7k vertices): helix, split (one strand wanders, the other stays flat) and
   pulse (a sinc wave, sin(x)/x, with a bead on its peak). Rungs fill in one by one from `rungs` 0 to 1.

   const h = createStrandHelix(canvas);            // null without WebGL, so the page must read without it
   h.render(pose, seconds, pointerX, pointerY);    // pose: blend your own keyframes by scroll position
   h.capture(pose, target2dCanvas);                // one still frame: the reduced-motion and Motion-off fallback
   h.resize(); h.dispose();

   The strands stand for any two things that should work together (patient and clinic, buyer and seller).
   Render only while a scene is on screen; the page owns the loop. */
import * as THREE from "three";

export type RGB = [number, number, number];
export type HelixPose = {
  /** shape weights */ helix: number; split: number; pulse: number;
  /** share of rungs shown, 0..1 */ rungs: number;
  tilt: number; x: number; y: number; scale: number;
  /** pulse height, 0..1 */ peak: number;
  /** bead on the peak, 0..1 */ bead: number;
  /** extra rotation from scroll */ spin: number;
  /** strand colours, 0..255; rungs follow the second */ first: RGB; second: RGB;
};

const RADIAL = 16;
const RUNGS = 26;
const smooth = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };

type Strand = { mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>; pos: Float32Array; nor: Float32Array; path: Float32Array };

export type StrandHelixOpts = { /** bead colour */ bead?: string; /** full turns along the helix */ turns?: number; /** tube radius of the helix */ radius?: number; /** width in px below which it drops detail */ narrow?: number };

export function createStrandHelix(canvas: HTMLCanvasElement, o: StrandHelixOpts = {}) {
  const TURNS = o.turns ?? 2.35, RADIUS = o.radius ?? 0.205, NARROW = o.narrow ?? 861;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null; // no WebGL
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 12;

  // A small studio (grey room, softboxes) baked into an environment map for the reflections.
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x6f7878, side: THREE.BackSide })));
  const boxes = [[0, 9, 0, 12, 0.2, 6, 3.2], [-9, 1, 3, 0.2, 12, 2.4, 5], [9, 3, -2, 0.2, 9, 1.6, 4], [2, 3, 9.4, 1.6, 7, 0.2, 2.6], [0, -9, 0, 14, 0.2, 14, 0.12]];
  boxes.forEach(([x, y, z, w, h, d, i]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i) }));
    m.position.set(x, y, z);
    studio.add(m);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(studio, 0.03);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.72;
  const key = new THREE.DirectionalLight(0xffffff, 0.55 * Math.PI);
  key.position.set(-4, 6, 8);
  scene.add(key);

  const N = innerWidth < NARROW ? 150 : 230;
  const group = new THREE.Group();
  scene.add(group);
  const gloss = () => new THREE.MeshPhysicalMaterial({ roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 });

  const makeStrand = (): Strand => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * (RADIAL + 1) * 3), nor = new Float32Array(N * (RADIAL + 1) * 3), idx: number[] = [];
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < RADIAL; j++) {
      const a = i * (RADIAL + 1) + j, b = a + RADIAL + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(geo, gloss());
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, pos, nor, path: new Float32Array(N * 3) };
  };
  const first = makeStrand(), second = makeStrand();
  const rungs = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 14), gloss(), RUNGS);
  rungs.frustumCulled = false;
  group.add(rungs);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), gloss());
  bead.material.color.set(o.bead ?? "#ff3d1c");
  group.add(bead);

  let viewWidth = 11, phone = false;
  const resize = () => {
    const w = innerWidth, h = canvas.clientHeight || innerHeight;
    phone = w < NARROW;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.6 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewWidth = 2 * 12 * Math.tan(Math.PI / 12) * camera.aspect;
  };
  resize();

  const shape = (strand: Strand, k: 0 | 1, s: HelixPose, t: number) => {
    const c = strand.path, span = viewWidth * 1.16, total = s.helix + s.split + s.pulse || 1;
    const wh = s.helix / total, wa = s.split / total, ws = s.pulse / total;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), flat = (u - 0.5) * span;
      const angle = (u - 0.5) * TURNS * Math.PI * 2 + s.spin + t * 0.32 + k * Math.PI;
      const wander = Math.sin(u * Math.PI) * (0.26 * Math.sin(u * 13 + t * 0.9) + 0.17 * Math.sin(u * 29 - t * 1.4) + 0.1 * Math.sin(u * 53 + t * 2.1));
      const ySplit = k ? -1.95 + 0.03 * Math.sin(u * 5 + t * 0.6) : 1.72 + wander;
      const a = flat * (phone ? 5.2 : 3.1), sinc = Math.abs(a) < 1e-3 ? 1 : Math.sin(a) / a;
      const yPulse = (k ? -0.17 : 0.17) + s.peak * (phone ? 0.82 : 1.28) * sinc + 0.025 * Math.sin(u * 16 - t * 1.6);
      c[i * 3] = 0.92 * Math.cos(angle) * wh + flat * (wa + ws);
      c[i * 3 + 1] = (u - 0.5) * 10.4 * wh + ySplit * wa + yPulse * ws;
      c[i * 3 + 2] = 0.92 * Math.sin(angle) * wh + (k ? -0.1 : 0.1) * ws;
    }
    const radius = RADIUS * s.helix + (phone ? 0.075 : 0.1) * s.split + (phone ? 0.07 : 0.095) * s.pulse;
    // sweep a circle along the path, carrying the frame forward so it never twists
    let px = 0, py = 0, pz = 1;
    for (let i = 0; i < N; i++) {
      const end = Math.min(i, N - 1 - i), r = radius * (end > 2 ? 1 : [0, 0.76, 0.95][end]);
      const a = Math.max(0, i - 1) * 3, b = Math.min(N - 1, i + 1) * 3;
      let tx = c[b] - c[a], ty = c[b + 1] - c[a + 1], tz = c[b + 2] - c[a + 2];
      const len = Math.hypot(tx, ty, tz) || 1;
      tx /= len; ty /= len; tz /= len;
      const d = px * tx + py * ty + pz * tz;
      px -= d * tx; py -= d * ty; pz -= d * tz;
      let l = Math.hypot(px, py, pz);
      if (l < 1e-4) { px = 1; py = 0; pz = 0; l = 1; }
      px /= l; py /= l; pz /= l;
      const bx = ty * pz - tz * py, by = tz * px - tx * pz, bz = tx * py - ty * px;
      for (let j = 0; j <= RADIAL; j++) {
        const g = (j / RADIAL) * Math.PI * 2, co = Math.cos(g), si = Math.sin(g), n = (i * (RADIAL + 1) + j) * 3;
        strand.nor[n] = px * co + bx * si; strand.nor[n + 1] = py * co + by * si; strand.nor[n + 2] = pz * co + bz * si;
        strand.pos[n] = c[i * 3] + strand.nor[n] * r; strand.pos[n + 1] = c[i * 3 + 1] + strand.nor[n + 1] * r; strand.pos[n + 2] = c[i * 3 + 2] + strand.nor[n + 2] * r;
      }
    }
    strand.mesh.geometry.attributes.position.needsUpdate = true;
    strand.mesh.geometry.attributes.normal.needsUpdate = true;
  };

  const tint = (m: THREE.MeshPhysicalMaterial, c: RGB) => m.color.setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace);
  const dir = new THREE.Vector3(), at = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), size = new THREE.Vector3();
  const turn = new THREE.Quaternion(), mat = new THREE.Matrix4();
  let leanX = 0, leanY = 0;

  const render = (s: HelixPose, t: number, pointerX: number, pointerY: number) => {
    leanX += (pointerX - leanX) * 0.05; leanY += (pointerY - leanY) * 0.05;
    shape(first, 0, s, t); shape(second, 1, s, t);
    tint(first.mesh.material, s.first); tint(second.mesh.material, s.second); tint(rungs.material, s.second);
    const A = first.path, B = second.path;
    for (let i = 0; i < RUNGS; i++) {
      const j = Math.round(((i + 0.5) / RUNGS) * (N - 1)) * 3;
      const on = smooth((s.rungs * (RUNGS + 3) - i) / 3) * smooth(s.helix * 3 - 2);
      dir.set(A[j] - B[j], A[j + 1] - B[j + 1], A[j + 2] - B[j + 2]);
      const gap = dir.length() || 1;
      dir.divideScalar(gap);
      turn.setFromUnitVectors(up, dir);
      const length = Math.max(0.0001, (gap - 0.34) * on), w = on > 0.01 ? 0.1 : 0.0001;
      at.set(B[j], B[j + 1], B[j + 2]).addScaledVector(dir, length / 2);
      rungs.setMatrixAt(i, mat.compose(at, turn, size.set(w, length, w)));
    }
    rungs.instanceMatrix.needsUpdate = true;
    const mid = Math.round((N - 1) / 2) * 3, ball = phone ? 0.17 : 0.24, b = s.bead * ball * (1 + 0.06 * Math.sin(t * 4));
    bead.visible = b > 0.004;
    bead.scale.setScalar(Math.max(0.001, b));
    bead.position.set(A[mid], A[mid + 1] + ball + 0.03, 0.1);
    group.rotation.set(-leanY * 0.1 * s.helix, leanX * 0.22 * s.helix, s.tilt);
    group.position.set(s.x, s.y, 0);
    group.scale.setScalar(s.scale);
    renderer.render(scene, camera);
  };

  return {
    resize,
    render,
    /** draw one still frame into a 2D canvas, for the no-motion version of a scene */
    capture(pose: HelixPose, target: HTMLCanvasElement) {
      leanX = leanY = 0;
      render(pose, 1, 0, 0);
      target.width = canvas.width;
      target.height = canvas.height;
      target.getContext("2d")?.drawImage(canvas, 0, 0);
    },
    dispose() {
      [scene, studio].forEach((g) => g.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
      }));
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
