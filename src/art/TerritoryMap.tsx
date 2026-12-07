import { useMemo, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "../lib/gsap";

/**
 * A made-up "province map" of the web, drawn as Voronoi cells around a
 * jittered grid. The capital (our dojo) is the paper-white cell with a
 * radar ping; the rest are the territories we build in.
 */
type Pt = [number, number];

const W = 600;
const H = 760;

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

export function TerritoryMap({ regions, capital, className = "" }: { regions: string[]; capital: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  const { cells, cap } = useMemo(() => {
    const r = rng(7);
    const cols = 4,
      rows = 5;
    const sites: Pt[] = [];
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++)
        sites.push([((i + 0.5 + (r() - 0.5) * 0.75) * W) / cols, ((j + 0.5 + (r() - 0.5) * 0.75) * H) / rows]);
    const capIndex = 2 * cols + 1; // middle row, inner column
    sites[capIndex] = [W * 0.44, H * 0.47];
    const rect: Pt[] = [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H],
    ];
    let label = 0;
    const cells = sites.map((s, i) => {
      let poly = rect;
      sites.forEach((t, k) => {
        if (k !== i) poly = clip(poly, s, t);
      });
      const c = centroid(poly);
      const d = Math.hypot(c[0] - sites[capIndex][0], c[1] - sites[capIndex][1]);
      const isCap = i === capIndex;
      const name = isCap ? capital : c[1] < H * 0.86 ? regions[label++ % regions.length] : "";
      return { d: "M" + poly.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z", c, dist: d, isCap, name };
    });
    return { cells, cap: cells[capIndex].c };
  }, [regions, capital]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      if (prefersReduced()) return;
      // cells rise out from the capital, nearest first
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      tl.from(q(".tm-cell"), {
        opacity: 0,
        scale: 0.6,
        transformOrigin: "50% 50%",
        duration: 0.8,
        ease: "back.out(1.6)",
        stagger: (_i: number, el: Element) => Number((el as SVGElement).dataset.dist) / 900,
      })
        .from(q(".tm-edge"), { drawSVG: "0%", duration: 1.2, ease: "power2.inOut", stagger: 0.02 }, 0.2)
        .from(q(".tm-label"), { opacity: 0, y: 8, duration: 0.5, stagger: 0.03 }, 0.6)
        .from(q(".tm-castle"), { y: 30, opacity: 0, duration: 0.7, ease: "back.out(2)" }, 0.4);

      // radar ping from the dojo icon. The circles are centred on the icon
      // in the SVG itself and grow by their radius (no transforms), so they
      // can never drift off the centre
      const R = 170;
      const ping = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true });
      ping
        .fromTo(q(".tm-disc"), { attr: { r: 0 }, opacity: 0.32 }, { attr: { r: R }, opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
        .fromTo(q(".tm-ring"), { attr: { r: 0 }, opacity: 0.9 }, { attr: { r: R }, opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
        .fromTo(q(".tm-ring2"), { attr: { r: 0 }, opacity: 0.9 }, { attr: { r: R }, opacity: 0, duration: 1.8, ease: "power2.out" }, 0.5);
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive && tl.progress() === 1 ? ping.play() : ping.pause()),
      });
      tl.eventCallback("onComplete", () => {
        if (ScrollTrigger.isInViewport(ref.current as Element)) ping.play();
      });
    },
    { scope: ref, dependencies: [cells] },
  );

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="tm-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.62" stopColor="var(--color-paper)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-paper)" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="var(--color-shu)" />
      {cells.map((c, i) => (
        <path
          key={i}
          className="tm-cell"
          data-dist={c.dist.toFixed(0)}
          d={c.d}
          fill={c.isCap ? "var(--color-paper)" : "var(--color-shu)"}
        />
      ))}
      {cells.map((c, i) => (
        <path key={`e${i}`} className="tm-edge" d={c.d} fill="none" stroke="var(--color-paper)" strokeOpacity="0.5" strokeWidth="1.6" strokeLinejoin="round" />
      ))}
      <circle className="tm-disc" cx={cap[0]} cy={cap[1]} r="0" fill="var(--color-paper)" opacity="0" />
      <circle className="tm-ring" cx={cap[0]} cy={cap[1]} r="0" fill="none" stroke="var(--color-paper)" strokeWidth="3" opacity="0" />
      <circle className="tm-ring2" cx={cap[0]} cy={cap[1]} r="0" fill="none" stroke="var(--color-paper)" strokeWidth="3" opacity="0" />
      {cells.map((c, i) =>
        c.name && !c.isCap ? (
          <text
            key={`t${i}`}
            className="tm-label t-label"
            x={c.c[0]}
            y={c.c[1]}
            textAnchor="middle"
            fill="var(--color-paper)"
            style={{ fontSize: 13 }}
          >
            {c.name}
          </text>
        ) : null,
      )}
      <g className="tm-castle" transform={`translate(${cap[0]} ${cap[1] + 12})`}>
        <path d="M-30 -22 L30 -22 L20 -32 L-20 -32 Z M-24 -10 L24 -10 L16 -20 L-16 -20 Z M-18 2 L18 2 L12 -8 L-12 -8 Z" fill="var(--color-shu)" />
        <rect x="-10" y="2" width="20" height="14" fill="var(--color-shu)" />
        <rect x="-3" y="-40" width="6" height="8" fill="var(--color-shu)" />
        <text className="t-label" y="38" textAnchor="middle" fill="var(--color-shu)" style={{ fontSize: 14 }}>
          {capital}
        </text>
      </g>
      <rect width={W} height={H} fill="url(#tm-fade)" />
    </svg>
  );
}
