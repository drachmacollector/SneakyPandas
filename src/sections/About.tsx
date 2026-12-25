import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Mon, type MonKind } from "../art/Mon";
import { useJump } from "../lib/jump";
import { profiles } from "../data/content";

/**
 * The first thing under the hero: a short brief on who we are. The paper
 * sheet slides up over the pinned hero; the clan crest is inked on the left
 * (ring draws, emblem spins in like a stamp) while the introduction fills in
 * word by word on the right as you read down it. The studio's facts live one
 * section down, on the territory map.
 */
export function About({
  crest,
  mon,
  head,
  body,
  index,
  rail,
  railRight,
}: {
  crest: string;
  mon: MonKind;
  head: string;
  body: string[];
  index: string;
  rail: string;
  railRight?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { glide } = useJump();

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 62%" } });
      tl.from(q(".bd-crest-label"), { clipPath: "inset(0 50% 0 50%)", duration: 0.7, ease: "cut" })
        .from(q(".mon-ring"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut" }, 0)
        .from(q(".mon-core"), { scale: 0.2, rotation: -200, opacity: 0, svgOrigin: "100 100", duration: 1.1, ease: "back.out(1.5)" }, 0.25)
        .from(q(".ab-body"), { y: 28, opacity: 0, duration: 0.9, ease: "settle", stagger: 0.12 }, 0.5);

      // the twins trade places now and then; the mark looks the same either way up
      const turn = gsap
        .timeline({ repeat: -1, paused: true, defaults: { duration: 1.6, ease: "cut" } })
        .to(q(".ab-crest"), { rotation: 180 }, 3.4)
        .to(q(".ab-crest"), { rotation: 360 }, 8.4);
      ScrollTrigger.create({ trigger: q(".ab-crest")[0], start: "top bottom", end: "bottom top", onToggle: (self) => (self.isActive ? turn.play() : turn.pause()) });

      SplitText.create(q(".ab-head")[0] as HTMLElement, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.2 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: q(".ab-head")[0], start: "top 85%", end: "bottom 55%", scrub: true },
            },
          );
        },
      });
    },
    { scope: ref },
  );

  return (
    <Frame
      ref={ref}
      tone="paper"
      index={index}
      railLeft={rail}
      railRight={railRight}
      className="bd-overlap relative z-10 border-t"
      bodyClassName="pt-[clamp(3rem,8vh,5.5rem)] pb-[clamp(2.5rem,6vh,4rem)] px-[clamp(1.25rem,4vw,4rem)]"
    >
      <div className="grid items-center gap-[clamp(2.5rem,6vw,5rem)] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
        <div className="flex flex-col items-center gap-6">
          <p className="bd-crest-label t-label text-shu-deep">{crest}</p>
          <Mon kind={mon} className="ab-crest w-[clamp(11rem,22vw,19rem)]" title={crest.replace(/[[\]]/g, "").trim()} />
        </div>

        <div className="flex flex-col">
          <h2 className="ab-head t-wide text-shu" style={{ fontSize: "clamp(1.45rem, 2.9vw, 2.75rem)" }}>
            {head.split(/(Nakul|Siddhi)/).map((part, i) => {
              const who = part === "Nakul" ? "nakul" : part === "Siddhi" ? "siddhi" : null;
              if (!who) return <span key={i}>{part}</span>;
              const p = profiles.find((x) => x.id === who)!;
              return (
                <a
                  key={i}
                  href={`#${who}`}
                  className="relative inline-block"
                  data-cursor={p.first}
                  data-cursor-img={p.thumb}
                  onClick={(e) => {
                    e.preventDefault();
                    glide(who);
                  }}
                >
                  {part}
                </a>
              );
            })}
          </h2>

          <div className="mt-[clamp(1.25rem,3vh,2rem)] flex max-w-[56ch] flex-col gap-4">
            {body.map((p) => (
              <p key={p} className="ab-body t-body text-shu-deep">
                {p}
              </p>
            ))}
          </div>

        </div>
      </div>
    </Frame>
  );
}
