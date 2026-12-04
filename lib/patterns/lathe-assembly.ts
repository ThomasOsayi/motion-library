/* Pattern: lathe-assembly (see PATTERNS.md). Needs three.
   A generated machine part (a lens / camera-like barrel) built only from lathe profiles, merged teeth,
   vents and pods, with copper rims. One scene, two looks: a dark metal render and a hidden-line drawing
   (solids repainted in the paper colour with polygon offset, edges drawn on top), so it can turn into a
   technical illustration in place. Parts can be exploded along their own directions, shards can fly off,
   and a canvas can be mapped onto the front face (for rings, dials or live demos drawn in 2D).

   const eng = makeLatheAssembly(canvas, { face: faceCanvas });
   eng.setPose({ cx: 640, cy: 400, r: 260, rx: .3, ry: -.2 });   // screen-space centre and radius in px
   eng.setLine(1, "#e2ddd6");  eng.setExplode(.5);  eng.render({ x, y, w, h, clear: "#e2ddd6" });
   eng.project("gear") -> { x, y } in px.  eng.kill();

   Placement is in screen pixels so it can sit inside a DOM rect (an editor viewport, a card) exactly.
   DPR capped (default 1.5). No textures to load. */

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type AssemblyOpts = {
  face?: HTMLCanvasElement | null; // drawn on a disc over the front of the lens
  metal?: string;                  // body colour
  copper?: string;                 // rim colour
  ink?: string;                    // line colour in drawing mode
  paper?: string;                  // solid fill in drawing mode
  dpr?: number;
  fov?: number;
};
export type AssemblyPose = { cx: number; cy: number; r: number; rx?: number; ry?: number; rz?: number; pivot?: number; body?: number };
type Part = { name: string; group: THREE.Group; dir: THREE.Vector3; spin: number; base: THREE.Vector3; anchor: THREE.Vector3 };

type P = [number, number];
const lathe = (pts: P[], seg = 64) => new THREE.LatheGeometry(pts.map(([r, z]) => new THREE.Vector2(r, z)), seg).rotateX(Math.PI / 2);

/* teeth / knurls / vents: boxes merged around the axis */
function ring(count: number, radius: number, size: [number, number, number], z: number, twist = 0) {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const g = new THREE.BoxGeometry(...size);
    g.rotateZ(twist);
    g.translate(radius, 0, 0);
    g.rotateZ(a);
    g.translate(0, 0, z);
    gs.push(g);
  }
  return mergeGeometries(gs)!;
}
function pods(count: number, radius: number, r: number, z0: number, z1: number) {
  const gs: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const g = lathe([[0, z0], [r * .8, z0], [r, z0 - .03], [r, z1 + .03], [r * .8, z1], [0, z1]], 20);
    g.translate(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    gs.push(g);
  }
  return mergeGeometries(gs)!;
}
function star(lobes: number, r0: number, r1: number, depth: number) {
  const s = new THREE.Shape();
  const N = lobes * 16;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = r0 + (r1 - r0) * (.5 + .5 * Math.cos(a * lobes));
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  const hole = new THREE.Path(); hole.absarc(0, 0, r0 * .35, 0, Math.PI * 2, true); s.holes.push(hole);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 4 });
}
function shard(r: number, a0: number, a1: number, z0: number, z1: number) {
  const g = new THREE.CylinderGeometry(r, r, z0 - z1, 18, 1, true, a0, a1 - a0);
  g.rotateX(Math.PI / 2); g.translate(0, 0, (z0 + z1) / 2);
  return g;
}

