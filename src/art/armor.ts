import { gsap } from "../lib/gsap";

/**
 * Un-scrubbed armour-up for the profile cards. Same choreography as the
 * hero — hat off → neck guard / hood → helmet settles → crest blooms → mask
 * on → plates swing in — with long, overlapping, soft eases so it reads as
 * one continuous motion rather than a series of pops.
 */
export function armorTimeline(svg: Element) {
  const q = gsap.utils.selector(svg);
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
  tl.to(q(".pw-hat"), { y: -110, opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0)
    .fromTo(q(".pw-shikoro"), { opacity: 0, scaleY: 0.2, svgOrigin: "400 440" }, { opacity: 1, scaleY: 1, duration: 0.9, ease: "power3.out" }, 0.25)
    .fromTo(q(".pw-kabuto"), { opacity: 0, y: -260 }, { opacity: 1, y: 0, duration: 1.0, ease: "back.out(1.15)" }, 0.2)
    .fromTo(q(".pw-ears-top"), { opacity: 0, scale: 0.6, svgOrigin: "400 330" }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.85)
    .fromTo(q(".pw-maedate"), { opacity: 0, scale: 0.2, rotation: -40, svgOrigin: "400 450" }, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.95)
    .fromTo(q(".pw-menpo"), { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.6)
    .fromTo(q(".pw-yodare"), { opacity: 0, scaleY: 0.2, svgOrigin: "400 690" }, { opacity: 1, scaleY: 1, duration: 0.7, ease: "power3.out" }, 0.75)
    .fromTo(q(".pw-do"), { opacity: 0, y: 220 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.8)
    .fromTo(q(".pw-sode-l"), { opacity: 0, x: -180, rotation: -32, svgOrigin: "290 800" }, { opacity: 1, x: 0, rotation: 0, duration: 1.0, ease: "back.out(1.2)" }, 0.95)
    .fromTo(q(".pw-sode-r"), { opacity: 0, x: 180, rotation: 32, svgOrigin: "510 800" }, { opacity: 1, x: 0, rotation: 0, duration: 1.0, ease: "back.out(1.2)" }, 1.05);
  return tl;
}
