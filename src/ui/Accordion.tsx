import { useRef, useState, type ReactNode } from "react";
import { canHover } from "../lib/device";
import { gsap, useGSAP, prefersReduced, ScrollTrigger } from "../lib/gsap";
import { CoverPeek, type Peek } from "./CoverPeek";

/**
 * "Pivotal moments" list: year + title rows ruled by hairlines. Hover floods a
 * row red from the bottom; click unfolds it (one open at a time) and its
 * images wipe up in sequence. Closed rows with an image show it at the pointer.
 */
export type AccordionItem = {
  key: string;
  year: string;
  title: string;
  body: ReactNode;
  images?: { src: string; alt: string; pos?: string }[];
  aside?: ReactNode;
};

export function Accordion({ items, className = "" }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLUListElement>(null);
  const { contextSafe } = useGSAP({ scope: ref });

  // rows draw their rules and slide in, one after another
  useGSAP(
    () => {
      if (prefersReduced()) return;
      const rows = gsap.utils.toArray<HTMLElement>(".acc-row", ref.current);
      gsap.from(rows, {
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: "settle",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    },
    { scope: ref },
  );

  const toggle = contextSafe((key: string) => {
    const next = open === key ? null : key;
    const reduce = prefersReduced();
    const panels = gsap.utils.toArray<HTMLElement>(".acc-panel", ref.current);
    panels.forEach((p) => {
      const isNext = p.dataset.key === next;
      const wasOpen = p.dataset.key === open;
      if (isNext) {
        gsap.set(p, { display: "block" });
        gsap.fromTo(p, { height: 0 }, { height: "auto", duration: reduce ? 0 : 0.75, ease: "cut", onComplete: () => ScrollTrigger.refresh() });
        gsap.fromTo(
          p.querySelectorAll(".acc-fade"),
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: reduce ? 0 : 0.6, ease: "settle", stagger: 0.06, delay: reduce ? 0 : 0.2 },
        );
        gsap.fromTo(
          p.querySelectorAll(".acc-img"),
          { clipPath: "inset(100% 0 0 0)" },
          { clipPath: "inset(0% 0 0 0)", duration: reduce ? 0 : 0.9, ease: "cut", stagger: 0.12, delay: reduce ? 0 : 0.25 },
        );
      } else if (wasOpen) {
        gsap.to(p, {
          height: 0,
          duration: reduce ? 0 : 0.55,
          ease: "cut",
          onComplete: () => {
            gsap.set(p, { display: "none" });
            ScrollTrigger.refresh();
          },
        });
      }
    });
    setOpen(next);
  });

  const covers: Peek[] = items.flatMap((it) => (it.images?.length ? [{ key: it.key, src: it.images[0].src, pos: it.images[0].pos }] : []));

  return (
    <>
    <ul ref={ref} className={`border-t border-[var(--line)] ${className}`}>
      {items.map((it) => {
        const isOpen = open === it.key;
        return (
          <li key={it.key} className={`acc-row group relative border-b border-[var(--line)] ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="relative z-[1] flex w-full items-center gap-[clamp(1rem,3vw,3rem)] px-[clamp(1rem,2.4vw,2rem)] py-[clamp(1rem,1.9vw,1.6rem)] text-left"
              aria-expanded={isOpen}
              aria-controls={`acc-${it.key}`}
              onClick={() => toggle(it.key)}
              data-peek={!isOpen && it.images?.length ? it.key : undefined}
              data-cursor={isOpen ? "Close" : "Open"}
            >
              <span className="acc-flood pointer-events-none absolute inset-0 -z-[1] origin-bottom scale-y-0 bg-shu transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-y-100 group-[.is-open]:scale-y-100" />
              <span className="t-wide w-[4.5ch] shrink-0 text-shu transition-colors duration-300 group-hover:text-paper group-[.is-open]:text-paper" style={{ fontSize: "clamp(1rem, 1.5vw, 1.375rem)" }}>
                {it.year}
              </span>
              <span className="t-wide flex-1 text-shu transition-colors duration-300 group-hover:text-paper group-[.is-open]:text-paper" style={{ fontSize: "clamp(1.05rem, 1.9vw, 1.75rem)" }}>
                {it.title}
              </span>
              <span className="relative h-5 w-5 shrink-0 text-shu transition-[color,transform] duration-500 group-hover:text-paper group-[.is-open]:rotate-[135deg] group-[.is-open]:text-paper" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current" />
              </span>
            </button>
            <div id={`acc-${it.key}`} data-key={it.key} className="acc-panel hidden overflow-hidden bg-shu text-paper" style={{ height: 0 }}>
              <div className="grid gap-6 px-[clamp(1rem,2.4vw,2rem)] pb-8 pt-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] md:gap-10">
                <div className="t-body acc-fade max-w-[46ch] font-semibold">
                  {it.body}
                  {it.aside && <div className="mt-5">{it.aside}</div>}
                </div>
                {it.images && it.images.length > 0 && (
                  <div className={`grid gap-3 ${it.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {it.images.map((im) => (
                      <figure key={im.src} className="acc-img notch relative aspect-[4/3] overflow-hidden bg-ink" style={{ ["--r" as string]: "12px" }}>
                        <img src={im.src} alt={im.alt} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: im.pos ?? "50% 50%" }} />
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
    {/* after the list: it needs the list in place when it mounts */}
    {canHover && covers.length > 0 && <CoverPeek list={ref} covers={covers} />}
    </>
  );
}
