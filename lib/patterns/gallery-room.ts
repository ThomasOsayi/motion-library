/* Pattern: hero-gallery-room (see PATTERNS.md). Needs three.
   A small white gallery room built from boxes in three.js. A film (a canvas slideshow of
// photos with slow push-ins and blue-graded cuts) plays on a screen cut into the back partition and is
// projected dimly on the side walls and ceiling; a glossy floor mirrors it all; a bench sits in front.
// Camera: glides in from the upper left after the loader, breathes, dollies with the pointer, and on
// scroll sinks while tilting up so the room lifts away.
//   const room = await makeRoom(canvas, { images, grade: "#1638ff", onShot: (i) => {}, scroll: "dolly" });
//   room.start(); room.setScroll(p); room.pointer(x, y); room.kill();
*/
import * as THREE from "three";

export type RoomOpts = {
  images: string[];
  onProgress?: (p: number) => void;
  still?: boolean;
  /** colour multiplied over every third shot for a graded cut; null turns the grade off */
  grade?: string | null;
  /** seconds each still holds before the next cut */
  shot?: number;
  /** called with the index of the image now on screen whenever the film cuts */
  onShot?: (i: number) => void;
  /** what setScroll does. "lift" (default): the camera sinks and tilts up so the room lifts away.
      "dolly": the camera walks in. 0 = rest, `roomAt` = the room's opening fills the frame, 1 = the screen fills it. */
  scroll?: "lift" | "dolly";
  roomAt?: number;
};
export type Room = Awaited<ReturnType<typeof makeRoom>>;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const damp = (a: number, b: number, l: number, dt: number) => a + (b - a) * (1 - Math.exp(-l * dt * 60));

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((res) => { const i = new Image(); i.decoding = "async"; i.onload = () => res(i); i.onerror = () => res(i); i.src = src; });
}

/** The film: a 2D canvas slideshow, reused as the screen texture and in the full-screen viewer. */
function makeFilm(imgs: HTMLImageElement[], grade: string | null, SHOT: number, onShot?: (i: number) => void) {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 576;
  const g = c.getContext("2d")!;
  const FADE = 0.7;
  let lastShot = -1;
  const drawShot = (im: HTMLImageElement, t: number, alpha: number, blue: boolean) => {
    if (!im.naturalWidth) return;
    const z = 1.14 - 0.1 * Math.min(1, t / (SHOT + FADE));
    const s = Math.max(c.width / im.naturalWidth, c.height / im.naturalHeight) * z;
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    g.globalAlpha = alpha;
    g.drawImage(im, (c.width - w) / 2, (c.height - h) * 0.32, w, h);
    if (blue && grade) {
      g.globalCompositeOperation = "multiply"; g.fillStyle = grade; g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "screen"; g.fillStyle = "rgba(10,30,200,.35)"; g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "source-over";
    }
    g.globalAlpha = 1;
  };
  const draw = (time: number) => {
    const n = imgs.length, k = Math.floor(time / SHOT), t = time - k * SHOT;
    g.fillStyle = "#05070a"; g.fillRect(0, 0, c.width, c.height);
    const cur = k % n, prev = (k - 1 + n) % n;
    if (cur !== lastShot) { lastShot = cur; onShot?.(cur); }
    if (t < FADE && k > 0) drawShot(imgs[prev], t + SHOT, 1, (k - 1) % 3 === 1);
    drawShot(imgs[cur], t, k > 0 ? Math.min(1, t / FADE) : 1, k % 3 === 1);
    // soft vignette
    const v = g.createRadialGradient(c.width / 2, c.height / 2, c.height * 0.3, c.width / 2, c.height / 2, c.width * 0.62);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.45)");
    g.fillStyle = v; g.fillRect(0, 0, c.width, c.height);
  };
  return { canvas: c, draw };
}

