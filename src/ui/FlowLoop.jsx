import { useEffect, useRef } from "react";
import { calm, gsap } from "../lib/motion";
import { HOUSE } from "./House";

// A thick glass infinity sign with light and work flowing through it, drawn on
// a canvas. `drive` is a plain object the scroll scene changes:
// grow 0 to 1 pours the stream out of the middle, spin turns it (radians).
const N = 120, P = 300;
const BLUE = [62, 143, 255], ICE = [214, 232, 255], ORANGE = [255, 122, 60];
const ICONS = [
  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  HOUSE,
  "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM22 7.5l-8.9 5.6a2 2 0 0 1-2.2 0L2 7.5",
  "M4 12.5l5.2 5.2L20 6.5",
];
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const tint = (u) => (u < 0.5 ? mix(BLUE, ICE, u * 2) : mix(ICE, ORANGE, u * 2 - 1)); // u: 0 left, 1 right
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// Evenly spaced points along the sign, starting in the middle.
const PATH = (() => {
  const at = (t) => { const k = 1 + Math.sin(t) ** 2; return [Math.cos(t) / k, (1.18 * Math.sin(t) * Math.cos(t)) / k, 0.13 * Math.sin(t)]; };
  const raw = Array.from({ length: 1201 }, (_, i) => at(Math.PI / 2 + (i / 1200) * Math.PI * 2)), len = [0];
  for (let i = 1; i < raw.length; i++) len.push(len[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const out = []; let j = 0;
  for (let i = 0; i <= N; i++) { const L = (i / N) * len[1200]; while (j < 1199 && len[j + 1] < L) j++; out.push(raw[j]); }
  return out;
})();
const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const BITS = Array.from({ length: P }, (_, i) => ({ s: (i + rnd(i, 1)) / P, off: rnd(i, 2) * 1.7 - 0.85, v: 0.75 + rnd(i, 3) * 0.55, r: 0.5 + rnd(i, 4) * 0.9 }));

export default function FlowLoop({ drive }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d"), still = calm(), icons = ICONS.map((d) => new Path2D(d));
    let W = 0, H = 0, dpr = 1, on = false, ready = 0, hidden = null;
    // One soft dot per colour step, drawn once and reused.
    const dots = Array.from({ length: 13 }, (_, i) => {
      const c = document.createElement("canvas"); c.width = 128; c.height = 32;
      const g = c.getContext("2d"), col = mix(tint(i / 12), [255, 255, 255], 0.45), f = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      f.addColorStop(0, "#fff"); f.addColorStop(0.3, rgb(col, 0.95)); f.addColorStop(1, rgb(tint(i / 12), 0)); g.fillStyle = f;
      // The head sits on the right, with a tail fading out to the left.
      g.save(); g.translate(48, 0); g.scale(3, 1); g.translate(-16, 0); g.globalAlpha = 0.55; g.fillRect(0, 0, 32, 32); g.restore();
      g.clearRect(80, 0, 48, 32); g.translate(64, 0); g.fillRect(0, 0, 32, 32);
      g.translate(32, 0); g.fillRect(0, 0, 32, 32); // a plain round glow for the leading tip
      return c;
    });
    const haze = document.createElement("canvas"), hz = haze.getContext("2d");
    const size = () => { dpr = Math.min(window.devicePixelRatio || 1, 1.25); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; haze.width = Math.ceil(W / 7); haze.height = Math.ceil(H / 7); };

    const draw = (time) => {
      // Before it is needed the sign is drawn once per frame, a bit more each time,
      // but kept invisible. That gets the graphics card ready without a hitch.
      const idle = drive.grow <= 0.002, grow = idle ? 1 : drive.grow, { spin } = drive, step = idle ? ++ready / 6 : 9;
      if (idle && ready > 30) return;
      if (hidden !== idle) { hidden = idle; cv.style.opacity = idle ? 0.004 : 1; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, W / 2 * dpr, H / 2 * dpr);
      const A = W * 0.34, T = W * 0.054, sway = still ? 0 : Math.sin(time * 0.6) * 0.16;
      const cy = Math.cos(spin + sway), sy = Math.sin(spin + sway), tx = 0.2, cx = Math.cos(tx), sx = Math.sin(tx);
      const pts = PATH.map(([x, y, z]) => { const X = x * cy + z * sy, Z = -x * sy + z * cy, Y = y * cx - Z * sx * 0.5, d = 1 / (1 - Z * 0.3); return [X * A * d, Y * A * d, d, x]; });
      const end = Math.max(2, Math.floor(grow * N));
      const paint = ctx.createLinearGradient(-A * cy || -1, 0, A * cy || 1, 0), pale = ctx.createLinearGradient(-A * cy || -1, 0, A * cy || 1, 0), deep = ctx.createLinearGradient(-A * cy || -1, 0, A * cy || 1, 0);
      for (let i = 0; i <= 6; i++) { const c = tint(i / 6); paint.addColorStop(i / 6, rgb(c)); pale.addColorStop(i / 6, rgb(mix(c, [255, 255, 255], 0.55))); deep.addColorStop(i / 6, rgb(mix(c, [5, 9, 20], 0.72))); }
      const line = (a, b, style, w, alpha, up = 0) => { ctx.beginPath(); for (let i = a; i <= b; i++) ctx[i === a ? "moveTo" : "lineTo"](pts[i][0], pts[i][1] - up); ctx.strokeStyle = style; ctx.lineWidth = w; ctx.globalAlpha = alpha; ctx.stroke(); };
      ctx.lineCap = "butt"; ctx.lineJoin = "round";
      // Glow: drawn tiny, then stretched, which blurs it smoothly for almost no cost.
      const z = haze.width / W;
      hz.setTransform(1, 0, 0, 1, 0, 0); hz.clearRect(0, 0, haze.width, haze.height); hz.setTransform(z, 0, 0, z, haze.width / 2, haze.height / 2);
      hz.lineCap = hz.lineJoin = "round"; hz.strokeStyle = paint; hz.globalCompositeOperation = "lighter";
      hz.beginPath(); for (let i = 0; i <= end; i++) hz[i ? "lineTo" : "moveTo"](pts[i][0], pts[i][1]);
      for (let k = 0; k < 12; k++) { hz.lineWidth = T * (0.9 + k * 0.36); hz.globalAlpha = 0.075 * (1 - k / 13); hz.stroke(); }
      ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1; ctx.imageSmoothingQuality = "high"; if (step > 1) ctx.drawImage(haze, -W / 2, -H / 2, W, H);
      // The far half first, so the sign crosses over itself. The near half overlaps
      // it by one step, which hides the join.
      const q = N / 4, far = cy >= 0 ? [[q, 3 * q]] : [[0, q], [3 * q, N]], near = cy >= 0 ? [[0, q], [3 * q, N]] : [[q, 3 * q]];
      const place = (s, off) => { const f = s * N, i = Math.min(N - 1, Math.floor(f)), u = f - i, a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [a[0] + dx * u - (dy / l) * off, a[1] + dy * u + (dx / l) * off, a[2], (a[3] + 1) / 2, dx / l, dy / l]; };
      for (const part of step > 2 ? [far, near] : []) {
        const runs = part.map(([a, b]) => (part === near ? [Math.max(0, a - 1), Math.min(b + 1, end, N)] : [a, Math.min(b, end)])).filter(([a, b]) => b > a);
        ctx.globalCompositeOperation = "source-over";
        runs.forEach(([a, b]) => line(a, b, paint, T, 1)); runs.forEach(([a, b]) => line(a, b, deep, T * 0.86, 1));
        ctx.globalCompositeOperation = "lighter";
        runs.forEach(([a, b]) => { line(a, b, paint, T * 0.5, 0.3); line(a, b, paint, T * 0.24, 0.35); line(a, b, pale, T * 0.07, 0.75, T * 0.31); });
        const here = (s) => s * N <= end && runs.some(([a, b]) => s * N >= a && s * N <= b);
        ctx.globalAlpha = 1;
        for (const p of step > 3 ? BITS : []) {
          const s = (p.s + time * 0.062 * p.v) % 1;
          if (!here(s)) continue;
          // Each spark is a small comet, turned to face the way it's going.
          const [x, y, d, u, dx, dy] = place(s, p.off * T * 0.36), r = T * 0.1 * p.r * d;
          ctx.setTransform(dpr * dx, dpr * dy, -dpr * dy, dpr * dx, (W / 2 + x) * dpr, (H / 2 + y) * dpr);
          ctx.drawImage(dots[Math.round(u * 12)], 0, 0, 96, 32, -r * 5, -r, r * 6, r * 2);
        }
        ctx.setTransform(dpr, 0, 0, dpr, (W / 2) * dpr, (H / 2) * dpr);
      }
      // The work itself: calls, texts, houses, money, email, done.
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      for (let i = 0; i < 12 && step > 3; i++) {
        const s = (i / 12 + time * 0.034) % 1;
        if (s * N > end) continue;
        const [x, y, d, u] = place(s, 0), r = T * 0.47 * d, c = tint(u < 0.5 ? u * 0.55 : 1 - (1 - u) * 0.55), k = (r * 1.12) / 24;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#fff"; ctx.fill();
        ctx.save(); ctx.translate(x - 12 * k, y - 12 * k); ctx.scale(k, k); ctx.strokeStyle = rgb(mix(c, [6, 14, 40], 0.42)); ctx.lineWidth = 2.7; ctx.stroke(icons[i % 6]); ctx.restore();
      }
      // A bright head leads the stream while it is still pouring out.
      if (end < N) { const [x, y] = pts[end], u = Math.round(((pts[end][3] + 1) / 2) * 12); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 1; for (const r of [T * 1.5, T * 0.8]) ctx.drawImage(dots[u], 96, 0, 32, 32, x - r, y - r, r * 2, r * 2); }
      ctx.globalAlpha = 1;
    };

    size();
    const ro = new ResizeObserver(() => { size(); if (still) draw(2); }); ro.observe(cv);
    if (still) { drive.grow = 1; drive.spin = 0; draw(2); return () => ro.disconnect(); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting === on) return; on = e.isIntersecting; gsap.ticker[on ? "add" : "remove"](draw); }, { rootMargin: "60% 0px" });
    io.observe(cv);
    return () => { ro.disconnect(); io.disconnect(); gsap.ticker.remove(draw); };
  }, [drive]);
  return <canvas ref={ref} className="loop" aria-hidden="true" />;
}
