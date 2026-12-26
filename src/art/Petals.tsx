import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "../lib/gsap";
import { whenEntered } from "../lib/entrance";

/** Sakura petals and the odd bamboo leaf drifting through a red sky. */
const PETAL = "M0 -14 C8 -14 13 -6 11 4 C9 12 0 16 0 16 C0 16 -9 12 -11 4 C-13 -6 -8 -14 0 -14 Z M0 -14 L-3 -9 L0 -10 L3 -9 Z";
const LEAF = "M0 -22 C7 -10 7 10 0 22 C-7 10 -7 -10 0 -22 Z";

const FILLS = ["var(--color-blush)", "var(--color-paper)", "var(--color-shu-dark)", "var(--color-blush)"];

/**
 * Every petal moves by its own transform alone (the flip included), so the
 * browser can slide it around without repainting anything. The whole sky
 * stops, and leaves the page, once its section has been covered.
 */
export function Petals({ count = 16, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sky = ref.current;
      if (!sky || prefersReduced()) return;
      const items = gsap.utils.toArray<SVGElement>(".petal", sky);
      const flights: gsap.core.Timeline[] = [];
      let live = true;
      let on = false;

      const fall = (i: number, from = 0) => {
        if (!live) return;
        const el = items[i];
        const w = sky.clientWidth;
        const h = sky.clientHeight;
        const x0 = gsap.utils.random(-0.1, 1.0) * w;
        const size = gsap.utils.random(0.6, 1.25);
        const dur = gsap.utils.random(7, 13);
        const flip = gsap.utils.random(0.9, 1.8);
        flights[i]?.kill();
        flights[i] = gsap
          .timeline({ paused: !on, onComplete: () => fall(i) })
          .fromTo(el, { y: -60 }, { y: h + 80, duration: dur, ease: "none" }, 0)
          .fromTo(el, { x: x0 }, { x: x0 + gsap.utils.random(120, 340), duration: dur, ease: "sine.inOut" }, 0)
          .fromTo(el, { rotation: gsap.utils.random(0, 360) }, { rotation: `+=${gsap.utils.random(180, 540)}`, duration: dur, ease: "none" }, 0)
          .set(el, { scaleY: size }, 0)
          .fromTo(el, { scaleX: size }, { scaleX: -size, duration: flip, repeat: Math.ceil(dur / flip), yoyo: true, ease: "sine.inOut" }, 0)
          .time(from * dur);
      };

      let entered = false;
      const sync = () => {
        on = entered && st.isActive;
        sky.style.visibility = on ? "" : "hidden";
        flights.forEach((f) => f.paused(!on));
      };
      // the next section slides up over the hero, so it is out of sight a
      // little before it has scrolled away
      const st = ScrollTrigger.create({ trigger: sky.closest("section"), start: "top bottom", end: "bottom 60%", onToggle: sync });
      const cancel = whenEntered(() => {
        entered = true;
        // some are already mid-air as the page is revealed, the rest follow
        items.forEach((_, i) => (i % 2 ? gsap.delayedCall(i * 0.5, fall, [i]) : fall(i, gsap.utils.random(0.05, 0.7))));
        sync();
      });

      return () => {
        live = false;
        cancel();
        flights.forEach((f) => f.kill());
      };
    },
    { scope: ref, dependencies: [count] },
  );

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="petal absolute left-0 top-0 h-8 w-8 overflow-visible" viewBox="-20 -24 40 48" style={{ transform: "translateY(-80px)" }}>
          <path d={i % 7 === 6 ? LEAF : PETAL} fill={i % 7 === 6 ? "var(--color-ink)" : FILLS[i % FILLS.length]} fillRule="evenodd" />
        </svg>
      ))}
    </div>
  );
}
