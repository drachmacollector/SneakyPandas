import { useRef } from "react";
import { gsap, useGSAP, prefersReduced } from "../lib/gsap";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Cartouche } from "../ui/Cartouche";
import { PandaWarrior } from "../art/PandaWarrior";
import { Mon } from "../art/Mon";
import { armorTimeline } from "../art/armor";
import { home, profiles, type Profile } from "../data/content";
import { founders } from "../config/site";

/**
 * "Meet the masters": both founders' full profiles, modelled on the
 * reference's warlord pages but kept on one scroll. Each profile: the name
 * climbs out of its mask, the panda suits up in its own armour as it reaches
 * the middle of the screen, the photo opens through a lens, the details roll
 * in, and the photo strip drifts at its own pace.
 */
export function Masters({ index }: { index: string }) {
  const m = home.masters;
  return (
    <Frame id="masters" tone="paper" index={index} railLeft={m.rail} railRight={m.railRight} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(4rem,12vh,8rem)] pb-[clamp(3rem,8vh,5rem)]">
      <BigWord kicker={m.kicker} word={m.word} />
      <p className="t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{m.lead}</p>
      {profiles.map((p, i) => (
        <ProfileBlock key={p.id} p={p} flip={i % 2 === 1} />
      ))}
    </Frame>
  );
}

