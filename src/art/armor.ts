import { gsap } from "../lib/gsap";

/**
 * Un-scrubbed armour-up for the profile cards. Same choreography as the
 * hero — hat off → neck guard / hood → helmet settles → crest blooms → mask
 * on → plates swing in — with long, overlapping, soft eases so it reads as
 * one continuous motion rather than a series of pops.
 */
export function armorTimeline(panda: Element) {
  const q = gsap.utils.selector(panda);
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
  tl.to(q(".pw-hat"), { yPercent: -11, opacity: 0, duration: 0.6, ease: "power2.inOut" }, 0)
    .fromTo(q(".pw-shikoro"), { opacity: 0, scaleY: 0.2, transformOrigin: "50% 44%" }, { opacity: 1, scaleY: 1, duration: 0.9, ease: "power3.out" }, 0.25)
    .fromTo(q(".pw-kabuto"), { opacity: 0, yPercent: -26 }, { opacity: 1, yPercent: 0, duration: 1.0, ease: "back.out(1.15)" }, 0.2)
    .fromTo(q(".pw-ears-top"), { opacity: 0, scale: 0.6, transformOrigin: "50% 33%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.85)
    .fromTo(q(".pw-maedate"), { opacity: 0, scale: 0.2, rotation: -40, transformOrigin: "50% 45%" }, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.95)
    .fromTo(q(".pw-menpo"), { opacity: 0, yPercent: 9 }, { opacity: 1, yPercent: 0, duration: 0.8, ease: "power3.out" }, 0.6)
    .fromTo(q(".pw-yodare"), { opacity: 0, scaleY: 0.2, transformOrigin: "50% 69%" }, { opacity: 1, scaleY: 1, duration: 0.7, ease: "power3.out" }, 0.75)
    .fromTo(q(".pw-do"), { opacity: 0, yPercent: 22 }, { opacity: 1, yPercent: 0, duration: 0.9, ease: "power3.out" }, 0.8)
    .fromTo(q(".pw-sode-l"), { opacity: 0, xPercent: -22.5, rotation: -32, transformOrigin: "36.25% 80%" }, { opacity: 1, xPercent: 0, rotation: 0, duration: 1.0, ease: "back.out(1.2)" }, 0.95)
    .fromTo(q(".pw-sode-r"), { opacity: 0, xPercent: 22.5, rotation: 32, transformOrigin: "63.75% 80%" }, { opacity: 1, xPercent: 0, rotation: 0, duration: 1.0, ease: "back.out(1.2)" }, 1.05);
  return tl;
}
