import { useEffect, useRef } from "react";

/*
 * Fixed background: a particle coral reef that sways, rising specks, and two boids shoals of
 * small coral-coloured fish. The reef dims as the page scrolls so content stays readable.
 * Respects prefers-reduced-motion (draws one still frame) and pauses when the tab is hidden.
 */

type Fish = { x: number; y: number; vx: number; vy: number; c: string; s: number; p: number };
type Band = { x0: number; w: number; y0: number; h: number; dir: number; speed: number; size: number; space: number; colors: string[] };
type Pt = { tx: number; ty: number; ph: number; c: number };
type Dust = { x: number; y: number; v: number; ph: number; c: string };

const COLS = ["#3fd6c6", "#7189d9", "#ff6b5a", "#e2407a", "#f4e7b8", "#ff9a3c"];
const FISH = ["#ff9a3c", "#ff6b5a", "#ffc27a", "#e2407a"];

const rand = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

const shoal = (n: number, o: Band, rnd: () => number): Fish[] => {
  const cx = o.x0 + rnd() * o.w * 0.4, cy = o.y0 + o.h / 2;
  return Array.from({ length: n }, () => ({
    x: cx + (rnd() - 0.5) * o.w * 0.35, y: cy + (rnd() - 0.5) * o.h * 0.6,
    vx: o.dir * (0.6 + rnd() * 0.5), vy: (rnd() - 0.5) * 0.3,
    c: o.colors[(rnd() * o.colors.length) | 0], s: o.size * (0.7 + rnd() * 0.6), p: rnd() * 6.28,
  }));
};

const step = (f: Fish[], o: Band, W: number, t: number) => {
  for (const a of f) {
    let cx = 0, cy = 0, ax = 0, ay = 0, sx = 0, sy = 0, k = 0;
    for (const b of f) {
      if (a === b) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = dx * dx + dy * dy;
      if (d < 3600) { cx += b.x; cy += b.y; ax += b.vx; ay += b.vy; k++; if (d < o.space) { sx -= dx; sy -= dy; } }
    }
    if (k) { a.vx += (cx / k - a.x) * 0.0006 + (ax / k - a.vx) * 0.045; a.vy += (cy / k - a.y) * 0.0006 + (ay / k - a.vy) * 0.045; }
    a.vx += sx * 0.003; a.vy += sy * 0.003;
    a.vx += (o.dir * o.speed * 0.8 - a.vx) * 0.008;
    a.vy += Math.sin(t * 0.0005 + a.p) * 0.012;
    if (a.y < o.y0) a.vy += 0.05;
    if (a.y > o.y0 + o.h) a.vy -= 0.05;
    const sp = Math.hypot(a.vx, a.vy);
    if (sp > o.speed) { a.vx *= o.speed / sp; a.vy *= o.speed / sp; }
    a.x += a.vx; a.y += a.vy;
    if (a.x > W + 40) a.x = -40;
    if (a.x < -40) a.x = W + 40;
  }
};

const fish = (ctx: CanvasRenderingContext2D, a: Fish, t: number) => {
  const ang = Math.atan2(a.vy, a.vx), s = a.s, w = Math.sin(t * 0.012 + a.p) * 0.35;
  ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(ang); ctx.fillStyle = a.c;
  ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.36, 0, 0, 6.283); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-s * 0.75, 0); ctx.lineTo(-s * 1.55, -s * (0.42 + w * 0.3)); ctx.lineTo(-s * 1.55, s * (0.42 - w * 0.3)); ctx.closePath(); ctx.fill();
  ctx.restore();
};

