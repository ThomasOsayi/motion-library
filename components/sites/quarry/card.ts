import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// A brushed-metal card. Its faces are drawn on canvases; the pose comes from scroll.

export type Pose = { rx: number; ry: number; rz: number; y: number; s: number };

function face(back: boolean) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 646;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = "rgba(40,44,50,0.9)";
  g.strokeStyle = "rgba(40,44,50,0.7)";
  if (!back) {
    g.font = "500 54px Georgia, serif"; g.fillText("QUARRY", 70, 120);
    // chip
    g.fillStyle = "rgba(205,190,150,0.95)"; g.beginPath(); g.roundRect(80, 240, 130, 100, 16); g.fill();
    g.strokeStyle = "rgba(120,100,60,0.8)"; g.lineWidth = 3;
    [270, 290, 310].forEach((y) => { g.beginPath(); g.moveTo(80, y); g.lineTo(210, y); g.stroke(); });
    g.beginPath(); g.moveTo(145, 240); g.lineTo(145, 340); g.stroke();
    // emblem: concentric rings and a peak
    g.strokeStyle = "rgba(40,44,50,0.75)"; g.lineWidth = 4;
    [130, 110].forEach((r) => { g.beginPath(); g.arc(560, 330, r, 0, Math.PI * 2); g.stroke(); });
    g.lineWidth = 6; g.beginPath(); g.moveTo(480, 380); g.lineTo(540, 280); g.lineTo(575, 330); g.lineTo(600, 300); g.lineTo(645, 380); g.stroke();
    g.fillStyle = "rgba(40,44,50,0.8)"; g.font = "italic 700 64px Arial, sans-serif"; g.fillText("METAL", 780, 590);
  } else {
    g.fillStyle = "rgba(20,22,26,0.95)"; g.fillRect(0, 70, 1024, 120);
    g.fillStyle = "rgba(240,240,240,0.9)"; g.fillRect(70, 240, 560, 70);
    g.fillStyle = "rgba(40,44,50,0.85)"; g.font = "500 46px Menlo, monospace";
    g.fillText("0000 0000 0000 0000", 70, 420); g.font = "500 34px Menlo, monospace"; g.fillText("00/00", 70, 490); g.fillText("SAMPLE MEMBER", 70, 580);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function brushed() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const y = Math.random() * 512; g.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},0.05)`; g.fillRect(0, y, 512, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export function mountCard(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.set(0, 0, 12);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 4, 5); scene.add(key);

  const W = 3.37, H = 2.125, D = 0.05;
  const geo = new RoundedBoxGeometry(W, H, D, 4, 0.12);
  const rough = brushed();
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xc9ced4, metalness: 1, roughness: 0.32, roughnessMap: rough, clearcoat: 0.4, clearcoatRoughness: 0.2 });
  const card = new THREE.Group();
  card.add(new THREE.Mesh(geo, metal));
  const pg = new THREE.PlaneGeometry(W - 0.02, H - 0.02);
  const fm = new THREE.MeshStandardMaterial({ map: face(false), transparent: true, metalness: 0.6, roughness: 0.4 });
  const bm = new THREE.MeshStandardMaterial({ map: face(true), transparent: true, metalness: 0.6, roughness: 0.4 });
  const front = new THREE.Mesh(pg, fm); front.position.z = D / 2 + 0.002; card.add(front);
  const back = new THREE.Mesh(pg, bm); back.position.z = -D / 2 - 0.002; back.rotation.y = Math.PI; card.add(back);
  scene.add(card);

  const pose: Pose = { rx: -1.2, ry: 0, rz: 0, y: -0.6, s: 1 };
  let raf = 0, t0 = performance.now(), visible = true;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.position.z = w / h < 0.8 ? 17 : 12; cam.updateProjectionMatrix();
  };
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    card.rotation.set(pose.rx + Math.sin(t * 0.8) * 0.02, pose.ry + Math.sin(t * 0.5) * 0.04, pose.rz);
    card.position.y = pose.y + Math.sin(t * 1.1) * 0.04;
    card.scale.setScalar(pose.s);
    key.position.x = -3 + Math.sin(t * 0.4) * 2;
    renderer.render(scene, cam);
  };
  size(); tick();
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(canvas);

  return {
    pose,
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); geo.dispose(); pg.dispose(); [metal, fm, bm].forEach((m) => { m.map?.dispose(); m.dispose(); }); rough.dispose(); env.dispose(); pm.dispose(); renderer.dispose(); },
  };
}
