import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from "../lib/gsap";
import { useRouter, type Route } from "../lib/router";
import { scrollToTarget } from "../lib/scroll";
import { Mon } from "../art/Mon";

const LABEL: Record<Route, { kana: string; name: string; mon: "studio" | "nakul" | "siddhi" }> = {
  home: { kana: "こっそりパンダ", name: "SneakyPandas", mon: "studio" },
  nakul: { kana: "ナクル", name: "Nakul", mon: "nakul" },
  siddhi: { kana: "シッディ", name: "Siddhi", mon: "siddhi" },
};

/**
 * Page curtain: a red panel wipes up over the page, the destination's crest
 * spins in, the route swaps underneath, then the panel keeps travelling up
 * and off — the new hero is already mid-entrance when it clears.
 */
export function Transition() {
  const ref = useRef<HTMLDivElement>(null);
  const [to, setTo] = useState<Route>("home");
  const { registerCurtain } = useRouter();

  useGSAP(() => {
    gsap.set(ref.current, { clipPath: "inset(100% 0 0 0)", visibility: "hidden" });
    registerCurtain((swap, dest) => {
      setTo(dest);
      const q = gsap.utils.selector(ref.current);
      const reduce = prefersReduced();
      gsap
        .timeline()
        .set(ref.current, { visibility: "visible" })
        .fromTo(ref.current, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: reduce ? 0.01 : 0.7, ease: "cut" })
        .fromTo(q(".tr-mon"), { scale: 0.3, rotation: -140, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: reduce ? 0.01 : 0.6, ease: "back.out(1.6)" }, reduce ? 0 : 0.3)
        .fromTo(q(".tr-word"), { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0.01 : 0.5, ease: "settle", stagger: 0.06 }, "<0.1")
        .add(() => {
          swap();
          requestAnimationFrame(() => {
            window.scrollTo(0, 0);
            scrollToTarget(0, true);
            ScrollTrigger.refresh();
            const h = window.location.hash;
            if (h) setTimeout(() => scrollToTarget(h, true), 120);
          });
        })
        .to(q(".tr-inner"), { yPercent: -30, opacity: 0, duration: reduce ? 0.01 : 0.45, ease: "power2.in" }, "+=0.25")
        .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: reduce ? 0.01 : 0.8, ease: "cut" }, "<0.1")
        .set(ref.current, { visibility: "hidden" })
        .set(q(".tr-inner"), { yPercent: 0, opacity: 1 });
    });
  });

  const l = LABEL[to];
  return (
    <div ref={ref} className="fixed inset-0 z-[80] grid place-items-center bg-shu text-paper" aria-hidden="true">
      <div className="tr-inner flex flex-col items-center gap-5">
        <Mon kind={l.mon} fg="var(--color-paper)" bg="var(--color-shu)" className="tr-mon w-[clamp(6rem,12vw,10rem)]" />
        <span className="split-mask block">
          <span className="tr-word t-jp block text-[clamp(1.2rem,2.2vw,1.9rem)]">{l.kana}</span>
        </span>
        <span className="split-mask block">
          <span className="tr-word t-giant block text-[clamp(3.5rem,9vw,8rem)]">{l.name}</span>
        </span>
      </div>
    </div>
  );
}