/** Draws a branching coral in white on an offscreen canvas, then samples it into coloured particles. */
const buildReef = (S: number, mob: boolean, rnd: () => number): Pt[] => {
  const o = document.createElement("canvas");
  o.width = o.height = S;
  const g = o.getContext("2d")!;
  g.lineCap = "round"; g.strokeStyle = g.fillStyle = "#fff";
  const br = (x: number, y: number, a: number, l: number, w: number, d: number) => {
    const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    g.lineWidth = w; g.beginPath(); g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a + (rnd() - 0.5) * 0.6) * l * 0.5, y + Math.sin(a + (rnd() - 0.5) * 0.6) * l * 0.5, x2, y2);
    g.stroke();
    if (d > 0) {
      const n = rnd() > 0.5 ? 3 : 2;
      for (let i = 0; i < n; i++) br(x2, y2, a + (i - (n - 1) / 2) * (0.5 + rnd() * 0.3), l * (0.66 + rnd() * 0.12), w * 0.74, d - 1);
    } else { g.beginPath(); g.arc(x2, y2, w * 0.9, 0, 7); g.fill(); }
  };
  const u = S / 600;
  [-1.1, -0.7, -0.3, 0.1, 0.5, 0.9].forEach((a, i) => br(S * (0.42 + i * 0.03), S * 0.99, -Math.PI / 2 + a * 0.7, (62 + i * 5) * u, 16 * u, 5));
  for (const [cx, , R] of [[0.14, 0.9, 60], [0.86, 0.92, 52]]) {
    for (let i = 0; i < 5; i++) br(S * cx, S * 0.995, -Math.PI * (0.15 + i * 0.175), R * 0.9 * u, 9 * u, 3);
  }
  const d = g.getImageData(0, 0, S, S).data, st = mob ? 5 : 4, pts: Pt[] = [];
  for (let y = 0; y < S; y += st) for (let x = 0; x < S; x += st) {
    if (d[(y * S + x) * 4 + 3] > 80 && rnd() < 0.8) {
      const h = 1 - y / S;
      const c = h < 0.18 ? (rnd() < 0.7 ? 0 : 1) : h < 0.45 ? (rnd() < 0.5 ? 1 : rnd() < 0.5 ? 2 : 0) : (rnd() < 0.45 ? 2 : rnd() < 0.5 ? 3 : rnd() < 0.5 ? 4 : 5);
      pts.push({ tx: x + (rnd() - 0.5) * 2, ty: y + (rnd() - 0.5) * 2, ph: rnd() * 6.28, c });
    }
  }
  return pts;
};

export const ReefCanvas = () => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const c = document.createElement("canvas");
    el.appendChild(c);
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, S = 0, ox = 0, oy = 0, mob = false;
    let pts: Pt[] = [], dust: Dust[] = [], f1: Fish[] = [], f2: Fish[] = [], band: Band;
    let raf = 0;

    const init = () => {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rnd = rand(7);
      mob = W < 900;
      S = Math.round(mob ? Math.min(W * 0.95, H * 0.6) : Math.min(H * 0.82, W * 0.5));
      pts = buildReef(S, mob, rnd);
      ox = mob ? (W - S) / 2 : W * 0.72 - S / 2;
      oy = H - S - H * 0.03;
      dust = Array.from({ length: mob ? 70 : 150 }, () => ({ x: rnd() * W, y: rnd() * H, v: 0.1 + rnd() * 0.35, ph: rnd() * 6.28, c: COLS[(rnd() * 4) | 0] }));
      band = { x0: mob ? 0 : W * 0.4, w: mob ? W : W * 0.6, y0: H * 0.18, h: H * 0.5, dir: 1, speed: 1.5, size: 3.4, space: 90, colors: FISH };
      f1 = shoal(mob ? 40 : 70, band, rnd);
      f2 = shoal(mob ? 0 : 50, { ...band, y0: H * 0.35 }, rnd);
    };

    const frame = (t: number) => {
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
      ctx.fillStyle = "#04060b"; ctx.fillRect(0, 0, W, H);
      const gx = ox + S * 0.55, gy = oy + S * 0.7;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, S * 0.9);
      glow.addColorStop(0, "rgba(40,120,150,.3)"); glow.addColorStop(1, "rgba(4,6,11,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      const k = Math.max(0.22, 1 - window.scrollY / (H * 1.1)) * (mob ? 0.5 : 1);
      ctx.globalCompositeOperation = "lighter";
      for (const p of pts) {
        const sw = Math.sin(t * 0.0006 + p.tx * 0.008) * (1 - p.ty / S) * 7;
        ctx.globalAlpha = k * (0.7 + 0.3 * Math.sin(t * 0.003 + p.ph));
        ctx.fillStyle = COLS[p.c];
        ctx.fillRect(ox + p.tx + sw + Math.cos(t * 0.002 + p.ph) * 0.7, oy + p.ty + Math.sin(t * 0.0017 + p.ph) * 0.7, 1.9, 1.9);
      }
      for (const d of dust) {
        if (!still) { d.y -= d.v; if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; } }
        ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 0.002 + d.ph);
        ctx.fillStyle = d.c; ctx.beginPath(); ctx.arc(d.x, d.y, 1.2, 0, 7); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.45 + 0.45 * k;
      if (!still) { step(f1, band, W, t); step(f2, { ...band, y0: H * 0.35 }, W, t); }
      for (const a of f1) fish(ctx, a, t);
      for (const a of f2) fish(ctx, a, t);
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => { frame(t); if (!still) raf = requestAnimationFrame(loop); };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
    let lastW = 0;
    const onResize = () => {
      // Phone browsers fire resize when the URL bar hides; only rebuild when the width changes.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - H) < 120) return;
      lastW = window.innerWidth; init(); if (still) start();
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !still) start(); };
    const onScroll = () => { if (still) start(); };

    lastW = window.innerWidth; init(); start();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      c.remove();
    };
  }, []);

  return <div className="bg" ref={host} aria-hidden="true" />;
};
