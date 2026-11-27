import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

/**
 * Ink dot + trailing ring. Over anything with [data-cursor] the ring swells
 * into a red seal stamped with the label; over red surfaces it turns paper.
 * Elements with [data-cursor-img] turn it into a round photo of that person
 * with their name tagged underneath. Fine pointers only.
 */
const SIZE = { idle: 34, label: 86, photo: 132 };

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLImageElement>(null);
  const [label, setLabel] = useState("");
  const [img, setImg] = useState("");
  const [photoOn, setPhotoOn] = useState(false);
  const [enabled] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, x: -200, y: -200 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    let key = "";
    let onRed = false;

    const paint = (lbl: string, photo: string, red: boolean) => {
      const size = photo ? SIZE.photo : lbl ? SIZE.label : SIZE.idle;
      gsap.to(ring.current, {
        width: size,
        height: size,
        borderColor: red || photo ? "var(--color-paper)" : "var(--color-shu)",
        color: red ? "var(--color-shu)" : "var(--color-paper)",
        backgroundColor: lbl && !photo ? (red ? "var(--color-paper)" : "var(--color-shu)") : photo ? "var(--color-shu)" : "rgba(0,0,0,0)",
        borderWidth: photo ? 4 : 1.5,
        duration: 0.5,
        ease: "back.out(1.6)",
        overwrite: "auto",
      });
      gsap.to(pic.current, { opacity: photo ? 1 : 0, scale: photo ? 1 : 1.3, duration: 0.45, ease: "power3.out" });
      gsap.to(dot.current, { scale: lbl || photo ? 0 : 1, backgroundColor: red ? "var(--color-paper)" : "var(--color-ink)", duration: 0.25 });
    };

    let px = -200;
    let py = -200;
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      dx(px);
      dy(py);
      rx(px);
      ry(py);
      read(e.target as HTMLElement | null);
    };
    // the page can move under a still pointer (scroll, glides): re-read it
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => read(document.elementFromPoint(px, py) as HTMLElement | null));
    };
    const read = (t: HTMLElement | null) => {
      const hit = t?.closest<HTMLElement>("[data-cursor], [data-cursor-img]");
      const lbl = hit?.dataset.cursor ?? "";
      const photo = hit?.dataset.cursorImg ?? "";
      const red = !!t?.closest('[data-tone="red"], .bg-shu');
      const k = `${lbl}|${photo}`;
      if (k !== key || red !== onRed) {
        key = k;
        onRed = red;
        setLabel(lbl);
        setPhotoOn(!!photo);
        if (photo) setImg(photo);
        paint(lbl, photo, red);
      }
    };
    const down = () => gsap.to(ring.current, { scale: 0.82, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, ease: "back.out(3)" });
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });
    // a jump moves the page under a still pointer: drop whatever we were showing
    const reset = () => {
      key = "";
      setLabel("");
      setPhotoOn(false);
      paint("", "", false);
    };

    window.addEventListener("sp:jump", reset);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("sp:jump", reset);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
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
        <span className="absolute inset-0 overflow-hidden rounded-full">
          <img ref={pic} src={img || undefined} alt="" className="h-full w-full object-cover opacity-0" style={{ objectPosition: "50% 25%" }} />
        </span>
        <span className={`relative whitespace-nowrap ${photoOn && label ? "translate-y-[calc(66px+0.9rem)] rounded-full bg-shu px-3 py-1.5 text-paper" : ""}`}>{label}</span>
      </div>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[101] h-2 w-2 rounded-full bg-ink" />
    </>
  );
}
