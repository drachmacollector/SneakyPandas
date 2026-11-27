import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { useRouter } from "../lib/router";
import { PandaWarrior, type PandaVariant } from "../art/PandaWarrior";
import { Petals } from "../art/Petals";

type Props = {
  kana: string;
  lines: readonly [string, string] | readonly string[];
  variant: PandaVariant;
  railLeft: string;
  railRight: string;
  index: string;
  title: string;
};

/**
 * The pinned title card. On load the name climbs out of its masks and the
 * panda rises into frame. On scroll (scrubbed) the name is shoved up and out,
 * the panda grows, its hat lifts off and the armour assembles piece by piece:
 * neck guard unfurls, helmet drops, crest blooms, mask and throat guard slide
 * on, chest plate rises and the shoulder plates swing in. Then the next
 * section slides up over the still-pinned scene.
 */
export function Hero({ kana, lines, variant, railLeft, railRight, index, title }: Props) {
  const root = useRef<HTMLElement>(null);
  const { visit } = useRouter();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const wrap = q(".hero-char")[0] as HTMLElement;
      const reduce = prefersReduced();
      const pupils = q(".pw-pupils");

      if (reduce) {
        gsap.set(q(".hero-intro"), { opacity: 1 });
        return;
      }

      /* ── entrance ─────────────────────────────────────────────── */
      const delay = visit > 0 ? 0.9 : 0.25;
      const intro = gsap.timeline({ delay });
      intro
        .set(q(".hero-intro"), { opacity: 1 })
        .from(q(".hero-kana"), { yPercent: 110, duration: 0.8, ease: "settle" })
        .from(q(".hero-line-1 .hc"), { yPercent: 110, duration: 1.0, ease: "settle", stagger: 0.045 }, 0.1)
        .from(q(".hero-line-2 .hc"), { yPercent: 110, duration: 1.0, ease: "settle", stagger: 0.045 }, 0.22)
        .from(wrap, { yPercent: 38, duration: 1.3, ease: "expo.out" }, 0.3)
        .from(q(".pw-hat-in"), { y: -120, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 0.75)
        .from(q(".hero-rail"), { opacity: 0, duration: 0.8 }, 0.5);

      /* ── eyes: follow the pointer, blink now and then ───────────── */
      const px = gsap.quickTo(pupils, "x", { duration: 0.5, ease: "power3" });
      const py = gsap.quickTo(pupils, "y", { duration: 0.5, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        px(gsap.utils.clamp(-9, 9, ((e.clientX / window.innerWidth) * 2 - 1) * 9));
        py(gsap.utils.clamp(-6, 6, ((e.clientY / window.innerHeight) * 2 - 1) * 6));
      };
      window.addEventListener("pointermove", onMove);
      let blinkCall: gsap.core.Tween;
      const blink = () => {
        gsap.fromTo(q(".pw-lids"), { scaleY: 0 }, { scaleY: 1, duration: 0.09, yoyo: true, repeat: 1, ease: "power1.in" });
        blinkCall = gsap.delayedCall(gsap.utils.random(2.2, 5), blink);
      };
      blinkCall = gsap.delayedCall(2.2, blink);

      /* ── armour-up, scrubbed ───────────────────────────────────── */
      const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) * 16 || 84;
      const endScale = () => (window.innerWidth < 768 ? 1.12 : 1.12);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (window.innerWidth < 768 ? 0.85 : 0.95)}`,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      tl.to(q(".hero-line-1 .hc"), { yPercent: -112, duration: 0.3, stagger: { each: 0.02, from: "center" }, ease: "power2.in" }, 0)
        .to(q(".hero-line-2 .hc"), { yPercent: -112, duration: 0.3, stagger: { each: 0.02, from: "center" }, ease: "power2.in" }, 0.06)
        .to(q(".hero-kana"), { yPercent: -110, duration: 0.2, ease: "power2.in" }, 0)
        .to(
          wrap,
          {
            scale: endScale,
            y: () => {
              const s = endScale();
              const f = 0.18;
              return navH() + 16 - (wrap.offsetTop + f * wrap.offsetHeight * s);
            },
            duration: 0.75,
            ease: "power1.inOut",
          },
          0,
        )
        .fromTo(q(".pw-hat"), { y: 0, opacity: 1 }, { y: -140, opacity: 0, duration: 0.12, ease: "power2.in", immediateRender: false }, 0.06)
        .fromTo(q(".pw-shikoro"), { opacity: 1, scaleY: 0, svgOrigin: "400 452" }, { scaleY: 1, duration: 0.2, ease: "back.out(1.4)" }, 0.18)
        .fromTo(q(".pw-kabuto"), { opacity: 0, y: -560 }, { opacity: 1, duration: 0.01 }, 0.14)
        .to(q(".pw-kabuto"), { y: 0, duration: 0.22, ease: "bounce.out" }, 0.14)
        .fromTo(q(".pw-ears-top"), { opacity: 0, scale: 0.4, svgOrigin: "400 330" }, { opacity: 1, scale: 1, duration: 0.1, ease: "back.out(3)" }, 0.34)
        .fromTo(q(".pw-maedate"), { opacity: 1, scale: 0, rotation: -25, svgOrigin: "400 470" }, { scale: 1, rotation: 0, duration: 0.18, ease: "back.out(2.2)" }, 0.38)
        .fromTo(q(".pw-menpo"), { opacity: 0, y: 140 }, { opacity: 1, y: 0, duration: 0.16, ease: "power3.out" }, 0.42)
        .fromTo(q(".pw-yodare"), { opacity: 1, scaleY: 0, svgOrigin: "400 690" }, { scaleY: 1, duration: 0.14, ease: "power2.out" }, 0.48)
        .fromTo(q(".pw-do"), { opacity: 0, y: 320 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out" }, 0.5)
        .fromTo(q(".pw-sode-l"), { opacity: 0, x: -260, rotation: -42, svgOrigin: "290 800" }, { opacity: 1, x: 0, rotation: 0, duration: 0.22, ease: "back.out(1.3)" }, 0.56)
        .fromTo(q(".pw-sode-r"), { opacity: 0, x: 260, rotation: 42, svgOrigin: "510 800" }, { opacity: 1, x: 0, rotation: 0, duration: 0.22, ease: "back.out(1.3)" }, 0.6)
        .to(q(".hero-shade"), { opacity: 1, duration: 0.3 }, 0.7);

      return () => {
        window.removeEventListener("pointermove", onMove);
        blinkCall?.kill();
      };
    },
    { scope: root, dependencies: [visit] },
  );

  return (
    <section ref={root} data-tone="red" className="hero relative bg-shu text-paper" aria-label={title}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="frame on-red absolute inset-0">
          <HeroRail side="left" index={index} label={railLeft} />
          <div className="relative" />
          <HeroRail side="right" index={index} label={railRight} />
        </div>

        <Petals count={18} />

        <h1 className="hero-intro absolute inset-x-0 z-[1] flex flex-col items-center text-center opacity-0" style={{ top: "var(--title-top)" }}>
          <span className="split-mask block">
            <span className="hero-kana t-jp block text-[clamp(1.6rem,3.6vw,3.4rem)]" aria-hidden="true">
              {kana}
            </span>
          </span>
          <span className="sr-only">{lines.join(" ")}</span>
          {lines.map((l, i) => (
            <span key={l} className={`hero-line-${i + 1} split-mask t-giant block`} aria-hidden="true" style={{ fontSize: "var(--hero-fs)" }}>
              {[...l].map((c, j) => (
                <span key={j} className="hc inline-block">
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-char absolute z-[2] origin-top" style={{ left: "50%", width: "var(--hw)", marginLeft: "calc(var(--hw) / -2)", top: "calc(var(--head-y) - 0.65 * var(--hw))" }}>
          <PandaWarrior variant={variant} className="block h-auto w-full" />
        </div>

        <div className="hero-shade pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[22svh] opacity-0" style={{ background: "linear-gradient(to bottom, transparent, color-mix(in oklab, var(--color-shu-dark) 55%, transparent))" }} />
      </div>
      <style>{`
        .hero { height: 255svh; --hw: min(52vw, 80svh); --hero-fs: min(26vw, 35svh); --title-top: calc(var(--nav-h) + 3.5svh); --head-y: 86svh; }
        @media (max-width: 767px) { .hero { height: 210svh; --hw: 108vw; --hero-fs: 30vw; --title-top: calc(var(--nav-h) + 9svh); --head-y: 78svh; } }
      `}</style>
    </section>
  );
}

function HeroRail({ side, index, label }: { side: "left" | "right"; index: string; label: string }) {
  return (
    <div className="rail hero-rail" aria-hidden="true">
      <span className="rail-text t-label text-paper" style={{ top: "22%" }}>
        {index}
      </span>
      <span className="rail-text t-label text-paper" style={{ top: side === "left" ? "64%" : "60%" }}>
        {label}
      </span>
    </div>
  );
}
