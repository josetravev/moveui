"use client";

import { useEffect, useRef } from "react";
import "./speed-field.css";

/**
 * Speed field: the manifesto's impact image, drawn live. A black-and-white street of light streaks
 * rushing out of a bright vanishing point, film grain over everything, and
 * an original chrome runner sprinting down it with the ball at their feet, both smeared by motion blur.
 * Original artwork, drawn procedurally: no photos, no borrowed imagery.
 * Canvas 2D, DPR capped at 2, pauses off screen and in background tabs. Reduced motion: one still frame.
 */
export function SpeedField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, last = 0, visible = true, spin = 0, time = 0;

    // Streaks: each one leaves the vanishing point at its own angle and speeds up as it comes close.
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    type Streak = { a: number; r: number; v: number; w: number; tone: number };
    const make = (r = rnd(0.02, 1)): Streak => {
      // Most streaks run along the road and the walls (near horizontal), a few go up and down.
      const side = Math.random() < 0.5 ? 0 : Math.PI;
      const a = Math.random() < 0.8 ? side + rnd(-0.55, 0.55) : rnd(0, Math.PI * 2);
      return { a, r, v: rnd(0.35, 1), w: rnd(0.6, 2.4), tone: rnd(0.55, 1) };
    };
    const streaks: Streak[] = Array.from({ length: 260 }, () => make());

    // Grain: one noise tile, stamped at a random offset every frame.
    const grain = document.createElement("canvas");
    grain.width = grain.height = 256;
    const g = grain.getContext("2d")!;
    const img = g.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);

    // The ball, drawn once per frame into its own canvas, then stamped along its trail.
    const ballCanvas = document.createElement("canvas");
    const b = ballCanvas.getContext("2d")!;
    const drawBall = (R: number) => {
      const S = Math.ceil(R * 2 + 4);
      if (ballCanvas.width !== S) { ballCanvas.width = ballCanvas.height = S; }
      const c = S / 2;
      b.clearRect(0, 0, S, S);
      b.save();
      b.beginPath(); b.arc(c, c, R, 0, Math.PI * 2); b.clip();
      // Chrome: cold bands of light wrapped round the sphere (Y2K chrome, a hint of blue in the darks).
      const chrome = b.createConicGradient(3.4, c - R * 0.1, c - R * 0.2);
      [[0, "#f4f6f8"], [0.12, "#7d8590"], [0.22, "#e9ecef"], [0.36, "#3d434b"], [0.5, "#cfd4d9"], [0.62, "#8a929c"], [0.78, "#f7f8f9"], [0.9, "#5a616a"], [1, "#f4f6f8"]]
        .forEach(([o, col]) => chrome.addColorStop(o as number, col as string));
      b.fillStyle = chrome; b.fillRect(0, 0, S, S);
      // Seams: a pentagon and five curved seams that turn with the spin.
      b.translate(c, c); b.rotate(spin);
      b.strokeStyle = "rgba(25,28,34,0.7)"; b.lineWidth = R * 0.045; b.lineCap = "round";
      const k = R / 50;
      b.beginPath();
      [[0, -16], [14, -6], [9, 11], [-9, 11], [-14, -6]].forEach(([x, y], i) => (i ? b.lineTo(x * k, y * k) : b.moveTo(x * k, y * k)));
      b.closePath(); b.fillStyle = "rgba(25,28,34,0.5)"; b.fill(); b.stroke();
      [[0, -16, 0, -28, -4, -38, -10, -48], [14, -6, 26, -10, 38, -8, 49, -2], [9, 11, 16, 22, 20, 34, 20, 47], [-9, 11, -17, 20, -26, 28, -40, 34], [-14, -6, -24, -14, -34, -20, -47, -20]]
        .forEach(([x0, y0, x1, y1, x2, y2, x3, y3]) => { b.beginPath(); b.moveTo(x0 * k, y0 * k); b.bezierCurveTo(x1 * k, y1 * k, x2 * k, y2 * k, x3 * k, y3 * k); b.stroke(); });
      b.setTransform(1, 0, 0, 1, 0, 0);
      // Rim shadow, then the lamp: a fixed hot spot and a soft second reflection.
      const rim = b.createRadialGradient(c, c, R * 0.55, c, c, R);
      rim.addColorStop(0, "rgba(0,0,0,0)"); rim.addColorStop(1, "rgba(0,0,0,0.55)");
      b.fillStyle = rim; b.fillRect(0, 0, S, S);
      const hot = b.createRadialGradient(c - R * 0.34, c - R * 0.4, 0, c - R * 0.34, c - R * 0.4, R * 0.5);
      hot.addColorStop(0, "rgba(255,255,255,0.95)"); hot.addColorStop(1, "rgba(255,255,255,0)");
      b.fillStyle = hot; b.fillRect(0, 0, S, S);
      const bounce = b.createRadialGradient(c + R * 0.35, c + R * 0.45, 0, c + R * 0.35, c + R * 0.45, R * 0.45);
      bounce.addColorStop(0, "rgba(200,215,235,0.35)"); bounce.addColorStop(1, "rgba(200,215,235,0)");
      b.fillStyle = bounce; b.fillRect(0, 0, S, S);
      b.restore();
    };

    // The runner: an original figure, drawn procedurally (capsule limbs on a sprint cycle), in chrome.
    // Drawn into its own canvas, then smeared behind itself for the motion blur.
    const runner = document.createElement("canvas");
    const rc = runner.getContext("2d")!;
    const trail = document.createElement("canvas");
    const tc = trail.getContext("2d")!;
    const BANDS: [number, string][] = [[0, "#eef1f4"], [0.14, "#6f7781"], [0.3, "#f8f9fa"], [0.44, "#2c3138"], [0.58, "#cdd2d8"], [0.72, "#7e8691"], [0.86, "#f3f5f7"], [1, "#4a5058"]];
    const BANDS_DARK: [number, string][] = BANDS.map(([o, c]) => [o, c.replace(/#(..)(..)(..)/, (_, r, g2, b2) => "#" + [r, g2, b2].map((h) => Math.round(parseInt(h, 16) * 0.3).toString(16).padStart(2, "0")).join(""))]);
    const BANDS_MID: [number, string][] = BANDS.map(([o, c], i) => [o, i % 2 ? BANDS_DARK[i][1] : c.replace(/#(..)(..)(..)/, (_, r, g2, b2) => "#" + [r, g2, b2].map((h) => Math.round(parseInt(h, 16) * 0.62).toString(16).padStart(2, "0")).join(""))]);
    const drawRunner = (u: number, p: number) => {
      const cw = Math.ceil(u * 1.15), ch = Math.ceil(u * 1.08);
      if (runner.width !== cw || runner.height !== ch) { runner.width = cw; runner.height = ch; }
      rc.clearRect(0, 0, cw, ch);
      rc.lineCap = rc.lineJoin = "round";
      const grad = (bands: [number, string][]) => {
        const gr = rc.createLinearGradient(cw * 0.15, 0, cw * 0.85, ch * 0.55);
        bands.forEach(([o, c]) => gr.addColorStop(o, c));
        return gr;
      };
      const near = grad(BANDS_MID), far = grad(BANDS_DARK);
      type P = { x: number; y: number };
      // Angles from straight down, positive = forward (to the right).
      const at = (o: P, a: number, L: number): P => ({ x: o.x + Math.sin(a) * L * u, y: o.y + Math.cos(a) * L * u });
      const seg = (pts: P[], w: number, style: CanvasGradient) => {
        rc.strokeStyle = style; rc.lineWidth = w * u;
        rc.beginPath(); pts.forEach((q, i) => (i ? rc.lineTo(q.x, q.y) : rc.moveTo(q.x, q.y))); rc.stroke();
      };
      const bob = Math.abs(Math.cos(p)) * 0.022 * u;
      const hip: P = { x: cw * 0.46, y: 0.47 * u + bob };
      const lean = 0.36;
      const neck: P = { x: hip.x + Math.sin(lean) * 0.3 * u, y: hip.y - Math.cos(lean) * 0.3 * u };
      const shoulder: P = { x: neck.x - 0.012 * u, y: neck.y + 0.035 * u };
      const leg = (q: number, style: CanvasGradient) => {
        const th = 0.95 * Math.sin(q) + 0.08;
        const flex = 0.12 + 1.9 * Math.max(0, Math.cos(q)) ** 0.7; // knee folds on the swing through
        const knee = at(hip, th, 0.245), ankle = at(knee, th - flex, 0.25), toe = at(ankle, th - flex + 1.65, 0.075);
        seg([hip, knee], 0.072, style); seg([knee, ankle], 0.05, style); seg([ankle, toe], 0.038, style);
      };
      const arm = (q: number, style: CanvasGradient) => {
        const up = -1.15 * Math.sin(q) + 0.15;
        const elbow = at(shoulder, up, 0.16), hand = at(elbow, up + 1.75, 0.14);
        seg([shoulder, elbow], 0.045, style); seg([elbow, hand], 0.036, style);
      };
      arm(p + Math.PI, far); leg(p + Math.PI, far);
      seg([hip, neck], 0.1, near); // torso
      seg([{ x: hip.x + 0.01 * u, y: hip.y - 0.06 * u }, { x: neck.x - 0.005 * u, y: neck.y + 0.06 * u }], 0.125, near); // chest
      rc.fillStyle = near; rc.beginPath(); rc.arc(neck.x + 0.035 * u, neck.y - 0.075 * u, 0.054 * u, 0, Math.PI * 2); rc.fill(); // head
      leg(p, near); arm(p, near);
      // A cold rim light along the front edge, the Y2K chrome catch.
      rc.globalCompositeOperation = "source-atop";
      const rim = rc.createLinearGradient(cw * 0.3, 0, cw * 0.8, 0);
      rim.addColorStop(0, "rgba(200,215,240,0)"); rim.addColorStop(0.55, "rgba(200,215,240,0.12)"); rim.addColorStop(1, "rgba(230,238,250,0.85)");
      rc.fillStyle = rim; rc.fillRect(0, 0, cw, ch);
      rc.globalCompositeOperation = "source-over";
    };
    let stride = 0.9; // a good still pose for reduced motion

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      if (reduce || !raf) frame(0);
    };

    const frame = (dt: number) => {
      time += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const vx = W * 0.64, vy = H * 0.44, reach = Math.hypot(W, H) * 0.75;

      // The street: dark, a bright gap of sky where the road ends, a vignette.
      ctx.fillStyle = "#0b0c0e"; ctx.fillRect(0, 0, W, H);
      const sky = ctx.createRadialGradient(vx, vy, 0, vx, vy, reach * 0.55);
      sky.addColorStop(0, "rgba(235,238,242,0.9)"); sky.addColorStop(0.08, "rgba(170,176,184,0.45)"); sky.addColorStop(0.45, "rgba(40,43,48,0.25)"); sky.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      const road = ctx.createLinearGradient(0, vy - H * 0.08, 0, H);
      road.addColorStop(0, "rgba(120,124,130,0)"); road.addColorStop(0.25, "rgba(120,124,130,0.14)"); road.addColorStop(1, "rgba(200,204,210,0.22)");
      ctx.fillStyle = road; ctx.fillRect(0, vy - H * 0.08, W, H);

      // Streaks: drawn with "lighter" so crossings glow, each longer and wider the closer it gets.
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const s of streaks) {
        s.r += dt * s.v * (0.12 + s.r * 0.9);
        if (s.r > 1.15) Object.assign(s, make(rnd(0.01, 0.05)));
        const r0 = s.r * reach, r1 = Math.max(0, s.r - 0.08 - s.r * 0.35) * reach;
        const ca = Math.cos(s.a), sa = Math.sin(s.a) * 0.62; // squashed: a corridor, wider than tall
        ctx.strokeStyle = `rgba(255,255,255,${(0.05 + s.r * 0.32) * s.tone})`;
        ctx.lineWidth = s.w * (0.4 + s.r * 2.6);
        ctx.beginPath(); ctx.moveTo(vx + ca * r1, vy + sa * r1); ctx.lineTo(vx + ca * r0, vy + sa * r0); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";

      // The runner: big, left of the vanishing point, sprinting to the right down the corridor.
      const u = Math.min(H * 0.8, W * 0.72);
      const gy = H * 0.965;
      const rx = W * 0.34 + Math.sin(time * 0.7) * W * 0.008;
      stride += dt * Math.PI * 2 * 1.35;
      drawRunner(u, stride);
      const rw = runner.width, rh = runner.height;
      const ry = gy - 0.985 * u, rleft = rx - rw * 0.46;
      // Flattened shadow on the road under both runner and ball.
      const shadow = (x: number, r: number, a: number) => {
        const T = gy * 4;
        const sh = ctx.createRadialGradient(x, gy * 4, 0, x, gy * 4, r);
        sh.addColorStop(0, `rgba(0,0,0,${a})`); sh.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save(); ctx.scale(1, 0.25); ctx.fillStyle = sh; ctx.fillRect(x - r, T - r, r * 2, r * 2); ctx.restore();
      };
      shadow(rx + u * 0.05, u * 0.42, 0.6);
      // Motion blur: stamps of the runner behind itself, merged, then blurred once.
      const tl = Math.round(u * 0.85);
      if (trail.width !== rw + tl || trail.height !== rh) { trail.width = rw + tl; trail.height = rh; }
      tc.clearRect(0, 0, trail.width, trail.height);
      for (let i = 14; i >= 1; i--) {
        tc.globalAlpha = 0.26 * (1 - i / 15) ** 1.3;
        tc.drawImage(runner, tl - (i * tl) / 14, i * 0.25);
      }
      tc.globalAlpha = 1;
      ctx.filter = `blur(${Math.max(4, u * 0.018)}px)`;
      ctx.drawImage(trail, rleft - tl, ry);
      ctx.filter = `blur(${Math.max(1.5, u * 0.006)}px)`; // the runner is a blur too, just less of one
      ctx.drawImage(runner, rleft, ry);
      ctx.filter = "none";

      // The ball: at the runner's feet, a touch ahead, one bounce per step.
      const R = u * 0.05;
      const bx = rx + u * 0.42;
      const by = gy - R - Math.abs(Math.sin(stride)) * u * 0.05;
      spin += dt * 9;
      drawBall(R);
      const S = ballCanvas.width;
      shadow(bx, R * 1.3, 0.55);
      ctx.filter = "blur(2px)";
      for (let i = 14; i >= 1; i--) {
        ctx.globalAlpha = 0.12 * (1 - i / 15) ** 1.4;
        ctx.drawImage(ballCanvas, bx - S / 2 - i * R * 0.35, by - S / 2, S, S);
      }
      ctx.globalAlpha = 1;
      ctx.filter = "blur(0.8px)"; // the ball itself is moving too fast to be perfectly sharp
      ctx.drawImage(ballCanvas, bx - S / 2, by - S / 2, S, S);
      ctx.filter = "none";

      // Vignette, then grain over everything.
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.35, W * 0.5, H * 0.5, Math.hypot(W, H) * 0.62);
      vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.11; ctx.globalCompositeOperation = "overlay";
      const ox = -Math.random() * 256, oy = -Math.random() * 256;
      for (let x = ox; x < W; x += 256) for (let y = oy; y < H; y += 256) ctx.drawImage(grain, x, y);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    };

    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 1 / 30);
      last = t;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (!reduce && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };

    // A still first frame with the streaks already spread out.
    for (let i = 0; i < 40; i++) streaks.forEach((s) => { s.r += 0.016 * s.v * (0.12 + s.r * 0.9); if (s.r > 1.15) Object.assign(s, make(rnd(0.01, 0.05))); });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(canvas);
    document.addEventListener("visibilitychange", run);
    resize();
    run();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
