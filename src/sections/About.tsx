import { useRef } from "react";
import { gsap, useGSAP, SplitText, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Mon, type MonKind } from "../art/Mon";
import { useJump } from "../lib/jump";
import { profiles, type Stat } from "../data/content";

/**
 * The first thing under the hero: a short brief on who we are. The paper
 * sheet slides up over the pinned hero; the clan crest is inked on the left
 * (ring draws, emblem spins in like a stamp) while the introduction fills in
 * word by word on the right as you read down it, and the fact sheet rolls up
 * out of its masks.
 */
export function About({
  crest,
  mon,
  head,
  body,
  facts,
  index,
  rail,
  railRight,
}: {
  crest: string;
  mon: MonKind;
  head: string;
  body: string[];
  facts: Stat[];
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
        .from(q(".ab-body"), { y: 28, opacity: 0, duration: 0.9, ease: "settle", stagger: 0.12 }, 0.5)
        .from(q(".bd-stat-label"), { yPercent: 110, duration: 0.6, ease: "settle", stagger: 0.07 }, 0.7)
        .from(q(".bd-stat-value"), { yPercent: 110, duration: 0.85, ease: "settle", stagger: 0.07 }, 0.8)
        .from(q(".bd-rule"), { scaleX: 0, duration: 1, ease: "cut", stagger: 0.07 }, 0.8);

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
          <Mon kind={mon} className="w-[clamp(11rem,22vw,19rem)]" title={crest.replace(/[[\]]/g, "").trim()} />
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
                  className="u-line relative inline-block"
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

          <dl className="mt-[clamp(1.75rem,4vh,2.75rem)] grid grid-cols-2 gap-x-[clamp(1rem,3vw,2.5rem)] gap-y-[clamp(1.25rem,3vh,2rem)] border-t pt-[clamp(1.25rem,3vh,2rem)] sm:grid-cols-3" style={{ borderColor: "var(--line)" }}>
            {facts.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="split-mask">
                  <span className="bd-stat-label t-label block text-shu-deep">{s.label}</span>
                </dt>
                <dd className="split-mask mt-1.5">
                  <span className="bd-stat-value t-wide block text-shu" style={{ fontSize: "clamp(0.95rem, 1.45vw, 1.35rem)" }}>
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
                <span className="bd-rule mt-3 block h-px w-10 origin-left bg-[var(--line)]" aria-hidden="true" />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Frame>
  );
}
