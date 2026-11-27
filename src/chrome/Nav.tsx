import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";
import { Link, useRouter } from "../lib/router";
import { lockScroll } from "../lib/scroll";
import { nav } from "../data/content";
import { Mon } from "../art/Mon";
import { Cartouche } from "../ui/Cartouche";

/**
 * Top bar: MENU · WORK · CONTACT, spread like the reference. It reads the
 * tone of whatever section sits under it (red → paper text, paper → red),
 * tucks away on scroll-down and drops back on scroll-up.
 */
export function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<"red" | "paper">("red");
  const [open, setOpen] = useState(false);
  const { route, visit } = useRouter();

  useGSAP(
    () => {
      const show = gsap.quickTo(bar.current, "yPercent", { duration: 0.5, ease: "power3.out" });
      let last = 0;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          if (y < 120 || self.direction === -1) show(0);
          else if (y - last > 4) show(-102);
          last = y;
          const probe = document.elementFromPoint(window.innerWidth / 2, (bar.current?.offsetHeight ?? 80) + 4);
          const sec = probe?.closest<HTMLElement>("[data-tone]");
          setTone(sec?.dataset.tone === "red" ? "red" : "paper");
        },
      });
      return () => st.kill();
    },
    { dependencies: [visit] },
  );

  useEffect(() => {
    setTone("red");
  }, [visit]);

  const red = tone === "red";
  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${red ? "bg-transparent text-paper" : "bg-paper text-shu"}`}
        style={{ height: "var(--nav-h)" }}
      >
        <nav
          aria-label="Primary"
          className="mx-[var(--rail)] grid h-full grid-cols-3 items-center border-b"
          style={{ borderColor: red ? "color-mix(in oklab, var(--color-paper) 45%, transparent)" : "var(--line)" }}
        >
          <button
            type="button"
            className="t-wide u-line justify-self-center text-[clamp(1rem,1.9vw,1.75rem)]"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
            data-cursor="Open"
          >
            {nav.menu}
          </button>
          <Link to="home" hash="conquests" className="t-wide u-line justify-self-center text-[clamp(1rem,1.9vw,1.75rem)]" data-cursor="Go">
            {nav.work}
          </Link>
          <Link to="home" hash="pact" className="t-wide u-line justify-self-center text-[clamp(1rem,1.9vw,1.75rem)]" data-cursor="Go">
            {nav.contact}
          </Link>
        </nav>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} current={route} />
    </>
  );
}

function Menu({ open, onClose, current }: { open: boolean; onClose: () => void; current: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const { contextSafe } = useGSAP({ scope: ref });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { clipPath: "inset(0 0 100% 0)", visibility: "hidden" });
      return;
    }
    const q = gsap.utils.selector(el);
    if (open) {
      lockScroll(true);
      gsap
        .timeline()
        .set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "cut" })
        .from(q(".menu-card"), { yPercent: -18, opacity: 0, duration: 0.7, ease: "settle", stagger: 0.08 }, 0.25)
        .from(q(".menu-close"), { yPercent: -100, opacity: 0, duration: 0.5 }, 0.35);
      (q(".menu-close")[0] as HTMLElement | undefined)?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    } else {
      lockScroll(false);
      gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: "cut", onComplete: () => gsap.set(el, { visibility: "hidden" }) });
    }
  }, [open, onClose]);

  const hover = contextSafe((card: HTMLElement, on: boolean) => {
    const q = gsap.utils.selector(card);
    gsap.to(q(".mc-flood"), { scaleY: on ? 1 : 0, duration: 0.6, ease: "cut", overwrite: true });
    gsap.to(q(".mc-mon"), { scale: on ? 1 : 0.4, rotation: on ? 0 : -120, opacity: on ? 1 : 0, duration: 0.7, ease: on ? "back.out(1.7)" : "power2.in", overwrite: true });
    gsap.to(q(".mc-name"), { y: on ? "2.2em" : 0, color: on ? "var(--color-paper)" : "var(--color-shu)", duration: 0.6, ease: "settle", overwrite: true });
    gsap.to(q(".mc-meta"), { opacity: on ? 0 : 1, y: on ? 12 : 0, duration: 0.35, overwrite: true });
  });

  return (
    <div
      ref={ref}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[60] flex flex-col bg-paper text-shu"
    >
      <div className="mx-[var(--rail)] grid shrink-0 place-items-center border-b border-[var(--line)]" style={{ height: "var(--nav-h)" }}>
        <button type="button" className="menu-close t-wide u-line text-[clamp(1rem,1.9vw,1.75rem)]" onClick={onClose} data-cursor="Close">
          {nav.close}
        </button>
      </div>
      <ul className="grid min-h-0 flex-1 grid-cols-1 gap-2 overflow-auto p-2 md:grid-cols-3 md:gap-0 md:px-0 md:py-0">
        {nav.menuCards.map((c) => (
          <li key={c.route} className="menu-card min-h-[9rem] md:border-x md:border-[var(--line)] md:p-3">
            <Link
              to={c.route}
              onClick={onClose}
              className="block h-full"
              aria-current={current === c.route ? "page" : undefined}
              onMouseEnter={(e) => hover(e.currentTarget, true)}
              onMouseLeave={(e) => hover(e.currentTarget, false)}
              onFocus={(e) => hover(e.currentTarget, true)}
              onBlur={(e) => hover(e.currentTarget, false)}
              data-cursor="Enter"
            >
              <Cartouche className="grid h-full place-items-center overflow-hidden text-center" r={18}>
                <span className="mc-flood notch absolute inset-[6px] origin-bottom scale-y-0 bg-shu" style={{ ["--r" as string]: "14px" }} />
                <span className="relative flex flex-col items-center">
                  <Mon kind={c.mon} fg="var(--color-paper)" bg="var(--color-shu)" className="mc-mon absolute -top-[clamp(5rem,10vw,9rem)] w-[clamp(5rem,9vw,8.5rem)] scale-[0.4] opacity-0" />
                  <span className="mc-name t-wide block text-[clamp(1.6rem,3vw,2.75rem)] text-shu">
                    {c.name[0]}
                    <br />
                    {c.name[1]}
                  </span>
                  <span className="mc-meta t-label mt-4 block text-shu-deep">
                    {current === c.route ? "You are here" : c.meta}
                  </span>
                </span>
              </Cartouche>
            </Link>
          </li>
        ))}
      </ul>
      <p className="t-label shrink-0 border-t border-[var(--line)] py-4 text-center text-shu-deep">sneakypandas.dev</p>
    </div>
  );
}
