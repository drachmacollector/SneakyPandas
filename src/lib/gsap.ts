/** Central GSAP registration. Every component imports GSAP from here. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin, CustomEase, useGSAP);

/** The house eases: a long "settle" for reveals, a hard "cut" for wipes. */
CustomEase.create("settle", "0.16, 1, 0.3, 1");
CustomEase.create("cut", "0.76, 0, 0.24, 1");

if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const prefersReduced = () => window.matchMedia(REDUCED).matches;

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin, useGSAP };
