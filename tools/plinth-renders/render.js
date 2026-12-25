import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// seeded noise for stone textures
function rng(seed){ let s=seed>>>0||1; return ()=>{ s^=s<<13; s^=s>>>17; s^=s<<5; return ((s>>>0)%100000)/100000; }; }
function stoneTex(kind, seed){
  const N=1024, c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'); const R=rng(seed);
  const base={ash:[128,125,121], basalt:[70,68,66], trav:[205,192,170]}[kind];
  g.fillStyle=`rgb(${base})`; g.fillRect(0,0,N,N);
  // soft blotches
  for(let i=0;i<900;i++){ const x=R()*N,y=R()*N,r=8+R()*60, d=(R()-.5)*(kind==='basalt'?14:18);
    const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,`rgba(${d>0?255:0},${d>0?255:0},${d>0?255:0},${Math.abs(d)/255*2.2})`); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(x-r,y-r,2*r,2*r); }
  // speckles / pits
  const sp = kind==='basalt'? 9000 : 6000;
  for(let i=0;i<sp;i++){ const x=R()*N,y=R()*N,r=R()*(kind==='basalt'?2.2:1.4); const l=R()<.5; g.fillStyle= l?`rgba(255,255,255,${.05+R()*.12})`:`rgba(0,0,0,${.06+R()*.16})`; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
  if(kind==='trav'){ for(let i=0;i<70;i++){ const y=R()*N, h=1+R()*5; g.fillStyle=`rgba(${R()<.5?'120,100,80':'250,240,225'},${.08+R()*.14})`; g.fillRect(0,y,N,h); for(let k=0;k<20;k++){ g.fillStyle='rgba(110,90,70,.18)'; g.fillRect(R()*N,y,4+R()*30,1+R()*2);} } }
  if(kind==='ash'){ for(let i=0;i<10;i++){ g.strokeStyle=`rgba(235,232,225,${.12+R()*.15})`; g.lineWidth=.6+R()*1.2; g.beginPath(); let x=R()*N,y=R()*N; g.moveTo(x,y); for(let k=0;k<12;k++){ x+= (R()-.5)*90; y+=(R()-.2)*60; g.lineTo(x,y);} g.stroke(); } }
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t;
}
function bumpTex(seed){ const N=512,c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'),R=rng(seed+7); g.fillStyle='#808080'; g.fillRect(0,0,N,N); for(let i=0;i<5000;i++){ g.fillStyle=`rgba(${R()<.5?0:255},${R()<.5?0:255},${R()<.5?0:255},${R()*.25})`; g.fillRect(R()*N,R()*N,1+R()*2,1+R()*2);} const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }

function taperBox(w,h,d,topScale,r){ const geo=new RoundedBoxGeometry(w,h,d,4,r); const p=geo.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i); const t=(y+h/2)/h; const s=1+(topScale-1)*t; p.setX(i,p.getX(i)*s); } geo.computeVertexNormals(); return geo; }
function geoOf(part){
  switch(part.t){
    case 'box': return part.taper? taperBox(part.s[0],part.s[1],part.s[2],part.taper,part.r??.02) : new RoundedBoxGeometry(part.s[0],part.s[1],part.s[2],5,part.r??.02);
    case 'cyl': { const g=new THREE.CylinderGeometry(part.r2??part.r,part.r,part.h,96,1); return g; }
    case 'dome': { const g=new THREE.SphereGeometry(part.r,96,48,0,Math.PI*2,0,Math.PI/2); g.scale(1,part.sy??1,1); return g; }
    case 'cap': return new THREE.CapsuleGeometry(part.r, part.h, 16, 64);
    case 'tor': return new THREE.TorusGeometry(part.r, part.tube, 32, 96);
  }
}
const params=new URLSearchParams(location.search);
window.renderPiece = async (piece, kind, view, W, H) => {
  const renderer=new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:true});
  renderer.setSize(W,H); renderer.setPixelRatio(1); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=0.92; renderer.outputColorSpace=THREE.SRGBColorSpace;
  document.body.innerHTML=''; document.body.appendChild(renderer.domElement);
  const scene=new THREE.Scene(); const bg=new THREE.Color(kind==='basalt' ? '#dcd6cf' : '#dfd9d3'); const bc=document.createElement('canvas'); bc.width=8; bc.height=256; const bgx=bc.getContext('2d'); const lg=bgx.createLinearGradient(0,0,0,256); const c1=bg.clone().offsetHSL(0,0,0.018), c2=bg.clone().offsetHSL(0,0,-0.012); lg.addColorStop(0,'#'+c1.getHexString()); lg.addColorStop(1,'#'+c2.getHexString()); bgx.fillStyle=lg; bgx.fillRect(0,0,8,256); const bt=new THREE.CanvasTexture(bc); bt.colorSpace=THREE.SRGBColorSpace; scene.background=bt;
  const pm=new THREE.PMREMGenerator(renderer); scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture; scene.environmentIntensity=0.55;
  const map=stoneTex(kind, piece.seed||3); map.repeat.set(1.4,1.4); const bump=bumpTex(piece.seed||3);
  const mat=new THREE.MeshStandardMaterial({shadowSide:THREE.DoubleSide, side:THREE.DoubleSide, map, roughness: kind==='basalt'?0.82:0.9, metalness:0, bumpMap:bump, bumpScale:0.22});
  const accent=piece.accent? new THREE.MeshStandardMaterial({color:piece.accent, roughness:.55, metalness: piece.accentMetal?0.9:0}) : null;
  const glow=new THREE.MeshStandardMaterial({color:'#fff1d6', emissive:'#ffdca0', emissiveIntensity:1.4});
  const grp=new THREE.Group();
  for(const part of piece.parts){ const m=new THREE.Mesh(geoOf(part), part.m==='glow'?glow: part.m==='acc'&&accent?accent:mat); m.position.set(...part.p); if(part.rot) m.rotation.set(...part.rot); m.castShadow=true; m.receiveShadow=true; grp.add(m); }
  scene.add(grp);
  const box=new THREE.Box3().setFromObject(grp); const size=box.getSize(new THREE.Vector3()), ctr=box.getCenter(new THREE.Vector3());
  grp.position.x-=ctr.x; grp.position.z-=ctr.z; grp.position.y-=box.min.y;
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(60,60), new THREE.ShadowMaterial({opacity: .16})); floor.rotation.x=-Math.PI/2; floor.receiveShadow=true; scene.add(floor);
  const key=new THREE.DirectionalLight('#fff7ee', 2.3); key.position.set(-4,7,6); key.castShadow=true; key.shadow.mapSize.set(2048,2048); key.shadow.radius=16; key.shadow.blurSamples=24; key.shadow.bias=-0.0004; key.shadow.normalBias=0.02;
  const sc=key.shadow.camera; sc.left=-3; sc.right=3; sc.top=3; sc.bottom=-3; sc.near=.5; sc.far=20; scene.add(key);
  const fill=new THREE.DirectionalLight('#eef1ff', .55); fill.position.set(4,3,3); scene.add(fill);
  scene.add(new THREE.HemisphereLight('#ffffff','#b7ab9e', .6));
  // contact shadow blob
  const cs=document.createElement('canvas'); cs.width=cs.height=256; const cg=cs.getContext('2d'); const gr=cg.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,'rgba(40,30,25,.42)'); gr.addColorStop(.6,'rgba(40,30,25,.12)'); gr.addColorStop(1,'rgba(40,30,25,0)'); cg.fillStyle=gr; cg.fillRect(0,0,256,256);
  const blob=new THREE.Mesh(new THREE.PlaneGeometry(size.x*1.35+.2,size.z*1.5+.2), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cs), transparent:true, depthWrite:false})); blob.rotation.x=-Math.PI/2; blob.position.y=.002; scene.add(blob);
  // camera framing: fit the piece in a central window (fx of width, fy of height)
  const cam=new THREE.PerspectiveCamera(24, W/H, .1, 100);
  const ang={front:[-0.62, 0.20], rear:[2.55,0.2], side:[Math.PI/2*0, 0.06], top:[-0.3, 1.25], hero:[-0.62,0.18]}[view];
  const [az, el]=ang;
  const target=new THREE.Vector3(0,size.y*0.5,0);
  const radius=Math.max(size.x,size.y,size.z);
  const fx = view==='grid'?0.42: (params.get('fx')? +params.get('fx') : 0.42), fy=0.48;
  const fitFrame = view==='front'||view==='hero' ? [0.47,0.50] : [0.66,0.66];
  let dist=6;
  const dir=new THREE.Vector3(Math.sin(az)*Math.cos(el), Math.sin(el), Math.cos(az)*Math.cos(el));
  const corners=[]; for(const x of [-size.x/2,size.x/2]) for(const y of [0,size.y]) for(const z of [-size.z/2,size.z/2]) corners.push(new THREE.Vector3(x,y,z));
  for(let it=0;it<40;it++){ cam.position.copy(target).addScaledVector(dir,dist); cam.lookAt(target); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    let mx=0,my=0; for(const c of corners){ const v=c.clone().project(cam); mx=Math.max(mx,Math.abs(v.x)); my=Math.max(my,Math.abs(v.y)); }
    const k=Math.max(mx/fitFrame[0], my/fitFrame[1]); dist*=k; if(Math.abs(k-1)<0.002) break; }
  renderer.render(scene,cam);
  return renderer.domElement.toDataURL('image/jpeg', 0.84);
};
window.ready=true;
