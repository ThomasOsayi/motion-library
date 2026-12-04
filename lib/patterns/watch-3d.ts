/* Pattern: watch-3d (see PATTERNS.md). Needs three.
   A wristwatch generated from primitives, no model files: lathe-turned case, bezel (plain or set with
   instanced stones), crown, lugs, a canvas-drawn dial (sunburst, indices, minute track, wordmark,
   optional moon-phase or small seconds), real-time hands and a thin reflective crystal, plus an
   optional curved strap. Facing +Z, centred at the origin, about 2 units wide with the default radius.

   const w = makeWatch({ dial: "#f1ebe0", metal: "gold", indices: "bars", brand: "ORRERY" });
   scene.add(w.group);
   tick: w.update(new Date())    // sets hands, smooth seconds
   w.dispose()

   Keep it light: one canvas texture per watch (512px by default), shared geometries are small. */

import * as THREE from "three";

export type WatchMetal = "gold" | "rose" | "steel" | "black" | string;
export type WatchOpts = {
  radius?: number;            // case radius (default 1)
  metal?: WatchMetal;         // case colour preset or a hex colour
  dial?: string;              // dial base colour
  dialEdge?: string;          // sunburst edge colour (default: darker dial)
  ink?: string;               // indices / text colour
  hands?: string;             // hour + minute hand colour
  seconds?: string;           // seconds hand colour
  indices?: "bars" | "dots" | "numerals" | "mixed";
  brand?: string;             // wordmark under 12
  sub?: string;               // small line above 6 (e.g. "AUTOMATIC")
  complication?: "none" | "moon" | "smallSeconds";
  gems?: boolean;             // stone-set bezel
  gemColor?: string;
  strap?: string | false;     // strap colour or false for no strap
  texSize?: number;           // dial texture size (default 512)
  timeOffset?: number;        // minutes added to the real time (shows different times on several watches)
};

const METALS: Record<string, { color: string; rough: number }> = {
  gold: { color: "#d8b06a", rough: 0.24 },
  rose: { color: "#d99c82", rough: 0.26 },
  steel: { color: "#c9ccd1", rough: 0.2 },
  black: { color: "#26231f", rough: 0.35 },
};

function shade(hex: string, k: number) {
  const c = new THREE.Color(hex);
  if (k < 0) c.multiplyScalar(1 + k); else c.lerp(new THREE.Color("#fff"), k);
  return "#" + c.getHexString();
}

