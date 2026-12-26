import { useRef } from "react";
import { canHover } from "../lib/device";
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from "../lib/gsap";
import { PandaWarrior, type PandaVariant } from "../art/PandaWarrior";
import { Petals } from "../art/Petals";
import { whenEntered } from "../lib/entrance";

type Props = {
  kana: string;
  lines: readonly string[];
  variant: PandaVariant;
  railLeft: string;
  railRight: string;
  index: string;
  title: string;
};

/**
 * The pinned title card. On load the name climbs out of its masks and the
 * panda rises into frame. On scroll (scrubbed, heavily smoothed) the name is
 * eased up and out from the centre, the panda grows, its hat lifts off and
 * the armour assembles piece by piece. Then the biodata sheet slides up over
 * the still-pinned scene.
 *
 * Every animated thing has two layers — an outer one the scroll timeline
 * owns and an inner one the entrance owns — so the two can never fight over
 * the same property (that fight is what used to leave letters stranded when
 * someone scrolled during the entrance).
 */
export function Hero({ kana, lines, variant, railLeft, railRight, index, title }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const wrap = q(".hero-char")[0] as HTMLElement;
      const pupils = q(".pw-pupils");

      if (prefersReduced()) {
        gsap.set(q(".hero-intro"), { opacity: 1 });
        return;
      }

      /* ── entrance (inner layers only) ─────────────────────────── */
      // held until the loader's pandas part in front of it
      const entrance = gsap
        .timeline({ paused: true })
        .set(q(".hero-intro"), { opacity: 1 })
        .from(q(".hero-kana-in"), { yPercent: 110, duration: 0.9, ease: "settle" })
        .from(q(".hero-line-1 .hc-in"), { yPercent: 110, duration: 1.1, ease: "settle", stagger: 0.05 }, 0.1)
        .from(q(".hero-line-2 .hc-in"), { yPercent: 110, duration: 1.1, ease: "settle", stagger: 0.05 }, 0.24)
        .from(q(".hero-char-in"), { yPercent: 38, duration: 1.5, ease: "expo.out" }, 0.3)
        .from(q(".pw-hat-in"), { y: -120, opacity: 0, duration: 0.9, ease: "back.out(1.8)" }, 0.85)
        .from(q(".hero-rail .rail-text"), { opacity: 0, duration: 0.9 }, 0.5);
      const cancelEntrance = whenEntered(() => entrance.play());

      /* ── out of sight, out of work: the About sheet has covered it ─ */
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom 60%",
        onToggle: (self) => (wrap.style.visibility = self.isActive ? "" : "hidden"),
      });

      /* ── eyes: follow the cursor ────────────────────────────────── */
      const px = gsap.quickTo(pupils, "x", { duration: 0.6, ease: "power3" });
      const py = gsap.quickTo(pupils, "y", { duration: 0.6, ease: "power3" });
      const onMove = (e: PointerEvent) => {
        px(gsap.utils.clamp(-9, 9, ((e.clientX / window.innerWidth) * 2 - 1) * 9));
        py(gsap.utils.clamp(-6, 6, ((e.clientY / window.innerHeight) * 2 - 1) * 6));
      };
      if (canHover) window.addEventListener("pointermove", onMove);

      /* ── armour-up (outer layers only), scrubbed ───────────────── */
      const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) * 16 || 84;
      const mobile = () => window.innerWidth < 768;
      const endScale = 1.12;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (mobile() ? 1.1 : 1.45)}`,
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });
      tl.to(q(".hero-line-1 .hc"), { yPercent: -112, duration: 0.42, stagger: { each: 0.03, from: "center" }, ease: "sine.inOut" }, 0)
        .to(q(".hero-line-2 .hc"), { yPercent: -112, duration: 0.42, stagger: { each: 0.03, from: "center" }, ease: "sine.inOut" }, 0.08)
        .to(q(".hero-kana"), { yPercent: -110, duration: 0.3, ease: "sine.inOut" }, 0)
        .to(
          wrap,
          {
            scale: endScale,
            y: () => navH() + 16 - (wrap.offsetTop + 0.18 * wrap.offsetHeight * endScale),
            duration: 0.85,
            ease: "sine.inOut",
          },
          0,
        )
        .fromTo(q(".pw-hat"), { yPercent: 0, opacity: 1 }, { yPercent: -14, opacity: 0, duration: 0.16, ease: "power1.inOut", immediateRender: false }, 0.08)
        .fromTo(q(".pw-shikoro"), { opacity: 0, scaleY: 0.15, transformOrigin: "50% 44%" }, { opacity: 1, scaleY: 1, duration: 0.2, ease: "power2.out" }, 0.22)
        .fromTo(q(".pw-kabuto"), { opacity: 0, yPercent: -42 }, { opacity: 1, duration: 0.03 }, 0.18)
        .to(q(".pw-kabuto"), { yPercent: 0, duration: 0.26, ease: "back.out(1.1)" }, 0.18)
        .fromTo(q(".pw-ears-top"), { opacity: 0, scale: 0.6, transformOrigin: "50% 33%" }, { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(1.8)" }, 0.4)
        .fromTo(q(".pw-maedate"), { opacity: 0, scale: 0.2, rotation: -35, transformOrigin: "50% 45%" }, { opacity: 1, scale: 1, rotation: 0, duration: 0.2, ease: "back.out(1.5)" }, 0.44)
        .fromTo(q(".pw-menpo"), { opacity: 0, yPercent: 11 }, { opacity: 1, yPercent: 0, duration: 0.18, ease: "power2.out" }, 0.48)
        .fromTo(q(".pw-yodare"), { opacity: 0, scaleY: 0.2, transformOrigin: "50% 69%" }, { opacity: 1, scaleY: 1, duration: 0.14, ease: "power2.out" }, 0.54)
        .fromTo(q(".pw-do"), { opacity: 0, yPercent: 26 }, { opacity: 1, yPercent: 0, duration: 0.2, ease: "power2.out" }, 0.58)
        .fromTo(q(".pw-sode-l"), { opacity: 0, xPercent: -27.5, rotation: -34, transformOrigin: "36.25% 80%" }, { opacity: 1, xPercent: 0, rotation: 0, duration: 0.22, ease: "back.out(1.1)" }, 0.64)
        .fromTo(q(".pw-sode-r"), { opacity: 0, xPercent: 27.5, rotation: 34, transformOrigin: "63.75% 80%" }, { opacity: 1, xPercent: 0, rotation: 0, duration: 0.22, ease: "back.out(1.1)" }, 0.68)
        .to(q(".hero-shade"), { opacity: 1, duration: 0.2 }, 0.8)
        .to({}, { duration: 0.1 });

      return () => {
        cancelEntrance();
        window.removeEventListener("pointermove", onMove);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} data-tone="red" className="hero relative bg-shu text-paper" aria-label={title}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="frame on-red absolute inset-0">
          <HeroRail side="left" index={index} label={railLeft} />
          <div className="relative" />
          <HeroRail side="right" index={index} label={railRight} />
        </div>

        <Petals count={window.innerWidth < 768 ? 10 : 18} />

        <h1 className="hero-intro absolute inset-x-0 z-[1] flex flex-col items-center text-center opacity-0" style={{ top: "var(--title-top)" }}>
          <span className="split-mask block">
            <span className="hero-kana block" aria-hidden="true">
              <span className="hero-kana-in t-jp block text-[clamp(1.6rem,3.4vw,3.2rem)]">{kana}</span>
            </span>
          </span>
          <span className="sr-only">{lines.join(" ")}</span>
          {lines.map((l, i) => (
            <span key={l} className={`hero-line-${i + 1} split-mask t-giant block`} aria-hidden="true" style={{ fontSize: "var(--hero-fs)" }}>
              {[...l].map((c, j) => (
                <span key={j} className="hc inline-block">
                  <span className="hc-in inline-block">{c}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-char absolute z-[2] origin-top" style={{ left: "50%", width: "var(--hw)", marginLeft: "calc(var(--hw) / -2)", top: "calc(var(--head-y) - 0.65 * var(--hw))" }}>
          <div className="hero-char-in">
            <PandaWarrior variant={variant} className="block h-auto w-full" />
          </div>
        </div>

        <div className="hero-shade pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[22svh] opacity-0" style={{ background: "linear-gradient(to bottom, transparent, color-mix(in oklab, var(--color-shu-dark) 55%, transparent))" }} />
      </div>
      <style>{`
        .hero { height: 300svh; --hw: min(50vw, 76svh); --hero-fs: min(26vw, 35svh); --title-top: calc(var(--nav-h) + 0.5svh); --head-y: 89svh; }
        @media (max-width: 767px) { .hero { height: 250svh; --hw: 104vw; --hero-fs: 30vw; --title-top: calc(var(--nav-h) + 6svh); --head-y: 80svh; } }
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
