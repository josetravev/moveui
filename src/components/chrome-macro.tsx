"use client";

import { useEffect, useRef } from "react";
import "./chrome-macro.css";

/**
 * Chrome macro: the manifesto's impact image. A chrome football fills the frame, close enough to see
 * a whole night stadium in it: floodlight banks, the stands, the striped pitch. Its pentagon panels
 * are slightly flat, so the reflection breaks at every seam, like real chrome. It turns slowly;
 * the pointer swings the floodlights across it. Out-of-focus floodlights behind, grain over all.
 * Original artwork: one WebGL fragment shader, no photos. DPR capped at 2, pauses off screen and in
 * background tabs. Reduced motion: one still frame. No WebGL: a plain dark gradient (CSS).
 */
const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform vec3 uBall; // centre x, y (px, y up) and radius (px)

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
float adiff(float a, float b) { float d = a - b; return atan(sin(d), cos(d)); }

// The stadium, as seen from the ball: a direction in, a (high dynamic range) colour out.
vec3 env(vec3 r) {
  float az = atan(r.x, r.z) + uPtr.x * 0.9 + uTime * 0.03;
  float el = r.y + uPtr.y * 0.08;
  vec3 col;
  if (el > 0.0) {
    // night sky, a little lighter at the horizon where the lights hit the haze
    col = mix(vec3(0.08, 0.09, 0.11), vec3(0.5, 0.52, 0.56), exp(-el * 4.0));
    col += exp(-pow(el - 0.95, 2.0) / 0.02) * 0.6; // a soft overhead glow: the long highlight on top of the ball
    // the stands: a dark band with a speckled crowd, a bright roof edge
    if (el < 0.13) {
      float crowd = hash(floor(vec2(az * 140.0, el * 160.0)));
      col = vec3(0.16, 0.17, 0.19) + crowd * 0.14;
      col += smoothstep(0.014, 0.0, abs(el - 0.125)) * 1.4;
    }
    // four floodlight towers: a pole, a bank of lamps, a glow
    for (int i = 0; i < 6; i++) {
      float a = -2.6 + float(i) * 1.05;
      float dx = adiff(az, a), dy = el - 0.42;
      if (abs(dx) < 0.006 && el < 0.4) col *= 0.35;
      vec2 g = vec2(dx, dy);
      float bank = step(abs(dx), 0.1) * step(abs(dy), 0.045);
      vec2 cell = fract(g * vec2(45.0, 45.0)) - 0.5;
      col += bank * smoothstep(0.42, 0.12, length(cell)) * 9.0;
      col += bank * 0.8;
      col += exp(-dot(g, g) / 0.006) * 2.4 + exp(-dot(g, g) / 0.08) * 0.45;
    }
  } else {
    // the pitch: mown stripes, a touchline, fading into the dark toward the horizon
    vec2 gp = r.xz / max(-r.y, 0.02);
    float stripe = mod(floor(gp.y * 0.35 + uTime * 0.0), 2.0);
    col = mix(vec3(0.2, 0.21, 0.22), vec3(0.29, 0.3, 0.31), stripe);
    col += smoothstep(0.08, 0.0, abs(gp.x - 4.0)) * 1.1;
    col += smoothstep(0.08, 0.0, abs(length(gp - vec2(-3.0, 6.0)) - 3.0)) * 0.9;
    col = mix(vec3(0.5, 0.52, 0.55), col, exp(-length(gp) * 0.06));
  }
  return col;
}

