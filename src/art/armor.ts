import { gsap } from "../lib/gsap";

/**
 * A quick, un-scrubbed armour-up for hover cards. Same choreography as the
 * hero, compressed: hat off → neck guard → helmet drops → crest blooms →
 * mask on → plates swing in.
 */
export function armorTimeline(svg: Element) {
  const q = gsap.utils.selector(svg);
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
  tl.to(q(".pw-hat"), { y: -120, opacity: 0, duration: 0.25, ease: "power2.in" }, 0)
    .fromTo(q(".pw-shikoro"), { opacity: 1, scaleY: 0, svgOrigin: "400 452" }, { scaleY: 1, duration: 0.4, ease: "back.out(1.5)" }, 0.12)
    .fromTo(q(".pw-kabuto"), { opacity: 0, y: -420 }, { opacity: 1, y: 0, duration: 0.5, ease: "bounce.out" }, 0.05)
    .fromTo(q(".pw-ears-top"), { opacity: 0, scale: 0.4, svgOrigin: "400 330" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)" }, 0.4)
    .fromTo(q(".pw-maedate"), { opacity: 1, scale: 0, rotation: -25, svgOrigin: "400 470" }, { scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2.2)" }, 0.42)
    .fromTo(q(".pw-menpo"), { opacity: 0, y: 120 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, 0.3)
    .fromTo(q(".pw-yodare"), { opacity: 1, scaleY: 0, svgOrigin: "400 690" }, { scaleY: 1, duration: 0.3 }, 0.4)
    .fromTo(q(".pw-do"), { opacity: 0, y: 300 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.35)
    .fromTo(q(".pw-sode-l"), { opacity: 0, x: -220, rotation: -40, svgOrigin: "290 800" }, { opacity: 1, x: 0, rotation: 0, duration: 0.5, ease: "back.out(1.4)" }, 0.45)
    .fromTo(q(".pw-sode-r"), { opacity: 0, x: 220, rotation: 40, svgOrigin: "510 800" }, { opacity: 1, x: 0, rotation: 0, duration: 0.5, ease: "back.out(1.4)" }, 0.5);
  return tl;
}
