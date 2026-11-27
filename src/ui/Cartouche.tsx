import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Rectangle outline with concave quarter-circle corners, sized to its box. */
export function notchPath(w: number, h: number, r: number, i = 0) {
  const x0 = i,
    y0 = i,
    x1 = w - i,
    y1 = h - i;
  return [
    `M${x0 + r} ${y0}`,
    `L${x1 - r} ${y0}`,
    `A${r} ${r} 0 0 0 ${x1} ${y0 + r}`,
    `L${x1} ${y1 - r}`,
    `A${r} ${r} 0 0 0 ${x1 - r} ${y1}`,
    `L${x0 + r} ${y1}`,
    `A${r} ${r} 0 0 0 ${x0} ${y1 - r}`,
    `L${x0} ${y0 + r}`,
    `A${r} ${r} 0 0 0 ${x0 + r} ${y0}`,
    "Z",
  ].join(" ");
}

type Props = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  r?: number;
  stroke?: string;
  /** draw a second line inset by this many px */
  double?: number;
  as?: "div" | "article" | "li";
  /** fires once, after the outline path first exists (for DrawSVG setups) */
  onSized?: () => void;
};

export function Cartouche({ children, className = "", style, r = 16, stroke = "var(--line)", double, as = "div", onSized }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number]>([0, 0]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // measure the full border box (padding included, transforms excluded):
    // contentRect would shrink the outline and pin it to the top-left
    const measure = () => setSize([el.offsetWidth, el.offsetHeight]);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [w, h] = size;
  const sized = w > 0;
  const told = useRef(false);
  useEffect(() => {
    if (sized && !told.current) {
      told.current = true;
      onSized?.();
    }
  }, [sized, onSized]);
  const Tag = as as "div";
  return (
    <Tag ref={ref} className={`relative ${className}`} style={style}>
      {w > 0 && (
        <svg className="cartouche-line pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={notchPath(w, h, r, 0.5)} fill="none" stroke={stroke} strokeWidth="1" />
          {double ? (
            <path d={notchPath(w, h, Math.max(4, r - double), double)} fill="none" stroke={stroke} strokeWidth="1" />
          ) : null}
        </svg>
      )}
      {children}
    </Tag>
  );
}