function ProfileBlock({ p, flip }: { p: Profile; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const person = founders.find((f) => f.id === p.id)!;

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const svg = q("svg.pf-panda")[0];
      const armor = svg ? armorTimeline(svg) : null;
      if (prefersReduced()) {
        armor?.progress(1);
        return;
      }

      // name, then the cards
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: "top 78%" } })
        .from(q(".pf-kana"), { yPercent: 110, duration: 0.8, ease: "settle" })
        .from(q(".pf-name .pc"), { yPercent: 112, duration: 1.1, ease: "settle", stagger: { each: 0.04, from: flip ? "end" : "start" } }, 0.05)
        .from(q(".pf-role"), { clipPath: "inset(0 50% 0 50%)", duration: 0.8, ease: "cut" }, 0.4);

      gsap
        .timeline({ scrollTrigger: { trigger: q(".pf-grid")[0], start: "top 80%" } })
        .fromTo(q(".pf-card"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "cut" })
        .from(q(".pf-rise"), { yPercent: 40, duration: 1.4, ease: "settle" }, 0.1)
        .fromTo(q(".pf-lens"), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1.3, ease: "cut" }, 0.25)
        .from(q(".pf-crest .mon-ring"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut" }, 0.3)
        .from(q(".pf-crest .mon-core"), { scale: 0.2, rotation: -160, svgOrigin: "100 100", duration: 1, ease: "back.out(1.6)" }, 0.45)
        .from(q(".pf-line"), { y: 26, opacity: 0, duration: 0.8, ease: "settle", stagger: 0.07 }, 0.4);

      // the suit-up plays (slow, smooth) once the panda reaches mid-screen
      if (armor) {
        armor.timeScale(0.7);
        gsap.timeline({
          scrollTrigger: {
            trigger: q(".pf-card")[0],
            start: "center 62%",
            onEnter: () => armor.timeScale(0.7).play(),
            onLeaveBack: () => armor.timeScale(1.1).reverse(),
          },
        });
      }
      gsap.to(q(".pf-disc"), {
        scale: 1,
        duration: 1.4,
        ease: "back.out(1.3)",
        scrollTrigger: { trigger: q(".pf-card")[0], start: "center 62%", toggleActions: "play none none reverse" },
      });

      // photo strip drifts at different speeds
      q(".pf-shot").forEach((s, i) => {
        gsap.fromTo(s, { yPercent: 14 + i * 8 }, { yPercent: -10 - i * 6, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    },
    { scope: ref },
  );

  const bob = (on: boolean) => {
    if (prefersReduced()) return;
    const q = gsap.utils.selector(ref);
    gsap.to(q(".pf-rise"), { y: on ? -14 : 0, rotation: on ? (flip ? 2 : -2) : 0, duration: 0.8, ease: "settle" });
    gsap.to(q(".pf-ring"), { scale: on ? 1.06 : 1, opacity: on ? 1 : 0.5, duration: 0.8, ease: "settle" });
  };

  return (
    <article ref={ref} id={p.id} className="mt-[clamp(4rem,12vh,8rem)] scroll-mt-[var(--nav-h)] border-t border-[var(--line)] pt-[clamp(3rem,8vh,5rem)]" aria-labelledby={`${p.id}-name`}>
      {/* name card */}
      <header className="text-center">
        <span className="split-mask block">
          <span className="pf-kana t-jp block text-[clamp(1.2rem,2.4vw,2.1rem)] text-shu">{p.kana}</span>
        </span>
        <h3 id={`${p.id}-name`} className="pf-name t-giant mt-1 text-shu" style={{ fontSize: "clamp(4.2rem, 13vw, 12.5rem)" }} aria-label={p.lines.join(" ")}>
          {p.lines.map((l) => (
            <span key={l} className="split-mask block" aria-hidden="true">
              {[...l].map((c, i) => (
                <span key={i} className="pc inline-block">
                  {c}
                </span>
              ))}
            </span>
          ))}
        </h3>
        <p className="pf-role t-label mt-4 inline-block bg-shu px-4 py-2 text-paper">{p.role}</p>
      </header>

      <div className={`pf-grid mt-[clamp(2.5rem,7vh,4.5rem)] grid items-start gap-[clamp(1.25rem,3vw,3rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        {/* the panda, in its own armour */}
        <div className={flip ? "lg:order-2" : ""} onMouseEnter={() => bob(true)} onMouseLeave={() => bob(false)}>
          <Cartouche r={18} className="p-[10px]">
            <div className="pf-card notch relative aspect-[5/5.6] overflow-hidden bg-paper-dim" style={{ ["--r" as string]: "16px" }}>
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <span className="pf-disc absolute left-1/2 top-[7%] aspect-square w-[80%] -translate-x-1/2 scale-0 rounded-full bg-shu" />
                <span className="pf-ring absolute left-1/2 top-[2%] aspect-square w-[92%] -translate-x-1/2 rounded-full border-2 border-shu opacity-50" />
              </div>
              <div className="pf-rise absolute inset-x-[3%] bottom-0">
                <PandaWarrior variant={p.panda} className="pf-panda block h-auto w-full" title={`${p.lines[0]} as a flat panda warrior`} />
              </div>
            </div>
          </Cartouche>
          <p className="pf-line t-label mt-4 text-center text-shu-deep">{p.armour}</p>
        </div>

        {/* the person */}
        <div className={flip ? "lg:order-1" : ""}>
          <div className="flex flex-wrap items-center gap-[clamp(1rem,3vw,2.5rem)]">
            <figure className="relative aspect-square w-[clamp(9rem,17vw,14rem)] shrink-0">
              <div className="pf-lens group absolute inset-0 overflow-hidden rounded-full bg-shu">
                <img
                  src={p.photo.src}
                  alt={p.photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover mix-blend-multiply grayscale-[1] contrast-125 transition-[filter,mix-blend-mode] duration-700 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100"
                  style={{ objectPosition: p.photo.pos }}
                  data-cursor="Hello"
                />
              </div>
              <span className="pointer-events-none absolute -inset-2.5 rounded-full border border-shu" aria-hidden="true" />
            </figure>
            <div className="pf-crest flex items-center gap-4">
              <Mon kind={p.mon} className="w-[clamp(4.5rem,7vw,6rem)]" title={p.crest.replace(/[[\]]/g, "").trim()} />
              <p className="t-label max-w-[12ch] text-shu-deep">{p.crest}</p>
            </div>
          </div>

          <p className="pf-line t-wide mt-8 text-shu" style={{ fontSize: "clamp(1.3rem, 2.3vw, 2.15rem)" }}>
            {p.head}
          </p>
          <p className="pf-line t-body mt-4 max-w-[54ch] text-shu-deep">{p.body}</p>

          <dl className="pf-line mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[var(--line)] py-6">
            {p.stats.map((s) => (
              <div key={s.label}>
                <dt className="t-label text-shu-deep">{s.label}</dt>
                <dd className="t-wide mt-1 text-shu" style={{ fontSize: "clamp(1rem, 1.5vw, 1.35rem)" }}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 space-y-3">
            {p.weapons.map((w) => (
              <li key={w.title} className="pf-line flex gap-3">
                <span className="mt-[0.45em] inline-block h-2 w-2 shrink-0 rotate-45 bg-shu" aria-hidden="true" />
                <p className="t-body text-shu-deep">
                  <span className="t-label mr-2 text-shu">{w.title}</span>
                  {w.body}
                </p>
              </li>
            ))}
          </ul>

          <div className="pf-line mt-8 flex flex-wrap gap-3">
            {person.portfolio && (
              <a href={person.portfolio} target="_blank" rel="noreferrer" className="t-label notch bg-shu px-5 py-3 text-paper transition-colors hover:bg-ink" style={{ ["--r" as string]: "8px" }} data-cursor="Visit">
                Portfolio ↗
              </a>
            )}
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="t-label notch bg-shu px-5 py-3 text-paper transition-colors hover:bg-ink" style={{ ["--r" as string]: "8px" }} data-cursor="Visit">
              LinkedIn ↗
            </a>
            <a href={`mailto:${person.email}`} className="t-label u-line self-center px-2 text-shu" data-cursor="Write">
              {person.email}
            </a>
          </div>
        </div>
      </div>

      {/* photo strip */}
      {p.strip.length > 0 && (
        <ul className={`mt-[clamp(2.5rem,7vh,4rem)] grid gap-3 ${p.strip.length > 1 ? "grid-cols-3" : "mx-auto max-w-md grid-cols-1"}`} aria-label={`More of ${p.lines[0]}`}>
          {p.strip.map((s) => (
            <li key={s.src} className="pf-shot">
              <Cartouche r={14} className="p-[6px]">
                <figure className="notch group aspect-[4/5] overflow-hidden bg-shu" style={{ ["--r" as string]: "12px" }}>
                  <img
                    src={s.src}
                    alt={s.alt}
                    loading="lazy"
                    className="h-full w-full scale-105 object-cover mix-blend-multiply grayscale contrast-125 transition-all duration-700 group-hover:scale-100 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100"
                    style={{ objectPosition: s.pos }}
                  />
                </figure>
              </Cartouche>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
