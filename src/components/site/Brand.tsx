/** Shoal Ring mark: a ring of dots shading lagoon to coral around a branching coral, plus a small trailing shoal. */
const LAGOON = [63, 214, 198];
const CORAL = [255, 107, 90];
const hex = (c: number[]) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const ring = Array.from({ length: 30 }, (_, i) => {
  const f = i / 29;
  const a = ((215 + f * 290) * Math.PI) / 180;
  return { x: 24 + 19 * Math.cos(a), y: 24 + 19 * Math.sin(a), r: 1.1 + f * 1.3, c: hex(LAGOON.map((v, k) => v + (CORAL[k] - v) * f)) };
});
const trail = [[41, 10, 1.6], [44.5, 6.5, 1.1], [47, 3.6, 0.7]];

export const ShoalRing = ({ size = 44, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
    {ring.map((d, i) => <circle key={i} cx={d.x.toFixed(2)} cy={d.y.toFixed(2)} r={d.r.toFixed(2)} fill={d.c} />)}
    {trail.map(([x, y, r], j) => <circle key={`t${j}`} cx={x} cy={y} r={r} fill="#ff6b5a" opacity={1 - j * 0.25} />)}
    <path d="M24 37V25M24 29l-6-8M24 27l6-8M18 21l-2-5M18 21l3-5M30 19l-2-5M30 19l3-4" stroke="#ff6b5a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
  </svg>
);

export const Logo = () => (
  <>
    <ShoalRing />
    <span className="wm"><span className="w1">Ground</span><span className="w2">current</span></span>
  </>
);
