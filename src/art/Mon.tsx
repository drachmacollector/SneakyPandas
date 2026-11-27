import type { CSSProperties } from "react";

/**
 * Family crests (kamon), one per clan member. Single-colour flat marks drawn
 * in `fg` with `bg` knock-outs. Layers carry classes so they can be drawn on
 * (`mon-ring` is a stroke for DrawSVG) and spun in.
 */

export type MonKind = "studio" | "nakul" | "siddhi";

type Props = {
  kind: MonKind;
  fg?: string;
  bg?: string;
  className?: string;
  style?: CSSProperties;
  title?: string;
};

export function Mon({ kind, fg = "var(--color-shu)", bg = "var(--color-paper)", className, style, title }: Props) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle className="mon-ring" cx="100" cy="100" r="92" fill="none" stroke={fg} strokeWidth="10" />
      <g className="mon-core">
        {kind === "studio" && <PandaMon fg={fg} bg={bg} />}
        {kind === "nakul" && <MoonMon fg={fg} bg={bg} />}
        {kind === "siddhi" && <SakuraMon fg={fg} bg={bg} />}
      </g>
    </svg>
  );
}

function PandaMon({ fg, bg }: { fg: string; bg: string }) {
  return (
    <g>
      <circle cx="56" cy="58" r="24" fill={fg} />
      <circle cx="144" cy="58" r="24" fill={fg} />
      <circle cx="100" cy="106" r="62" fill={bg} stroke={fg} strokeWidth="9" />
      <path d="M50 102 C58 84 84 90 94 106 C100 120 88 138 72 136 C56 134 44 118 50 102 Z" fill={fg} />
      <path d="M150 102 C142 84 116 90 106 106 C100 120 112 138 128 136 C144 134 156 118 150 102 Z" fill={fg} />
      <circle cx="76" cy="112" r="7" fill={bg} />
      <circle cx="124" cy="112" r="7" fill={bg} />
      <path d="M89 138 C96 133 104 133 111 138 C109 147 104 151 100 151 C96 151 91 147 89 138 Z" fill={fg} />
    </g>
  );
}

function MoonMon({ fg, bg }: { fg: string; bg: string }) {
  return (
    <g>
      <circle cx="100" cy="100" r="70" fill={fg} />
      <circle cx="122" cy="86" r="58" fill={bg} />
      <path d="M128 58 L134 80 L156 86 L134 92 L128 114 L122 92 L100 86 L122 80 Z" fill={fg} />
      <circle cx="146" cy="128" r="7" fill={fg} />
    </g>
  );
}

function SakuraMon({ fg, bg }: { fg: string; bg: string }) {
  const petal = "M100 100 C82 86 72 58 84 36 C90 26 96 30 100 38 C104 30 110 26 116 36 C128 58 118 86 100 100 Z";
  return (
    <g>
      {[0, 72, 144, 216, 288].map((r) => (
        <path key={r} d={petal} transform={`rotate(${r} 100 100) translate(0 -6)`} fill={fg} />
      ))}
      <circle cx="100" cy="100" r="18" fill={bg} />
      {[0, 72, 144, 216, 288].map((r) => (
        <circle key={r} cx="100" cy="88" r="3.4" transform={`rotate(${r} 100 100)`} fill={fg} />
      ))}
      <circle cx="100" cy="100" r="6" fill={fg} />
    </g>
  );
}

/** Small decorative cloud-fan ornament used above statements. */
export function Ornament({ className, color = "var(--color-shu)" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 50" className={className} aria-hidden="true">
      <path className="orn-fill" d="M10 46 C10 20 34 4 60 4 C86 4 110 20 110 46 Z" fill={color} />
      {[-52, -26, 0, 26, 52].map((a) => (
        <path
          key={a}
          className="orn-ray"
          d="M60 46 L60 16"
          transform={`rotate(${a} 60 46)`}
          stroke="var(--color-paper)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <path d="M2 46 H118" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
