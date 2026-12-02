"use client";
import { useEffect, useRef } from "react";

/* Full-screen fixed WebGL backdrop: domain-warped noise mapped to a pink / lilac / peach / mint
   palette, with a soft swirl that follows the pointer. Written from scratch for this replica. */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform vec2 uM;
uniform float uMs;
uniform float uS;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), u.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 r = mat2(.8,-.6,.6,.8);
  for(int i=0;i<4;i++){ v += a*n(p); p = r*p*2.02 + 3.1; a *= .5; }
  return v;
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5*uRes) / max(uRes.x * .62, uRes.y);
  p.y -= uS;
  float t = uT * .075;

  // pointer: the whole field leans toward it, and a broad lens bulges and swirls around it
  vec2 d = p - uM;
  float fall = exp(-dot(d,d) * 2.6);
  p -= uM * .48;
  p -= d * fall * .8 * uMs;
  p += vec2(-d.y, d.x) * fall * 1.6 * uMs;

  vec2 q = vec2(fbm(p*1.0 + vec2(0., t)), fbm(p*1.0 + vec2(5.2, 1.3) - t*.7));
  vec2 r = vec2(fbm(p*1.1 + 2.6*q + vec2(1.7, 9.2) + t*1.2), fbm(p*1.1 + 2.6*q + vec2(8.3, 2.8) - t));
  float f = fbm(p*1.0 + 2.4*r);

  vec3 paper = vec3(.945, .525, .953);
  vec3 lav   = vec3(.79, .60, .95);
  vec3 peach = vec3(.95, .64, .80);
  vec3 lilac = vec3(.80, .72, .80);
  vec3 blue  = vec3(.72, .68, .96);
  vec3 mint  = vec3(.56, .91, .60);
  vec3 deep  = vec3(.88, .46, .90);

  vec3 c = paper;
  c = mix(c, lav,   smoothstep(.44, .74, r.x) * .9);
  c = mix(c, peach, smoothstep(.46, .72, q.y) * .6);
  c = mix(c, deep,  smoothstep(.58, .80, f) * .4);
  c = mix(c, lilac, smoothstep(.46, .76, r.y * f * 1.6) * .8);
  c = mix(c, blue,  smoothstep(.60, .88, q.x) * .45);
  c = mix(c, mint,  smoothstep(.64, .84, r.y * q.x * 1.9) * .8);
  c = mix(c, paper, smoothstep(.62, .3, f) * .35);
  c = mix(c, lav, fall * .32 * uMs);

  gl_FragColor = vec4(c, 1.);
}`;

export default function Iridescence() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      canvas.dataset.ready = "";
      return;
    }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uT = gl.getUniformLocation(prog, "uT");
    const uM = gl.getUniformLocation(prog, "uM");
    const uMs = gl.getUniformLocation(prog, "uMs");
    const uS = gl.getUniformLocation(prog, "uS");

    const SCALE = 0.5; // render at half resolution; the field is soft anyway
    const resize = () => {
      canvas.width = Math.max(2, Math.round(innerWidth * SCALE));
      canvas.height = Math.max(2, Math.round(innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    addEventListener("resize", resize);

    let mx = 0, my = 0, tx = 0, ty = 0, ms = 0, tms = 0.25, last = 0, px = 0, py = 0;
    const onMove = (e: PointerEvent) => {
      const m = Math.max(innerWidth * 0.62, innerHeight);
      tx = (e.clientX - innerWidth / 2) / m;
      ty = -(e.clientY - innerHeight / 2) / m;
      // stir harder the faster the pointer moves
      const sp = Math.hypot(e.clientX - px, e.clientY - py);
      px = e.clientX;
      py = e.clientY;
      tms = Math.min(1, 0.45 + sp / 40);
      last = performance.now();
    };
    addEventListener("pointermove", onMove, { passive: true });

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    let first = true;
    const frame = (now: number) => {
      if (now - last > 700) tms = 0.25;
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      ms += (tms - ms) * (tms > ms ? 0.08 : 0.02);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 20 : (now - t0) / 1000 + 20);
      gl.uniform2f(uM, mx, my);
      gl.uniform1f(uMs, ms);
      gl.uniform1f(uS, (scrollY / Math.max(1, innerHeight)) * 0.12);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (first) {
        first = false;
        // let the hero build start first, like the reference
        setTimeout(() => (canvas.dataset.ready = ""), 450);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="irid" aria-hidden="true" />;
}
