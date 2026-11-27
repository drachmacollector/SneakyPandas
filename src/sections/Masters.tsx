import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Link, type Route } from "../lib/router";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Cartouche } from "../ui/Cartouche";
import { PandaWarrior, type PandaVariant } from "../art/PandaWarrior";
import { armorTimeline } from "../art/armor";

export type MasterCard = { route: Route; panda: PandaVariant; name: string; role: string };

/**
 * "Explore more": framed portraits. The pandas climb up into their frames as
 * you scroll in (scrubbed); hovering one suits it up in full armour against a
 * blooming red disc, and the click carries you through the curtain.
 */
export function Masters({
  id,
  kicker,
  word,
  cards,
  index,
  rail,
  railRight,
}: {
  id?: string;
  kicker: string;
  word: string;
  cards: MasterCard[];
  index: string;
  rail: string;
  railRight?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const tls = useRef(new Map<Element, gsap.core.Timeline>());

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      tls.current.clear();
      q(".ms-card").forEach((c) => {
        const svg = c.querySelector("svg.ms-panda");
        if (svg) tls.current.set(c, armorTimeline(svg));
      });
      if (prefersReduced()) return;
      q(".ms-card").forEach((c, i) => {
        gsap.fromTo(
          c.querySelector(".ms-rise"),
          { yPercent: 62 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: c, start: `top ${92 - i * 4}%`, end: "center 55%", scrub: 0.6 } },
        );
      });
      gsap.from(q(".ms-name"), { yPercent: 110, duration: 0.8, ease: "settle", stagger: 0.1, scrollTrigger: { trigger: q(".ms-grid")[0], start: "top 60%" } });
    },
    { scope: ref },
  );

  const hover = contextSafe((card: HTMLElement, on: boolean) => {
    const tl = tls.current.get(card);
    if (!tl) return;
    const reduce = prefersReduced();
    if (on) tl.timeScale(reduce ? 50 : 1.15).play();
    else tl.timeScale(reduce ? 50 : 1.6).reverse();
    gsap.to(card.querySelector(".ms-disc"), { scale: on ? 1 : 0, duration: reduce ? 0 : 0.7, ease: on ? "back.out(1.4)" : "power2.in", overwrite: true });
    gsap.to(card.querySelectorAll(".ms-ring"), { scale: on ? 1 : 0.6, opacity: on ? 1 : 0, duration: reduce ? 0 : 0.8, stagger: 0.06, ease: "settle", overwrite: true });
  });

  return (
    <Frame ref={ref} id={id} tone="paper" index={index} railLeft={rail} railRight={railRight} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(4rem,12vh,8rem)] pb-[clamp(3rem,8vh,5rem)]">
      <BigWord kicker={kicker} word={word} />
      <ul className="ms-grid mx-auto mt-[clamp(2.5rem,7vh,4rem)] grid max-w-[64rem] grid-cols-1 gap-[clamp(0.75rem,1.6vw,1.25rem)] sm:grid-cols-2">
        {cards.map((c) => (
          <li key={c.route}>
            <Link
              to={c.route}
              className="ms-card block"
              data-cursor="Enter"
              onMouseEnter={(e) => hover(e.currentTarget, true)}
              onMouseLeave={(e) => hover(e.currentTarget, false)}
              onFocus={(e) => hover(e.currentTarget, true)}
              onBlur={(e) => hover(e.currentTarget, false)}
            >
              <Cartouche r={18} className="p-[10px]">
                <div className="notch relative aspect-[5/5.4] overflow-hidden bg-paper-dim" style={{ ["--r" as string]: "16px" }}>
                  <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                    <span className="ms-disc absolute aspect-square w-[78%] scale-0 rounded-full bg-shu" style={{ top: "6%" }} />
                    {[96, 116].map((s) => (
                      <span key={s} className="ms-ring absolute aspect-square rounded-full border-2 border-shu opacity-0" style={{ width: `${s}%`, top: `${6 - (s - 78) / 2}%` }} />
                    ))}
                  </div>
                  <div className="ms-rise absolute inset-x-[4%] bottom-0">
                    <PandaWarrior variant={c.panda} className="ms-panda block h-auto w-full" />
                  </div>
                </div>
              </Cartouche>
              <div className="mt-5 text-center">
                <span className="split-mask block">
                  <span className="ms-name t-wide block text-shu" style={{ fontSize: "clamp(1.3rem, 2.4vw, 2.1rem)" }}>
                    {c.name}
                  </span>
                </span>
                <span className="t-label mt-1 block text-shu-deep">{c.role}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