// Panels: the 12 directions of an icosahedron. Nearest one = the panel; where two are equally near = a seam.
void panel(vec3 n, vec3 v, inout float d1, inout float d2, inout vec3 c1) {
  vec3 u = normalize(v);
  float d = dot(n, u);
  if (d > d1) { d2 = d1; d1 = d; c1 = u; } else if (d > d2) { d2 = d; }
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec2 uv = fc / uRes;
  vec2 p = (fc - uBall.xy) / uBall.z;
  float d = length(p);

  // Background: dark, with out-of-focus floodlights drifting in the top of the frame.
  vec3 col = mix(vec3(0.02, 0.022, 0.027), vec3(0.06, 0.065, 0.075), uv.y);
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = vec2(fract(0.08 + fi * 0.37 + uTime * 0.004 * (1.0 + fi * 0.3)), 0.62 + 0.3 * fract(fi * 0.61)) * uRes;
    float rad = uRes.y * (0.05 + 0.05 * fract(fi * 0.53));
    float l = length(fc - c);
    col += (smoothstep(rad, rad * 0.86, l) * 0.07 + exp(-l * l / (rad * rad * 5.0)) * 0.05) * vec3(0.85, 0.9, 1.0);
  }
  // a cold halo of light behind the ball
  col += exp(-pow(max(d - 1.0, 0.0) * 2.2, 2.0)) * 0.07 * vec3(0.8, 0.88, 1.0);

  if (d < 1.0) {
    vec3 n = vec3(p, sqrt(1.0 - d * d));
    float spin = uTime * 0.22;
    vec3 no = rotX(0.4) * rotY(spin) * n; // into the ball's own space
    float d1 = -2.0, d2 = -2.0; vec3 c1 = vec3(0.0);
    const float P = 1.618034;
    panel(no, vec3(0.0, 1.0, P), d1, d2, c1);  panel(no, vec3(0.0, -1.0, P), d1, d2, c1);
    panel(no, vec3(0.0, 1.0, -P), d1, d2, c1); panel(no, vec3(0.0, -1.0, -P), d1, d2, c1);
    panel(no, vec3(1.0, P, 0.0), d1, d2, c1);  panel(no, vec3(-1.0, P, 0.0), d1, d2, c1);
    panel(no, vec3(1.0, -P, 0.0), d1, d2, c1); panel(no, vec3(-1.0, -P, 0.0), d1, d2, c1);
    panel(no, vec3(P, 0.0, 1.0), d1, d2, c1);  panel(no, vec3(-P, 0.0, 1.0), d1, d2, c1);
    panel(no, vec3(P, 0.0, -1.0), d1, d2, c1); panel(no, vec3(-P, 0.0, -1.0), d1, d2, c1);
    // flatten each panel a little: the reflection jumps at the seams
    vec3 nf = normalize(mix(no, c1, 0.2));
    vec3 nw = rotY(-spin) * rotX(-0.4) * nf; // back to the world
    vec3 r = reflect(vec3(0.0, 0.0, -1.0), nw);
    vec3 c = env(r);
    c *= vec3(0.9, 0.94, 1.0) * (0.78 + 0.3 * pow(1.0 - n.z, 3.0)); // cold chrome, stronger at grazing angles
    // seams: a dark groove with a thin lit lip on one side
    float gap = (d1 - d2) * uBall.z / 1.0;
    float groove = 1.0 - smoothstep(0.0, 5.0, gap);
    c *= 1.0 - 0.9 * groove;
    c += smoothstep(5.0, 7.0, gap) * (1.0 - smoothstep(7.0, 10.0, gap)) * 0.06;
    // the far edge of the sphere falls into shadow
    c *= mix(1.0, 0.45, smoothstep(0.82, 1.0, d) * smoothstep(0.2, -0.6, p.y));
    float edge = clamp((1.0 - d) * uBall.z, 0.0, 1.0);
    col = mix(col, c, edge);
  }

  col = 1.0 - exp(-col * 1.9);                                 // tone map the floodlights
  col *= 1.0 - 0.55 * pow(length(uv - 0.5) * 1.25, 2.4);       // vignette
  col += (hash(fc + fract(uTime * 7.3) * 91.0) - 0.5) * 0.045; // grain
  gl_FragColor = vec4(col, 1.0);
}`;

export function ChromeMacro({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return;
    const canvas = document.createElement("canvas");
    wrap.append(canvas);
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) { canvas.remove(); return; }

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uPtr = u("uPtr"), uBall = u("uBall");

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, last = performance.now(), time = 6;
    const ptr = { x: 0, y: 0 }, target = { x: 0, y: 0 };

    const draw = () => {
      const W = canvas.width, H = canvas.height;
      // Macro: the ball is big and low, its bottom just off the frame.
      const wide = W / H > 1.2;
      const R = wide ? H * 0.5 : Math.min(W * 0.6, H * 0.46);
      gl.uniform3f(uBall, W * (wide ? 0.6 : 0.55), H * 0.42, R);
      gl.uniform2f(uRes, W, H);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uPtr, ptr.x, ptr.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(wrap.clientWidth * dpr);
      canvas.height = Math.round(wrap.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const loop = (t: number) => {
      time += Math.min((t - last) / 1000, 1 / 20);
      last = t;
      ptr.x += (target.x - ptr.x) * 0.05;
      ptr.y += (target.y - ptr.y) * 0.05;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (!reduce && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => { target.x = target.y = 0; };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(wrap);
    document.addEventListener("visibilitychange", run);
    wrap.addEventListener("pointermove", onMove, { passive: true });
    wrap.addEventListener("pointerleave", onLeave);
    resize();
    run();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", run);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className={["ml-macro", className].filter(Boolean).join(" ")} />;
}
