import { useRef } from "react";
import { canHover } from "../lib/device";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Cartouche } from "../ui/Cartouche";
import { Pattern } from "../art/Patterns";
import type { Card } from "../data/content";

/**
 * "Battle strategy" grid: framed woodblock cards whose looping geometric art
 * wipes up out of the frame, then the columns drift at different speeds as
 * you scroll past (scrubbed parallax). Hover speeds a card's art up and
 * lifts its caption.
 */
export function Arts({
  id,
  kicker,
  word,
  lead,
  cards,
  index,
  rail,
}: {
  id?: string;
  kicker: string;
  word: string;
  lead: string;
  cards: Card[];
  index: string;
  rail: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap.from(q(".arts-lead"), { y: 30, opacity: 0, duration: 0.9, ease: "settle", scrollTrigger: { trigger: q(".arts-lead")[0], start: "top 88%" } });
      const cardsEls = q(".arts-card");
      cardsEls.forEach((c, i) => {
        const art = c.querySelector(".arts-art");
        const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 88%" } });
        tl.from(c.firstElementChild, { opacity: 0, y: 60, duration: 0.9, ease: "settle", delay: (i % 4) * 0.09 })
          .fromTo(art, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "cut" }, "<0.1")
          .from(art?.firstElementChild ?? [], { yPercent: 30, scale: 1.2, duration: 1.2, ease: "settle" }, "<")
          .from(c.querySelectorAll(".arts-txt"), { y: 20, opacity: 0, duration: 0.7, ease: "settle", stagger: 0.06 }, "<0.4");
        // column drift; phones stack the cards, so there are no columns to drift
        if (window.innerWidth < 768) return;
        const speed = [-8, 6, -4, 9][i % 4];
        gsap.fromTo(c, { yPercent: -speed }, { yPercent: speed, ease: "none", scrollTrigger: { trigger: q(".arts-grid")[0], start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );

  const hover = (el: HTMLElement, on: boolean) => {
    if (!canHover || prefersReduced()) return;
    gsap.to(el.querySelector(".arts-art svg"), { scale: on ? 1.08 : 1, duration: 0.8, ease: "settle" });
    gsap.to(el.querySelector(".arts-inner"), { y: on ? -8 : 0, duration: 0.6, ease: "settle" });
  };

  const cols = cards.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3";
  return (
    <Frame ref={ref} id={id} tone="paper" index={index} railLeft={rail} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3.5rem,11vh,7rem)]">
      <BigWord kicker={kicker} word={word} />
      <p className="arts-lead t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{lead}</p>
      <ul className={`arts-grid mt-[clamp(2.5rem,6vh,4rem)] grid grid-cols-1 gap-[clamp(1rem,2vw,1.75rem)] ${cols}`}>
        {cards.map((c, i) => (
          <li
            key={c.title}
            className={`arts-card ${i % 2 ? "md:mt-[clamp(2rem,9vh,6rem)]" : ""}`}
            onMouseEnter={(e) => hover(e.currentTarget, true)}
            onMouseLeave={(e) => hover(e.currentTarget, false)}
          >
            <Cartouche r={18} className="p-[10px]">
              <div className="arts-inner">
                <div className="arts-art notch aspect-[3/4] overflow-hidden" style={{ ["--r" as string]: "16px" }}>
                  <Pattern kind={c.pattern} className="block h-full w-full" />
                </div>
                <div className="px-3 pb-5 pt-6 text-center">
                  <h3 className="arts-txt t-wide text-shu" style={{ fontSize: "clamp(1.1rem, 1.6vw, 1.5rem)" }}>
                    {c.title}
                  </h3>
                  <p className="arts-txt t-body mx-auto mt-3 max-w-[32ch] text-shu-deep">{c.body}</p>
                  {c.items && (
                    <ul className="arts-txt mt-4 flex flex-wrap justify-center gap-1.5">
                      {c.items.map((it) => (
                        <li key={it} className="t-label rounded-full border border-[var(--line)] px-3 py-1.5 text-[0.7rem] text-shu-deep">
                          {it}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Cartouche>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
