import { useId, type CSSProperties, type ReactNode } from "react";
import { EYE, HEAD, NOSE, PATCH } from "./pandaPaths";

/**
 * Flat 2D panda samurai. Every piece that moves is a full-size SVG of its own,
 * stacked on the others, so "armouring up" only slides finished drawings
 * around: inside a single SVG each frame would repaint the whole panda, which
 * a phone can't keep up with. The layers carry `pw-*` classes:
 *
 *   base   : pw-body pw-face (pw-head pw-ears pw-patches pw-eyes pw-pupils
 *            pw-nose pw-mouth) pw-hat
 *   armour : pw-shikoro pw-do pw-sode-l pw-sode-r pw-kabuto pw-maedate
 *            pw-fuki pw-menpo pw-yodare
 *
 * Move them in percent of the panda (800 x 1000 units), e.g. 80 units down is
 * `yPercent: 8` and the point 400 450 is `transformOrigin: "50% 45%"`.
 *
 * `armored` sets the static end state (used by cards / reduced motion).
 */

export type PandaVariant = "studio" | "nakul" | "siddhi";

type Props = {
  variant?: PandaVariant;
  armored?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
};

const C = {
  ink: "var(--color-ink)",
  inkSoft: "var(--color-ink-soft)",
  paper: "var(--color-paper)",
  shu: "var(--color-shu)",
  shuDark: "var(--color-shu-dark)",
  blush: "var(--color-blush)",
};

const mirror = "translate(800 0) scale(-1 1)";

function Layer({ name, style, children }: { name: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <svg viewBox="0 0 800 1000" className={`${name} absolute inset-0 h-full w-full overflow-visible`} style={style}>
      {children}
    </svg>
  );
}

