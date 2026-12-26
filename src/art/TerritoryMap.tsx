import { useId, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { canHover } from "../lib/device";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "../lib/gsap";
import type { Stat } from "../data/content";

/**
 * A made-up province map, drawn as Voronoi cells around a jittered grid. The
 * capital (our dojo) is the paper-white cell with a radar ping; every other
 * province carries one fact about the studio.
 *
 * The map is drawn to the exact size of its box, never cropped or stretched,
 * and re-cut into 2, 3 or 4 columns to suit it, so every fact always shows.
 *
 * Under a mouse a province floods with ink from the point it was entered,
 * and shoulders its neighbours aside. The dojo never moves.
 */
type Pt = [number, number];
type Size = { w: number; h: number };

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function clip(poly: Pt[], a: Pt, b: Pt): Pt[] {
  // keep points closer to a than to b
  const nx = b[0] - a[0];
  const ny = b[1] - a[1];
  const c = (b[0] * b[0] + b[1] * b[1] - a[0] * a[0] - a[1] * a[1]) / 2;
  const inside = (p: Pt) => nx * p[0] + ny * p[1] <= c;
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const pin = inside(p);
    const qin = inside(q);
    if (pin) out.push(p);
    if (pin !== qin) {
      const t = (c - nx * p[0] - ny * p[1]) / (nx * (q[0] - p[0]) + ny * (q[1] - p[1]));
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

function centroid(poly: Pt[]): Pt {
  let x = 0,
    y = 0,
    a = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x0, y0] = poly[i];
    const [x1, y1] = poly[(i + 1) % poly.length];
    const f = x0 * y1 - x1 * y0;
    a += f;
    x += (x0 + x1) * f;
    y += (y0 + y1) * f;
  }
  a *= 0.5;
  return [x / (6 * a), y / (6 * a)];
}

/** the clear span across the cell, wide enough for a label reaching `reach` px above and below `y` */
function span(poly: Pt[], y: number, reach: number) {
  let left = -Infinity;
  let right = Infinity;
  for (const at of [y - reach, y, y + reach]) {
    const xs: number[] = [];
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length];
      if (p[1] <= at !== q[1] <= at) xs.push(p[0] + ((at - p[1]) / (q[1] - p[1])) * (q[0] - p[0]));
    });
    if (xs.length > 1) {
      left = Math.max(left, Math.min(...xs));
      right = Math.min(right, Math.max(...xs));
    }
  }
  return { x: (left + right) / 2, width: right - left };
}

function survey({ w, h }: Size, facts: Stat[]) {
  const n = facts.length + 1;
  const cols = w < 480 ? 2 : w / h > 1.15 ? 4 : 3;
  const rows = Math.ceil(n / cols);
  const r = rng(7);
  // two narrow columns have no room to wander sideways
  const wander = cols === 2 ? 0.2 : 0.4;
  const sites: Pt[] = Array.from({ length: n }, (_, k) => {
    const i = k % cols;
    const j = Math.floor(k / cols);
    return [((i + 0.5 + (r() - 0.5) * wander) * w) / cols, ((j + 0.5 + (r() - 0.5) * 0.44) * h) / rows];
  });
  // the capital is whichever province sits nearest the middle of the map
  const far = (s: Pt) => Math.hypot(s[0] - w * 0.45, s[1] - h * 0.45);
  const capital = sites.reduce((best, s, i) => (far(s) < far(sites[best]) ? i : best), 0);
  let next = 0;
  const type = Math.min(19, Math.max(12.5, (w / cols) * 0.088));
  const cells = sites.map((s, i) => {
    let poly: Pt[] = [
      [0, 0],
      [w, 0],
      [w, h],
      [0, h],
    ];
    sites.forEach((t, k) => {
      if (k !== i) poly = clip(poly, s, t);
    });
    const c = centroid(poly);
    const clear = span(poly, c[1], type * 1.9);
    return {
      d: "M" + poly.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z",
      c,
      x: clear.x,
      width: clear.width - 14,
      dist: Math.hypot(c[0] - sites[capital][0], c[1] - sites[capital][1]) / Math.max(w, h),
      fact: i === capital ? null : facts[next++],
    };
  });
  return { cells, cap: cells[capital].c, type };
}

