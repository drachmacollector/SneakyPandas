import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { home } from "../data/content";

/**
 * The five stones, pinned and scrubbed sideways. A brush line paints itself
 * along the path as the track slides; each stone stamps in (kanji spins up
 * from the paper) the moment the line reaches it. Phones get a vertical
 * path with the same stamps.
 */
export function Way({ index }: { index: string }) {
  const ref = useRef<HTMLElement>(null);
  const w = home.way;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(ref);

      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const track = q(".way-track")[0] as HTMLElement;
        const pin = q(".way-pin")[0] as HTMLElement;
        const dist = () => track.scrollWidth - pin.clientWidth;
        const slide = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(q(".way-brush"), { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${dist()}`, scrub: 0.6, invalidateOnRefresh: true } });
        q(".way-step").forEach((s) => {
          gsap
            .timeline({ scrollTrigger: { trigger: s, containerAnimation: slide, start: "left 72%", toggleActions: "play none none reverse" } })
            .from(s.querySelector(".way-kanji"), { scale: 0, rotation: -90, duration: 0.7, ease: "back.out(1.8)" })
            .from(s.querySelectorAll(".way-txt"), { y: 30, opacity: 0, duration: 0.6, ease: "settle", stagger: 0.08 }, 0.15);
        });
      });

      mm.add(`${MOTION_OK} and (max-width: 767px)`, () => {
        q(".way-step").forEach((s) => {
          gsap
            .timeline({ scrollTrigger: { trigger: s, start: "top 80%" } })
            .from(s.querySelector(".way-kanji"), { scale: 0, rotation: -90, duration: 0.7, ease: "back.out(1.8)" })
            .from(s.querySelectorAll(".way-txt"), { y: 24, opacity: 0, duration: 0.6, ease: "settle", stagger: 0.08 }, 0.15);
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Frame ref={ref} id="way" tone="paper" index={index} railLeft={w.rail} ruled bodyClassName="pt-[clamp(4rem,12vh,8rem)]">
      <div className="px-[clamp(1rem,3vw,3rem)]">
        <BigWord kicker={w.kicker} word={w.word} />
        <p className="t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{w.lead}</p>
      </div>
      <div className="way-pin relative overflow-hidden md:h-[100svh]">
        <div className="way-track relative flex flex-col gap-14 px-6 py-16 md:h-full md:w-max md:flex-row md:items-center md:gap-0 md:px-[8vw] md:py-0">
          <svg className="pointer-events-none absolute left-0 top-1/2 hidden h-40 w-full -translate-y-1/2 md:block" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="way-brush" d="M0 50 C80 10 160 90 250 50 C340 10 420 90 500 50 C580 10 660 90 750 50 C840 10 920 90 1000 50" fill="none" stroke="var(--color-shu)" strokeWidth="3" strokeLinecap="round" />
          </svg>
          {w.steps.map((s, i) => (
            <article key={s.title} className={`way-step relative flex shrink-0 flex-col items-center text-center md:w-[min(30rem,34vw)] md:px-10 ${i % 2 ? "md:translate-y-[14vh]" : "md:-translate-y-[14vh]"}`}>
              <span className="way-kanji t-jp grid aspect-square w-[clamp(6rem,11vw,9.5rem)] place-items-center rounded-full bg-shu text-[clamp(3rem,5.5vw,4.75rem)] leading-none text-paper">
                {s.kanji}
              </span>
              <p className="way-txt t-label mt-6 text-shu-deep">Stone {i + 1} of 5</p>
              <h3 className="way-txt t-wide mt-2 text-shu" style={{ fontSize: "clamp(1.3rem, 2.2vw, 2rem)" }}>
                {s.title}
              </h3>
              <p className="way-txt t-body mt-3 max-w-[30ch] text-shu-deep">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </Frame>
  );
}