import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { Cartouche } from "../ui/Cartouche";

/**
 * "Capital / base": a red field that unrolls sideways across the frame
 * (scrubbed clip-path), carrying a visual on the left and a paper card on the
 * right that drifts against the scroll.
 */
export function Base({
  head,
  body,
  visual,
  index,
  rail,
  railRight,
}: {
  head: string;
  body: string;
  visual: ReactNode;
  index: string;
  rail: string;
  railRight?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".base-field"),
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 25%", scrub: 0.5 } },
      );
      gsap.fromTo(q(".base-card"), { yPercent: 18 }, { yPercent: -6, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(q(".base-line"), {
        yPercent: 105,
        duration: 0.9,
        ease: "settle",
        stagger: 0.08,
        scrollTrigger: { trigger: q(".base-card")[0], start: "top 75%" },
      });
    },
    { scope: ref },
  );

  return (
    <Frame ref={ref} tone="paper" index={index} railLeft={rail} railRight={railRight} bodyClassName="py-[clamp(1.5rem,5vh,3rem)]">
      <div className="base-field relative grid overflow-hidden bg-shu md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" data-tone="red">
        <div className="relative min-h-[26rem] md:min-h-[46rem]">{visual}</div>
        <div className="relative flex items-center p-[clamp(1rem,3vw,2.5rem)]">
          <Cartouche
            r={20}
            double={8}
            stroke="color-mix(in oklab, var(--color-shu) 60%, transparent)"
            className="base-card notch w-full bg-paper px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(3rem,10vh,6rem)] text-center"
            style={{ ["--r" as string]: "20px" }}
          >
            <h2 className="t-wide text-shu" style={{ fontSize: "clamp(1.35rem, 2.5vw, 2.4rem)" }}>
              {head.split(" ").reduce<string[][]>((acc, w, i) => {
                const row = Math.floor(i / 3);
                (acc[row] ||= []).push(w);
                return acc;
              }, []).map((ws, i) => (
                <span key={i} className="split-mask block">
                  <span className="base-line block">{ws.join(" ")}</span>
                </span>
              ))}
            </h2>
            <p className="t-body mx-auto mt-6 max-w-[40ch] text-shu-deep">{body}</p>
          </Cartouche>
        </div>
      </div>
    </Frame>
  );
}

/** Founder variant of the visual: a duotone photo seen through a pinging lens. */
export function PhotoLens({ src, alt, pos }: { src: string; alt: string; pos: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".lens-photo"),
        { clipPath: "circle(0% at 50% 50%)" },
        { clipPath: "circle(50% at 50% 50%)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "center 50%", scrub: 0.6 } },
      );
      gsap.fromTo(q(".lens-photo img"), { scale: 1.35 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
      const ping = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
      ping.fromTo(q(".lens-ring"), { scale: 0.75, opacity: 1 }, { scale: 1.45, opacity: 0, duration: 1.8, ease: "power2.out", stagger: 0.5 });
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 60%", onEnter: () => ping.play(), onLeaveBack: () => ping.pause() } });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="relative aspect-square w-[min(78%,30rem)]">
        <div className="lens-photo absolute inset-0 overflow-hidden rounded-full bg-shu">
          <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover mix-blend-multiply" style={{ objectPosition: pos, filter: "grayscale(1) contrast(1.3) brightness(1.1)" }} />
        </div>
        <span className="pointer-events-none absolute -inset-3 rounded-full border-2 border-paper/70" />
        {[0, 1].map((i) => (
          <span key={i} className="lens-ring pointer-events-none absolute inset-0 rounded-full border-[6px] border-paper opacity-0" />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4" style={{ background: "linear-gradient(transparent, var(--color-paper))" }} />
    </div>
  );
}
