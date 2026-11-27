import { forwardRef, type CSSProperties, type ReactNode } from "react";

/**
 * Section shell: [rail | body | rail] with hairlines, rotated labels and the
 * "02 / 06" counters, exactly like a woodblock print's margin notes.
 */
type Props = {
  id?: string;
  tone?: "paper" | "red";
  index?: string;
  railLeft?: string;
  railRight?: string;
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
  /** top hairline across the whole frame */
  ruled?: boolean;
};

export const Frame = forwardRef<HTMLElement, Props>(function Frame(
  { id, tone = "paper", index, railLeft, railRight, className = "", bodyClassName = "", style, children, ruled },
  ref,
) {
  const red = tone === "red";
  return (
    <section
      ref={ref}
      id={id}
      data-tone={tone}
      className={`frame ${red ? "on-red bg-shu text-paper" : "bg-paper text-shu-deep"} ${ruled ? "border-t" : ""} ${className}`}
      style={{ borderColor: "var(--frame-line, var(--line))", ...style }}
    >
      <Rail side="left" index={index} label={railLeft} red={red} />
      <div className={`relative min-w-0 ${bodyClassName}`}>{children}</div>
      <Rail side="right" index={index} label={railRight ?? railLeft} red={red} />
    </section>
  );
});

function Rail({ side, index, label, red }: { side: "left" | "right"; index?: string; label?: string; red: boolean }) {
  const tone = red ? "text-paper" : "text-shu-deep";
  return (
    // the label box is zero-height and sticky, so the labels ride along with
    // the viewport without ever making the section taller; the rail clips
    // them to its own section
    <div className="rail overflow-clip" aria-hidden="true">
      <div className="sticky top-0 h-0">
        {index && (
          <span className={`rail-text t-label ${tone}`} style={{ top: side === "left" ? "18svh" : "18svh" }}>
            {index}
          </span>
        )}
        {label && (
          <span className={`rail-text t-label ${tone}`} style={{ top: "62svh" }}>
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
