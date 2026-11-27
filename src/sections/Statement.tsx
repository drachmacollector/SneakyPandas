import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Cartouche } from "../ui/Cartouche";
import { Ornament } from "../art/Mon";

/**
 * The introduction card. Its notched frame inks itself around the text, the
 * fan ornament opens, then the statement fills word by word as you read
 * down the page (scrubbed), like ink soaking into paper.
 */
export function Statement({ head, body, index, rail, railRight }: { head: string; body: string; index: string; rail: string; railRight?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  useGSAP(
    () => {
      if (prefersReduced() || !ready) return;
      const q = gsap.utils.selector(ref);
      const frame = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 70%" } });
      frame
        .from(q(".cartouche-line path"), {
          drawSVG: "50% 50%",
          duration: 1.6,
          ease: "power2.inOut",
          onComplete() {
            gsap.set(this.targets(), { clearProps: "strokeDasharray,strokeDashoffset" });
          },
        })
        .from(q(".orn-fill"), { scale: 0, svgOrigin: "60 46", duration: 0.8, ease: "back.out(1.8)" }, 0.3)
        .from(q(".orn-ray"), { drawSVG: "0%", duration: 0.5, stagger: 0.06 }, 0.7)
        .from(q(".st-body"), { y: 30, opacity: 0, duration: 0.9, ease: "settle" }, 0.6);

      SplitText.create(q(".st-head")[0] as HTMLElement, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: q(".st-head")[0], start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        },
      });
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <Frame ref={ref} tone="paper" index={index} railLeft={rail} railRight={railRight} bodyClassName="px-[clamp(0.75rem,3vw,3rem)] py-[clamp(2.5rem,7vh,5rem)]">
      <Cartouche r={22} onSized={() => setReady(true)} className="mx-auto flex max-w-[64rem] flex-col items-center px-[clamp(1.25rem,6vw,6rem)] py-[clamp(3.5rem,11vh,8rem)] text-center">
        <Ornament className="mb-8 w-[clamp(4rem,7vw,6rem)]" />
        <h2 className="st-head t-wide text-shu" style={{ fontSize: "clamp(1.45rem, 3.4vw, 3.25rem)" }}>
          {head}
        </h2>
        <p className="st-body t-body mx-auto mt-8 max-w-[44ch] text-shu-deep">{body}</p>
      </Cartouche>
    </Frame>
  );
}
