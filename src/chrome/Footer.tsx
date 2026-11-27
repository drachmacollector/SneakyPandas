import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { founders, site } from "../config/site";
import { footer } from "../data/content";

/** Two ruled columns of big links, then the colophon — the reference footer. */
export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      gsap.from(".ft-line", {
        yPercent: 110,
        duration: 0.9,
        ease: "settle",
        stagger: 0.07,
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} data-tone="paper" className="bg-paper text-shu">
      <div className="mx-[var(--rail)] grid border-t border-[var(--line)] md:grid-cols-2">
        <div className="flex flex-col items-center gap-3 border-b border-[var(--line)] px-4 py-12 text-center md:border-b-0 md:border-r">
          <p className="t-label text-shu-deep">{footer.writeLabel}</p>
          {site.emails.map((e) => (
            <span key={e} className="split-mask block">
              <a href={`mailto:${e}`}className="ft-line t-wide u-line block text-[clamp(1.05rem,2vw,1.75rem)]" data-cursor="Write">
                {e}
              </a>
            </span>
          ))}
        </div>
        <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
          <p className="t-label text-shu-deep">{footer.elsewhereLabel}</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {founders.map((f) => (
              <span key={f.id} className="split-mask block">
                <a href={f.linkedin} target="_blank" rel="noreferrer" className="ft-line t-wide u-line block text-[clamp(1.05rem,2vw,1.75rem)]" data-cursor="Visit">
                  LinkedIn · {f.name.split(" ")[0]}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="t-label mx-[var(--rail)] border-t border-[var(--line)] py-6 text-center text-shu-deep">{footer.rights}</p>
    </footer>
  );
}