export async function makeRoom(canvas: HTMLCanvasElement, o: RoomOpts) {
  let loaded = 0;
  const imgs = await Promise.all(o.images.map((s) => loadImg(s).then((i) => { loaded++; o.onProgress?.((loaded / o.images.length) * 90); return i; })));
  const film = makeFilm(imgs, o.grade === undefined ? "#1638ff" : o.grade, o.shot ?? 4.2, o.onShot);
  film.draw(0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x000000, 19, 40);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  const tex = new THREE.CanvasTexture(film.canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;

  /* ---------- geometry ---------- */
  const W = 10, H = 3.4, FLOOR = 0, FRONT = 1.2, PART = 0, BACK = -1.2;
  const SW = 5.0, SH = 2.8, SY = FLOOR + 0.06 + SH / 2; // screen
  const room = new THREE.Group();
  const white = new THREE.MeshLambertMaterial({ color: 0xe9e9e9 });
  const whiteDim = new THREE.MeshLambertMaterial({ color: 0xcfcfcf });
  const proj = new THREE.MeshBasicMaterial({ map: tex, color: 0x8a8a8a, fog: true });
  const projDim = new THREE.MeshBasicMaterial({ map: tex, color: 0x4a4a4a });
  const screenMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) => {
    const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); me.position.set(x, y, z); room.add(me); return me;
  };
  const plane = (w: number, h: number, m: THREE.Material, x: number, y: number, z: number, ry = 0, rx = 0) => {
    const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, z); me.rotation.set(rx, ry, 0); room.add(me); return me;
  };
  // partition with a screen-sized hole (four boxes), inset from the side walls
  const PW = W - 0.9, top = FLOOR + H - 0.12;
  const sideW = (PW - SW) / 2;
  box(sideW, top - FLOOR, 0.12, white, -(SW / 2 + sideW / 2), (top + FLOOR) / 2, PART);
  box(sideW, top - FLOOR, 0.12, white, SW / 2 + sideW / 2, (top + FLOOR) / 2, PART);
  box(SW, top - (SY + SH / 2), 0.12, white, 0, (top + SY + SH / 2) / 2, PART);
  box(SW, SY - SH / 2 - FLOOR, 0.12, white, 0, (SY - SH / 2 + FLOOR) / 2, PART);
  plane(SW, SH, screenMat, 0, SY, PART - 0.02);
  // behind the partition: the film again, dim, as a back wall
  plane(W, H, projDim, 0, FLOOR + H / 2, BACK);
  // side walls: film panels between white returns
  [-1, 1].forEach((s) => {
    plane(FRONT - PART, H, proj, s * W / 2, FLOOR + H / 2, (FRONT + PART) / 2, -s * Math.PI / 2);
    box(0.45, H, 0.1, projDim, s * (W / 2 - 0.225), FLOOR + H / 2, PART - 0.02); // gap between wall and partition
    box(0.05, H, BACK - PART, whiteDim, s * W / 2, FLOOR + H / 2, (BACK + PART) / 2);
  });
  // ceiling: white with a film strip; stage floor: pale grey
  plane(W, FRONT - BACK, new THREE.MeshLambertMaterial({ color: 0xdedede, side: THREE.DoubleSide }), 0, FLOOR + H, (FRONT + BACK) / 2, 0, Math.PI / 2);
  plane(SW + 0.2, FRONT - PART - 0.6, projDim, 0, FLOOR + H - 0.005, (FRONT + PART) / 2 + 0.2, 0, Math.PI / 2);
  plane(W, FRONT - BACK, new THREE.MeshLambertMaterial({ color: 0x8a8a8a, transparent: true, opacity: 0.55 }), 0, FLOOR + 0.002, (FRONT + BACK) / 2, 0, -Math.PI / 2);
  // stage front face and the black surround
  // front rim: thin cold lines along the opening
  const rimG = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-W / 2, FLOOR, FRONT), new THREE.Vector3(-W / 2, FLOOR + H, FRONT),
    new THREE.Vector3(-W / 2, FLOOR + H, FRONT), new THREE.Vector3(W / 2, FLOOR + H, FRONT),
    new THREE.Vector3(W / 2, FLOOR + H, FRONT), new THREE.Vector3(W / 2, FLOOR, FRONT),
    new THREE.Vector3(-W / 2, FLOOR, FRONT), new THREE.Vector3(W / 2, FLOOR, FRONT),
  ]);
  room.add(new THREE.LineSegments(rimG, new THREE.LineBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.55 })));
  // bench in front of the stage
  const black = new THREE.MeshLambertMaterial({ color: 0x0b0b0b });
  const bench = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.45), black); seat.position.y = 0.24; bench.add(seat);
  [-1.5, 1.5].forEach((x) => [-0.14, 0.14].forEach((z) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.04), black); l.position.set(x, 0.12, z); bench.add(l); }));
  bench.position.set(0, 0, 7.5);
  room.add(bench);
  scene.add(room);

  // mirrored copy under a dark glossy floor
  const mirror = room.clone(true);
  mirror.scale.y = -1;
  mirror.traverse((m) => { if ((m as THREE.Mesh).isMesh) ((m as THREE.Mesh).material as THREE.Material).side = THREE.DoubleSide; });
  scene.add(mirror);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: 0x050505, transparent: true, opacity: 0.74 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.001, 8);
  floor.renderOrder = 1;
  scene.add(floor);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 1.6));
  const key = new THREE.PointLight(0xdfe8ff, 18, 14, 1.6); key.position.set(0, FLOOR + 2.2, FRONT + 1.5); scene.add(key);
  const glow = new THREE.PointLight(0x9fb4ff, 6, 6, 2); glow.position.set(0, SY, PART + 0.8); scene.add(glow);

  /* ---------- camera ---------- */
  const look = new THREE.Vector3(0, SY - 0.15, 0);
  const rest = new THREE.Vector3(0, 1.1, 17);
  const base = new THREE.Vector3();
  let introT = -1, introDur = 2, scrollP = 0, scrollOn = true, pX = 0, pY = 0, oX = 0, oY = 0, breath = 0, time = 0;
  const startPos = new THREE.Vector3();
  // dolly stops: the opening fills the frame, then the screen does
  const roomPos = new THREE.Vector3(), roomLook = new THREE.Vector3(0, FLOOR + H / 2, PART);
  const scrPos = new THREE.Vector3(), scrLook = new THREE.Vector3(0, SY, PART);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const fit = () => {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, w < 768 ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    cam.aspect = w / h;
    // keep the screen plus a margin across narrow viewports
    const half = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const needW = cam.aspect < 1 ? 3.1 : 6.2;
    rest.z = Math.max(17, needW / (half * cam.aspect));
    rest.y = cam.aspect < 1 ? 1.5 : 1.1;
    roomPos.set(0, FLOOR + H / 2, FRONT + Math.min(H / (2 * half), W / (2 * half * cam.aspect)) * 0.985);
    scrPos.set(0, SY, PART + Math.min(SH / (2 * half), SW / (2 * half * cam.aspect)) * 0.96);
    cam.updateProjectionMatrix();
  };
  fit();
  base.copy(rest);
  cam.position.copy(base); cam.lookAt(look);

  const clock = new THREE.Clock(false);
  let raf = 0, visible = true, running = false;
  const v3 = new THREE.Vector3();
  const frame = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    film.draw(time); tex.needsUpdate = true;
    if (introT >= 0) {
      introT += dt;
      const k = easeOutCubic(Math.min(1, introT / introDur));
      base.lerpVectors(startPos, rest, k);
      if (k >= 1) introT = -1;
    } else {
      breath += dt * 60;
      base.set(rest.x + Math.sin(breath * 0.01) * 0.04, rest.y + Math.cos(breath * 0.01) * 0.04, rest.z);
      oX = damp(oX, pX, 0.06, dt); oY = damp(oY, pY, 0.06, dt);
      base.x += oX * 0.35; base.y += oY * 0.12; base.z -= oX * 0.6;
    }
    const sp = scrollOn ? scrollP : 0;
    if (o.scroll === "dolly") {
      const a = o.roomAt ?? 0.7;
      if (sp <= a) { const k = smooth(sp / a); cam.position.lerpVectors(base, roomPos, k); v3.lerpVectors(look, roomLook, k); }
      else { const k = smooth((sp - a) / (1 - a)); cam.position.lerpVectors(roomPos, scrPos, k); v3.lerpVectors(roomLook, scrLook, k); }
    } else {
      cam.position.set(base.x, base.y - sp * 2.4, base.z);
      v3.set(look.x, look.y + sp * 3.2, look.z);
    }
    cam.lookAt(v3);
    renderer.render(scene, cam);
  };
  const loop = () => { frame(); raf = running && visible ? requestAnimationFrame(loop) : 0; };
  const kick = () => { if (!raf && running && visible) { clock.getDelta(); raf = requestAnimationFrame(loop); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { fit(); if (!running) frame(); });
  ro.observe(canvas);
  o.onProgress?.(100);
  renderer.render(scene, cam);

  return {
    film: film.canvas,
    /** start the loop; intro glides in from the upper left (fast = 1s) */
    start(fast = false, intro = true) {
      if (intro && !o.still) { startPos.set(rest.x - 5, rest.y + 5, rest.z); introDur = fast ? 1 : 2; introT = 0; base.copy(startPos); }
      running = !o.still; clock.start(); if (o.still) frame(); else kick();
    },
    setScroll(p: number) { scrollP = Math.max(0, Math.min(1, p)); if (!running) frame(); },
    enableScroll(v: boolean) { scrollOn = v; },
    pointer(x: number, y: number) { pX = x; pY = y; },
    /** screen centre in canvas css px */
    screenPoint() {
      v3.set(0, SY, PART).project(cam);
      return { x: (v3.x * 0.5 + 0.5) * canvas.clientWidth, y: (-v3.y * 0.5 + 0.5) * canvas.clientHeight };
    },
    kill() {
      running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      scene.traverse((m) => { const me = m as THREE.Mesh; if (me.isMesh || (m as THREE.LineSegments).isLineSegments) { me.geometry?.dispose(); const mt = me.material as THREE.Material | THREE.Material[]; (Array.isArray(mt) ? mt : [mt]).forEach((x) => x.dispose()); } });
      tex.dispose(); renderer.dispose();
    },
  };
}
