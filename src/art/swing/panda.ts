import { EYE, HEAD, NOSE, PATCH } from "../pandaPaths";
import { TAU, chain, clamp, cubic, fur, furRim, hang, hash, lerp, limb, mix, normals, smooth, trace, tube, type V } from "./geometry";

/**
 * A fluffy clan panda hanging one-handed from a rope, painted from a pose.
 *
 * There are no rigid cut-outs to rotate: the spine, limbs, sash and rope are
 * curves rebuilt every frame, and each part reads the swing a moment later
 * than the part that carries it (`angle(lag)`). That drag is what makes the
 * body roll through the arc instead of turning like a sign on a hinge.
 *
 * Everything is drawn in body units with the gripping paw at 0 0, for the
 * panda on the left; the scene mirrors the canvas for the one on the right.
 */

export type Swinger = "nakul" | "siddhi";

export type Pose = {
  /** rope angle `lag` seconds ago, radians, positive = towards the partner */
  angle: (lag: number) => number;
  /** air pushing on the coat `lag` seconds ago, -1..1 along x */
  wind: (lag: number) => number;
  /** how hard the rope pulls: 1 at the bottom of the arc, 0 at the turn */
  pull: number;
  /** free paw reaching for the partner, 0..1 */
  reach: number;
  /** where the face points, -1..1 */
  look: V;
  /** 0 open, 1 shut */
  blink: number;
  /** clock, for the flutter in the cloth */
  time: number;
};

export type Inks = Record<"shu" | "shuDark" | "blush" | "paper" | "ink" | "inkSoft", string>;

/** Distance from the gripping paw to the middle of the body, hanging still. */
export const BODY_REACH = 510;

type Ctx = CanvasRenderingContext2D;

const HEAD_SCALE = 0.86;
/** the HEAD outline as points, so its edge can be combed */
const HEAD_RING: V[] = (() => {
  const v = HEAD.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const p = Array.from({ length: v.length / 2 }, (_, i) => ({ x: v[i * 2], y: v[i * 2 + 1] }));
  return [0, 3, 6, 9].flatMap((i) => cubic(p[i], p[i + 1], p[i + 2], p[i + 3], 9).slice(0, 9));
})();

let paths: Record<"head" | "patch" | "eye" | "nose", Path2D> | null = null;
const getPaths = () => (paths ??= { head: new Path2D(HEAD), patch: new Path2D(PATCH), eye: new Path2D(EYE), nose: new Path2D(NOSE) });

const circle = (c: V, r: number, n: number): V[] =>
  Array.from({ length: n }, (_, i) => ({ x: c.x + Math.cos((i / n) * TAU) * r, y: c.y + Math.sin((i / n) * TAU) * r }));