export function TerritoryMap({ facts, capital, className = "" }: { facts: Stat[]; capital: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const seen = useRef(false);
  const uid = useId().replace(/:/g, "");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const [w, h] = [el.clientWidth, el.clientHeight];
      if (w && h) setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const map = useMemo(() => size && survey(size, facts), [size, facts]);
  /** how far the radar ping reaches */
  const ping = size ? Math.min(size.w, size.h) * 0.29 : 0;

  const { contextSafe } = useGSAP({ scope: ref });

  const settle = contextSafe((hot: number | null) => {
    if (!map || !size) return;
    const d = prefersReduced() ? 0 : 1;
    const q = gsap.utils.selector(ref);
    const reach = Math.max(size.w, size.h) * 0.5;
    const away = (i: number) => {
      if (hot === null || i === hot || !map.cells[i].fact || !d) return { x: 0, y: 0 };
      const [a, b] = [map.cells[hot].c, map.cells[i].c];
      const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
      const l = Math.hypot(dx, dy) || 1;
      const push = 11 * Math.max(0, 1 - l / reach);
      return { x: (dx / l) * push, y: (dy / l) * push };
    };
    // the plate and the words on it are separate layers that travel together
    for (const el of q(".tm-plate, .tm-fact") as HTMLElement[]) {
      const i = Number(el.dataset.i);
      gsap.to(el, { ...away(i), duration: 0.7 * d, ease: hot === null ? "elastic.out(1, 0.55)" : "settle", overwrite: "auto" });
      if (el.classList.contains("tm-plate") && i !== hot) gsap.to(el.querySelector(".tm-flood"), { attr: { r: 0 }, duration: 0.45 * d, ease: "power2.inOut", overwrite: true });
    }
  });

  const press = contextSafe((i: number, e: PointerEvent<SVGGElement>) => {
    const box = svg.current?.getBoundingClientRect();
    if (e.pointerType !== "mouse" || !seen.current || !box || !size) return;
    const flood = e.currentTarget.querySelector(".tm-flood");
    const at = { cx: e.clientX - box.left, cy: e.clientY - box.top };
    const r = Math.max(size.w, size.h) * 0.55;
    gsap.fromTo(flood, { attr: { ...at, r: 0 } }, { attr: { ...at, r }, duration: prefersReduced() ? 0 : 0.8, ease: "power2.out", overwrite: true });
    settle(i);
  });
  const release = () => settle(null);

  useGSAP(
    () => {
      if (prefersReduced()) seen.current = true;
      if (!map || !size || prefersReduced()) return;
      const q = gsap.utils.selector(ref);

      // radar ping from the dojo icon: full-size circles laid out around it that
      // only scale and fade, so the map underneath is never redrawn
      const radar = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true });
      radar
        .fromTo(q(".tm-disc"), { scale: 0, opacity: 0.32 }, { scale: 1, opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
        .fromTo(q(".tm-ring"), { scale: 0, opacity: 0.9 }, { scale: 1, opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
        .fromTo(q(".tm-ring2"), { scale: 0, opacity: 0.9 }, { scale: 1, opacity: 0, duration: 1.8, ease: "power2.out" }, 0.5);
      const watch = () => seen.current && ScrollTrigger.isInViewport(ref.current as Element) && radar.play();
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? watch() : radar.pause()),
      });
      // a resize re-cuts the map; the entrance only ever plays once
      if (seen.current) {
        watch();
        return;
      }

      // provinces rise out from the capital, nearest first
      const near = (_i: number, el: Element) => Number((el as HTMLElement).dataset.dist);
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
          onComplete: () => {
            seen.current = true;
            watch();
          },
        })
        .from(q(".tm-cell"), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(1.6)", stagger: near })
        .from(q(".tm-edge"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut", stagger: 0.02 }, 0.2)
        .from(q(".tm-castle"), { y: 30, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 0.4)
        .from(q(".tm-label"), { yPercent: 110, duration: 0.6, ease: "settle", stagger: near }, 0.55)
        .from(q(".tm-value"), { yPercent: 110, duration: 0.85, ease: "settle", stagger: near }, 0.65);
    },
    { scope: ref, dependencies: [map], revertOnUpdate: true },
  );

  return (
    <div ref={ref} className={`overflow-hidden bg-shu text-paper ${className}`}>
      {map && size && (
        <>
          <svg ref={svg} viewBox={`0 0 ${size.w} ${size.h}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
            {map.cells.map((c, i) => (
              <g key={i} className="tm-plate" data-i={i} onPointerEnter={canHover && c.fact ? (e) => press(i, e) : undefined} onPointerLeave={canHover && c.fact ? release : undefined}>
                <path className="tm-cell" data-dist={c.dist.toFixed(3)} d={c.d} fill={c.fact ? "var(--color-shu)" : "var(--color-paper)"} />
                {canHover && (
                  <>
                    <clipPath id={`${uid}-${i}`}>
                      <path d={c.d} />
                    </clipPath>
                    <g clipPath={`url(#${uid}-${i})`}>
                      <circle className="tm-flood" cx="0" cy="0" r="0" fill="var(--color-ink)" />
                    </g>
                  </>
                )}
                <path className="tm-edge" d={c.d} fill="none" stroke="var(--color-paper)" strokeOpacity="0.5" strokeWidth="1.6" strokeLinejoin="round" />
              </g>
            ))}
          </svg>
          {["tm-disc bg-paper", "tm-ring border-[3px] border-paper", "tm-ring2 border-[3px] border-paper"].map((c) => (
            <span
              key={c}
              className={`${c} pointer-events-none absolute rounded-full opacity-0`}
              style={{ left: map.cap[0] - ping, top: map.cap[1] - ping, width: ping * 2, height: ping * 2 }}
              aria-hidden="true"
            />
          ))}
          <svg viewBox={`0 0 ${size.w} ${size.h}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <g className="tm-castle" transform={`translate(${map.cap[0]} ${map.cap[1] + 4})`}>
              <path d="M-30 -22 L30 -22 L20 -32 L-20 -32 Z M-24 -10 L24 -10 L16 -20 L-16 -20 Z M-18 2 L18 2 L12 -8 L-12 -8 Z" fill="var(--color-shu)" />
              <rect x="-10" y="2" width="20" height="14" fill="var(--color-shu)" />
              <rect x="-3" y="-40" width="6" height="8" fill="var(--color-shu)" />
              <text className="t-label" y="38" textAnchor="middle" fill="var(--color-shu)" style={{ fontSize: 14 }}>
                {capital}
              </text>
            </g>
          </svg>
          <dl className="pointer-events-none">
            {map.cells.map(
              (c, i) =>
                c.fact && (
                  <div
                    key={c.fact.label}
                    data-i={i}
                    // centred by layout, not a transform: the hover owns the transform
                    className="tm-fact absolute grid h-0 place-content-center text-center"
                    style={{ left: c.x - c.width / 2, top: c.c[1], width: c.width }}
                  >
                    <dt className="split-mask">
                      <span className="tm-label t-label block" data-dist={c.dist.toFixed(3)} style={{ fontSize: Math.max(11, map.type * 0.72) }}>
                        {c.fact.label}
                      </span>
                    </dt>
                    <dd className="split-mask mt-1">
                      <span className="tm-value t-wide block text-balance" data-dist={c.dist.toFixed(3)} style={{ fontSize: map.type }}>
                        {c.fact.value}
                        {c.fact.value2 && (
                          <>
                            <span className="mx-[0.35em] inline-block w-[0.9em] translate-y-[-0.28em] border-t-[0.1em] border-current align-middle" aria-hidden="true" />
                            <span className="sr-only"> to </span>
                            {c.fact.value2}
                          </>
                        )}
                      </span>
                    </dd>
                  </div>
                ),
            )}
          </dl>
        </>
      )}
    </div>
  );
}
