import { useId, type CSSProperties } from "react";

/**
 * Flat 2D panda samurai, built as layered inline SVG so GSAP can "armor up"
 * each piece. Every animatable layer carries a `pw-*` class:
 *
 *   base   : pw-body pw-head pw-ears pw-patches pw-eyes pw-pupils pw-lids
 *            pw-nose pw-mouth pw-hat
 *   armour : pw-shikoro pw-do pw-sode-l pw-sode-r pw-kabuto pw-maedate
 *            pw-fuki pw-menpo pw-yodare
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

export function PandaWarrior({ variant = "studio", armored = false, className, style, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${uid}-${n}`;
  const hidden = armored ? undefined : { opacity: 0 };

  return (
    <svg
      viewBox="0 0 800 1000"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-variant={variant}
      overflow="visible"
    >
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

      {/* ── armour: neck guard behind the head ─────────────────────────── */}
      <g className="pw-shikoro" style={hidden}>
        {[0, 1].map((m) => (
          <g key={m} transform={m ? mirror : undefined}>
            <path
              d="M232 452 C170 500 120 590 82 742 C140 770 214 760 262 724 C240 640 232 560 250 470 Z"
              fill={C.ink}
            />
            <path d="M226 540 C190 560 152 600 126 640 M220 610 C188 630 150 668 108 700 M232 680 C200 700 160 724 118 740" stroke={C.paper} strokeOpacity="0.45" strokeWidth="3" fill="none" />
            <path d="M82 742 C140 770 214 760 262 724" stroke={C.shu} strokeWidth="8" fill="none" />
          </g>
        ))}
      </g>

      {/* ── kimono body ───────────────────────────────────────────────── */}
      <g className="pw-body">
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
      </g>

      {/* ── armour: chest plate ──────────────────────────────────────── */}
      <g className="pw-do" style={hidden}>
        <path d="M128 1000 A272 272 0 0 1 672 1000 Z" fill={`url(#${id("do")})`} />
        {[220, 170, 120].map((r) => (
          <path key={r} d={`M${400 - r} 1000 A${r} ${r} 0 0 1 ${400 + r} 1000`} fill="none" stroke={C.ink} strokeWidth="3" />
        ))}
        <path d="M128 1000 A272 272 0 0 1 672 1000" fill="none" stroke={C.shu} strokeWidth="10" />
      </g>

      {/* ── armour: shoulder plates ──────────────────────────────────── */}
      {(["l", "r"] as const).map((s) => (
        <g key={s} className={`pw-sode-${s}`} style={hidden}>
          <g transform={s === "r" ? mirror : undefined}>
            <path d={SODE} fill={C.ink} />
            <path d={SODE} fill={`url(#${id("lattice")})`} />
            <path d="M58 838 C120 800 214 786 288 796" stroke={C.shu} strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M48 916 C120 884 196 872 276 876" stroke={C.shu} strokeWidth="5" fill="none" />
          </g>
        </g>
      ))}

      {/* ── neck + head ──────────────────────────────────────────────── */}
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
        <g className="pw-lids" style={{ transformBox: "fill-box", transformOrigin: "50% 0%", transform: "scaleY(0)" }}>
          <path d={EYE} fill={C.ink} />
          <path d={EYE} fill={C.ink} transform={mirror} />
        </g>
      </g>

      <g className="pw-nose">
        <path d="M368 598 C384 588 416 588 432 598 C430 618 414 630 400 632 C386 630 370 618 368 598 Z" fill={C.ink} />
      </g>
      <g className="pw-mouth">
        {variant === "nakul" ? (
          <path d="M400 640 C378 630 342 636 318 664 C350 654 378 656 400 652 C422 656 450 654 482 664 C458 636 422 630 400 640 Z" fill={C.ink} />
        ) : (
          <path d="M400 632 L400 648 M376 654 C388 666 398 662 400 648 C402 662 412 666 424 654" stroke={C.ink} strokeWidth="6" strokeLinecap="round" fill="none" />
        )}
      </g>

      {/* ── bare-state headgear ──────────────────────────────────────── */}
      <g className="pw-hat" style={armored ? { opacity: 0 } : undefined}>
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
      </g>

      {/* ── armour: mask + throat guard ──────────────────────────────── */}
      <g className="pw-yodare" style={hidden}>
        <path d="M300 690 L500 690 L520 790 L280 790 Z" fill={C.ink} />
        <path d="M296 722 H504 M290 756 H510" stroke={C.paper} strokeWidth="3" opacity="0.6" />
        <path d="M280 790 L520 790" stroke={C.shu} strokeWidth="8" />
      </g>
      <g className="pw-menpo" style={hidden}>
        <path d="M256 598 C298 584 350 594 372 604 L428 604 C450 594 502 584 544 598 C552 652 500 716 400 720 C300 716 248 652 256 598 Z" fill={`url(#${id("menpo")})`} />
        <path d="M370 596 C384 586 416 586 430 596 L424 628 L376 628 Z" fill={C.ink} />
        <path d="M400 646 C370 632 326 638 296 670 C338 660 372 664 400 660 C428 664 462 660 504 670 C474 638 430 632 400 646 Z" fill={C.paper} />
        <rect x="356" y="676" width="88" height="16" rx="4" fill={C.ink} />
        <path d="M368 676 V692 M384 676 V692 M400 676 V692 M416 676 V692 M432 676 V692" stroke={C.paper} strokeWidth="3" />
      </g>

      {/* ── armour: helmet ───────────────────────────────────────────── */}
      <g className="pw-kabuto" style={hidden}>
        <g className="pw-fuki">
          {[0, 1].map((m) => (
            <path
              key={m}
              transform={m ? mirror : undefined}
              d="M200 446 C150 420 108 432 82 476 C124 476 168 490 204 524 Z"
              fill={C.paper}
              stroke={C.shu}
              strokeWidth="8"
            />
          ))}
        </g>
        <path d="M190 476 C190 340 284 270 400 270 C516 270 610 340 610 476 Z" fill={C.ink} />
        <path d="M400 272 V466 M340 280 C320 350 312 410 312 466 M460 280 C480 350 488 410 488 466 M286 306 C258 360 248 412 248 468 M514 306 C542 360 552 412 552 468" stroke={C.paper} strokeOpacity="0.4" strokeWidth="3" fill="none" />
        <path d="M180 460 L620 460 L616 488 L184 488 Z" fill={C.shu} />
        <circle cx="400" cy="288" r="14" fill={C.shu} />
      </g>
      <g className="pw-maedate" style={hidden}>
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
          <g>
            <path d="M176 238 C226 446 574 446 624 238 C566 384 234 384 176 238 Z" fill={C.paper} />
            <path d="M400 330 L412 372 L454 384 L412 396 L400 438 L388 396 L346 384 L388 372 Z" fill={C.shu} />
          </g>
        )}
        {variant === "siddhi" && (
          <g>
            {[-30, 0, 30].map((r) => (
              <path key={r} transform={`rotate(${r} 400 474)`} d="M400 474 C372 400 372 300 400 200 C428 300 428 400 400 474 Z" fill={C.paper} />
            ))}
            <circle cx="400" cy="470" r="26" fill={C.shu} />
          </g>
        )}
      </g>

      {/* ears again, on top: in armour they poke through the helmet */}
      <g className="pw-ears-top" style={hidden}>
        <circle cx="236" cy="312" r="52" fill={C.ink} />
        <circle cx="564" cy="312" r="52" fill={C.ink} />
        <circle cx="240" cy="316" r="22" fill={C.inkSoft} />
        <circle cx="560" cy="316" r="22" fill={C.inkSoft} />
      </g>
    </svg>
  );
}

const HEAD =
  "M400 330 C515 330 598 392 602 510 C606 625 520 702 400 702 C280 702 194 625 198 510 C202 392 285 330 400 330 Z";
const PATCH =
  "M232 474 C262 448 334 470 374 506 C396 526 392 570 368 594 C342 620 290 620 262 598 C232 574 220 506 232 474 Z";
const EYE = "M280 530 C300 510 342 518 356 552 C332 564 294 558 280 530 Z";
const SODE = "M58 838 C120 800 214 786 288 796 L262 1000 L22 1000 C24 940 34 884 58 838 Z";
const BODY =
  "M70 1000 C78 880 150 806 268 782 C300 776 330 770 350 762 L450 762 C470 770 500 776 532 782 C650 806 722 880 730 1000 Z";
