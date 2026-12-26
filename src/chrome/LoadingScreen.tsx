import { useRef } from "react";
import { BEATS, drawScene } from "../art/swing/scene";
import type { Inks } from "../art/swing/panda";
import { canHover } from "../lib/device";
import { enter } from "../lib/entrance";
import { gsap, prefersReduced, useGSAP } from "../lib/gsap";

type Props = {
  /** the pandas have cleared the screen and the loader can be removed */
  onComplete: () => void;
};

/**
 * The two founders swing in on ropes, pass each other, then swing back at the
 * viewer until they fill the screen. The landing page is already mounted
 * underneath: while they cover it the red ground is taken away, so when they
 * part it is the real hero that opens up between them.
 */
export function LoadingScreen({ onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = canvas.current;
      // A CPU-backed canvas on purpose. Every curve here is new every frame, so
      // the GPU has nothing to cache, and feeding it this much fresh path
      // geometry at phone size reproducibly crashed Chrome's GPU process
      // (blank canvas, half-second stall).
      const ctx = el?.getContext("2d", { willReadFrequently: true });
      window.scrollTo(0, 0);

      if (prefersReduced() || !el || !ctx) {
        enter();
        onComplete();
        return;
      }

      const css = getComputedStyle(document.documentElement);
      const token = (name: string) => css.getPropertyValue(`--color-${name}`).trim();
      const ink: Inks = {
        shu: token("shu"),
        shuDark: token("shu-dark"),
        blush: token("blush"),
        paper: token("paper"),
        ink: token("ink"),
        inkSoft: token("ink-soft"),
      };

      gsap.set(".loader-sun", { scale: 0 });
      gsap.set(".loading-caption-in", { yPercent: 110 });

      let clock = 0;
      let covered = false;
      // frame time (smoothed), frames since the last change, share of full sharpness
      let pace = 1000 / 60;
      let held = 0;
      let sharp = canHover ? 1 : 0.8;
      const tick = (_time: number, delta: number) => {
        // a dropped frame slows the swing for a moment rather than skipping it
        clock += Math.min(delta, 34) / 1000;
        const w = el.clientWidth;
        const h = el.clientHeight;
        // sharp on dense screens, within a pixel budget a frame can afford; the
        // final rush is a full-screen blur of motion, so it gets by on less
        const budget = clock < BEATS.cover - 0.3 ? 2.4e6 : 0.9e6;
        // and smooth beats sharp: while frames keep coming in late, every few of
        // them trade some resolution for speed, down to one pixel per CSS pixel
        pace += (delta - pace) * 0.25;
        if (++held >= 5 && pace > 21 && sharp > 0.4) {
          held = 0;
          sharp *= 0.82;
        }
        const full = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(budget / (w * h)));
        const dpr = Math.max(full * sharp, Math.min(full, 1));
        const [pw, ph] = [Math.round(w * dpr), Math.round(h * dpr)];
        if (el.width !== pw || el.height !== ph) {
          el.width = pw;
          el.height = ph;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, pw, ph);
        ctx.setTransform(pw / w, 0, 0, ph / h, 0, 0);
        drawScene(ctx, w, h, clock, ink);

        if (!covered && clock >= BEATS.cover) {
          covered = true;
          gsap.set(ground.current, { autoAlpha: 0 });
          enter();
        }
        if (clock >= BEATS.clear) {
          gsap.ticker.remove(tick);
          onComplete();
        }
      };

      const start = contextSafe!(() => {
        gsap
          .timeline()
          .to(".loader-sun", { scale: 1, duration: 1.3, ease: "settle" })
          .to(".loading-caption-in", { yPercent: 0, duration: 0.8, ease: "settle" }, 0.25)
          .to(".loader-sun", { scale: 1.35, duration: BEATS.cover - 1.3, ease: "sine.in" }, 1.3);
        gsap.ticker.add(tick);
      });

      // let the page underneath mount, load its fonts and paint before the
      // first swing, so its work never lands in the middle of the animation
      let live = true;
      const settled = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1200))]);
      settled.then(() => requestAnimationFrame(() => requestAnimationFrame(() => live && start())));

      return () => {
        live = false;
        gsap.ticker.remove(tick);
      };
    },
    { scope: root, dependencies: [onComplete] },
  );

  return (
    <div ref={root} className="loading-screen" role="status" aria-label="The SneakyPandas are arriving">
      <div ref={ground} className="loader-ground" aria-hidden="true">
        <div className="loader-sun" />
        {/* the hero's own margin rules, in the same place */}
        <div className="frame on-red absolute inset-0">
          <div className="rail" />
          <div />
          <div className="rail" />
        </div>
        <p className="loading-caption split-mask t-label">
          <span className="loading-caption-in block">The clan arrives</span>
        </p>
      </div>
      <canvas ref={canvas} className="loader-stage" aria-hidden="true" />
    </div>
  );
}
