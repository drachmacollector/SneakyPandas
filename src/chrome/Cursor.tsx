import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

/**
 * Ink dot + trailing ring. Over anything with [data-cursor] the ring swells
 * into a red seal stamped with the label; over red surfaces it turns paper.
 * Fine pointers only.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    let current = "";
    let onRed = false;

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as HTMLElement | null;
      const hit = t?.closest<HTMLElement>("[data-cursor]");
      const next = hit?.dataset.cursor ?? "";
      const red = !!t?.closest('[data-tone="red"], .bg-shu');
      if (next !== current) {
        current = next;
        setLabel(next);
        gsap.to(ring.current, {
          width: next ? 86 : 34,
          height: next ? 86 : 34,
          backgroundColor: next ? (red ? "var(--color-paper)" : "var(--color-shu)") : "rgba(0,0,0,0)",
          duration: 0.45,
          ease: "back.out(1.8)",
        });
        gsap.to(dot.current, { scale: next ? 0 : 1, duration: 0.25 });
      }
      if (red !== onRed) {
        onRed = red;
        gsap.to(ring.current, {
          borderColor: red ? "var(--color-paper)" : "var(--color-shu)",
          color: red ? "var(--color-shu)" : "var(--color-paper)",
          backgroundColor: current ? (red ? "var(--color-paper)" : "var(--color-shu)") : "rgba(0,0,0,0)",
          duration: 0.3,
        });
        gsap.to(dot.current, { backgroundColor: red ? "var(--color-paper)" : "var(--color-ink)", duration: 0.3 });
      }
    };
    const down = () => gsap.to(ring.current, { scale: 0.82, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "back.out(3)" });
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });

    // a route swap changes what's under a still pointer: drop the label
    const reset = () => {
      current = "";
      setLabel("");
      gsap.to(ring.current, { width: 34, height: 34, backgroundColor: "rgba(0,0,0,0)", duration: 0.3 });
      gsap.to(dot.current, { scale: 1, duration: 0.25 });
    };
    window.addEventListener("sp:route", reset);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("sp:route", reset);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="t-label pointer-events-none fixed left-0 top-0 z-[100] grid h-[34px] w-[34px] place-items-center rounded-full border-[1.5px] border-shu text-[0.7rem] text-paper"
      >
        <span className="whitespace-nowrap">{label}</span>
      </div>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[101] h-2 w-2 rounded-full bg-ink" />
    </>
  );
}
