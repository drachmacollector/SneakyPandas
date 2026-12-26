import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";

/**
 * Looping geometric card art (viewBox 300×400). Each kind owns a tiny GSAP
 * loop that only runs while the card is on screen. Redrawing a card is dear on
 * a phone, so there only the one crossing the middle of the screen moves.
 */
export type PatternKind = "orbit" | "blocks" | "coins" | "waves" | "gourd" | "eclipse";

const ink = "var(--color-ink)";
const paper = "var(--color-paper)";
const shu = "var(--color-shu)";

export function Pattern({ kind, className }: { kind: PatternKind; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(svg);
      const tl = gsap.timeline({ repeat: -1, paused: true });

      if (kind === "orbit") {
        tl.to(q(".p-orbit"), { rotation: "+=90", svgOrigin: "150 200", duration: 1.1, ease: "power3.inOut" })
          .to(q(".p-flower"), { rotation: "+=45", svgOrigin: "150 200", duration: 1.1, ease: "power3.inOut" }, "<")
          .to({}, { duration: 0.5 });
      }
      if (kind === "blocks") {
        tl.to(q(".p-row-a"), { x: 60, duration: 0.9, ease: "power3.inOut" })
          .to(q(".p-row-b"), { x: -60, duration: 0.9, ease: "power3.inOut" }, "<0.15")
          .to({}, { duration: 0.4 })
          .to(q(".p-row-a"), { x: 0, duration: 0.9, ease: "power3.inOut" })
          .to(q(".p-row-b"), { x: 0, duration: 0.9, ease: "power3.inOut" }, "<0.15")
          .to({}, { duration: 0.4 });
      }
      if (kind === "coins") {
        tl.to(q(".p-coin"), {
          scaleX: 0,
          transformOrigin: "50% 50%",
          duration: 0.35,
          ease: "power2.in",
          stagger: 0.18,
          yoyo: true,
          repeat: 1,
        }).to({}, { duration: 0.8 });
      }
      if (kind === "waves") {
        const base = (i: number) => (i % 2 ? -30 : 0);
        tl.fromTo(q(".p-wave-row"), { x: base }, { x: (i: number) => base(i) - 60, duration: 2.4, ease: "none" });
      }
      if (kind === "gourd") {
        tl.to(q(".p-ball"), { y: -150, duration: 0.6, ease: "power2.out" })
          .to(q(".p-ball"), { y: 0, duration: 0.55, ease: "bounce.out" })
          .to({}, { duration: 0.6 });
      }
      if (kind === "eclipse") {
        tl.to(q(".p-lens"), { scaleX: 0.08, transformOrigin: "50% 50%", duration: 0.7, ease: "power3.inOut", stagger: 0.08 })
          .to(q(".p-lens"), { scaleX: 1, duration: 0.7, ease: "power3.inOut", stagger: 0.08 })
          .to({}, { duration: 0.4 });
      }

      const phone = window.innerWidth < 768;
      ScrollTrigger.create({
        trigger: svg,
        start: phone ? "top 50%" : "top bottom",
        end: phone ? "bottom 50%" : "bottom top",
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      });
    },
    { scope: ref, dependencies: [kind] },
  );

  return (
    <svg ref={ref} viewBox="0 0 300 400" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {kind === "orbit" && (
        <g>
          <rect width="300" height="400" fill={shu} />
          <g className="p-orbit">
            {[
              [72, 120],
              [228, 120],
              [72, 280],
              [228, 280],
            ].map(([x, y]) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r="38" fill={ink} />
            ))}
          </g>
          <g className="p-flower">
            {[0, 90, 180, 270].map((r) => (
              <circle key={r} cx="150" cy="168" r="34" transform={`rotate(${r} 150 200)`} fill={paper} />
            ))}
            <circle cx="150" cy="200" r="34" fill={paper} />
          </g>
        </g>
      )}

      {kind === "blocks" && (
        <g>
          <rect width="300" height="400" fill={paper} />
          {[0, 1, 2, 3].map((r) => (
            <g key={r} className={r % 2 ? "p-row-b" : "p-row-a"} transform={`translate(0 ${r * 100})`}>
              <rect x="-60" y="0" width="120" height="100" fill={r % 2 ? ink : shu} />
              <rect x="60" y="0" width="120" height="100" fill={r % 2 ? shu : paper} />
              <rect x="180" y="0" width="120" height="100" fill={r % 2 ? paper : ink} />
              <rect x="300" y="0" width="120" height="100" fill={r % 2 ? ink : shu} />
              <circle cx={r % 2 ? 120 : 240} cy="50" r="28" fill={r % 2 ? ink : shu} />
              <rect x={r % 2 ? 200 : 90} y="62" width="22" height="38" fill={paper} />
            </g>
          ))}
        </g>
      )}

      {kind === "coins" && (
        <g>
          <rect width="300" height="400" fill={ink} />
          {[90, 200, 310].map((y) => (
            <g key={y} className="p-coin">
              <circle cx="150" cy={y} r="48" fill={paper} />
              <rect x="133" y={y - 17} width="34" height="34" fill={ink} />
              <circle cx="150" cy={y} r="48" fill="none" stroke={shu} strokeWidth="6" />
            </g>
          ))}
        </g>
      )}

      {kind === "waves" && (
        <g>
          <rect width="300" height="400" fill={shu} />
          {Array.from({ length: 9 }).map((_, row) => (
            <g key={row} className="p-wave-row" transform={`translate(0 ${row * 48 + 20})`}>
              {Array.from({ length: 7 }).map((_, i) => (
                <g key={i} transform={`translate(${i * 60} 0)`}>
                  <circle cx="0" cy="40" r="30" fill={row % 2 ? paper : ink} />
                  <circle cx="0" cy="40" r="20" fill={shu} />
                  <circle cx="0" cy="40" r="10" fill={row % 2 ? paper : ink} />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}

      {kind === "gourd" && (
        <g>
          <rect width="300" height="400" fill={ink} />
          <path d="M120 40 L180 40 L176 110 C176 150 250 190 250 280 C250 350 205 400 150 400 C95 400 50 350 50 280 C50 190 124 150 124 110 Z" fill={shu} />
          <circle className="p-ball" cx="150" cy="300" r="32" fill={paper} />
        </g>
      )}

      {kind === "eclipse" && (
        <g>
          <rect width="300" height="400" fill={shu} />
          {[100, 200, 300].map((y) =>
            [100, 200].map((x) => (
              <g key={`${x}${y}`}>
                <circle cx={x} cy={y - 10} r="42" fill={ink} />
                <ellipse className="p-lens" cx={x} cy={y - 10} rx="16" ry="38" fill={paper} />
              </g>
            )),
          )}
        </g>
      )}
    </svg>
  );
}
