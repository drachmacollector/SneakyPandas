import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Mon, type MonKind } from "../art/Mon";
import type { Stat } from "../data/content";

/**
 * The paper sheet that slides up over the pinned hero: the clan crest is
 * inked (ring draws, emblem spins in like a stamp) while the six stats roll
 * up out of their masks, column by column.
 */
export function Biodata({ crest, mon, stats, index, rail }: { crest: string; mon: MonKind; stats: Stat[]; index: string; rail: string }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 62%" } });
      tl.from(q(".bd-crest-label"), { clipPath: "inset(0 50% 0 50%)", duration: 0.7, ease: "cut" })
        .from(q(".mon-ring"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut" }, 0)
        .from(q(".mon-core"), { scale: 0.2, rotation: -200, opacity: 0, svgOrigin: "100 100", duration: 1.1, ease: "back.out(1.5)" }, 0.25)
        .from(q(".bd-stat-label"), { yPercent: 110, duration: 0.6, ease: "settle", stagger: 0.07 }, 0.2)
        .from(q(".bd-stat-value"), { yPercent: 110, duration: 0.85, ease: "settle", stagger: 0.07 }, 0.3)
        .from(q(".bd-rule"), { scaleX: 0, duration: 1, ease: "cut", stagger: 0.07 }, 0.3);
    },
    { scope: ref },
  );

  return (
    <Frame ref={ref} tone="paper" index={index} railLeft={rail} className="bd-overlap relative z-10 border-t" bodyClassName="pt-[clamp(3rem,8vh,5.5rem)] pb-[clamp(2rem,5vh,3.5rem)] px-[clamp(1.25rem,4vw,4rem)]">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col items-center gap-6">
          <p className="bd-crest-label t-label text-shu-deep">{crest}</p>
          <Mon kind={mon} className="w-[clamp(11rem,22vw,19rem)]" title={crest.replace(/[[\]]/g, "").trim()} />
        </div>
        <dl className="grid grid-cols-2 gap-x-[clamp(1rem,3vw,3rem)] gap-y-[clamp(1.75rem,4vh,3rem)] text-center">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <dt className="split-mask">
                <span className="bd-stat-label t-label block text-shu-deep">{s.label}</span>
              </dt>
              <dd className="split-mask mt-2">
                <span className="bd-stat-value t-wide block text-shu" style={{ fontSize: "clamp(1.05rem, 2.1vw, 2rem)" }}>
                  {s.value}
                  {s.value2 && (
                    <>
                      <span className="mx-[0.4em] inline-block w-[1.2em] translate-y-[-0.28em] border-t-[0.09em] border-current align-middle" aria-hidden="true" />
                      <span className="sr-only"> to </span>
                      {s.value2}
                    </>
                  )}
                </span>
              </dd>
              <span className="bd-rule mt-4 block h-px w-12 origin-center bg-[var(--line)]" aria-hidden="true" />
            </div>
          ))}
        </dl>
      </div>
    </Frame>
  );
}
