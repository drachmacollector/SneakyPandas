import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";

/**
 * The poster headline: a small wide kicker over one giant Anton word whose
 * letters climb out of a baseline mask in random order, tied to scroll.
 */
type Props = {
  kicker?: string;
  word: string;
  /** font-size for the giant word */
  size?: string;
  className?: string;
  as?: "h1" | "h2";
};

export function BigWord({ kicker, word, size = "clamp(4.25rem, 17.5vw, 16.5rem)", className = "", as = "h2" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const Tag = as;

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const chars = gsap.utils.toArray<HTMLElement>(".bw-char", ref.current);
      const kickerEl = ref.current?.querySelector<HTMLElement>(".bw-kicker");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 92%", end: "top 42%", scrub: 0.6 },
      });
      if (kickerEl) {
        tl.fromTo(
          kickerEl,
          { clipPath: "inset(0 0 100% 0)", yPercent: 60 },
          { clipPath: "inset(0 0 0% 0)", yPercent: 0, ease: "power2.out", duration: 0.35 },
          0,
        );
      }
      if (chars.length) {
        tl.fromTo(
          chars,
          { yPercent: 112 },
          { yPercent: 0, ease: "power3.out", duration: 0.7, stagger: { each: 0.06, from: "random" } },
          kickerEl ? 0.12 : 0,
        );
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`text-center ${className}`}>
      {kicker && (
        <p className="bw-kicker t-wide mb-[0.2em]" style={{ fontSize: "clamp(1.2rem, 2.3vw, 2.25rem)" }}>
          {kicker}
        </p>
      )}
      <Tag className="t-giant text-shu" aria-label={kicker ? `${kicker} ${word}` : word} style={{ fontSize: size }}>
        <span className="split-mask inline-block pb-[0.04em]" aria-hidden="true">
          {[...word].map((c, i) => (
            <span key={i} className="bw-char inline-block will-change-transform">
              {c === " " ? " " : c}
            </span>
          ))}
        </span>
      </Tag>
    </div>
  );
}
