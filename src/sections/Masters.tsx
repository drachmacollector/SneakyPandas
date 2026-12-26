import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger, prefersReduced } from "../lib/gsap";
import { scrollToTarget } from "../lib/scroll";
import { Frame } from "../ui/Frame";
import { BigWord } from "../ui/BigWord";
import { Cartouche } from "../ui/Cartouche";
import { PandaWarrior } from "../art/PandaWarrior";
import { Mon } from "../art/Mon";
import { armorTimeline } from "../art/armor";
import { home, profiles, type Profile } from "../data/content";
import { founders } from "../config/site";

type Id = Profile["id"];
const navH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) * 16 || 84;

/**
 * "Meet the masters": the two pandas stand side by side. Hover one and it
 * suits up in its own armour; click it and a short profile unfolds beneath
 * the pair (one at a time). LinkedIn / portfolio sit under each avatar so the
 * links are there without opening anything.
 */
export function Masters({ index }: { index: string }) {
  const m = home.masters;
  const ref = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Id | null>(null);
  const [shown, setShown] = useState<Id | null>(null);
  const wantScroll = useRef(false);
  const closing = useRef(false);

  const toggle = useCallback((id: Id) => {
    wantScroll.current = true;
    setOpen((o) => (o === id ? null : id));
  }, []);

  // a jump to #nakul / #siddhi (menu, statement names, deep link) opens it
  useEffect(() => {
    const onFounder = (e: Event) => {
      wantScroll.current = true;
      setOpen((e as CustomEvent<Id>).detail);
    };
    window.addEventListener("sp:founder", onFounder);
    const h = location.hash.slice(1);
    if (h === "nakul" || h === "siddhi") {
      wantScroll.current = true;
      setOpen(h);
    }
    return () => window.removeEventListener("sp:founder", onFounder);
  }, []);

  // reveal of the pair
  useGSAP(
    () => {
      if (prefersReduced()) return;
      const q = gsap.utils.selector(ref);
      gsap
        .timeline({ scrollTrigger: { trigger: q(".ms-pair")[0], start: "top 80%" } })
        .fromTo(q(".ms-card"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "cut", stagger: 0.14 })
        .from(q(".ms-rise"), { yPercent: 40, duration: 1.4, ease: "settle", stagger: 0.14 }, 0.1)
        .to(q(".ms-disc"), { scale: 0.84, duration: 1.1, ease: "back.out(1.4)", stagger: 0.14 }, 0.35)
        .from(q(".ms-name"), { yPercent: 110, duration: 0.9, ease: "settle", stagger: 0.1 }, 0.5)
        .from(q(".ms-meta"), { y: 16, opacity: 0, duration: 0.7, ease: "settle", stagger: 0.06 }, 0.7);
    },
    { scope: ref },
  );

  // open / close / switch: the panel height tweens, its content swaps between
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const reduce = prefersReduced();
    if (open && open === shown) {
      // re-opened while it was still closing: grow back
      if (closing.current) {
        closing.current = false;
        gsap.to(el, { height: "auto", duration: reduce ? 0 : 0.6, ease: "cut", overwrite: true });
      }
      return;
    }
    if (!open) {
      if (!shown) return;
      closing.current = true;
      gsap.to(el, {
        height: 0,
        duration: reduce ? 0 : 0.8,
        ease: "cut",
        overwrite: true,
        onComplete: () => {
          closing.current = false;
          setShown(null);
          ScrollTrigger.refresh();
        },
      });
      return;
    }
    if (!shown || reduce) {
      setShown(open);
      return;
    }
    gsap.to(el.querySelectorAll(".mp-line, .mp-lens"), { opacity: 0, y: -10, duration: 0.25, ease: "power1.in", stagger: 0.02, overwrite: true, onComplete: () => setShown(open) });
  }, [open, shown]);

  // new content is in: grow to fit it and let it arrive
  useLayoutEffect(() => {
    const el = panel.current;
    if (!el || !shown) return;
    const done = () => {
      gsap.set(el, { height: "auto" });
      ScrollTrigger.refresh();
    };
    const from = el.offsetHeight;
    gsap.set(el, { height: "auto" });
    const to = el.offsetHeight;
    // bring the whole profile into view, keeping as much of the pair as fits
    if (wantScroll.current) {
      wantScroll.current = false;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const delta = Math.min(top - navH() - 12, top + to - (vh - 32));
      const dest = window.scrollY + (top < navH() ? top - navH() - 12 : delta);
      if (delta > 0 || top < navH()) setTimeout(() => scrollToTarget(dest), 60);
    }
    if (prefersReduced()) return done();
    const q = gsap.utils.selector(el);
    gsap
      .timeline({ onComplete: done })
      .fromTo(el, { height: from }, { height: to, duration: 0.9, ease: "cut", overwrite: true }, 0)
      .fromTo(q(".mp-lens"), { opacity: 1, y: 0, clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1.1, ease: "cut" }, 0.15)
      .from(q(".mp-crest .mon-ring"), { drawSVG: "0%", duration: 1, ease: "power2.inOut" }, 0.25)
      .from(q(".mp-crest .mon-core"), { scale: 0.2, rotation: -160, svgOrigin: "100 100", duration: 0.9, ease: "back.out(1.6)" }, 0.35)
      .fromTo(q(".mp-line"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "settle", stagger: 0.06 }, 0.3);
  }, [shown]);

  const p = profiles.find((x) => x.id === shown);
  const person = p && founders.find((f) => f.id === p.id);

  return (
    <Frame ref={ref} id="masters" tone="paper" index={index} railLeft={m.rail} railRight={m.railRight} ruled bodyClassName="px-[clamp(1rem,3vw,3rem)] pt-[clamp(3.5rem,9vh,6rem)] pb-[clamp(3rem,8vh,5rem)]">
      <BigWord kicker={m.kicker} word={m.word} />
      {m.lead && <p className="t-body mx-auto mt-6 max-w-[40ch] text-center text-shu-deep">{m.lead}</p>}

      <div className="ms-pair mx-auto mt-[clamp(1.75rem,4vh,2.75rem)] grid max-w-[60rem] grid-cols-2 gap-[clamp(0.75rem,3vw,3rem)]">
        {profiles.map((pr, i) => (
          <Avatar key={pr.id} p={pr} flip={i % 2 === 1} open={open === pr.id} onToggle={toggle} />
        ))}
      </div>

      {/* the unfolding profile */}
      <div ref={panel} id="master-panel" className="mx-auto h-0 max-w-[60rem] overflow-hidden" role="region" aria-label={p ? `About ${p.name}` : "Founder profile"}>
        {p && person && (
          <div className="pt-[clamp(1.5rem,4vh,2.5rem)]">
            <Cartouche r={20} double={8} className="p-[clamp(1.25rem,3.5vw,2.75rem)]">
              <div className="grid items-center gap-[clamp(1.25rem,3.5vw,3rem)] md:grid-cols-[auto_minmax(0,1fr)]">
                <figure className="relative mx-auto aspect-square w-[clamp(9rem,20vw,14.5rem)] md:mx-0">
                  <div className="mp-lens group absolute inset-0 overflow-hidden rounded-full bg-shu">
                    <img
                      src={p.photo.src}
                      alt={p.photo.alt}
                      className="h-full w-full object-cover mix-blend-multiply grayscale-[1] contrast-125 transition-[filter,mix-blend-mode] duration-700 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:contrast-100"
                      style={{ objectPosition: p.photo.pos }}
                      data-cursor="Hello"
                    />
                  </div>
                  <span className="pointer-events-none absolute -inset-2.5 rounded-full border border-shu" aria-hidden="true" />
                </figure>

                <div className="text-center md:text-left">
                  <div className="mp-line flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-start">
                    <Mon kind={p.mon} className="mp-crest w-[clamp(2.75rem,4vw,3.5rem)]" />
                    <div>
                      <p className="t-jp text-[0.95rem] text-shu">{p.kana}</p>
                      <h3 className="t-wide text-shu" style={{ fontSize: "clamp(1.4rem, 2.6vw, 2.3rem)" }}>
                        {p.name}
                      </h3>
                    </div>
                    <span className="t-label bg-shu px-3 py-1.5 text-paper">{p.role}</span>
                  </div>
                  <p className="mp-line t-wide mt-5 text-shu" style={{ fontSize: "clamp(1.05rem, 1.7vw, 1.45rem)" }}>
                    {p.head}
                  </p>
                  <p className="mp-line t-body mx-auto mt-3 max-w-[52ch] text-shu-deep md:mx-0">{p.body}</p>
                  <ul className="mp-line mt-5 flex flex-wrap justify-center gap-2 md:justify-start" aria-label="Strengths">
                    {p.skills.map((s) => (
                      <li key={s} className="t-label flex items-center gap-2 border border-[var(--line)] px-3 py-1.5 text-shu-deep">
                        <span className="inline-block h-1.5 w-1.5 rotate-45 bg-shu" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mp-line mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
                    <a href={`mailto:${person.email}`} className="t-label u-line text-shu" data-cursor="Write">
                      {person.email}
                    </a>
                    <button type="button" onClick={() => setOpen(null)} className="t-label u-line text-shu-deep" data-cursor="Close">
                      Close ✕
                    </button>
                  </div>
                </div>
              </div>
            </Cartouche>
          </div>
        )}
      </div>
    </Frame>
  );
}

function Avatar({ p, flip, open, onToggle }: { p: Profile; flip: boolean; open: boolean; onToggle: (id: Id) => void }) {
  const ref = useRef<HTMLElement>(null);
  const armor = useRef<gsap.core.Timeline | null>(null);
  const [hover, setHover] = useState(false);
  const person = founders.find((f) => f.id === p.id)!;
  const suited = hover || open;

  useGSAP(
    () => {
      const panda = ref.current?.querySelector(".ms-panda");
      armor.current = panda ? armorTimeline(panda) : null;
    },
    { scope: ref },
  );

  // hover or open → suit up; neither → take it off again
  useEffect(() => {
    const a = armor.current;
    if (!a) return;
    if (prefersReduced()) {
      a.progress(suited ? 1 : 0);
      return;
    }
    if (suited) a.timeScale(1.35).play();
    else a.timeScale(1.8).reverse();
    const q = gsap.utils.selector(ref);
    gsap.to(q(".ms-rise"), { y: suited ? -10 : 0, rotation: suited ? (flip ? 1.5 : -1.5) : 0, duration: 0.8, ease: "settle", overwrite: "auto" });
    gsap.to(q(".ms-disc"), { scale: suited ? 1 : 0.84, duration: 0.8, ease: "back.out(1.6)", overwrite: "auto" });
    gsap.to(q(".ms-ring"), { scale: suited ? 1.05 : 1, opacity: suited ? 1 : 0.45, duration: 0.8, ease: "settle", overwrite: "auto" });
  }, [suited, flip]);

  return (
    <article ref={ref} id={p.id} className="flex flex-col items-center text-center" aria-labelledby={`${p.id}-name`}>
      <button
        type="button"
        className="group block w-full max-w-[24rem]"
        onClick={() => onToggle(p.id)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        aria-expanded={open}
        aria-controls="master-panel"
        data-cursor={open ? "Close" : "Meet"}
      >
        <Cartouche r={18} className="p-[clamp(6px,0.8vw,10px)]">
          <div className={`ms-card notch relative aspect-[5/5.6] overflow-hidden transition-colors duration-500 ${open ? "bg-blush/40" : "bg-paper-dim"}`} style={{ ["--r" as string]: "16px" }}>
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="ms-disc absolute left-1/2 top-[7%] aspect-square w-[80%] -translate-x-1/2 scale-0 rounded-full bg-shu" />
              <span className="ms-ring absolute left-1/2 top-[2%] aspect-square w-[92%] -translate-x-1/2 rounded-full border-2 border-shu opacity-45" />
            </div>
            <div className="ms-rise absolute inset-x-[3%] bottom-0">
              <PandaWarrior variant={p.panda} className="ms-panda block h-auto w-full" title={`${p.first} as a flat panda warrior`} />
            </div>
          </div>
        </Cartouche>
        <span className="split-mask mt-4 block">
          <span id={`${p.id}-name`} className="ms-name t-wide block text-shu" style={{ fontSize: "clamp(1rem, 2.2vw, 1.9rem)" }}>
            {p.name}
          </span>
        </span>
        <span className="ms-meta t-label mt-2 block text-shu-deep">
          {/* side by side there is no room for both on a phone: the call drops to its own line */}
          <span className="block sm:inline">{p.role}</span> <span className="hidden sm:inline" aria-hidden="true">·</span> <span className="u-line mt-1.5 inline-block whitespace-nowrap sm:mt-0 sm:inline">{open ? "Close" : "Meet"} {open ? "✕" : "+"}</span>
        </span>
      </button>

      <div className="ms-meta mt-4 flex flex-wrap justify-center gap-2">
        <a href={person.linkedin} target="_blank" rel="noreferrer" className="t-label notch bg-shu px-4 py-2.5 text-paper transition-colors hover:bg-ink" style={{ ["--r" as string]: "7px" }} data-cursor="Visit">
          LinkedIn ↗
        </a>
        {person.portfolio && (
          <a href={person.portfolio} target="_blank" rel="noreferrer" className="t-label notch bg-shu px-4 py-2.5 text-paper transition-colors hover:bg-ink" style={{ ["--r" as string]: "7px" }} data-cursor="Visit">
            Website ↗
          </a>
        )}
      </div>
    </article>
  );
}
