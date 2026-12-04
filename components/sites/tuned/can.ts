// A drinks can in three.js with a label painted on a canvas, so the brand art is all code.
import * as THREE from "three";

function label(name: [string, string], c: string, c2: string) {
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
  const g = cv.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 0, 512); grd.addColorStop(0, c); grd.addColorStop(1, c2);
  g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
  // front panel at u = 0.25 (faces the camera at rotation 0)
  const cx = 256;
  g.fillStyle = "#f7f0e2"; g.font = "700 120px Georgia, serif"; g.textAlign = "center";
  g.fillText("Tuned", cx, 300);
  g.font = "600 26px Arial, sans-serif"; g.fillText("PERFORMANCE COLD BREW", cx, 350);
  g.font = "500 28px Arial, sans-serif"; g.textAlign = "left"; g.fillText(name[0], cx - 150, 150); g.fillText(name[1], cx - 150, 182);
  // sun badge
  g.save(); g.translate(cx - 120, 360); g.fillStyle = "#f2c230";
  for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, -30); g.lineTo(9, -70); g.lineTo(-9, -70); g.fill(); }
  g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.fill(); g.restore();
  // back panel: a nutrition style box
  g.strokeStyle = "#f7f0e2"; g.lineWidth = 4; g.strokeRect(640, 90, 250, 330);
  g.fillStyle = "#f7f0e2"; g.font = "700 30px Arial"; g.fillText("Nutrition", 655, 132); g.font = "400 20px Arial";
  ["Serving 335ml", "Calories 10", "Fat 0g", "Sugar 0g", "Caffeine (sample)"].forEach((t, i) => { g.fillRect(650, 150 + i * 52, 230, 2); g.fillText(t, 655, 182 + i * 52); });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

export function can(canvas: HTMLCanvasElement, flavors: { short: string[]; c: string; c2: string }[]) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100); camera.position.set(0, 0, 10);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x442222, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(3, 4, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffeedd, 2); rim.position.set(-5, 2, -3); scene.add(rim);

  const textures = flavors.map((f) => label(f.short as [string, string], f.c, f.c2));
  const body = new THREE.MeshStandardMaterial({ map: textures[0], metalness: 0.35, roughness: 0.32 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9d9d9, metalness: 1, roughness: 0.25 });
  const group = new THREE.Group();
  const H = 3.2, R = 0.82;
  const side = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 64, 1, true), body); group.add(side);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R, 0.2, 64), metal); top.position.y = H / 2 + 0.1; group.add(top);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R * 0.82, 0.04, 64), metal); lid.position.y = H / 2 + 0.2; group.add(lid);
  const tab = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 24), metal); tab.rotation.x = Math.PI / 2; tab.position.set(0, H / 2 + 0.23, 0.2); group.add(tab);
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.86, 0.18, 64), metal); bot.position.y = -H / 2 - 0.09; group.add(bot);
  side.rotation.y = -Math.PI / 2;
  scene.add(group);

  const state = { x: 0, y: 0, rotY: 0, rotZ: 0, scale: 1, flavor: 0 };
  let cur = 0;
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  resize(); addEventListener("resize", resize);
  let raf = 0; const clock = new THREE.Clock();
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    if (state.flavor !== cur) { cur = state.flavor; body.map = textures[cur]; body.needsUpdate = true; }
    const vw = camera.aspect < 1 ? 0.35 : 1;
    group.position.x += (state.x * vw - group.position.x) * 0.12;
    group.position.y += (state.y + Math.sin(t * 1.2) * 0.05 - group.position.y) * 0.12;
    group.rotation.y += (state.rotY + t * 0.15 - group.rotation.y) * 0.1;
    group.rotation.z += (state.rotZ - group.rotation.z) * 0.1;
    const s = state.scale * (camera.aspect < 1 ? 0.58 : 1); group.scale.setScalar(group.scale.x + (s - group.scale.x) * 0.12);
    renderer.render(scene, camera);
  };
  loop();
  return { state, destroy: () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); renderer.dispose(); textures.forEach((x) => x.dispose()); } };
}
