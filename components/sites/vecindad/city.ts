import * as THREE from "three";

// A procedural housing estate: slab blocks with painted end walls, trees, a ring road with cars.
// Exposes a small orbit camera, day/night, then/now (murals on or off) and fly-to for routes.

const rnd = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

function windows(lit: boolean) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = lit ? "#000" : "#e6e1d6"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) {
    if (lit) g.fillStyle = rnd() > 0.45 ? `rgba(255,${190 + rnd() * 40},${110 + rnd() * 50},1)` : "#000";
    else g.fillStyle = rnd() > 0.2 ? "#5b6670" : "#8a96a0";
    g.fillRect(8 + x * 31, 14 + y * 62, 18, 30);
    if (!lit) { g.fillStyle = "#cfc8ba"; g.fillRect(4 + x * 31, 46 + y * 62, 26, 5); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

const PAL = [["#e63946", "#f4a261", "#2a9d8f", "#264653", "#e9c46a"], ["#3a86ff", "#ffbe0b", "#fb5607", "#ff006e", "#8338ec"], ["#06d6a0", "#118ab2", "#ef476f", "#ffd166", "#073b4c"], ["#9b5de5", "#f15bb5", "#fee440", "#00bbf9", "#00f5d4"]];
function mural(i: number) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 384;
  const g = c.getContext("2d")!; const p = PAL[i % PAL.length];
  g.fillStyle = p[3]; g.fillRect(0, 0, 256, 384);
  // sky bands, a sun, hills, a face-like circle and leaves: abstract and invented
  for (let k = 0; k < 5; k++) { g.fillStyle = p[(k + i) % 5]; g.fillRect(0, k * 30, 256, 30); }
  g.fillStyle = p[1]; g.beginPath(); g.arc(70 + (i * 37) % 120, 110, 44, 0, Math.PI * 2); g.fill();
  g.fillStyle = p[2]; g.beginPath(); g.moveTo(0, 260); for (let x = 0; x <= 256; x += 32) g.quadraticCurveTo(x + 16, 200 + ((x + i * 20) % 60), x + 32, 250); g.lineTo(256, 384); g.lineTo(0, 384); g.fill();
  g.fillStyle = p[4]; g.beginPath(); g.arc(170, 250, 50, 0, Math.PI * 2); g.fill();
  g.fillStyle = p[3]; g.beginPath(); g.arc(152, 240, 7, 0, Math.PI * 2); g.arc(188, 240, 7, 0, Math.PI * 2); g.fill();
  g.strokeStyle = p[3]; g.lineWidth = 5; g.beginPath(); g.arc(170, 258, 18, 0.2, Math.PI - 0.2); g.stroke();
  for (let k = 0; k < 14; k++) { g.fillStyle = p[k % 5]; g.save(); g.translate(rnd() * 256, 300 + rnd() * 80); g.rotate(rnd() * 3); g.beginPath(); g.ellipse(0, 0, 16, 6, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export type City = ReturnType<typeof mountCity>;

export function mountCity(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const day = new THREE.Color("#8fb3d9"), nightC = new THREE.Color("#0b1530");
  scene.background = day.clone();
  scene.fog = new THREE.Fog(day.clone(), 160, 420);
  const cam = new THREE.PerspectiveCamera(34, 1, 1, 1000);

  const hemi = new THREE.HemisphereLight(0xe8f0ff, 0x56604a, 1.2); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.3);
  sun.position.set(80, 120, 50); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 10, far: 360 }); sun.shadow.bias = -0.0008;
  scene.add(sun);

  const geos: THREE.BufferGeometry[] = [], mats: THREE.Material[] = [], texs: THREE.Texture[] = [];
  const keep = <T extends THREE.BufferGeometry>(g: T) => (geos.push(g), g);
  const M = (p: THREE.MeshStandardMaterialParameters) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.9, ...p }); mats.push(m); return m; };

  const ground = new THREE.Mesh(keep(new THREE.PlaneGeometry(600, 600)), M({ color: "#cfcac0" }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const road = new THREE.Mesh(keep(new THREE.RingGeometry(92, 104, 96)), M({ color: "#6d6f73" }));
  road.rotation.x = -Math.PI / 2; road.position.y = 0.05; road.receiveShadow = true; scene.add(road);
  const plaza = new THREE.Mesh(keep(new THREE.CircleGeometry(18, 48)), M({ color: "#e9e4da" }));
  plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, 0.06, 0); scene.add(plaza);
  [[-50, -20, 30, 22], [40, 30, 34, 20], [-20, 55, 26, 16], [55, -45, 24, 20]].forEach(([x, z, w, d]) => {
    const p = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, d)), M({ color: "#8fae6a" }));
    p.rotation.x = -Math.PI / 2; p.position.set(x, 0.07, z); p.receiveShadow = true; scene.add(p);
  });

  // blocks
  const winDay = windows(false), winLit = windows(true); texs.push(winDay, winLit);
  winDay.repeat.set(2, 1); winLit.repeat.set(2, 1);
  const wallM = M({ map: winDay, emissiveMap: winLit, emissive: new THREE.Color("#ffd9a0"), emissiveIntensity: 0 });
  const roofM = M({ color: "#b9b4ab" }), endM = M({ color: "#e6e1d6" });
  const murals = [0, 1, 2, 3].map((i) => { const t = mural(i); texs.push(t); return M({ map: t, transparent: true, opacity: 1 }); });
  const blockG = keep(new THREE.BoxGeometry(26, 12, 9));
  const muralG = keep(new THREE.PlaneGeometry(8.4, 11.4));
  const muralMeshes: THREE.Mesh[] = [];
  const spots: [number, number, number][] = [];
  for (let gx = -3; gx <= 3; gx++) for (let gz = -3; gz <= 3; gz++) {
    const x = gx * 30 + (gz % 2) * 8, z = gz * 24;
    if (Math.hypot(x, z) < 26 || Math.hypot(x, z) > 84) continue;
    if (rnd() < 0.18) continue;
    spots.push([x, z, rnd() < 0.3 ? Math.PI / 2 : 0]);
  }
  spots.forEach(([x, z, r], i) => {
    const b = new THREE.Mesh(blockG, [endM, endM, roofM, roofM, wallM, wallM]);
    b.position.set(x, 6, z); b.rotation.y = r + (rnd() - 0.5) * 0.12; b.castShadow = b.receiveShadow = true; scene.add(b);
    const m = new THREE.Mesh(muralG, murals[i % murals.length]);
    m.position.set(13.05, 0, 0); m.rotation.y = Math.PI / 2; b.add(m); muralMeshes.push(m);
  });

  // trees and people as instances
  const crown = keep(new THREE.IcosahedronGeometry(2.2, 0)), trunk = keep(new THREE.CylinderGeometry(0.25, 0.35, 2.4, 5));
  const crownM = M({ color: "#3f7a3a", flatShading: true }), trunkM = M({ color: "#6b4e34" });
  const N = 160, cI = new THREE.InstancedMesh(crown, crownM, N), tI = new THREE.InstancedMesh(trunk, trunkM, N);
  cI.castShadow = true; const o = new THREE.Object3D(); let n = 0;
  while (n < N) {
    const x = (rnd() - 0.5) * 190, z = (rnd() - 0.5) * 190;
    const d = Math.hypot(x, z); if (d > 90 && d < 106) continue; if (d < 18) continue;
    if (spots.some(([sx, sz]) => Math.abs(sx - x) < 15 && Math.abs(sz - z) < 7)) continue;
    const s = 0.7 + rnd() * 0.8;
    o.position.set(x, 3 * s + 1.2, z); o.scale.setScalar(s); o.rotation.set(0, rnd() * 6, 0); o.updateMatrix(); cI.setMatrixAt(n, o.matrix);
    o.position.y = 1.2; o.scale.set(1, s, 1); o.updateMatrix(); tI.setMatrixAt(n, o.matrix); n++;
  }
  scene.add(cI, tI);
  const ppl = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(0.5, 1.7, 0.5)), M({ color: "#ffffff" }), 90);
  const pc = new THREE.Color();
  for (let i = 0; i < 90; i++) {
    const a = rnd() * 6.28, r = 4 + rnd() * 80; o.position.set(Math.cos(a) * r, 0.85, Math.sin(a) * r); o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.updateMatrix();
    ppl.setMatrixAt(i, o.matrix); ppl.setColorAt(i, pc.setHSL(rnd(), 0.6, 0.55));
  }
  scene.add(ppl);

  // cars on the ring road
  const CARS = 26, cars = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(4, 1.6, 2)), M({ color: "#ffffff", roughness: 0.4 }), CARS);
  cars.castShadow = true;
  const carA = Array.from({ length: CARS }, (_, i) => ({ a: (i / CARS) * 6.28 + rnd() * 0.1, lane: i % 2 ? 95 : 100.5, v: (i % 2 ? 1 : -1) * (0.05 + rnd() * 0.04) }));
  carA.forEach((_, i) => cars.setColorAt(i, pc.set(["#e9e3d6", "#c94f4f", "#4f7bc9", "#e2b84a", "#4fa36b", "#ffffff"][i % 6])));
  scene.add(cars);

  // orbit camera around a target
  const target = new THREE.Vector3(0, 0, 0);
  const view = { theta: 0.7, phi: 0.25, radius: 300 };
  const place = () => {
    const sp = Math.sin(view.phi);
    cam.position.set(target.x + view.radius * Math.sin(view.theta) * sp, target.y + view.radius * Math.cos(view.phi), target.z + view.radius * Math.cos(view.theta) * sp);
    cam.lookAt(target);
  };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size();
  const ro = new ResizeObserver(size); ro.observe(canvas);

  let raf = 0, last = performance.now(), on = true;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(50, now - last); last = now;
    if (!on) return;
    carA.forEach((c, i) => { c.a += c.v * dt * 0.01; o.position.set(Math.cos(c.a) * c.lane, 0.9, Math.sin(c.a) * c.lane); o.rotation.set(0, -c.a + (c.v > 0 ? 0 : Math.PI), 0); o.scale.setScalar(1); o.updateMatrix(); cars.setMatrixAt(i, o.matrix); });
    cars.instanceMatrix.needsUpdate = true;
    place();
    renderer.render(scene, cam);
  };
  raf = requestAnimationFrame(tick);
  const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; }); io.observe(canvas);

  const mode = { night: 0, murals: 1 };
  const applyMode = () => {
    (scene.background as THREE.Color).copy(day).lerp(nightC, mode.night);
    (scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color);
    sun.intensity = 2.3 * (1 - mode.night * 0.85); hemi.intensity = 1.2 * (1 - mode.night * 0.7);
    wallM.emissiveIntensity = mode.night * 1.6;
    murals.forEach((m) => (m.opacity = mode.murals));
    muralMeshes.forEach((m) => (m.visible = mode.murals > 0.01));
  };

  return {
    view, target, mode, applyMode,
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); texs.forEach((t) => t.dispose()); cI.dispose(); tI.dispose(); ppl.dispose(); cars.dispose(); renderer.dispose(); },
  };
}