function drawDial(o: Required<Pick<WatchOpts, "dial" | "ink" | "indices" | "brand" | "sub" | "complication" | "texSize">> & { dialEdge: string }) {
  const S = o.texSize, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const R = S / 2;
  g.translate(R, R);
  // sunburst base
  const rad = g.createRadialGradient(0, 0, 0, 0, 0, R);
  rad.addColorStop(0, shade(o.dial, 0.08)); rad.addColorStop(0.7, o.dial); rad.addColorStop(1, o.dialEdge);
  g.fillStyle = rad; g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.fill();
  g.globalAlpha = 0.05;
  for (let i = 0; i < 180; i++) {
    g.rotate((Math.PI * 2) / 180);
    g.fillStyle = i % 2 ? "#fff" : "#000";
    g.beginPath(); g.moveTo(0, 0); g.lineTo(R, -R * 0.012); g.lineTo(R, R * 0.012); g.fill();
  }
  g.globalAlpha = 1;
  g.fillStyle = o.ink; g.strokeStyle = o.ink;
  // minute track
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    g.save(); g.rotate(a);
    g.globalAlpha = i % 5 ? 0.55 : 0.9;
    g.fillRect(-S * 0.002, -R * 0.96, S * 0.004, R * (i % 5 ? 0.04 : 0.06));
    g.restore();
  }
  g.globalAlpha = 1;
  // hour indices
  const nums = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    if (o.complication !== "none" && i === 6) continue;
    const useNum = o.indices === "numerals" || (o.indices === "mixed" && i % 3 === 0);
    if (useNum) {
      g.save();
      g.font = `300 ${S * 0.085}px Georgia, "Times New Roman", serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(nums[i], Math.sin(a) * R * 0.72, -Math.cos(a) * R * 0.72);
      g.restore();
    } else if (o.indices === "dots") {
      g.beginPath(); g.arc(Math.sin(a) * R * 0.8, -Math.cos(a) * R * 0.8, S * (i % 3 ? 0.012 : 0.018), 0, Math.PI * 2); g.fill();
    } else {
      g.save(); g.rotate(a);
      const w = S * (i % 3 ? 0.012 : 0.02);
      g.fillRect(-w / 2, -R * 0.86, w, R * (i % 3 ? 0.11 : 0.15));
      g.restore();
    }
  }
  // wordmark
  g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `500 ${S * 0.046}px Georgia, serif`;
  if ("letterSpacing" in g) (g as unknown as { letterSpacing: string }).letterSpacing = `${S * 0.012}px`;
  g.fillText(o.brand, 0, -R * 0.38);
  g.font = `400 ${S * 0.022}px Georgia, serif`;
  if (o.sub) g.fillText(o.sub, 0, R * 0.24);
  // complications
  if (o.complication === "moon") {
    const cy = R * 0.5, r = R * 0.17;
    g.save();
    g.beginPath(); g.arc(0, cy, r, Math.PI, 0); g.closePath(); g.clip();
    g.fillStyle = "#14203a"; g.fillRect(-r, cy - r, r * 2, r * 2);
    g.fillStyle = "#e8d7a8"; g.beginPath(); g.arc(-r * 0.25, cy - r * 0.15, r * 0.42, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#e8d7a8";
    for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((Math.random() - 0.5) * r * 1.8, cy - Math.random() * r * 0.9, S * 0.003, 0, Math.PI * 2); g.fill(); }
    g.restore();
    g.strokeStyle = o.ink; g.lineWidth = S * 0.004;
    g.beginPath(); g.arc(0, cy, r, Math.PI, 0); g.closePath(); g.stroke();
  } else if (o.complication === "smallSeconds") {
    const cy = R * 0.5, r = R * 0.16;
    g.strokeStyle = o.ink; g.lineWidth = S * 0.003;
    g.beginPath(); g.arc(0, cy, r, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillRect(Math.sin(a) * r * 0.82 - 1, cy - Math.cos(a) * r * 0.82 - 1, 2, 2); }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function handShape(len: number, w: number, tail: number) {
  const s = new THREE.Shape();
  s.moveTo(-w * 0.5, -tail);
  s.lineTo(w * 0.5, -tail);
  s.lineTo(w * 0.42, len * 0.82);
  s.lineTo(0, len);
  s.lineTo(-w * 0.42, len * 0.82);
  s.closePath();
  return s;
}

export function makeWatch(opts: WatchOpts = {}) {
  const o = {
    radius: 1, metal: "gold", dial: "#f2ece1", ink: "#2a2520", hands: "#2b2a2a", seconds: "#a3743b",
    indices: "bars" as const, brand: "ORRERY", sub: "", complication: "none" as const, gems: false,
    gemColor: "#ffffff", strap: "#3a2a1e" as string | false, texSize: 512, timeOffset: 0, ...opts,
  };
  const r = o.radius;
  const m = METALS[o.metal] ?? { color: o.metal, rough: 0.25 };
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const metal = keep(new THREE.MeshStandardMaterial({ color: m.color, metalness: 1, roughness: m.rough, envMapIntensity: 1.1 }));
  const metalSoft = keep(new THREE.MeshStandardMaterial({ color: shade(m.color, -0.12), metalness: 1, roughness: m.rough + 0.18 }));

  // case: lathe profile (outer wall + caseback + inner rim), rotated to face +Z
  const prof: THREE.Vector2[] = [];
  const pts: [number, number][] = [[0, -0.2], [0.82, -0.2], [0.98, -0.16], [1.04, -0.06], [1.05, 0.06], [1.02, 0.14], [0.97, 0.18], [0.92, 0.19], [0.9, 0.12], [0, 0.12]];
  pts.forEach(([x, y]) => prof.push(new THREE.Vector2(x * r, y * r)));
  const caseGeo = keep(new THREE.LatheGeometry(prof, 96));
  const caseMesh = new THREE.Mesh(caseGeo, metal);
  caseMesh.rotation.x = Math.PI / 2;
  group.add(caseMesh);

  // bezel ring
  const bezel = new THREE.Mesh(keep(new THREE.TorusGeometry(r * 0.935, r * 0.045, 16, 96)), metal);
  bezel.position.z = r * 0.19;
  group.add(bezel);
  if (o.gems) {
    const n = 48;
    const gemGeo = keep(new THREE.OctahedronGeometry(r * 0.034, 0));
    const gemMat = keep(new THREE.MeshStandardMaterial({ color: o.gemColor, metalness: 0.2, roughness: 0.05, envMapIntensity: 2.4 }));
    const gems = new THREE.InstancedMesh(gemGeo, gemMat, n);
    const d = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      d.position.set(Math.cos(a) * r * 0.935, Math.sin(a) * r * 0.935, r * 0.235);
      d.rotation.set(0, 0, a);
      d.scale.set(1, 1, 0.6);
      d.updateMatrix(); gems.setMatrixAt(i, d.matrix);
    }
    group.add(gems);
  }

  // dial
  const tex = keep(drawDial({ dial: o.dial, dialEdge: o.dialEdge ?? shade(o.dial, -0.22), ink: o.ink, indices: o.indices, brand: o.brand, sub: o.sub, complication: o.complication, texSize: o.texSize }));
  const dialMat = keep(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.15 }));
  const dial = new THREE.Mesh(keep(new THREE.CircleGeometry(r * 0.9, 96)), dialMat);
  dial.position.z = r * 0.121;
  group.add(dial);

  // hands
  const handMat = keep(new THREE.MeshStandardMaterial({ color: o.hands, metalness: 0.8, roughness: 0.3 }));
  const secMat = keep(new THREE.MeshStandardMaterial({ color: o.seconds, metalness: 0.6, roughness: 0.35 }));
  const ext = { depth: r * 0.012, bevelEnabled: false };
  const mkHand = (len: number, w: number, tail: number, mat: THREE.Material, z: number) => {
    const h = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(handShape(len * r, w * r, tail * r), ext)), mat);
    const piv = new THREE.Group(); piv.add(h); piv.position.z = z * r; group.add(piv); return piv;
  };
  const hourH = mkHand(0.5, 0.07, 0.08, handMat, 0.135);
  const minH = mkHand(0.78, 0.05, 0.1, handMat, 0.15);
  let secH: THREE.Group;
  if (o.complication === "smallSeconds") {
    secH = mkHand(0.13, 0.012, 0.02, secMat, 0.13);
    secH.position.y = -r * 0.9 * 0.5;
  } else secH = mkHand(0.84, 0.014, 0.2, secMat, 0.165);
  const cap = new THREE.Mesh(keep(new THREE.CylinderGeometry(r * 0.035, r * 0.035, r * 0.02, 24)), handMat);
  cap.rotation.x = Math.PI / 2; cap.position.z = r * 0.178;
  group.add(cap);

  // crystal: a thin dome that only shows reflections
  const glassMat = keep(new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0, roughness: 0.02, transparent: true, opacity: 0.12, envMapIntensity: 1.6, depthWrite: false }));
  const crystal = new THREE.Mesh(keep(new THREE.SphereGeometry(r * 2.4, 48, 8, 0, Math.PI * 2, 0, Math.asin(0.92 / 2.4))), glassMat);
  crystal.rotation.x = Math.PI / 2;
  crystal.position.z = r * 0.19 - r * 2.4 * Math.cos(Math.asin(0.92 / 2.4)) + r * 0.0;
  crystal.renderOrder = 2;
  group.add(crystal);

  // crown at 3 o'clock
  const crown = new THREE.Mesh(keep(new THREE.CylinderGeometry(r * 0.1, r * 0.1, r * 0.14, 24)), metalSoft);
  crown.rotation.z = Math.PI / 2; crown.position.set(r * 1.1, 0, 0);
  group.add(crown);
  const stem = new THREE.Mesh(keep(new THREE.CylinderGeometry(r * 0.05, r * 0.05, r * 0.08, 12)), metal);
  stem.rotation.z = Math.PI / 2; stem.position.set(r * 1.02, 0, 0);
  group.add(stem);

  // lugs
  const lugGeo = keep(new THREE.BoxGeometry(r * 0.13, r * 0.42, r * 0.16));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const l = new THREE.Mesh(lugGeo, metal);
    l.position.set(sx * r * 0.55, sy * r * 1.04, -r * 0.03);
    l.rotation.x = -sy * 0.18;
    group.add(l);
  }

  // strap: a long box bent onto a cylinder below the case (wrist), so both ends curve away
  if (o.strap) {
    const strapMat = keep(new THREE.MeshStandardMaterial({ color: o.strap, roughness: 0.75, metalness: 0 }));
    const L = r * 3.4, W = r * 0.98, T = r * 0.07, R0 = r * 1.6;
    for (const sy of [-1, 1]) {
      const geo = keep(new THREE.BoxGeometry(W, L, T, 1, 40, 1));
      const p = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) + L / 2; // 0..L away from the case
        const z = p.getZ(i);
        const a = y / R0;
        const rr = R0 - z;
        p.setXYZ(i, p.getX(i), sy * (r * 1.18 + Math.sin(a) * rr), -r * 0.08 - (R0 - Math.cos(a) * rr) + 0);
      }
      geo.computeVertexNormals();
      group.add(new THREE.Mesh(geo, strapMat));
    }
  }

  const update = (d: Date = new Date()) => {
    const t = new Date(d.getTime() + o.timeOffset * 60000);
    const s = t.getSeconds() + t.getMilliseconds() / 1000;
    const mi = t.getMinutes() + s / 60;
    const h = (t.getHours() % 12) + mi / 60;
    hourH.rotation.z = -(h / 12) * Math.PI * 2;
    minH.rotation.z = -(mi / 60) * Math.PI * 2;
    secH.rotation.z = -(s / 60) * Math.PI * 2;
  };
  update();

  return {
    group,
    update,
    metal,
    dispose: () => disposables.forEach((x) => x.dispose()),
  };
}
export type Watch = ReturnType<typeof makeWatch>;
