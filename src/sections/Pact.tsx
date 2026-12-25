import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Cartouche } from "../ui/Cartouche";
import { Accordion } from "../ui/Accordion";
import { home } from "../data/content";
import { tiers } from "../data/pricing";
import { mailto, site } from "../config/site";
import { Mon } from "../art/Mon";

/**
 * The close: three tier cards flip up like tablets, then a hanko seal slams
 * onto the paper (drops from above, overshoots, sends a shock ring) and the
 * two inboxes print beneath it. Questions sit in the same unfolding list.
 */
export function Pact({ index }: { index: string }) {
  const ref = useRef<HTMLElement>(null);
  const p = home.pact;
  const [copied, setCopied] = useState<string | null>(null);

  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap.from(q(".pact-lead"), { y: 30, opacity: 0, duration: 0.9, ease: "settle", scrollTrigger: { trigger: q(".pact-lead")[0], start: "top 88%" } });
      gsap.from(q(".pact-tier"), {
        rotationX: -28,
        y: 90,
        transformOrigin: "50% 100%",
        transformPerspective: 1400,
        opacity: 0,
        duration: 1,
        ease: "settle",
        stagger: 0.12,
        scrollTrigger: { trigger: q(".pact-tiers")[0], start: "top 80%" },
      });
      gsap
        .timeline({ scrollTrigger: { trigger: q(".pact-seal-wrap")[0], start: "top 75%" } })
        .from(q(".pact-seal"), { scale: 3.2, rotation: -28, opacity: 0, duration: 0.5, ease: "power4.in" })
        .to(q(".pact-seal"), { scale: 0.92, duration: 0.08, ease: "power1.out" })
        .to(q(".pact-seal"), { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" })
        .fromTo(q(".pact-shock"), { scale: 0.6, opacity: 0.9 }, { scale: 2.2, opacity: 0, duration: 0.9, ease: "power2.out" }, "<-0.05")
        .from(q(".pact-mail"), { yPercent: 110, duration: 0.8, ease: "settle", stagger: 0.08 }, "<0.1")
        .from(q(".pact-term"), { x: -20, opacity: 0, duration: 0.6, ease: "settle", stagger: 0.08 }, "<0.1");
    },
    { scope: ref },
  );

  const copy = async (e: string) => {
    try {
      await navigator.clipboard.writeText(e);
      setCopied(e);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      window.location.href = `mailto:${e}`;
    }
  };

  return (
    <Frame ref={ref} id="pact" tone="paper" index={index} railLeft={p.rail} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3.5rem,9vh,6rem)]">
      <BigWord kicker={p.kicker} word={p.word} size="clamp(3.8rem, 16vw, 15.5rem)" />
      <p className="pact-lead t-body mx-auto mt-6 max-w-[42ch] text-center text-shu-deep">{p.lead}</p>

      {/* tiers */}
      <div className="mt-[clamp(2.25rem,6vh,3.75rem)]">
        <h3 className="t-label text-center text-shu-deep">{p.pricingTitle}</h3>
        <ul className="pact-tiers mt-6 grid gap-3 md:grid-cols-3">
          {tiers.map((t, i) => (
            <li key={t.name} className="pact-tier">
              <Cartouche r={16} className="h-full p-[8px]">
                <div className={`notch flex h-full flex-col items-center px-6 py-10 text-center ${i === 1 ? "bg-shu text-paper" : "bg-paper text-shu"}`} style={{ ["--r" as string]: "14px" }}>
                  <p className="t-wide" style={{ fontSize: "clamp(1.2rem, 1.9vw, 1.7rem)" }}>
                    {t.name}
                  </p>
                  <p className={`t-body mt-2 ${i === 1 ? "text-paper" : "text-shu-deep"}`}>{t.blurb}</p>
                  {/* pushed to the foot, so all three figures share a line */}
                  <p className="mt-auto pt-6">
                    {t.rupees && <span className="t-label mb-2 block">from</span>}
                    <span className="t-giant block text-[clamp(3rem,5.4vw,4.75rem)]">
                      {t.rupees ? (
                        <>
                          {/* the poster face has no rupee sign: the wide face carries it, set small and high */}
                          <span className="t-wide mr-[0.12em] inline-block align-[0.62em] text-[0.42em] leading-none">₹</span>
                          {t.rupees.toLocaleString("en-IN")}
                        </>
                      ) : (
                        t.ask
                      )}
                    </span>
                  </p>
                  <p className={`t-label mt-3 ${i === 1 ? "text-paper" : "text-shu-deep"}`}>{t.duration}</p>
                </div>
              </Cartouche>
            </li>
          ))}
        </ul>
      </div>

      {/* seal */}
      <div className="pact-seal-wrap mt-[clamp(3.5rem,9vh,5.5rem)] flex flex-col items-center text-center">
        <a href={mailto()} className="group relative grid place-items-center" data-cursor="Write" aria-label={`${p.cta} — email both founders`}>
          <span className="pact-shock pointer-events-none absolute inset-0 rounded-full border-4 border-shu opacity-0" aria-hidden="true" />
          {/* the seal is the clan crest itself, the same mark as the favicon */}
          <span className="pact-seal grid aspect-square w-[clamp(9rem,15vw,12.5rem)] place-items-center rounded-full bg-shu transition-[rotate,scale] duration-1000 ease-[var(--ease-io)] group-hover:rotate-180 group-hover:scale-105">
            <Mon kind="studio" fg="var(--color-paper)" bg="var(--color-shu)" className="w-[86%]" />
          </span>
        </a>
        <p className="t-label mt-4 text-shu">{p.cta}</p>
        <div className="mt-10 flex flex-col items-center gap-2">
          {site.emails.map((e) => (
            <span key={e} className="split-mask block">
              <button type="button" onClick={() => copy(e)} className="pact-mail t-wide u-line block text-shu" style={{ fontSize: "clamp(1.1rem, 2.6vw, 2.2rem)" }} data-cursor={copied === e ? p.copied : p.copy}>
                {e}
              </button>
            </span>
          ))}
          <p className="t-label mt-2 text-shu-deep" aria-live="polite">
            {copied ? `${p.copied}: ${copied}` : "Click an address to copy it"}
          </p>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {p.terms.map((t) => (
            <li key={t} className="pact-term t-label flex items-center gap-2 text-shu-deep">
              <span className="inline-block h-2 w-2 rotate-45 bg-shu" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* faq */}
      <div className="mt-[clamp(3.5rem,9vh,5.5rem)]">
        <h3 className="t-label mb-6 text-center text-shu-deep">{p.faqTitle}</h3>
        <Accordion items={p.faq.map((f) => ({ key: f.year, year: f.year, title: f.title, body: <p>{f.body}</p> }))} />
      </div>
    </Frame>
  );
}
