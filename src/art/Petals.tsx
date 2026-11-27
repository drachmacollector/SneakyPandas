import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";

/** Sakura petals and the odd bamboo leaf drifting through a red sky. */
const PETAL = "M0 -14 C8 -14 13 -6 11 4 C9 12 0 16 0 16 C0 16 -9 12 -11 4 C-13 -6 -8 -14 0 -14 Z M0 -14 L-3 -9 L0 -10 L3 -9 Z";
const LEAF = "M0 -22 C7 -10 7 10 0 22 C-7 10 -7 -10 0 -22 Z";

const FILLS = ["var(--color-blush)", "var(--color-paper)", "var(--color-shu-dark)", "var(--color-blush)"];

export function Petals({ count = 16, className = "" }: { count?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const items = gsap.utils.toArray<HTMLElement>(".petal", ref.current);
      items.forEach((el, i) => {
        const fall = () => {
          const w = ref.current?.clientWidth ?? 1200;
          const h = ref.current?.clientHeight ?? 900;
          const x0 = gsap.utils.random(-0.1, 1.0) * w;
          gsap.set(el, { x: x0, y: -60, rotation: gsap.utils.random(0, 360), scale: gsap.utils.random(0.6, 1.25) });
          const dur = gsap.utils.random(7, 13);
          gsap.to(el, { y: h + 80, duration: dur, ease: "none", onComplete: fall });
          gsap.to(el, { x: x0 + gsap.utils.random(120, 340), duration: dur, ease: "sine.inOut" });
          gsap.to(el, { rotation: `+=${gsap.utils.random(180, 540)}`, duration: dur, ease: "none" });
          gsap.fromTo(el.firstElementChild, { scaleX: 1 }, { scaleX: -1, duration: gsap.utils.random(0.9, 1.8), repeat: Math.ceil(dur), yoyo: true, ease: "sine.inOut" });
        };
        gsap.delayedCall(i * 0.7 + gsap.utils.random(0, 0.6), fall);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="petal absolute left-0 top-0 h-8 w-8 overflow-visible" viewBox="-20 -24 40 48" style={{ transform: "translateY(-80px)" }}>
          <g>
            <path d={i % 7 === 6 ? LEAF : PETAL} fill={i % 7 === 6 ? "var(--color-ink)" : FILLS[i % FILLS.length]} fillRule="evenodd" />
          </g>
        </svg>
      ))}
    </div>
  );
}