export function PandaWarrior({ variant = "studio", armored = false, className = "", style, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const hidden = armored ? undefined : { opacity: 0 };
  // per-warrior armour palette: the studio wears black lacquer, Nakul (the
  // general) wears red plates over black; Siddhi's shinobi kit is drawn
  // separately below
  const A =
    variant === "nakul"
      ? { plate: C.shu, plateLine: C.ink, trim: C.ink }
      : { plate: C.ink, plateLine: C.paper, trim: C.shu };

  return (
    <div
      className={`relative aspect-[4/5] ${className}`}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-variant={variant}
    >
      {/* ── armour: neck guard behind the head ─────────────────────────── */}
      <Layer name="pw-shikoro" style={hidden}>
        {variant === "siddhi" ? (
          // shinobi hood drape, falling to the shoulders
          <g>
            <path d="M188 430 C150 560 136 690 104 800 L696 800 C664 690 650 560 612 430 Z" fill={C.ink} />
            <path d="M170 560 C200 640 214 720 210 800 M630 560 C600 640 586 720 590 800" stroke={C.paper} strokeOpacity="0.25" strokeWidth="3" fill="none" />
          </g>
        ) : (
          [0, 1].map((m) => (
            <g key={m} transform={m ? mirror : undefined}>
              <path d="M232 452 C170 500 120 590 82 742 C140 770 214 760 262 724 C240 640 232 560 250 470 Z" fill={A.plate} />
              <path
                d="M226 540 C190 560 152 600 126 640 M220 610 C188 630 150 668 108 700 M232 680 C200 700 160 724 118 740"
                stroke={A.plateLine}
                strokeOpacity={variant === "nakul" ? 0.8 : 0.45}
                strokeWidth="3"
                fill="none"
              />
              <path d="M82 742 C140 770 214 760 262 724" stroke={A.trim} strokeWidth="8" fill="none" />
            </g>
          ))
        )}
      </Layer>

      {/* ── kimono body ───────────────────────────────────────────────── */}
      <Layer name="pw-body">
        <defs>
          <linearGradient id={id("face")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-paper)" />
            <stop offset="0.58" stopColor="var(--color-paper)" />
            <stop offset="1" stopColor="var(--color-blush)" />
          </linearGradient>
          <linearGradient id={id("neck")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-shu)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--color-blush)" />
          </linearGradient>
          <linearGradient id={id("menpo")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-shu)" />
            <stop offset="1" stopColor="var(--color-shu-dark)" />
          </linearGradient>
          <linearGradient id={id("do")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.55" stopColor="var(--color-paper)" />
            <stop offset="1" stopColor="var(--color-blush)" />
          </linearGradient>
          <pattern id={id("lattice")} width="34" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q17 0 34 20 Q17 40 0 20 Z" fill="none" stroke="var(--color-paper)" strokeWidth="1.6" opacity="0.6" />
          </pattern>
          <pattern id={id("lace")} width="26" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 11 H26" stroke="var(--color-paper)" strokeWidth="1.4" opacity="0.5" />
            <circle cx="13" cy="11" r="2.6" fill="var(--color-shu)" />
          </pattern>
          <clipPath id={id("bodyclip")}>
            <path d={BODY} />
          </clipPath>
          <clipPath id={id("headclip")}>
            <path d={HEAD} />
          </clipPath>
          <clipPath id={id("eyeL")}>
            <path d={EYE} />
          </clipPath>
          <clipPath id={id("eyeR")}>
            <path d={EYE} transform={mirror} />
          </clipPath>
        </defs>
        <path d={BODY} fill={C.ink} />
        <g clipPath={`url(#${id("bodyclip")})`}>
          <rect x="0" y="760" width="800" height="240" fill={`url(#${id("lattice")})`} />
        </g>
        <path d="M346 764 L400 884 L454 764 Z" fill={C.paper} />
        <path d="M444 762 L472 770 L410 906 L392 878 Z" fill={variant === "siddhi" ? C.paper : C.shu} />
        <path d="M356 762 L328 770 L390 906 L408 878 Z" fill={variant === "siddhi" ? C.paper : C.shu} />
        {variant === "siddhi" && (
          <path d="M346 770 L400 892 L454 770" fill="none" stroke={C.shu} strokeWidth="8" />
        )}
        {[220, 580].map((x) => (
          <g key={x} transform={`translate(${x} 872)`}>
            <circle r="22" fill={C.paper} />
            <circle r="15" fill={C.shu} />
            <circle r="6" fill={C.paper} />
          </g>
        ))}
      </Layer>

      {/* ── armour: chest plate ──────────────────────────────────────── */}
      <Layer name="pw-do" style={hidden}>
        {variant === "siddhi" ? (
          // crossed shinobi straps with a shuriken buckle
          <g>
            <path d="M262 786 L300 776 L560 1000 L506 1000 Z" fill={C.shu} />
            <path d="M538 786 L500 776 L240 1000 L294 1000 Z" fill={C.shu} />
            <circle cx="400" cy="886" r="34" fill={C.paper} />
            <path d={SHURIKEN} transform="translate(400 886) scale(0.62)" fill={C.ink} />
          </g>
        ) : (
          <g>
            <path d="M128 1000 A272 272 0 0 1 672 1000 Z" fill={variant === "nakul" ? C.ink : `url(#${id("do")})`} />
            {[220, 170, 120].map((r) => (
              <path key={r} d={`M${400 - r} 1000 A${r} ${r} 0 0 1 ${400 + r} 1000`} fill="none" stroke={variant === "nakul" ? C.paper : C.ink} strokeOpacity={variant === "nakul" ? 0.55 : 1} strokeWidth="3" />
            ))}
            <path d="M128 1000 A272 272 0 0 1 672 1000" fill="none" stroke={C.shu} strokeWidth="10" />
            {variant === "nakul" && (
              <g transform="translate(400 950)">
                <circle r="30" fill={C.shu} />
                <path d="M-14 -8 C-6 10 6 10 14 -8 C6 2 -6 2 -14 -8 Z" fill={C.paper} transform="scale(1.4)" />
              </g>
            )}
          </g>
        )}
      </Layer>

      {/* ── armour: shoulder plates ──────────────────────────────────── */}
      {(["l", "r"] as const).map((s) => (
        <Layer key={s} name={`pw-sode-${s}`} style={hidden}>
          {variant === "siddhi" ? (
            <g>
              {s === "r" && (
                // katana slung across the back, hilt over the right shoulder
                <g transform="rotate(38 640 760)">
                  <rect x="618" y="520" width="44" height="250" rx="12" fill={C.ink} />
                  {[548, 590, 632, 674, 716].map((y) => (
                    <path key={y} d={`M624 ${y} L640 ${y + 18} L656 ${y} L640 ${y - 18} Z`} fill={C.paper} />
                  ))}
                  <ellipse cx="640" cy="778" rx="58" ry="16" fill={C.shu} />
                  <rect x="606" y="508" width="68" height="20" rx="6" fill={C.shu} />
                </g>
              )}
              <g transform={s === "r" ? mirror : undefined}>
                <path d="M84 880 C110 816 200 790 292 796 L284 862 C214 856 148 872 96 918 Z" fill={C.ink} />
                <path d="M92 896 C146 852 214 838 286 842" stroke={C.shu} strokeWidth="10" strokeLinecap="round" fill="none" />
              </g>
            </g>
          ) : (
            <g transform={s === "r" ? mirror : undefined}>
              <path d={SODE} fill={A.plate} />
              <path d={SODE} fill={`url(#${id("lattice")})`} opacity={variant === "nakul" ? 0.7 : 1} />
              <path d="M58 838 C120 800 214 786 288 796" stroke={A.trim} strokeWidth="12" strokeLinecap="round" fill="none" />
              <path d="M48 916 C120 884 196 872 276 876" stroke={A.trim} strokeWidth="5" fill="none" />
            </g>
          )}
        </Layer>
      ))}

      {/* ── neck + head ──────────────────────────────────────────────── */}
      <Layer name="pw-face">
        <path d="M350 676 L450 676 L456 772 L344 772 Z" fill={`url(#${id("neck")})`} />

        {/* ears sit behind the head in the bare state */}
        <g className="pw-ears">
          <circle cx="258" cy="368" r="68" fill={C.ink} />
          <circle cx="542" cy="368" r="68" fill={C.ink} />
          <circle cx="262" cy="372" r="30" fill={C.inkSoft} />
          <circle cx="538" cy="372" r="30" fill={C.inkSoft} />
        </g>

        <g className="pw-head">
          <path d={HEAD} fill={`url(#${id("face")})`} />
          <ellipse cx="270" cy="628" rx="34" ry="17" fill={C.blush} opacity="0.85" />
          <ellipse cx="530" cy="628" rx="34" ry="17" fill={C.blush} opacity="0.85" />
        </g>

        <g className="pw-patches">
          <path d={PATCH} fill={C.ink} />
          <path d={PATCH} fill={C.ink} transform={mirror} />
        </g>

        <g className="pw-eyes">
          <path d={EYE} fill={C.paper} />
          <path d={EYE} fill={C.paper} transform={mirror} />
          <g clipPath={`url(#${id("eyeL")})`}>
            <g className="pw-pupils">
              <circle cx="322" cy="542" r="11" fill={C.ink} />
              <circle cx="326" cy="537" r="3.2" fill={C.paper} />
            </g>
          </g>
          <g clipPath={`url(#${id("eyeR")})`}>
            <g className="pw-pupils">
              <circle cx="478" cy="542" r="11" fill={C.ink} />
              <circle cx="482" cy="537" r="3.2" fill={C.paper} />
            </g>
          </g>
        </g>

        <g className="pw-nose">
          <path d={NOSE} fill={C.ink} />
        </g>
        <g className="pw-mouth">
          {variant === "nakul" ? (
            <path d="M400 640 C378 630 342 636 318 664 C350 654 378 656 400 652 C422 656 450 654 482 664 C458 636 422 630 400 640 Z" fill={C.ink} />
          ) : (
            <path d="M400 632 L400 648 M376 654 C388 666 398 662 400 648 C402 662 412 666 424 654" stroke={C.ink} strokeWidth="6" strokeLinecap="round" fill="none" />
          )}
        </g>
      </Layer>

      {/* ── bare-state headgear ──────────────────────────────────────── */}
      <Layer name="pw-hat" style={armored ? { opacity: 0 } : undefined}>
       <g className="pw-hat-in">
        {variant === "studio" && (
          <g>
            <path d="M366 226 L434 226 L434 300 L400 322 L366 300 Z" fill={C.ink} />
            <rect x="378" y="318" width="44" height="18" rx="3" fill={C.shu} />
          </g>
        )}
        {variant === "nakul" && (
          <g>
            <path d="M354 356 L364 150 C364 138 372 132 382 132 L418 132 C428 132 436 138 436 150 L446 356 Z" fill={C.ink} />
            <rect x="352" y="318" width="96" height="14" fill={C.shu} />
          </g>
        )}
        {variant === "siddhi" && (
          <g>
            <g clipPath={`url(#${id("headclip")})`}>
              <rect x="180" y="404" width="440" height="34" fill={C.shu} />
            </g>
            <path className="pw-tail" d="M590 412 C650 396 700 356 732 296 C724 366 680 418 604 436 Z" fill={C.shu} />
            <path className="pw-tail" d="M594 428 C664 442 716 428 760 392 C734 454 672 474 600 450 Z" fill={C.shu} />
            <circle cx="598" cy="422" r="16" fill={C.shuDark} />
            <circle cx="400" cy="421" r="12" fill={C.paper} />
          </g>
        )}
       </g>
      </Layer>

      {/* ── armour: mask + throat guard ──────────────────────────────── */}
      <Layer name="pw-yodare" style={hidden}>
        {variant === "siddhi" ? (
          // red neck scarf with a tail streaming out to the side
          <g>
            <path d="M296 696 C360 722 440 722 504 696 L522 776 C440 798 360 798 278 776 Z" fill={C.shu} />
            <path d="M496 716 C580 724 652 694 712 636 C700 714 628 770 520 772 Z" fill={C.shu} />
            <path d="M300 730 C360 750 440 750 500 730" stroke={C.shuDark} strokeWidth="4" fill="none" />
          </g>
        ) : (
          <g>
            <path d="M300 690 L500 690 L520 790 L280 790 Z" fill={variant === "nakul" ? C.shu : C.ink} />
            <path d="M296 722 H504 M290 756 H510" stroke={variant === "nakul" ? C.ink : C.paper} strokeWidth="3" opacity="0.6" />
            <path d="M280 790 L520 790" stroke={variant === "nakul" ? C.ink : C.shu} strokeWidth="8" />
          </g>
        )}
      </Layer>
      <Layer name="pw-menpo" style={hidden}>
        {variant === "siddhi" ? (
          // cloth mask, knotted behind
          <g>
            <path d="M228 588 C300 576 360 598 400 598 C440 598 500 576 572 588 C578 664 506 720 400 722 C294 720 222 664 228 588 Z" fill={C.shu} />
            <path d="M262 628 C320 650 480 650 538 628 M286 672 C340 690 460 690 514 672" stroke={C.shuDark} strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M386 606 C392 600 408 600 414 606 L410 620 L390 620 Z" fill={C.shuDark} />
          </g>
        ) : (
          <g>
            <path
              d="M256 598 C298 584 350 594 372 604 L428 604 C450 594 502 584 544 598 C552 652 500 716 400 720 C300 716 248 652 256 598 Z"
              fill={variant === "nakul" ? C.ink : `url(#${id("menpo")})`}
            />
            <path d="M370 596 C384 586 416 586 430 596 L424 628 L376 628 Z" fill={variant === "nakul" ? C.shu : C.ink} />
            <path d="M400 646 C370 632 326 638 296 670 C338 660 372 664 400 660 C428 664 462 660 504 670 C474 638 430 632 400 646 Z" fill={C.paper} />
            <rect x="356" y="676" width="88" height="16" rx="4" fill={variant === "nakul" ? C.shu : C.ink} />
            <path d="M368 676 V692 M384 676 V692 M400 676 V692 M416 676 V692 M432 676 V692" stroke={C.paper} strokeWidth="3" />
          </g>
        )}
      </Layer>

      {/* ── armour: helmet / hood ────────────────────────────────────── */}
      <Layer name="pw-kabuto" style={hidden}>
        {variant === "siddhi" ? (
          <g>
            {/* hood: covers the crown and the cheeks, leaving the eye band */}
            <path d="M186 520 C180 352 282 262 400 262 C518 262 620 352 614 520 C590 486 520 466 400 466 C280 466 210 486 186 520 Z" fill={C.ink} />
            <path d="M188 500 C176 580 196 650 252 704 L262 612 C236 580 224 540 226 504 Z" fill={C.ink} />
            <path d="M612 500 C624 580 604 650 548 704 L538 612 C564 580 576 540 574 504 Z" fill={C.ink} />
            {/* hachigane: the steel forehead plate */}
            <rect x="292" y="420" width="216" height="48" rx="10" fill={C.paper} stroke={C.shu} strokeWidth="6" />
            {[314, 486].map((x) => (
              <circle key={x} cx={x} cy="444" r="6" fill={C.shu} />
            ))}
          </g>
        ) : (
          <g>
            <g className="pw-fuki">
              {[0, 1].map((m) => (
                <path
                  key={m}
                  transform={m ? mirror : undefined}
                  d="M200 446 C150 420 108 432 82 476 C124 476 168 490 204 524 Z"
                  fill={variant === "nakul" ? C.shu : C.paper}
                  stroke={variant === "nakul" ? C.paper : C.shu}
                  strokeWidth="8"
                />
              ))}
            </g>
            {variant === "nakul" ? (
              // eboshi-nari kabuto: the tall court hat, forged in iron
              <g>
                <path d="M190 476 C190 364 252 304 330 288 L344 150 C346 120 366 104 400 104 C434 104 454 120 456 150 L470 288 C548 304 610 364 610 476 Z" fill={C.ink} />
                <path d="M400 108 V466 M372 120 L360 290 M428 120 L440 290 M300 300 C270 360 256 414 252 468 M500 300 C530 360 544 414 548 468" stroke={C.paper} strokeOpacity="0.35" strokeWidth="3" fill="none" />
                <path d="M338 236 L462 236 L466 262 L334 262 Z" fill={C.shu} />
              </g>
            ) : (
              <g>
                <path d="M190 476 C190 340 284 270 400 270 C516 270 610 340 610 476 Z" fill={C.ink} />
                <path d="M400 272 V466 M340 280 C320 350 312 410 312 466 M460 280 C480 350 488 410 488 466 M286 306 C258 360 248 412 248 468 M514 306 C542 360 552 412 552 468" stroke={C.paper} strokeOpacity="0.4" strokeWidth="3" fill="none" />
                <circle cx="400" cy="288" r="14" fill={C.shu} />
              </g>
            )}
            <path d="M180 460 L620 460 L616 488 L184 488 Z" fill={C.shu} />
          </g>
        )}
      </Layer>
      <Layer name="pw-maedate" style={hidden}>
        {variant === "studio" && (
          <g>
            <path d="M400 478 C292 478 238 404 240 300 C242 246 262 204 292 184 C286 232 286 296 312 352 C338 404 372 426 400 428 C428 426 462 404 488 352 C514 296 514 232 508 184 C538 204 558 246 560 300 C562 404 508 478 400 478 Z" fill={C.paper} />
            <circle cx="400" cy="462" r="34" fill={C.shu} />
            <circle cx="400" cy="462" r="20" fill={C.paper} />
            <circle cx="386" cy="440" r="8" fill={C.ink} />
            <circle cx="414" cy="440" r="8" fill={C.ink} />
          </g>
        )}
        {variant === "nakul" && (
          // Date-style crescent sweeping across the brow
          <g>
            <path d="M150 262 C214 474 586 474 650 262 C584 410 216 410 150 262 Z" fill={C.paper} />
            <circle cx="400" cy="440" r="22" fill={C.shu} />
            <circle cx="400" cy="440" r="9" fill={C.paper} />
          </g>
        )}
        {variant === "siddhi" && (
          // a shuriken pinned to the forehead plate
          <g>
            <path d={SHURIKEN} transform="translate(400 444) scale(0.78)" fill={C.ink} />
            <circle cx="400" cy="444" r="8" fill={C.paper} />
          </g>
        )}
      </Layer>

      {/* ears again, on top: in armour they poke through the helmet */}
      <Layer name="pw-ears-top" style={hidden}>
        <circle cx="236" cy="312" r="52" fill={C.ink} />
        <circle cx="564" cy="312" r="52" fill={C.ink} />
        <circle cx="240" cy="316" r="22" fill={C.inkSoft} />
        <circle cx="560" cy="316" r="22" fill={C.inkSoft} />
      </Layer>
    </div>
  );
}

/** four-bladed star, centred on 0 0, ~±40 */
const SHURIKEN =
  "M0 -42 L10 -10 L42 0 L10 10 L0 42 L-10 10 L-42 0 L-10 -10 Z";
const SODE ="M58 838 C120 800 214 786 288 796 L262 1000 L22 1000 C24 940 34 884 58 838 Z";
const BODY =
  "M70 1000 C78 880 150 806 268 782 C300 776 330 770 350 762 L450 762 C470 770 500 776 532 782 C650 806 722 880 730 1000 Z";
