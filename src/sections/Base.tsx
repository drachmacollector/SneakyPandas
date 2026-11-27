import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Cartouche } from "../ui/Cartouche";

/**
 * "Capital / base": a red field that unrolls sideways across the frame
 * (scrubbed clip-path), carrying a visual on the left and a paper card on the
 * right that drifts against the scroll.
 */
export function Base({
  head,
  body,
  visual,
  index,
  rail,
  railRight,
}: {
  head: string;
  body: string;
  visual: ReactNode;
  index: string;
  rail: string;
  railRight?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".base-field"),
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 45%", scrub: 0.5 } },
      );
      gsap.fromTo(q(".base-card"), { yPercent: 18 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(q(".base-line"), {
        yPercent: 105,
        duration: 0.9,
        ease: "settle",
        stagger: 0.08,
        scrollTrigger: { trigger: q(".base-card")[0], start: "top 75%" },
      });
    },
    { scope: ref },
  );

  return (
    <Frame ref={ref} tone="paper" index={index} railLeft={rail} railRight={railRight} bodyClassName="pt-0 pb-[clamp(1.5rem,4vh,2.5rem)]">
      <div className="base-field relative grid overflow-hidden bg-shu md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" data-tone="red">
        <div className="relative min-h-[26rem] md:min-h-[40rem]">{visual}</div>
        <div className="relative flex items-center p-[clamp(1rem,3vw,2.5rem)]">
          <Cartouche
            r={20}
            double={8}
            stroke="color-mix(in oklab, var(--color-shu) 60%, transparent)"
            className="base-card notch w-full bg-paper px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2.5rem,8vh,5rem)] text-center"
            style={{ ["--r" as string]: "20px" }}
          >
            <h2 className="t-wide text-shu" style={{ fontSize: "clamp(1.35rem, 2.5vw, 2.4rem)" }}>
              {head.split(" ").reduce<string[][]>((acc, w, i) => {
                const row = Math.floor(i / 3);
                (acc[row] ||= []).push(w);
                return acc;
              }, []).map((ws, i) => (
                <span key={i} className="split-mask block">
                  <span className="base-line block">{ws.join(" ")}</span>
                </span>
              ))}
            </h2>
            <p className="t-body mx-auto mt-6 max-w-[40ch] text-shu-deep">{body}</p>
          </Cartouche>
        </div>
      </div>
    </Frame>
  );
}
