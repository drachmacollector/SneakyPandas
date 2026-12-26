import Lenis from "lenis";
import { canHover } from "./device";
import { gsap, ScrollTrigger, prefersReduced } from "./gsap";

/** One Lenis instance for the whole app, driven by GSAP's ticker. */
let lenis: Lenis | null = null;

export function startScroll() {
  if (lenis || prefersReduced()) return;
  lenis = new Lenis({ autoRaf: false, lerp: 0.11 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  // a wheel is smoothed by Lenis, which needs true time. A finger scrolls
  // natively, so there a slow frame may stretch a reveal instead of skipping it
  if (canHover) gsap.ticker.lagSmoothing(0);
}

export function scrollToTarget(target: string | number | HTMLElement, immediate = false, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { immediate, force: true, duration: 1.6, offset });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

export function scrollVelocity() {
  return lenis?.velocity ?? 0;
}
