import { useRef, useState, type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "../lib/gsap";

export type Peek = { key: string; src: string; pos?: string };

/**
 * The cover that trails the pointer down a list. Rows opt in with
 * `data-peek={key}`; the frame follows with a little weight, leans into the
 * direction of travel, and each new cover wipes up over the last one.
 * Mouse only: phones unfold the row instead.
 */
export function CoverPeek({ list, covers }: { list: RefObject<HTMLElement | null>; covers: Peek[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // the images are only fetched once the list is near
  const [near, setNear] = useState(false);

  useGSAP(
    () => {
      const el = ref.current;
      const root = list.current;
      if (!el || !root || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      ScrollTrigger.create({ trigger: root, start: "top bottom+=100%", once: true, onEnter: () => setNear(true) });

      const still = prefersReduced();
      const d = still ? 0 : 1;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.85, autoAlpha: 0 });
      const toX = gsap.quickTo(el, "x", { duration: 0.65 * d, ease: "power3" });
      const toY = gsap.quickTo(el, "y", { duration: 0.65 * d, ease: "power3" });
      const lean = gsap.quickTo(el, "rotation", { duration: 0.7 * d, ease: "power3" });
      let shown = "";
      let depth = 1;
      let lastX = 0;
      let px = 0;
      let py = 0;

      const place = (now: boolean) => {
        // beside the pointer, on whichever side has room, never off the edge
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const side = px + w + 90 < window.innerWidth ? 1 : -1;
        const x = px + side * (w / 2 + 56);
        const y = gsap.utils.clamp(h / 2 + 12, window.innerHeight - h / 2 - 12, py);
        if (now) {
          toX(x, x);
          toY(y, y);
        } else {
          toX(x);
          toY(y);
        }
      };
      const show = (key: string) => {
        if (key === shown) return;
        const fresh = !shown;
        shown = key;
        if (!key) {
          lean(0);
          gsap.to(el, { autoAlpha: 0, scale: 0.85, duration: 0.3 * d, ease: "power2.in", overwrite: "auto" });
          return;
        }
        const img = el.querySelector(`[data-cover="${key}"]`);
        gsap.set(img, { zIndex: ++depth });
        if (fresh) {
          place(true);
          gsap.set(img, { clipPath: "inset(0% 0 0 0)" });
        } else gsap.fromTo(img, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.55 * d, ease: "cut", overwrite: true });
        gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.5 * d, ease: "settle", overwrite: "auto" });
      };
      const read = (t: Element | null) => {
        const row = t && root.contains(t) ? t.closest<HTMLElement>("[data-peek]") : null;
        show(row?.dataset.peek ?? "");
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        px = e.clientX;
        py = e.clientY;
        if (!still) lean(gsap.utils.clamp(-9, 9, (px - lastX) * 0.5));
        lastX = px;
        read(e.target as Element);
        if (shown) place(false);
      };
      // the list can slide under a still pointer, and a click unfolds a row
      let raf = 0;
      const reread = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => (shown || px) && read(document.elementFromPoint(px, py)));
      };
      const leave = () => show("");
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", leave);
      root.addEventListener("click", reread);
      window.addEventListener("scroll", reread, { passive: true });
      return () => {
        cancelAnimationFrame(raf);
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", leave);
        root.removeEventListener("click", reread);
        window.removeEventListener("scroll", reread);
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="notch pointer-events-none invisible fixed left-0 top-0 z-40 aspect-[4/3] w-[clamp(15rem,24vw,23rem)] bg-paper"
      style={{ ["--r" as string]: "16px" }}
    >
      {near &&
        covers.map((c) => (
          <span key={c.key} data-cover={c.key} className="notch absolute inset-[7px] overflow-hidden bg-ink" style={{ ["--r" as string]: "12px" }}>
            <img src={c.src} alt="" className="h-full w-full object-cover" style={{ objectPosition: c.pos }} />
          </span>
        ))}
    </div>
  );
}
