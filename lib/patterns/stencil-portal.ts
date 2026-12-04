/* Pattern: stencil-portal (see PATTERNS.md). Needs three.
   A shaped window (any SVG path: a head, a logo, a keyhole) cut into the screen with the stencil
   buffer. Flat illustration layers sit at real depths behind it, so moving the camera with the
   pointer gives true parallax through the opening, and the window itself can tilt, grow or swallow
   the screen. One draw per layer, no render targets. The renderer (or render target) needs
   `stencil: true` / `stencilBuffer: true`.

   const portal = makePortal(svgPathToShape(d, 1 / 100), { border: 0.03, borderColor: 0x171717 });
   scene.add(portal.group);           // the mask + border, tilt/scale this group
   portal.add(layerMesh);             // any mesh: it is drawn only inside the window
   portal.setOpen(1.4);               // scale of the window (0 = shut) */
import * as THREE from "three";

/* parse an SVG path made of M / L / C / Z commands (absolute) into a THREE.Shape */
export function svgPathToShape(d: string, scale = 1, cx = 0, cy = 0) {
  const shape = new THREE.Shape();
  const tok = d.match(/[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
  let i = 0, cmd = "";
  const n = () => parseFloat(tok[i++]);
  const P = () => { const x = (n() - cx) * scale, y = -(n() - cy) * scale; return [x, y] as const; };
  while (i < tok.length) {
    if (/[MLCZ]/i.test(tok[i])) cmd = tok[i++].toUpperCase();
    if (cmd === "M") { const [x, y] = P(); shape.moveTo(x, y); cmd = "L"; }
    else if (cmd === "L") { const [x, y] = P(); shape.lineTo(x, y); }
    else if (cmd === "C") { const [a, b] = P(), [c, d2] = P(), [e, f] = P(); shape.bezierCurveTo(a, b, c, d2, e, f); }
    else if (cmd === "Z") { shape.closePath(); if (i < tok.length && !/[MLCZ]/i.test(tok[i])) i++; }
    else i++;
  }
  return shape;
}

export type PortalOpts = { border?: number; borderColor?: THREE.ColorRepresentation; curveSegments?: number; ref?: number };

export function makePortal(shape: THREE.Shape, o: PortalOpts = {}) {
  const ref = o.ref ?? 1;
  const geo = new THREE.ShapeGeometry(shape, o.curveSegments ?? 48);
  const group = new THREE.Group();
  const maskMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false });
  Object.assign(maskMat, { stencilWrite: true, stencilRef: ref, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
  const mask = new THREE.Mesh(geo, maskMat);
  mask.renderOrder = -10;
  const rim = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: o.borderColor ?? 0x171717, depthWrite: false, depthTest: false }));
  rim.renderOrder = -11;
  const border = o.border ?? 0.03;
  rim.scale.setScalar(1 + border);
  group.add(rim, mask);
  const layers: THREE.Mesh[] = [];
  function add(mesh: THREE.Mesh, order = layers.length) {
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) Object.assign(m, { stencilWrite: true, stencilRef: ref, stencilFunc: THREE.EqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp, depthTest: false, depthWrite: false });
    mesh.renderOrder = order;
    layers.push(mesh);
    return mesh;
  }
  return {
    group, mask, rim, layers, add,
    setOpen(s: number) { group.scale.setScalar(Math.max(0.0001, s)); },
    setBorder(b: number) { rim.scale.setScalar(1 + b); },
    dispose() { geo.dispose(); maskMat.dispose(); (rim.material as THREE.Material).dispose(); },
  };
}
export type Portal = ReturnType<typeof makePortal>;
