import { useLayoutEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { home } from "../data/content";

type Pt = { x: number; y: number; cl: number; cr: number; tl: number; tr: number };

/**
 * Builds the brush line from the real layout: it runs level through the
 * centre of every stone (the stones sit on top, so the line looks threaded
 * through them), only turns once it has cleared the text column, ties a
 * little loop in the open gap between stones, and comes in level again.
 */
function brushPath(pts: Pt[], width: number) {
  if (!pts.length) return "";
  const f = (n: number) => n.toFixed(1);
  let d = `M0 ${f(pts[0].y)} L${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const gapL = Math.max(a.cr, a.tr) + 12;
    const gapR = Math.min(b.cl, b.tl) - 12;
    const gap = Math.max(40, gapR - gapL);
    const mx = (gapL + gapR) / 2;
    const my = (a.y + b.y) / 2;
    const s = Math.min(46, gap / 5);
    // a cubic with crossed handles draws a clean loop
    const P0 = [mx - s, my];
    const P1 = [mx + 1.7 * s, my - 1.7 * s];
    const P2 = [mx - 1.7 * s, my - 1.7 * s];
    const P3 = [mx + s, my];
    d += ` L${f(gapL)} ${f(a.y)}`;
    d += ` C${f(gapL + (P0[0] - gapL) * 0.7)} ${f(a.y)} ${f(P0[0] - 1.35 * s)} ${f(P0[1] + 0.85 * s)} ${f(P0[0])} ${f(P0[1])}`;
    d += ` C${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])} ${f(P3[0])} ${f(P3[1])}`;
    d += ` C${f(P3[0] + 1.35 * s)} ${f(P3[1] + 0.85 * s)} ${f(gapR - (gapR - P3[0]) * 0.7)} ${f(b.y)} ${f(gapR)} ${f(b.y)}`;
    d += ` L${f(b.x)} ${f(b.y)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${f(width)} ${f(last.y)}`;
  return d;
}

/**
 * The five stones, pinned and scrubbed sideways. The brush line paints
 * itself along the path as the track slides, and each stone stamps in (kanji
 * spins up) the moment it arrives. Phones get a vertical list with the same
 * stamps.
 */
export function Way({ index }: { index: string }) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState({ d: "", w: 0, h: 0 });
  const w = home.way;

  // measure stones + text, rebuild the path on any resize
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      if (window.innerWidth < 768) return setPath({ d: "", w: 0, h: 0 });
      const box = el.getBoundingClientRect();
      const pts = [...el.querySelectorAll<HTMLElement>(".way-step")].map((s) => {
        const k = s.querySelector<HTMLElement>(".way-kanji")!;
        // the stone may be mid-stamp (scaled): take its centre from the rect
        // but its size from layout
        const c = k.getBoundingClientRect();
        const r = k.offsetWidth / 2;
        const t = s.querySelector(".way-copy")!.getBoundingClientRect();
        const x = c.left - box.left + c.width / 2;
        const y = c.top - box.top + c.height / 2;
        return {
          x,
          y,
          cl: x - r,
          cr: x + r,
          tl: t.left - box.left,
          tr: t.right - box.left,
        };
      });
      setPath({ d: brushPath(pts, el.scrollWidth), w: el.scrollWidth, h: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(ref);

      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const tr = track.current!;
        const pin = q(".way-pin")[0] as HTMLElement;
        const dist = () => tr.scrollWidth - pin.clientWidth;
        const slide = gsap.to(tr, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
        q(".way-step").forEach((s) => {
          gsap
            .timeline({ scrollTrigger: { trigger: s, containerAnimation: slide, start: "left 75%", toggleActions: "play none none reverse" } })
            .from(s.querySelector(".way-kanji"), { scale: 0, rotation: -90, duration: 0.8, ease: "back.out(1.7)" })
            .from(s.querySelectorAll(".way-txt"), { y: 30, opacity: 0, duration: 0.6, ease: "settle", stagger: 0.08 }, 0.15);
        });
      });

      mm.add(`${MOTION_OK} and (max-width: 767px)`, () => {
        q(".way-step").forEach((s) => {
          gsap
            .timeline({ scrollTrigger: { trigger: s, start: "top 80%" } })
            .from(s.querySelector(".way-kanji"), { scale: 0, rotation: -90, duration: 0.7, ease: "back.out(1.8)" })
            .from(s.querySelectorAll(".way-txt"), { y: 24, opacity: 0, duration: 0.6, ease: "settle", stagger: 0.08 }, 0.15);
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  // the brush is scrubbed with the same range as the slide; rebuilt whenever the path changes
  useGSAP(
    () => {
      if (!path.d || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(ref);
      const pin = q(".way-pin")[0] as HTMLElement;
      const tr = track.current!;
      gsap.fromTo(
        q(".way-brush"),
        { drawSVG: "0%" },
        {
          drawSVG: "100%",
          ease: "none",
          scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${tr.scrollWidth - pin.clientWidth}`, scrub: 0.8, invalidateOnRefresh: true },
        },
      );
    },
    { scope: ref, dependencies: [path.d], revertOnUpdate: true },
  );

  return (
    <Frame ref={ref} id="way" tone="paper" index={index} railLeft={w.rail} ruled bodyClassName="pt-[clamp(4rem,12vh,8rem)]">
      <div className="px-[clamp(1rem,3vw,3rem)]">
        <BigWord kicker={w.kicker} word={w.word} />
        <p className="t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{w.lead}</p>
      </div>
      <div className="way-pin relative overflow-hidden md:h-[100svh]">
        <div ref={track} className="way-track relative flex flex-col gap-14 px-6 py-16 md:h-full md:w-max md:flex-row md:items-center md:gap-0 md:px-[8vw] md:py-0">
          {path.d && (
            <svg className="pointer-events-none absolute left-0 top-0 hidden md:block" width={path.w} height={path.h} viewBox={`0 0 ${path.w} ${path.h}`} aria-hidden="true">
              <path className="way-brush" d={path.d} fill="none" stroke="var(--color-shu)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {w.steps.map((s, i) => (
            <article key={s.title} className={`way-step relative flex shrink-0 flex-col items-center text-center md:w-[min(32rem,36vw)] md:px-10 ${i % 2 ? "md:translate-y-[15vh]" : "md:-translate-y-[15vh]"}`}>
              <span className="way-kanji t-jp relative z-[1] grid aspect-square w-[clamp(6rem,10vw,9rem)] place-items-center rounded-full bg-shu text-[clamp(3rem,5vw,4.5rem)] leading-none text-paper">
                {s.kanji}
              </span>
              <div className="way-copy mt-6 flex max-w-[24ch] flex-col items-center">
                <p className="way-txt t-label text-shu-deep">Stone {i + 1} of 5</p>
                <h3 className="way-txt t-wide mt-2 text-shu" style={{ fontSize: "clamp(1.3rem, 2.1vw, 1.9rem)" }}>
                  {s.title}
                </h3>
                <p className="way-txt t-body mt-3 text-shu-deep">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Frame>
  );
}
