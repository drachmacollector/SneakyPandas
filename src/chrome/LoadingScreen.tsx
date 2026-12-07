import { useRef } from "react";
import { SwingPanda } from "../art/SwingPanda";
import { gsap, prefersReduced, useGSAP } from "../lib/gsap";

type Props = {
  /** the page may mount underneath now; the red screen is still covering it */
  onReveal: () => void;
  /** the loader has finished fading and can be removed */
  onComplete: () => void;
};

const START_ANGLE = 72;

/** A short pendulum entrance before the page and its scroll choreography mount. */
export function LoadingScreen({ onReveal, onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      document.documentElement.classList.add("is-loading");
      const reveal = () => {
        document.documentElement.classList.remove("is-loading");
        window.scrollTo(0, 0);
        onReveal();
      };
      if (prefersReduced()) {
        reveal();
        onComplete();
        return;
      }

      const pandas = [
        el.querySelector<HTMLElement>(".loader-panda-left"),
        el.querySelector<HTMLElement>(".loader-panda-right"),
      ];
      const ropes = [
        el.querySelectorAll<SVGPathElement>(".loader-rope-left"),
        el.querySelectorAll<SVGPathElement>(".loader-rope-right"),
      ];
      if (pandas.some((panda) => !panda) || ropes.some((paths) => paths.length === 0)) return;

      const layout = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const length = width * 0.35;
        const anchorInset = width * 0.23;
        const crossingAngle = Math.asin((width * 0.27) / length);
        return {
          width,
          length,
          anchorInset,
          anchorY: height * 0.16 - length * Math.cos(crossingAngle),
        };
      };

      const renderSwing = (progress: number, returning: boolean, fromScale: number, toScale: number) => {
        const { width, length, anchorInset, anchorY } = layout();
        const angle = returning
          ? START_ANGLE - progress * START_ANGLE * 2
          : -START_ANGLE + progress * START_ANGLE * 2;
        const bounce = Math.sin(progress * Math.PI * 2);

        pandas.forEach((panda, index) => {
          if (!panda) return;
          const side = index === 0 ? 1 : -1;
          const radians = (angle * side * Math.PI) / 180;
          const anchorX = index === 0 ? anchorInset : width - anchorInset;
          const endX = anchorX + length * Math.sin(radians);
          const endY = anchorY + length * Math.cos(radians);
          const scale = gsap.utils.interpolate(fromScale, toScale, progress);
          const stretch = bounce * 0.035;
          const sway = Math.sin(progress * Math.PI * 2) * 5;
          const gripY = panda.offsetHeight * (45 / 540);

          gsap.set(panda, {
            x: endX - width / 2,
            y: endY - gripY,
            rotation: radians * 12 + sway,
            scaleX: scale * (1 + stretch),
            scaleY: scale * (1 - stretch),
          });
          const legKick = bounce * 25;
          const leftLeg = panda.querySelector(".swing-leg-left");
          const rightLeg = panda.querySelector(".swing-leg-right");
          const head = panda.querySelector(".swing-panda-head");
          if (leftLeg) gsap.set(leftLeg, { rotation: -10 - legKick, svgOrigin: "164 392" });
          if (rightLeg) gsap.set(rightLeg, { rotation: 10 + legKick, svgOrigin: "236 392" });
          if (head) gsap.set(head, { rotation: -radians * 4 - sway * 0.35, svgOrigin: "200 184" });

          const ropePaths = ropes[index];
          const dx = endX - anchorX;
          const dy = endY - anchorY;
          const distance = Math.hypot(dx, dy) || 1;
          const normalX = -dy / distance;
          const normalY = dx / distance;
          const curve = Math.sin(progress * Math.PI) * 46 * side * (returning ? -1 : 1);
          const controlX = (anchorX + endX) / 2 + normalX * curve;
          const controlY = (anchorY + endY) / 2 + normalY * curve;
          ropePaths.forEach((rope) => rope.setAttribute("d", `M ${anchorX} ${anchorY} Q ${controlX} ${controlY} ${endX} ${endY}`));
        });
      };

      const firstPass = { value: 0 };
      const secondPass = { value: 0 };
      const updateFirst = () => renderSwing(firstPass.value, false, 0.68, 0.94);
      const updateSecond = () => renderSwing(secondPass.value, true, 0.92, 1.22);
      updateFirst();

      const tl = gsap.timeline({ onComplete });

      // Each pass is one pendulum sweep. The pauses at the end let the bodies
      // rebound gently before the larger return sweep crosses the screen.
      tl.to(firstPass, { value: 1, duration: 1.9, ease: "sine.inOut", onUpdate: updateFirst })
        .to(firstPass, { value: 0.91, duration: 0.2, ease: "power2.out", onUpdate: updateFirst })
        .to(firstPass, { value: 1, duration: 0.2, ease: "power2.in", onUpdate: updateFirst })
        .set(secondPass, { value: 0 }, "-=0.001")
        .call(updateSecond)
        .to(secondPass, { value: 1, duration: 2, ease: "sine.inOut", onUpdate: updateSecond })
        .to(el.querySelector(".loader-ropes"), { opacity: 0, duration: 0.24 }, ">-0.05")
        .to(pandas, {
          x: (index) => (index === 0 ? -window.innerWidth * 1.15 : window.innerWidth * 1.15),
          y: () => -window.innerHeight * 1.25,
          rotation: (index) => (index === 0 ? -720 : 720),
          scale: 1.28,
          duration: 0.9,
          ease: "power2.in",
        }, "<")
        // The screen stays red: the page mounts underneath it (the hero is the
        // same red), gets a beat to settle so mounting can't stutter the fade,
        // then the loader's furniture dissolves into the hero instead of
        // wiping away to the white page.
        .call(reveal)
        .to(el, { opacity: 0, duration: 0.9, ease: "sine.inOut" }, "+=0.35");
    },
    { scope: root, dependencies: [onReveal, onComplete] },
  );

  return (
    <div ref={root} className="loading-screen" role="status" aria-label="The SneakyPandas are arriving">
      <span className="loading-seal t-jp" aria-hidden="true">忍</span>
      <svg className="loader-ropes" aria-hidden="true">
        <path className="loader-rope-shadow loader-rope-left" />
        <path className="loader-rope-shadow loader-rope-right" />
        <path className="loader-rope-core loader-rope-left" />
        <path className="loader-rope-core loader-rope-right" />
        <path className="loader-rope-fleck loader-rope-left" />
        <path className="loader-rope-fleck loader-rope-right" />
      </svg>
      <div className="loader-swing loader-panda-left" aria-hidden="true">
        <SwingPanda className="loader-warrior" />
      </div>
      <div className="loader-swing loader-panda-right" aria-hidden="true">
        <SwingPanda className="loader-warrior" />
      </div>
      <p className="loading-caption t-label" aria-hidden="true">THE CLAN ARRIVES</p>
    </div>
  );
}
