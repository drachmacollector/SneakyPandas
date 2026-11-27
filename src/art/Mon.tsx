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
      <circle cx="58" cy="60" r="24" fill={fg} />
      <circle cx="142" cy="60" r="24" fill={fg} />
      <circle cx="100" cy="108" r="64" fill={fg} />
      <path d="M52 100 C62 88 84 94 92 108 C96 122 84 136 70 134 C56 132 46 116 52 100 Z" fill={bg} />
      <path d="M148 100 C138 88 116 94 108 108 C104 122 116 136 130 134 C144 132 154 116 148 100 Z" fill={bg} />
      <circle cx="74" cy="114" r="7" fill={fg} />
      <circle cx="126" cy="114" r="7" fill={fg} />
      <path d="M90 140 C96 136 104 136 110 140 C108 148 104 152 100 152 C96 152 92 148 90 140 Z" fill={bg} />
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