export function makeLatheAssembly(canvas: HTMLCanvasElement, o: AssemblyOpts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const dprCap = o.dpr ?? 1.5;
  renderer.setPixelRatio(Math.min(dprCap, window.devicePixelRatio || 1));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  scene.environment = env;
  const fov = o.fov ?? 10, D = 30;
  const camera = new THREE.PerspectiveCamera(fov, 1, .1, 60);
  camera.position.set(0, 0, D);
  const key = new THREE.DirectionalLight("#ffe3d2", 2.2); key.position.set(-3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight("#ffffff", 1.2); rim.position.set(4, -2, -3); scene.add(rim);

  const metal = new THREE.MeshStandardMaterial({ color: o.metal ?? "#2a2826", metalness: .78, roughness: .38, envMapIntensity: .55 });
  const metal2 = new THREE.MeshStandardMaterial({ color: "#1b1a19", metalness: .55, roughness: .5, envMapIntensity: .6 });
  const copper = new THREE.MeshStandardMaterial({ color: o.copper ?? "#f4b596", metalness: .35, roughness: .3, emissive: "#7a3e24", emissiveIntensity: .55 });
  const glass = new THREE.MeshStandardMaterial({ color: "#121211", metalness: .7, roughness: .32, envMapIntensity: .3 });
  const paper = new THREE.MeshBasicMaterial({ color: o.paper ?? "#e2ddd6", polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, toneMapped: false });
  const ink = new THREE.LineBasicMaterial({ color: o.ink ?? "#55504a", transparent: true, opacity: 1, toneMapped: false });

  const root = new THREE.Group(); scene.add(root);   // screen placement
  const pivotG = new THREE.Group(); root.add(pivotG); // rotation
  const body = new THREE.Group(); pivotG.add(body);   // pivot offset along the axis
  const solids: { mesh: THREE.Mesh; mat: THREE.Material }[] = [];
  const lines: THREE.LineSegments[] = [];
  const parts: Record<string, Part> = {};

  const add = (g: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, edge = 24) => {
    const m = new THREE.Mesh(geo, mat); g.add(m); solids.push({ mesh: m, mat });
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo, edge), ink); l.visible = false; g.add(l); lines.push(l);
    return m;
  };
  const part = (name: string, dir: [number, number, number], anchor: [number, number, number], spin = 0) => {
    const g = new THREE.Group(); body.add(g);
    parts[name] = { name, group: g, dir: new THREE.Vector3(...dir), spin, base: new THREE.Vector3(), anchor: new THREE.Vector3(...anchor) };
    return g;
  };

  /* front bezel + glass */
  const front = part("front", [0, 0, 0], [0, 1.02, 0]);
  add(front, lathe([[.84, -.02], [.86, .02], [.97, .03], [1.02, -.01], [1.03, -.12], [.99, -.16], [.99, -.24], [.86, -.26], [.84, -.2]], 96), metal);
  add(front, new THREE.TorusGeometry(1.02, .012, 6, 128), metal2, 60);
  add(front, lathe([[0, -.1], [.6, -.09], [.84, -.05], [.85, -.12], [0, -.16]], 64), glass, 60);
  add(front, new THREE.TorusGeometry(.875, .006, 6, 128).translate(0, 0, -.04), metal2, 60);
  /* knurled grip */
  const grip = part("grip", [0, 0, 0], [0, .99, -.33]);
  add(grip, lathe([[.95, -.26], [.95, -.42]], 72), metal2);
  add(grip, ring(80, .97, [.05, .035, .15], -.34), metal);
  /* barrel with copper band and grooves */
  const barrel = part("barrel", [0, 0, 0], [.9, .2, -.7]);
  add(barrel, lathe([[.95, -.42], [.9, -.44], [.9, -.52], [.93, -.54], [.93, -.68], [.9, -.7], [.9, -.84], [.94, -.86], [.94, -.92]], 80), metal);
  add(barrel, lathe([[.935, -.6], [.945, -.6], [.945, -.64], [.935, -.64]], 96), copper, 60);
  add(barrel, ring(14, .91, [.07, .16, .1], -.77), metal2);
  /* gear (explodes out to the upper left) */
  const gear = part("gear", [-1.6, 1.0, .2], [-.4, 1.05, -1.0], 1.2);
  add(gear, lathe([[.62, -.94], [.88, -.94], [.88, -1.1], [.62, -1.1], [.62, -.94]], 72), metal);
  add(gear, ring(44, .93, [.12, .085, .15], -1.02), metal);
  add(gear, ring(4, .38, [.6, .07, .06], -1.02), metal2);
  /* rear barrel with vents and a second copper band */
  const rear = part("rear", [0, 0, 0], [.82, -.3, -1.35]);
  add(rear, lathe([[.62, -1.1], [.82, -1.12], [.82, -1.2], [.78, -1.22], [.78, -1.5], [.82, -1.52], [.82, -1.6], [.6, -1.62]], 72), metal);
  add(rear, ring(28, .79, [.05, .05, .22], -1.36), metal2);
  add(rear, lathe([[.815, -1.24], [.826, -1.24], [.826, -1.27], [.815, -1.27]], 80), copper, 60);
  /* knobbed ring (explodes right) */
  const knobs = part("knobs", [1.7, .9, -.2], [.7, .8, -1.7], -.8);
  add(knobs, lathe([[.66, -1.64], [.86, -1.64], [.88, -1.68], [.86, -1.74], [.66, -1.74], [.66, -1.64]], 72), metal);
  add(knobs, pods(4, .87, .07, -1.62, -1.76), metal2);
  /* pods cluster (explodes lower left) */
  const podG = part("pods", [-1.5, -1.1, -.4], [-.5, -.5, -2.0], .9);
  add(podG, lathe([[0, -1.78], [.36, -1.78], [.36, -2.2], [0, -2.2]], 32), metal2);
  add(podG, pods(7, .46, .17, -1.8, -2.24), metal);
  /* star plate (explodes right low) */
  const st = part("star", [1.6, -.9, -.6], [.6, -.2, -2.3], -1.4);
  add(st, star(6, .42, .6, .06).translate(0, 0, -2.32), metal, 30);
  /* end cap with fins */
  const cap = part("cap", [0, .2, -1.6], [0, .45, -2.5]);
  add(cap, lathe([[.5, -2.36], [.52, -2.4], [.46, -2.52], [.3, -2.6], [0, -2.62]], 48), metal);
  add(cap, ring(8, .3, [.36, .03, .12], -2.48, .5), copper, 40);
  /* loose shards around the barrel (fly off for the editor reveal) */
  const shards: THREE.Group[] = [];
  [[.2, 1.1, -.5, -.95], [2.4, 3.2, -1.1, -1.55], [4.3, 5.0, -.45, -.9]].forEach(([a0, a1, z0, z1], i) => {
    const g = part(`shard${i}`, [Math.cos((a0 + a1) / 2) * 2.4, Math.sin((a0 + a1) / 2) * 2.4, .4], [0, 0, 0], i % 2 ? .9 : -.9);
    const sm = add(g, shard(1.0, a0, a1 - .02, z0, z1), metal2, 30);
    (sm.material as THREE.Material).side = THREE.DoubleSide;
    add(g, shard(1.005, a0, .06, z0, z1), copper, 40);
    g.visible = false;
    shards.push(g);
  });
  metal2.side = THREE.DoubleSide;

  /* face disc */
  let faceTex: THREE.CanvasTexture | null = null, faceMesh: THREE.Mesh | null = null;
  if (o.face) {
    faceTex = new THREE.CanvasTexture(o.face);
    faceTex.colorSpace = THREE.SRGBColorSpace;
    faceTex.anisotropy = 4;
    faceMesh = new THREE.Mesh(new THREE.CircleGeometry(1.12, 96), new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, depthWrite: false, toneMapped: false }));
    faceMesh.position.z = .035; faceMesh.renderOrder = 2;
    faceMesh.position.z = .035; body.add(faceMesh);
  }

  let W = 1, H = 1;
  const resize = () => {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.updateProjectionMatrix();
  };
  resize();
  const pxPerUnit = () => H / (2 * D * Math.tan((fov * Math.PI) / 360));

  let lineMix = 0;
  const api = {
    scene, camera, renderer, parts, root,
    resize,
    setPose(p: AssemblyPose) {
      const k = pxPerUnit();
      root.position.set((p.cx - W / 2) / k, -(p.cy - H / 2) / k, 0);
      root.scale.setScalar(Math.max(.0001, p.r / k));
      pivotG.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0, "YXZ");
      body.position.z = -(p.pivot ?? 0);
      root.visible = (p.body ?? 1) > .001;
    },
    /* 0 = rendered metal, 1 = hidden-line drawing */
    setLine(mix: number, paperColor?: string, inkColor?: string) {
      if (paperColor) paper.color.set(paperColor);
      if (inkColor) ink.color.set(inkColor);
      const on = mix > .5;
      ink.opacity = Math.min(1, Math.max(0, (mix - .5) * 2));
      if (on !== lineMix > .5) {
        solids.forEach((s) => (s.mesh.material = on ? paper : s.mat));
        lines.forEach((l) => (l.visible = on));
        if (faceMesh) faceMesh.visible = !on;
      }
      lineMix = mix;
    },
    /* parts move along their own directions; `which` limits it to some parts */
    setExplode(t: number, which?: string[]) {
      Object.values(parts).forEach((p) => {
        if (p.name.startsWith("shard")) return;
        const k = which && !which.includes(p.name) ? 0 : t;
        p.group.position.copy(p.dir).multiplyScalar(k);
        p.group.rotation.z = p.spin * k;
      });
    },
    setShards(t: number) {
      shards.forEach((g, i) => {
        const p = parts[`shard${i}`];
        g.visible = t > .001 && t < .999;
        g.position.copy(p.dir).multiplyScalar(t);
        g.rotation.set(p.spin * t, p.spin * t * .6, 0);
      });
    },
    /* hide everything but the face disc (for an intro where only the ring draws in) */
    setBody(on: boolean) { Object.values(parts).forEach((p) => { if (!p.name.startsWith("shard")) p.group.visible = on; }); },
    setFace(alpha: number) { if (faceMesh) (faceMesh.material as THREE.MeshBasicMaterial).opacity = alpha; },
    faceDirty() { if (faceTex) faceTex.needsUpdate = true; },
    /* local point of a part (its anchor by default) projected to px */
    project(name: string) {
      const p = parts[name]; if (!p) return { x: 0, y: 0 };
      const v = p.anchor.clone(); p.group.localToWorld(v); v.project(camera);
      return { x: (v.x * .5 + .5) * W, y: (-v.y * .5 + .5) * H };
    },
    render(view?: { x: number; y: number; w: number; h: number; clear?: string | null }) {
      if (view) {
        renderer.setScissorTest(false);
        renderer.setClearColor(0x000000, 0); renderer.clear();
        const y = H - view.y - view.h;
        renderer.setScissorTest(true);
        renderer.setScissor(view.x, y, view.w, view.h);
        if (view.clear) renderer.setClearColor(view.clear, 1); else renderer.setClearColor(0x000000, 0);
        renderer.clear();
        renderer.autoClear = false;
        renderer.render(scene, camera);
        renderer.autoClear = true;
        renderer.setScissorTest(false);
      } else {
        renderer.setClearColor(0x000000, 0);
        renderer.render(scene, camera);
      }
    },
    kill() {
      scene.traverse((ob) => { const m = ob as THREE.Mesh; if (m.geometry) m.geometry.dispose(); });
      [metal, metal2, copper, glass, paper, ink].forEach((m) => m.dispose());
      faceTex?.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
  return api;
}
export type LatheAssembly = ReturnType<typeof makeLatheAssembly>;
