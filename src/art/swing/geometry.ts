/** Small drawing kit for the swing rig: soft tubes, trailing chains and tufted fur edges. */

export type V = { x: number; y: number };

export const TAU = Math.PI * 2;
export const clamp = (lo: number, hi: number, v: number) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp(0, 1, (v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Pendulum convention: angle 0 hangs straight down, positive leans to +x. */
export const hang = (from: V, angle: number, length: number): V => ({
  x: from.x + Math.sin(angle) * length,
  y: from.y + Math.cos(angle) * length,
});
export const mix = (a: V, b: V, t: number): V => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });

/** stable pseudo-random 0..1: the same tuft keeps the same shape every frame */
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};

/** n+1 samples along a cubic bezier */
export function cubic(a: V, b: V, c: V, d: V, n: number): V[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const m = 1 - t;
    const [p, q, r, s] = [m * m * m, 3 * m * m * t, 3 * m * t * t, t * t * t];
    return { x: a.x * p + b.x * q + c.x * r + d.x * s, y: a.y * p + b.y * q + c.y * r + d.y * s };
  });
}

/** A rubber-hose limb: a curve that bends through `joint` without a corner. */
export function limb(a: V, joint: V, b: V, n = 12): V[] {
  // the cubic is pulled towards the joint rather than through it, so it stays soft
  return cubic(a, mix(a, joint, 0.86), mix(b, joint, 0.86), b, n);
}

/** Links hung one after another, each with its own angle. */
export function chain(from: V, links: number, length: number, angle: (i: number) => number): V[] {
  const pts = [from];
  for (let i = 0; i < links; i++) pts.push(hang(pts[i], angle(i), length));
  return pts;
}

export function normals(pts: V[], closed = false): V[] {
  const n = pts.length;
  return pts.map((_, i) => {
    const a = closed ? pts[(i - 1 + n) % n] : pts[Math.max(0, i - 1)];
    const b = closed ? pts[(i + 1) % n] : pts[Math.min(n - 1, i + 1)];
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: (b.y - a.y) / l, y: -(b.x - a.x) / l };
  });
}

/** Outline ring around a spine, `width(t)` being the half-width at t = 0..1, with round ends. */
export function tube(spine: V[], width: (t: number) => number, capStart = 3, capEnd = 5): V[] {
  const n = spine.length - 1;
  const nm = normals(spine);
  const side = (s: 1 | -1) => spine.map((p, i) => ({ x: p.x + nm[i].x * width(i / n) * s, y: p.y + nm[i].y * width(i / n) * s }));
  const cap = (i: number, w: number, steps: number, dir: 1 | -1) => {
    const a0 = Math.atan2(nm[i].y * dir, nm[i].x * dir);
    return Array.from({ length: steps }, (_, k) => {
      const a = a0 + (Math.PI * (k + 1)) / (steps + 1);
      return { x: spine[i].x + Math.cos(a) * w, y: spine[i].y + Math.sin(a) * w };
    });
  };
  return [...side(1), ...cap(n, width(1), capEnd, 1), ...side(-1).reverse(), ...cap(0, width(0), capStart, -1)];
}

type Ctx = CanvasRenderingContext2D;

/** smooth curve through the midpoints of `pts` */
export function trace(ctx: Ctx, pts: V[], closed = false) {
  const n = pts.length;
  ctx.beginPath();
  if (closed) {
    const s = mix(pts[n - 1], pts[0], 0.5);
    ctx.moveTo(s.x, s.y);
    for (let i = 0; i < n; i++) {
      const m = mix(pts[i], pts[(i + 1) % n], 0.5);
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, m.x, m.y);
    }
    ctx.closePath();
    return;
  }
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < n - 1; i++) {
    const m = mix(pts[i], pts[i + 1], 0.5);
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, m.x, m.y);
  }
  ctx.lineTo(pts[n - 1].x, pts[n - 1].y);
}

/**
 * A closed outline whose edge is combed into tufts. `flow` is where the coat
 * wants to lie (gravity plus the wind of the swing), `size(i, normal)` how
 * long each lock is. Rings run clockwise on screen, so normals point out.
 */
export function fur(ctx: Ctx, ring: V[], flow: V, size: (i: number, n: V) => number, seed = 0) {
  const n = ring.length;
  const nm = normals(ring, true);
  ctx.beginPath();
  ctx.moveTo(ring[0].x, ring[0].y);
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    const o = mix(nm[i], nm[(i + 1) % n], 0.5);
    const h = size(i, o) * (0.35 + 1.15 * hash(i + seed));
    const tx = b.x - a.x;
    const ty = b.y - a.y;
    // which way along the edge does the coat lie here?
    const along = clamp(-1, 1, (tx * flow.x + ty * flow.y) / (Math.hypot(tx, ty) || 1));
    const m = mix(a, b, 0.5 + 0.62 * along);
    const tip = { x: m.x + o.x * h, y: m.y + o.y * h };
    // belly out on the near side, tuck under on the far side: a lock, not a spike
    const c1 = mix(a, b, 0.22 + 0.2 * along);
    const c2 = mix(a, b, 0.78 + 0.2 * along);
    ctx.quadraticCurveTo(c1.x + o.x * h * 0.72, c1.y + o.y * h * 0.72, tip.x, tip.y);
    ctx.quadraticCurveTo(c2.x + o.x * h * 0.34, c2.y + o.y * h * 0.34, b.x, b.y);
  }
  ctx.closePath();
}

/**
 * A rim `d` wide around a combed edge, to be painted before the coat itself.
 * It is a second, slightly larger coat rather than an outline: stroking
 * hundreds of locks is by far the dearest thing a frame can do, filling is not.
 */
export function furRim(ctx: Ctx, ring: V[], flow: V, size: (i: number, n: V) => number, seed: number, d: number, colour: string) {
  const nm = normals(ring, true);
  const wider = ring.map((p, i) => ({ x: p.x + nm[i].x * d, y: p.y + nm[i].y * d }));
  fur(ctx, wider, flow, (i, n) => size(i, n) + d * 0.7, seed);
  ctx.fillStyle = colour;
  ctx.fill();
}
