import { clamp, lerp, smooth, type V } from "./geometry";
import { BODY_REACH, drawSwinger, type Inks, type Pose, type Swinger } from "./panda";

/**
 * The choreography, as a pure function of time: `drawScene(ctx, w, h, t)`.
 * Nothing is simulated frame to frame, so it looks identical at 30 or 144 fps
 * and any moment can be drawn on its own (see dev/swing.html).
 *
 *   enter ─► meet ─► back ─► crossed ─► COVER ─► clear
 *   swing in, paws almost touch, fall away, pass each other, then come back
 *   at the viewer until they fill the screen and part like a curtain.
 */
export const BEATS = { meet: 1.2, back: 2.25, crossed: 3.3, cover: 4.25, clear: 5.05 };

type Key = [time: number, value: number, slope?: number];

/** Hermite through keys; a key without a slope is a resting point */
function track(keys: Key[], t: number) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1, m1 = 0] = keys[i];
    if (t > t1) continue;
    const [t0, v0, m0 = 0] = keys[i - 1];
    const d = t1 - t0;
    const u = (t - t0) / d;
    if (!m0 && !m1) return lerp(v0, v1, (1 - Math.cos(Math.PI * u)) / 2); // a pendulum's own ease
    const [u2, u3] = [u * u, u * u * u];
    return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * d * m0 + (3 * u2 - 2 * u3) * v1 + (u3 - u2) * d * m1;
  }
  return keys[keys.length - 1][1];
}

const { meet, back, crossed, cover, clear } = BEATS;
const DEG = Math.PI / 180;

/** rope angle: every turn of the pendulum */
const ANGLE: Key[] = [
  [0, -54 * DEG],
  [meet, 25 * DEG],
  [back, -33 * DEG],
  [crossed, 38 * DEG],
  [clear + 0.1, -34 * DEG],
];

type Stage = { w: number; h: number; unit: number; faces: number; full: number };

function stage(w: number, h: number): Stage {
  // sized by height on a desktop, by half the width on a phone
  const unit = Math.min((h * 0.6) / 900, (w * 0.5) / 470);
  // the zoom at which one body alone blankets the viewport
  const full = Math.max(w / 285, h / 330) * 0.94;
  // on the way there: two faces side by side, edge to edge
  const faces = Math.max(unit * 2.4, Math.min((w * 0.5) / 340, h / 370));
  return { w, h, unit, faces, full };
}

/** One panda's flight. `x` is measured from the centre line, negative = own side. */
function flight(st: Stage, t: number) {
  const { w, h, unit, faces, full } = st;
  const paws = 300 * unit; // half the gap at which the free paws just touch
  const x = track(
    [
      [0, -w * 0.5 - 330 * unit],
      [meet, -paws],
      [back, -Math.max(w * 0.36, 470 * unit)],
      [crossed, Math.max(w * 0.27, 250 * unit)],
      [cover, 0, -w * 1.7],
      [clear, -w * 0.5 - 560 * full, -w * 2.6],
    ],
    t,
  );
  const zoom = Math.exp(
    track(
      [
        [0, Math.log(unit * 0.86)],
        [meet, Math.log(unit), 0.1],
        [back, Math.log(unit * 1.12), 0.2],
        [crossed, Math.log(unit * 1.6), 0.75],
        [cover - 0.42, Math.log(faces), 1.7],
        [cover, Math.log(full), 0.9],
        [clear, Math.log(full * 1.15)],
      ],
      t,
    ),
  );
  // height of the body at the bottom of its arc
  const low = track([[0, h * 0.6], [back, h * 0.58], [crossed, h * 0.7], [cover, h * 0.5]], t);
  // on the way in the faces fill the frame first, then the black shoulders
  const rise = track([[crossed, 0], [cover - 0.36, 235], [cover + 0.04, 10]], t);
  const a = track(ANGLE, t);
  return { x, y: low + rise * zoom - (1 - Math.cos(a)) * h * 0.85, zoom, a };
}

const PEAK = 1.25; // rad/s, about the fastest the rope turns

function pose(t: number, who: Swinger): Pose {
  const angle = (lag: number) => track(ANGLE, t - lag);
  const speed = (at: number) => (track(ANGLE, at + 0.012) - track(ANGLE, at - 0.012)) / 0.024;
  const wind = (lag: number) => clamp(-1.2, 1.2, -speed(t - lag) / (PEAK * 1.35));
  const near = smooth(cover - 0.75, cover - 0.3, t);
  const reach = smooth(meet - 0.72, meet - 0.08, t) * (1 - smooth(meet + 0.1, meet + 0.6, t));
  const passing = Math.sin(Math.PI * smooth(back + 0.25, crossed - 0.1, t)) * (who === "nakul" ? 0.35 : 0.75);
  // eyes on the partner until they turn to the viewer; follow them past
  const pastPartner = smooth(back + 0.5, back + 0.75, t) * (1 - smooth(crossed + 0.1, crossed + 0.5, t));
  const look: V = { x: lerp(lerp(0.85, -0.85, pastPartner), 0, near), y: lerp(0.15, 0, near) };
  const shut = (at: number) => 1 - clamp(0, 1, Math.abs(t - at) / 0.09);
  const own = who === "nakul" ? [0.75, meet + 0.42, crossed - 0.08] : [0.55, meet + 0.5, crossed + 0.02];
  return {
    angle,
    wind,
    pull: clamp(0, 1, Math.abs(speed(t - 0.02)) / PEAK) ** 1.4,
    reach: Math.max(reach, passing),
    look,
    blink: Math.max(...own.map(shut)),
    time: t + (who === "nakul" ? 0 : 0.7),
  };
}

function swinger(ctx: CanvasRenderingContext2D, st: Stage, t: number, who: Swinger, side: 1 | -1, ink: Inks) {
  // a hair apart in time, so they read as two animals and not a reflection
  const at = side === 1 ? t : t - 0.045 * (1 - smooth(crossed, cover, t));
  const f = flight(st, at);
  const reach = BODY_REACH * f.zoom;
  ctx.save();
  ctx.translate(st.w / 2, 0);
  ctx.scale(side, 1);
  const gripY = f.y - Math.cos(f.a) * reach;
  ctx.translate(f.x - Math.sin(f.a) * reach, gripY);
  ctx.scale(f.zoom, f.zoom);
  // rope up to just past the top edge, however far above it the paw is
  const ropeUp = Math.max(60, gripY / f.zoom / Math.cos(f.a) + 80);
  drawSwinger(ctx, who, pose(at, who), ink, ropeUp);
  ctx.restore();
}

export function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, ink: Inks) {
  const st = stage(w, h);
  // whoever was behind on the first pass leads the last one
  const nakulInFront = t > crossed;
  if (!nakulInFront) swinger(ctx, st, t, "nakul", 1, ink);
  swinger(ctx, st, t, "siddhi", -1, ink);
  if (nakulInFront) swinger(ctx, st, t, "nakul", 1, ink);
}
