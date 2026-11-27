import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from "../lib/gsap";
import { useJump, type Dest } from "../lib/jump";
import { Mon } from "../art/Mon";

const LABEL: Record<Dest, { kana: string; name: string }> = {
  top: { kana: "こっそりパンダ", name: "SneakyPandas" },
  nakul: { kana: "ナクル", name: "Nakul" },
  siddhi: { kana: "シッディ", name: "Siddhi" },
  masters: { kana: "達人", name: "The masters" },
  conquests: { kana: "戦果", name: "The conquests" },
  pact: { kana: "契約", name: "The pact" },
};

/**
 * The curtain: a red panel wipes up over the page, the clan crest spins in,
 * the scroll moves underneath while covered, then the panel keeps
 * travelling up and off.
 */
export function Transition() {
  const ref = useRef<HTMLDivElement>(null);
  const [to, setTo] = useState<Dest>("top");
  const { registerCurtain } = useJump();

  useGSAP(() => {
    gsap.set(ref.current, { clipPath: "inset(100% 0 0 0)", visibility: "hidden" });
    registerCurtain((move, dest) => {
      setTo(dest);
      const q = gsap.utils.selector(ref.current);
      const r = prefersReduced() ? 0.01 : 1;
      gsap
        .timeline()
        .set(ref.current, { visibility: "visible" })
        .fromTo(ref.current, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.75 * r, ease: "cut" })
        .fromTo(q(".tr-mon"), { scale: 0.3, rotation: -140, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.7 * r, ease: "back.out(1.6)" }, 0.3 * r)
        .fromTo(q(".tr-word"), { yPercent: 110 }, { yPercent: 0, duration: 0.55 * r, ease: "settle", stagger: 0.06 }, "<0.1")
        .add(() => {
          move();
          ScrollTrigger.update();
        })
        .to(q(".tr-inner"), { yPercent: -30, opacity: 0, duration: 0.45 * r, ease: "power2.in" }, "+=0.35")
        .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: 0.85 * r, ease: "cut" }, "<0.1")
        .set(ref.current, { visibility: "hidden" })
        .set(q(".tr-inner"), { yPercent: 0, opacity: 1 });
    });
  });

  const l = LABEL[to];
  return (
    <div ref={ref} className="fixed inset-0 z-[80] grid place-items-center bg-shu text-paper" aria-hidden="true">
      <div className="tr-inner flex flex-col items-center gap-5">
        <Mon kind="studio" fg="var(--color-paper)" bg="var(--color-shu)" className="tr-mon w-[clamp(6rem,12vw,10rem)]" />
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
