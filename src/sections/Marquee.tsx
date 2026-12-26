import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from "../lib/gsap";
import { Mon } from "../art/Mon";

/**
 * Two counter-running banners of giant type. Scrolling throws them: speed
 * and lean follow scroll velocity, then ease back to a idle drift.
 */
export function Marquee({ words }: { words: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      const rows = q(".mq-track");
      const loops = rows.map((r, i) =>
        gsap
          .fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 38, ease: "none", repeat: -1, paused: true })
          // well into its run, so scrolling up has somewhere to rewind to
          .totalTime(38 * 50),
      );
      const skew = gsap.quickTo(rows, "skewX", { duration: 0.6, ease: "power3" });
      let speed = 1;
      let dir = 1;
      let leaning = false;
      // velocity decays back to an idle drift
      const settle = () => {
        speed += (1 - speed) * 0.06;
        loops.forEach((l) => l.timeScale(speed * dir));
        if (leaning && speed < 1.05) {
          leaning = false;
          skew(0);
        }
      };
      const st = ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          dir = v < 0 ? -1 : 1;
          speed = Math.max(speed, 1 + Math.min(Math.abs(v) / 220, 9));
          leaning = true;
          skew(gsap.utils.clamp(-12, 12, -v / 250));
        },
        // nothing runs, not even the decay, while the band is off screen
        onToggle: (self) => {
          loops.forEach((l) => l.paused(!self.isActive));
          if (self.isActive) gsap.ticker.add(settle);
          else gsap.ticker.remove(settle);
        },
      });
      // entry: the band swings flat as it arrives
      gsap.fromTo(ref.current, { rotation: -7, scale: 1.08 }, { rotation: -2, scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true } });
      return () => {
        st.kill();
        gsap.ticker.remove(settle);
      };
    },
    { scope: ref },
  );

  const run = (
    <>
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="t-giant px-[0.25em]">{w}</span>
          <Mon kind="studio" fg="var(--color-paper)" bg="var(--color-shu)" className="h-[0.55em] w-[0.55em] shrink-0" />
        </span>
      ))}
    </>
  );

  return (
    <div className="relative z-[1] overflow-hidden bg-paper py-[clamp(2rem,6vh,4rem)]" data-tone="paper" aria-hidden="true">
      <div ref={ref} className="origin-center -mx-[5vw] bg-shu py-3 text-paper" data-tone="red">
        {[0, 1].map((i) => (
          <div key={i} className={`overflow-hidden ${i ? "border-t border-paper/40" : ""}`}>
            <div className="mq-track flex w-max whitespace-nowrap py-1 text-[clamp(3rem,8vw,7.5rem)] leading-none">
              <div className="flex">{run}</div>
              <div className="flex">{run}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