export function drawSwinger(ctx: Ctx, who: Swinger, pose: Pose, ink: Inks, ropeUp: number) {
  const { angle, wind, pull, reach, time } = pose;
  const tuck = 1 - pull;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  /* ── skeleton ─────────────────────────────────────────────────────── */
  const grip: V = { x: 0, y: 0 };
  const a = [0.03, 0.09, 0.16, 0.24].map(angle);
  const across = (ang: number, from: V, d: number): V => ({ x: from.x + Math.cos(ang) * d, y: from.y - Math.sin(ang) * d });

  // the arm gives at the bottom of the arc and pulls the body up at the turns
  const chest = across(a[0], hang(grip, a[0], lerp(392, 446, pull)), 66);
  const hips = hang(chest, a[1] * 1.05 - 0.16, lerp(176, 206, pull));
  const spine = limb(chest, hang(chest, a[0] - 0.02, 100), hips, 12);
  const girth = (t: number) => 106 + 62 * Math.sin(Math.min(1, t * 0.9) * Math.PI * 0.5) - 14 * t + 6 * tuck * t;
  const bodyRing = tube(spine, girth, 7, 11);
  const spineN = normals(spine);
  /** a point on the body: v down the spine 0..1+, u across -1..1 */
  const on = (u: number, v: number): V => {
    const f = clamp(0, 0.999, v) * (spine.length - 1);
    const i = Math.floor(f);
    const p = mix(spine[i], spine[i + 1], f - i);
    const n = mix(spineN[i], spineN[i + 1], f - i);
    const over = Math.max(0, v - 1) * 200;
    const w = girth(clamp(0, 1, v)) * u;
    return { x: p.x + n.x * w - n.y * over, y: p.y + n.y * w + n.x * over };
  };

  // the coat lies down with gravity and streams away from the swing
  const flow: V = { x: wind(0.04) * 1.15, y: 0.75 };

  /* ── rope ─────────────────────────────────────────────────────────── */
  drawRope(ctx, pose, ink, ropeUp);

  /* ── cloth that trails behind the body ───────────────────────────── */
  const stream = (from: V, links: number, len: number, phase: number, rest = 0) =>
    chain(from, links, len, (i) => {
      const lag = 0.05 + i * 0.05;
      return rest + angle(lag) * 0.6 + wind(lag) * 1.25 + Math.sin(time * 7 - i * 0.75 + phase) * (0.07 + 0.05 * i) * (0.45 + Math.abs(wind(lag)));
    });
  const knot = on(-0.95, 0.56);
  if (who === "nakul") {
    drawRibbon(ctx, stream(knot, 7, 34, 0, -0.35), 17, ink.shu, ink.paper);
    drawRibbon(ctx, stream(knot, 5, 34, 1.6, -0.8), 15, ink.shuDark, ink.paper);
  }

  /* ── body ─────────────────────────────────────────────────────────── */
  const coat = ctx.createLinearGradient(chest.x, chest.y, hips.x, hips.y + 130);
  coat.addColorStop(0.68, ink.paper);
  coat.addColorStop(1, ink.blush);
  const shag = (_: number, n: V) => 20 + 12 * Math.max(0, n.y);
  // a rim in the ground colour: unseen on the red, but it parts the two when they overlap
  furRim(ctx, bodyRing, flow, shag, 40, 6, ink.shu);
  fur(ctx, bodyRing, flow, shag, 40);
  ctx.fillStyle = coat;
  ctx.fill();
  // belly hair
  ctx.strokeStyle = ink.blush;
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let i = 0; i < 9; i++) {
    const p = on(-0.62 + 1.24 * hash(i + 3), 0.72 + 0.62 * hash(i + 21));
    lock(ctx, p, flow, 20 + 10 * hash(i));
  }
  ctx.stroke();

  // the black yoke across the shoulders, its lower edge combed over the belly
  const yoke: V[] = [];
  for (let i = 0; i <= 5; i++) yoke.push(on(1.0, 0.0 + i * 0.075));
  for (let i = 1; i < 10; i++) {
    const u = 1 - (i / 10) * 2;
    yoke.push(on(u, 0.4 + 0.1 * (1 - u * u)));
  }
  for (let i = 5; i >= 0; i--) yoke.push(on(-1.0, i * 0.075));
  for (let i = 1; i < 6; i++) {
    const ang = Math.PI + (Math.PI * i) / 6;
    const p = spine[0];
    const n = spineN[0];
    const [c, s] = [Math.cos(ang) * 104, Math.sin(ang) * 104];
    yoke.push({ x: p.x + n.x * c - n.y * s, y: p.y + n.y * c + n.x * s });
  }
  fur(ctx, yoke, flow, () => 24, 7);
  ctx.fillStyle = ink.ink;
  ctx.fill();

  if (who === "nakul") {
    // the general's sash
    const top: V[] = [];
    const low: V[] = [];
    for (let i = 0; i <= 8; i++) {
      const u = -1.05 + (i / 8) * 2.1;
      const sag = 0.05 * (1 - u * u);
      top.push(on(u, 0.5 + sag));
      low.push(on(u, 0.68 + sag));
    }
    trace(ctx, [...top, ...low.reverse()], false);
    ctx.closePath();
    ctx.fillStyle = ink.shu;
    ctx.fill();
    low.reverse();
    ctx.strokeStyle = ink.paper;
    ctx.lineWidth = 5;
    for (const line of [top, low]) {
      trace(ctx, line);
      ctx.stroke();
    }
    const k = on(-0.86, 0.6);
    ctx.beginPath();
    ctx.ellipse(k.x, k.y, 27, 23, -a[1], 0, TAU);
    ctx.fillStyle = ink.shu;
    ctx.fill();
    ctx.stroke();
  }

  /* ── legs ─────────────────────────────────────────────────────────── */
  for (const s of [-1, 1] as const) {
    // the trailing leg swings wider; at the turns the knees come up and out
    const hip = on(s * 0.66, 1.06);
    const splay = s * lerp(0.34, 1.02, tuck);
    const knee = hang(hip, a[2] * 1.2 + splay + wind(0.12) * 0.22, 74);
    const ankle = hang(knee, a[3] * 1.35 - s * lerp(-0.06, 0.5, tuck) + wind(0.2) * 0.42, 74);
    limbFur(ctx, limb(hip, knee, ankle), (t) => lerp(64, 48, t), flow, 19, 60 + s * 9, ink);
    // foot, turning its pads up as the knees tuck
    const toe = a[3] * 1.35 + wind(0.24) * 0.4 - s * 0.35;
    ctx.save();
    ctx.translate(ankle.x, ankle.y);
    ctx.rotate(-toe);
    ctx.translate(0, 20);
    fur(ctx, circle({ x: 0, y: 0 }, 57, 18).map((p) => ({ x: p.x, y: p.y * 0.86 })), { x: 0, y: -0.6 }, () => 7, 90 + s);
    ctx.fillStyle = ink.ink;
    ctx.fill();
    ctx.fillStyle = ink.blush;
    ctx.beginPath();
    ctx.ellipse(0, 12, 26, 18, 0, 0, TAU);
    ctx.fill();
    for (const [x, y] of [[-29, -13], [-10, -24], [11, -24], [30, -13]]) {
      ctx.beginPath();
      ctx.ellipse(x, y, 7.5, 9, x * 0.012, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ── gripping arm, passing beside the head up to the rope ─────────── */
  const s1 = across(a[0], chest, -84);
  const elbowUp = across(a[0], mix(s1, grip, 0.48), -lerp(118, 42, pull));
  limbFur(ctx, limb(s1, elbowUp, grip, 14), (t) => lerp(58, 36, t), { x: flow.x, y: 0.5 }, 18, 120, ink);

  /* ── free arm ─────────────────────────────────────────────────────── */
  const s2 = across(a[0], chest, 88);
  s2.y += 16;
  const upper = lerp(0.62 + a[2] * 0.7 + wind(0.1) * 0.75, 1.5, reach);
  const fore = lerp(0.42 + a[3] * 0.8 + wind(0.18) * 1.25, 2.05, reach);
  const elbow = hang(s2, upper, 118);
  const wrist = hang(elbow, fore, 116);
  limbFur(ctx, limb(s2, elbow, wrist, 14), (t) => lerp(56, 38, t) + 7 * smooth(0.74, 1, t), flow, 19, 150, ink);
  if (reach > 0.02) {
    ctx.save();
    ctx.translate(wrist.x, wrist.y);
    ctx.rotate(-fore);
    ctx.globalAlpha = smooth(0.1, 0.6, reach);
    ctx.fillStyle = ink.blush;
    ctx.beginPath();
    ctx.ellipse(0, 6, 15, 12, 0, 0, TAU);
    ctx.fill();
    for (const [x, y] of [[-17, 23], [-6, 30], [7, 30], [18, 23]]) {
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ── scarf over the shoulders ─────────────────────────────────────── */
  if (who === "siddhi") {
    const from = on(-0.55, 0.1);
    drawRibbon(ctx, stream(from, 8, 36, 0.4, -0.45), 24, ink.shu, ink.paper);
    drawRibbon(ctx, stream(from, 6, 36, 2.1, -0.95), 20, ink.shuDark, ink.paper);
    // a loose roll of cloth under the chin, its ends lost behind the cheeks
    const roll = (dy: number, w: number): V[] =>
      Array.from({ length: 11 }, (_, i) => {
        const g = (i / 10) * Math.PI;
        return across(a[0], { x: chest.x, y: chest.y - 46 + Math.sin(g) * dy }, Math.cos(g) * w);
      });
    trace(ctx, [...roll(112, 138), ...roll(20, 120).reverse()]);
    ctx.closePath();
    ctx.fillStyle = ink.shu;
    ctx.fill();
    ctx.strokeStyle = ink.paper;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = ink.shuDark;
    ctx.lineWidth = 4;
    for (const [dy, w] of [[84, 112], [62, 84]]) {
      trace(ctx, roll(dy, w).slice(2, 9));
      ctx.stroke();
    }
  }

  /* ── head ─────────────────────────────────────────────────────────── */
  // it leads with the look and settles upright rather than following the rope
  const nod = angle(0.12) * 0.42 + wind(0.1) * 0.1 - 0.12;
  const chin = hang(chest, a[0] + Math.PI, 34);
  drawHead(ctx, who, chin, nod, pose, flow, ink);

  /* ── paw closed around the rope ───────────────────────────────────── */
  ctx.save();
  ctx.rotate(-angle(0));
  fur(ctx, circle({ x: 0, y: 2 }, 46, 14).map((p) => ({ x: p.x, y: p.y * 0.94 })), { x: 0, y: 0.7 }, () => 7, 200);
  ctx.fillStyle = ink.ink;
  ctx.fill();
  ctx.strokeStyle = ink.paper;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (const y of [-17, 0, 17]) {
    ctx.moveTo(12, y);
    ctx.quadraticCurveTo(26, y - 5, 38, y + 1);
  }
  ctx.stroke();
  ctx.restore();
}

/** one short combed hair, added to the current path (stroke them together: strokes are the dear part) */
function lock(ctx: Ctx, p: V, flow: V, l: number) {
  ctx.moveTo(p.x, p.y);
  ctx.quadraticCurveTo(p.x + flow.x * l * 0.25, p.y + l * 0.55, p.x + flow.x * l, p.y + l * 0.9);
}

/** black limb: combed silhouette, a soft rim to lift it off other black fur, a few hairs */
function limbFur(ctx: Ctx, spine: V[], width: (t: number) => number, flow: V, size: number, seed: number, ink: Inks) {
  // the end buried in the body stays smooth; the coat grows longer down the limb
  const n = spine.length;
  const grow = (i: number) => {
    const t = i < n ? i / n : i < n + 6 ? 0.8 : 1 - (i - n - 6) / n;
    return t < 0.02 ? 2 : size * smooth(-0.1, 0.45, t);
  };
  const ring = tube(spine, width, 9, 6);
  furRim(ctx, ring, flow, grow, seed, 3.5, ink.inkSoft);
  fur(ctx, ring, flow, grow, seed);
  ctx.fillStyle = ink.ink;
  ctx.fill();
  ctx.strokeStyle = ink.paper;
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 3;
  const nm = normals(spine);
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    const t = 0.16 + (i / 7) * 0.72;
    const k = Math.round(t * (spine.length - 1));
    const off = (hash(seed + i) - 0.5) * 1.15 * width(t);
    lock(ctx, { x: spine[k].x + nm[k].x * off, y: spine[k].y + nm[k].y * off }, flow, 15 + 9 * hash(seed + i + 30));
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/** flat cloth strip with a printed edge, narrowing to a swallow tail */
function drawRibbon(ctx: Ctx, pts: V[], w: number, fill: string, edge: string) {
  const nm = normals(pts);
  const n = pts.length - 1;
  const at = (i: number, s: number) => {
    const k = w * lerp(0.62, 1.12, i / n);
    return { x: pts[i].x + nm[i].x * k * s, y: pts[i].y + nm[i].y * k * s };
  };
  const right = pts.map((_, i) => at(i, 1));
  const left = pts.map((_, i) => at(i, -1)).reverse();
  const notch = mix(pts[n], pts[n - 1], 0.55);
  trace(ctx, right);
  ctx.lineTo(notch.x, notch.y);
  ctx.lineTo(left[0].x, left[0].y);
  for (let i = 1; i < left.length - 1; i++) {
    const m = mix(left[i], left[i + 1], 0.5);
    ctx.quadraticCurveTo(left[i].x, left[i].y, m.x, m.y);
  }
  ctx.lineTo(left[n].x, left[n].y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 4.5;
  ctx.stroke();
}

function drawRope(ctx: Ctx, pose: Pose, ink: Inks, up: number) {
  const { angle, wind } = pose;
  // above the paw: taut, with a slight belly pushed back by the air
  const a0 = angle(0);
  const above: V[] = Array.from({ length: 17 }, (_, i) => {
    const u = i / 16;
    const p = hang({ x: 0, y: 0 }, a0 + Math.PI, up * u);
    const bow = Math.sin(u * Math.PI) * wind(0.03) * up * 0.022;
    return { x: p.x + Math.cos(a0) * bow, y: p.y - Math.sin(a0) * bow };
  });
  // below it: loose, every length following the one above a little later
  const below = chain({ x: 0, y: 0 }, 13, 78, (i) => angle(0.05 + i * 0.034) * 1.04 + wind(0.05 + i * 0.034) * 0.035 * i);
  const line = [...above.reverse(), ...below.slice(1)];

  // tassel first, so the knot sits over it
  const end = below[13];
  const drop = angle(0.55) + wind(0.52) * 0.5;
  ctx.strokeStyle = ink.paper;
  ctx.lineWidth = 9;
  ctx.beginPath();
  for (let i = -3; i <= 3; i++) {
    const tip = hang(end, drop + i * 0.11, 82 - Math.abs(i) * 5);
    const c = hang(end, drop + i * 0.2, 42);
    ctx.moveTo(end.x, end.y);
    ctx.quadraticCurveTo(c.x, c.y, tip.x, tip.y);
  }
  ctx.stroke();

  trace(ctx, line);
  ctx.strokeStyle = ink.ink;
  ctx.lineWidth = 32;
  ctx.stroke();
  ctx.strokeStyle = ink.paper;
  ctx.lineWidth = 23;
  ctx.stroke();

  // the lay of the strands
  ctx.strokeStyle = ink.shuDark;
  ctx.lineWidth = 3.5;
  ctx.lineCap = "butt";
  ctx.beginPath();
  const step = 23;
  let carry = 0;
  for (let i = 0; i < line.length - 1; i++) {
    const [p, q] = [line[i], line[i + 1]];
    const l = Math.hypot(q.x - p.x, q.y - p.y);
    const [tx, ty] = [(q.x - p.x) / l, (q.y - p.y) / l];
    for (; carry < l; carry += step) {
      const [x, y] = [p.x + tx * carry, p.y + ty * carry];
      const [nx, ny] = [ty * 10, -tx * 10];
      ctx.moveTo(x + nx - tx * 9, y + ny - ty * 9);
      ctx.lineTo(x - nx + tx * 9, y - ny + ty * 9);
    }
    carry -= l;
  }
  ctx.stroke();
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.arc(end.x, end.y, 24, 0, TAU);
  ctx.fillStyle = ink.shu;
  ctx.fill();
  ctx.strokeStyle = ink.paper;
  ctx.lineWidth = 6;
  ctx.stroke();
}

function drawHead(ctx: Ctx, who: Swinger, chin: V, nod: number, pose: Pose, flow: V, ink: Inks) {
  const { angle, wind, pull, look, blink, time } = pose;
  const P = getPaths();
  ctx.save();
  ctx.translate(chin.x, chin.y);
  ctx.rotate(-nod);
  // a little squash at the turns, a little stretch through the bottom
  ctx.scale(HEAD_SCALE * lerp(1.025, 0.985, pull), HEAD_SCALE * lerp(0.975, 1.02, pull));
  ctx.translate(-400, -700);

  // coat direction as the head sees it
  const [c, s] = [Math.cos(nod), Math.sin(nod)];
  const lie: V = { x: flow.x * c - flow.y * s, y: flow.x * s + flow.y * c };
  const mirrored = (draw: () => void) => {
    ctx.save();
    ctx.translate(800, 0);
    ctx.scale(-1, 1);
    draw();
    ctx.restore();
  };

  // ears: lag behind the skull, slide against the turn of the face
  const flop = wind(0.07) * 0.16;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(400 - look.x * 9, 470);
    ctx.rotate(flop * (1 + side * 0.25));
    const e = { x: side * 146, y: -106 };
    fur(ctx, circle(e, 68, 17), lie, (_, n) => 14 + 8 * Math.max(0, -n.y), 300 + side);
    ctx.fillStyle = ink.ink;
    ctx.fill();
    fur(ctx, circle({ x: e.x * 0.98, y: e.y + 5 }, 31, 11), lie, () => 8, 320 + side);
    ctx.fillStyle = ink.inkSoft;
    ctx.fill();
    ctx.restore();
  }

  // headband tails fly out from behind the head
  if (who === "siddhi") {
    const from = { x: 222, y: 418 };
    for (const [k, links] of [[0, 6], [1.9, 5]]) {
      drawRibbon(
        ctx,
        chain(from, links, 36, (i) => {
          const lag = 0.06 + i * 0.045;
          return nod - 0.75 - k * 0.22 + wind(lag) * 1.05 + Math.sin(time * 8 - i * 0.8 + k) * 0.1 * (1 + i * 0.4) * (0.4 + Math.abs(wind(lag)));
        }),
        15,
        k ? ink.shuDark : ink.shu,
        ink.paper,
      );
    }
  }

  // skull: short on the crown, long and shaggy at the cheeks
  const face = ctx.createLinearGradient(0, 330, 0, 712);
  face.addColorStop(0.58, ink.paper);
  face.addColorStop(1, ink.blush);
  const mane = (_: number, n: V) => 13 + 30 * smooth(-0.3, 0.5, n.y) * smooth(0.2, 0.75, Math.abs(n.x)) + 8 * Math.max(0, n.y);
  furRim(ctx, HEAD_RING, lie, mane, 500, 7, ink.shu);
  fur(ctx, HEAD_RING, lie, mane, 500);
  ctx.fillStyle = face;
  ctx.fill();

  // a tuft that never lies flat
  if (who === "siddhi") {
    ctx.fillStyle = ink.paper;
    for (const [x, l, r] of [[384, 40, -0.35], [402, 54, 0.02], [420, 38, 0.4]]) {
      const tip = hang({ x, y: 340 }, Math.PI - r - wind(0.09) * 0.7, l);
      ctx.beginPath();
      ctx.moveTo(x - 15, 344);
      ctx.quadraticCurveTo(x - 10, 322, tip.x, tip.y);
      ctx.quadraticCurveTo(x + 12, 326, x + 15, 344);
      ctx.fill();
    }
  }

  // the face slides over the skull as it turns
  ctx.save();
  ctx.clip(P.head);
  ctx.translate(look.x * 17, look.y * 10);
  ctx.fillStyle = ink.blush;
  ctx.globalAlpha = 0.85;
  for (const x of [264, 536]) {
    ctx.beginPath();
    ctx.ellipse(x, 630, 36, 19, 0, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 0.8;
  ctx.strokeStyle = ink.blush;
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (const [x, y] of [[300, 400], [336, 378], [372, 392], [430, 380], [466, 396], [500, 384], [400, 420]]) lock(ctx, { x, y }, lie, 22);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const eye = () => {
    ctx.fillStyle = ink.ink;
    ctx.fill(P.patch);
    // shaggy lower rim on the patch
    ctx.beginPath();
    for (const [x, y, l] of [[246, 578, 20], [270, 602, 22], [300, 614, 20], [332, 612, 16]]) {
      ctx.moveTo(x - 11, y - 8);
      ctx.quadraticCurveTo(x - 6, y + l * 0.5, x - 5 + lie.x * 6, y + l * 0.8);
      ctx.quadraticCurveTo(x + 8, y + l * 0.3, x + 15, y - 4);
    }
    ctx.fill();
    const open = 1 - blink;
    ctx.save();
    ctx.translate(318, 540);
    ctx.scale(1.2, 1.26 * Math.max(0.06, open));
    ctx.translate(-318, -540);
    ctx.fillStyle = ink.paper;
    ctx.fill(P.eye);
    ctx.restore();
  };
  const pupil = (x: number) => {
    const open = 1 - blink;
    if (open < 0.25) return;
    const [px, py] = [x + look.x * 9, 541 + look.y * 5];
    ctx.fillStyle = ink.ink;
    ctx.beginPath();
    ctx.ellipse(px, py, 14, 14 * open, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = ink.paper;
    ctx.beginPath();
    ctx.arc(px + 4, py - 5 * open, 3.8 * open, 0, TAU);
    ctx.fill();
  };
  eye();
  mirrored(eye);
  pupil(320);
  pupil(480);

  ctx.fillStyle = ink.ink;
  ctx.fill(P.nose);
  if (who === "nakul") {
    // moustache, its ends lifting in the wind
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(400, 642);
      ctx.rotate(wind(0.08) * 0.16);
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.moveTo(-3, -4);
      ctx.bezierCurveTo(22, -15, 44, 6, 66, 4);
      ctx.bezierCurveTo(82, 2, 92, -8, 94, -24);
      ctx.bezierCurveTo(106, 4, 88, 28, 60, 28);
      ctx.bezierCurveTo(34, 28, 16, 20, -3, 13);
      ctx.fill();
      ctx.restore();
    }
  } else {
    // mid-air grin
    ctx.beginPath();
    ctx.moveTo(366, 646);
    ctx.quadraticCurveTo(400, 662, 434, 646);
    ctx.quadraticCurveTo(430, 688, 400, 690);
    ctx.quadraticCurveTo(370, 688, 366, 646);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(400, 681, 17, 9, 0, 0, TAU);
    ctx.fillStyle = ink.shu;
    ctx.fill();
  }
  ctx.restore();

  if (who === "siddhi") {
    ctx.save();
    ctx.clip(P.head);
    ctx.strokeStyle = ink.shu;
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.moveTo(180, 428);
    ctx.quadraticCurveTo(400 + look.x * 12, 408, 620, 428);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = ink.paper;
    ctx.beginPath();
    ctx.arc(400 + look.x * 14, 418, 12, 0, TAU);
    ctx.fill();
    ctx.fillStyle = ink.shuDark;
    ctx.beginPath();
    ctx.arc(214, 424, 17, 0, TAU);
    ctx.fill();
  } else {
    // the general's court hat, wobbling on its cord
    ctx.translate(400 - look.x * 5, 352);
    ctx.rotate(wind(0.1) * 0.17 - (angle(0.2) - angle(0.05)) * 0.35);
    ctx.fillStyle = ink.ink;
    ctx.beginPath();
    ctx.moveTo(-48, 6);
    ctx.lineTo(-37, -172);
    ctx.quadraticCurveTo(-35, -192, -18, -192);
    ctx.lineTo(18, -192);
    ctx.quadraticCurveTo(35, -192, 37, -172);
    ctx.lineTo(48, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = ink.shu;
    ctx.fillRect(-47, -34, 94, 15);
    ctx.strokeStyle = ink.paper;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    for (const x of [-14, 14]) {
      ctx.moveTo(x, -178);
      ctx.lineTo(x * 1.3, -44);
    }
    ctx.stroke();
  }
  ctx.restore();
}
