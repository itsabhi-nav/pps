"use client";
import { useEffect, useRef } from "react";

// Real-time procedural fire (WebGL fragment shader). No video, no images — pure maths.
const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FS = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;vec2 p=vec2(uv.x*max(asp,2.6),uv.y);
  float tt=t*.30;
  vec2 q=vec2(p.x*2.1,p.y*1.5-tt*1.7);
  float w=fbm(q+vec2(0.,fbm(q*1.35+tt)));
  float mx=exp(-pow((uv.x-m.x)*1.9,2.));
  float height=.50+.30*mx;
  float body=(1.-uv.y/height)+(w-.5)*1.3;
  body=clamp(body,0.,1.);
  body=pow(body,1.25)*k;
  vec3 c=mix(vec3(.13,.012,0.),vec3(.95,.30,.04),smoothstep(0.,.5,body));
  c=mix(c,vec3(1.,.76,.30),smoothstep(.5,1.,body));
  vec2 g=vec2(p.x*34.,p.y*20.-t*2.4);
  vec2 gi=floor(g);float s=h(gi);vec2 gf=fract(g)-.5;
  float ember=step(.982,s)*smoothstep(.24,0.,length(gf))*(1.-uv.y)*k;
  c+=vec3(1.,.55,.15)*ember;
  float a=clamp(body*1.1+ember,0.,1.);
  gl_FragColor=vec4(c*a,a);
}`;

export default function FireCanvas({ className = "", intensity = 1 }: { className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = { r: gl.getUniformLocation(pr, "r"), t: gl.getUniformLocation(pr, "t"), m: gl.getUniformLocation(pr, "m"), k: gl.getUniformLocation(pr, "k") };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.55;
    let mx = 0.7, tmx = 0.7, raf = 0, visible = true;
    const resize = () => { const b = cv.getBoundingClientRect(); cv.width = Math.max(2, b.width * scale); cv.height = Math.max(2, b.height * scale); gl.viewport(0, 0, cv.width, cv.height); };
    resize();
    const onMove = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); tmx = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)); };
    const t0 = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const narrow = cv.clientWidth < 700;
      // Phones have no pointer, so the tallest flames wander slowly from side to side on their own: the fire
      // keeps breathing, sometimes leaning left, sometimes right, never frozen on one side.
      if (narrow) tmx = 0.5 + 0.3 * Math.sin(now * 0.00055) + 0.12 * Math.sin(now * 0.0016 + 1);
      mx += (tmx - mx) * (narrow ? 0.03 : 0.04);
      gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, reduce ? 3 : (now - t0) / 1000); gl.uniform2f(U.m, mx, 0); gl.uniform1f(U.k, narrow ? intensity * 0.84 * (0.94 + 0.06 * Math.sin(now * 0.004)) : intensity);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (reduce) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(draw);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);
    window.addEventListener("resize", resize); window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); };
  }, [intensity]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
