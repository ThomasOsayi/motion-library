// Molten ingot: a rounded bar with glowing cracks that heat up as `heat` rises, plus rising embers.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const NOISE = /* glsl */ `
vec3 hash3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.0+2.0*fract(sin(p)*43758.5453123);}
float noise(vec3 p){vec3 i=floor(p);vec3 f=fract(p);vec3 u=f*f*(3.0-2.0*f);
return mix(mix(mix(dot(hash3(i+vec3(0,0,0)),f-vec3(0,0,0)),dot(hash3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),
mix(dot(hash3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(hash3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
mix(mix(dot(hash3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(hash3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),
mix(dot(hash3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(hash3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
float fbm(vec3 p){float a=0.5,s=0.0;for(int i=0;i<5;i++){s+=a*noise(p);p*=2.03;a*=0.5;}return s;}
`;

export function forge(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.6, 9);
  camera.lookAt(0, 0, 0);

  const uni = { uTime: { value: 0 }, uHeat: { value: 0.15 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uni,
    vertexShader: /* glsl */ `
      varying vec3 vP; varying vec3 vN; varying vec3 vW;
      void main(){ vP = position; vN = normalize(normalMatrix*normal); vec4 w = modelViewMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*w; }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uHeat; varying vec3 vP; varying vec3 vN; varying vec3 vW;
      ${NOISE}
      void main(){
        vec3 p = vP*1.4 + vec3(0.0, 0.0, uTime*0.04);
        float n = fbm(p*1.6);
        float cr = 1.0 - smoothstep(0.0, 0.06 + uHeat*0.05, abs(fbm(p*2.2 + 3.1)));     // crack lines
        float cr2 = 1.0 - smoothstep(0.0, 0.03 + uHeat*0.04, abs(fbm(p*4.1 - 7.0)));
        float pulse = 0.85 + 0.15*sin(uTime*2.0 + n*8.0);
        vec3 metal = mix(vec3(0.10,0.07,0.06), vec3(0.32,0.18,0.12), n*0.5+0.5);
        vec3 L = normalize(vec3(0.4,0.8,0.6)); float diff = max(dot(normalize(vN), L), 0.0);
        vec3 V = normalize(-vW); float rim = pow(1.0 - max(dot(normalize(vN), V), 0.0), 2.5);
        vec3 col = metal*(0.35 + 0.8*diff);
        vec3 lava = mix(vec3(1.0,0.32,0.05), vec3(1.0,0.78,0.35), uHeat);
        float glow = (cr*0.9 + cr2*0.5) * (0.35 + uHeat*1.2) * pulse;
        col += lava*glow;
        col += lava*rim*(0.25 + uHeat*0.9);
        col = mix(col, lava*(0.6+n*0.3), smoothstep(0.75, 1.0, uHeat)*0.45);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const geo = new RoundedBoxGeometry(3.4, 0.95, 1.25, 6, 0.18);
  // taper the top face a little, like a cast bar
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y > 0) { pos.setX(i, pos.getX(i) * 0.88); pos.setZ(i, pos.getZ(i) * 0.82); } }
  geo.computeVertexNormals();
  const bar = new THREE.Mesh(geo, mat);
  bar.rotation.set(0.32, -0.5, 0.05);
  scene.add(bar);

  // embers
  const N = 380; const ep = new Float32Array(N * 3); const sp = new Float32Array(N);
  for (let i = 0; i < N; i++) { ep[i * 3] = (Math.random() - 0.5) * 7; ep[i * 3 + 1] = (Math.random() - 0.5) * 6; ep[i * 3 + 2] = (Math.random() - 0.5) * 3; sp[i] = 0.2 + Math.random() * 0.8; }
  const eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(ep, 3)); eg.setAttribute("aS", new THREE.BufferAttribute(sp, 1));
  const em = new THREE.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `uniform float uTime; uniform float uHeat; attribute float aS; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime*aS*0.5 + 3.0, 6.0) - 3.0; p.x += sin(uTime*aS + position.z*3.0)*0.15;
      vA = (0.25 + uHeat)*(1.0 - abs(p.y)/3.0)*aS; vec4 mv = modelViewMatrix*vec4(p,1.0); gl_PointSize = (2.0 + aS*3.0)*(9.0/-mv.z); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: /* glsl */ `varying float vA; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d)*vA; gl_FragColor = vec4(1.0,0.55,0.2,a); }`,
  });
  scene.add(new THREE.Points(eg, em));

  const state = { heat: 0.15, spin: 0, lift: 0 };
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); const a = w / h; bar.scale.setScalar(a < 1 ? Math.max(0.42, a * 0.78) : Math.min(1, 0.7 + (a - 1) * 0.4)); };
  resize(); addEventListener("resize", resize);
  let raf = 0; const clock = new THREE.Clock(); let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    const t = clock.getElapsedTime();
    uni.uTime.value = t; uni.uHeat.value += (state.heat - uni.uHeat.value) * 0.08;
    bar.rotation.y = -0.5 + state.spin * Math.PI * 1.1 + Math.sin(t * 0.4) * 0.08;
    bar.rotation.x = 0.32 + Math.sin(t * 0.3) * 0.05 - state.spin * 0.2;
    bar.position.y = Math.sin(t * 0.8) * 0.06 + state.lift;
    renderer.render(scene, camera);
  };
  loop();
  return { state, destroy: () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); renderer.dispose(); geo.dispose(); mat.dispose(); eg.dispose(); em.dispose(); } };
}
