type Props = { className?: string };

const INK = "#1d1815";
const INK_SOFT = "#3b332d";
const CREAM = "#f4ecd9";
const CREAM_SHADE = "#d9c9a6";
const WASH = "#b9a47c";

/**
 * A giant panda drawn in the ink-wash manner of the clan's scroll painting:
 * fluffy cream fur with soft tea-coloured shading, a heavy black shoulder band,
 * dark mottled legs with pale claws, slanted teardrop eye patches.
 * Class names and pivot points are relied on by the loading swing animation.
 */
export function SwingPanda({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 400 540" role="presentation" aria-hidden="true" overflow="visible">
      <defs>
        {/* brushy, uneven edges + mottled ink density */}
        <filter id="sp-ink" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="2" seed="9" result="m" />
          <feColorMatrix in="m" type="matrix" values="0 0 0 0 0.52  0 0 0 0 0.46  0 0 0 0 0.4  1.7 0 0 0 -0.6" result="mm" />
          <feComposite in="mm" in2="d" operator="in" result="mot" />
          <feMerge>
            <feMergeNode in="d" />
            <feMergeNode in="mot" />
          </feMerge>
        </filter>
        {/* finer, fluffier fur edge for the cream parts */}
        <filter id="sp-fur" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id="sp-cream" cx="42%" cy="35%" r="75%">
          <stop offset="0" stopColor={CREAM} />
          <stop offset="0.65" stopColor={CREAM} />
          <stop offset="1" stopColor={CREAM_SHADE} />
        </radialGradient>
        <linearGradient id="sp-ink-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={INK} />
          <stop offset="1" stopColor={INK_SOFT} />
        </linearGradient>
      </defs>

      {/* hind legs dangle, dark and shaggy, with pale claws */}
      <g className="swing-panda-legs">
        <g className="swing-leg-left">
          <g filter="url(#sp-ink)">
            <path d="M176 372 C150 388 128 414 114 446 C104 470 118 490 142 488 C170 484 192 458 200 424 L206 388 Z" fill="url(#sp-ink-grad)" />
            <ellipse cx="130" cy="470" rx="36" ry="23" fill={INK} />
          </g>
          <path d="M112 474 L106 489 M125 480 L121 496 M139 481 L138 497" fill="none" stroke={CREAM} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M150 410 C140 424 134 436 130 448 M166 400 C158 418 150 432 146 444" fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
        </g>
        <g className="swing-leg-right">
          <g filter="url(#sp-ink)">
            <path d="M224 372 C250 388 272 414 286 446 C296 470 282 490 258 488 C230 484 208 458 200 424 L194 388 Z" fill="url(#sp-ink-grad)" />
            <ellipse cx="270" cy="470" rx="36" ry="23" fill={INK} />
          </g>
          <path d="M288 474 L294 489 M275 480 L279 496 M261 481 L262 497" fill="none" stroke={CREAM} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M250 410 C260 424 266 436 270 448 M234 400 C242 418 250 432 254 444" fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" opacity="0.28" />
        </g>
      </g>

      {/* plump cream torso, washed with tea-coloured shade at the edges */}
      <g filter="url(#sp-fur)">
        <path d="M120 298 C128 264 160 246 200 246 C240 246 272 264 280 298 L302 368 C310 414 270 452 200 452 C130 452 90 414 98 368 Z" fill="url(#sp-cream)" stroke={WASH} strokeWidth="6" strokeOpacity="0.55" />
      </g>
      {/* the heavy black shoulder band sweeping over the shoulders */}
      <g filter="url(#sp-ink)">
        <path d="M118 302 C130 268 160 254 180 250 C174 280 180 304 200 316 C220 304 226 280 220 250 C240 254 270 268 282 302 L272 346 C248 360 226 365 200 365 C174 365 152 360 128 346 Z" fill="url(#sp-ink-grad)" />
      </g>
      {/* soft belly, fur flicks over the band */}
      <g filter="url(#sp-fur)">
        <ellipse cx="200" cy="378" rx="56" ry="66" fill="url(#sp-cream)" />
      </g>
      <path d="M150 374 C156 392 164 404 176 412 M250 374 C244 392 236 404 224 412 M200 392 C200 406 200 418 200 428" fill="none" stroke={WASH} strokeWidth="2.4" strokeLinecap="round" opacity="0.4" />

      {/* arms reach up to the rope, dark with fluffy cream flecks */}
      <g className="swing-panda-arms">
        <g filter="url(#sp-ink)">
          <path d="M135 277 C102 258 80 232 80 200 C78 160 116 114 158 58 C168 45 184 41 193 52 C201 62 196 74 189 84 C156 128 124 170 124 199 C124 220 143 240 171 256 Z" fill="url(#sp-ink-grad)" />
          <path d="M265 277 C298 258 320 232 320 200 C322 160 284 114 242 58 C232 45 216 41 207 52 C199 62 204 74 211 84 C244 128 276 170 276 199 C276 220 257 240 229 256 Z" fill="url(#sp-ink-grad)" />
          <ellipse cx="177" cy="48" rx="23" ry="19" fill={INK} />
          <ellipse cx="223" cy="48" rx="23" ry="19" fill={INK} />
        </g>
        <path d="M96 214 C92 198 98 182 110 166 M116 232 C108 224 104 214 104 204 M304 214 C308 198 302 182 290 166 M284 232 C292 224 296 214 296 204 M140 120 C146 108 154 96 164 84 M260 120 C254 108 246 96 236 84" fill="none" stroke={CREAM} strokeWidth="1.6" strokeLinecap="round" opacity="0.22" />
        <path d="M168 48 L172 60 M180 46 L183 58 M232 48 L228 60 M220 46 L217 58" fill="none" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* broad fluffy head with round black ears and slanted teardrop patches */}
      <g className="swing-panda-head">
        <g filter="url(#sp-ink)">
          <circle cx="116" cy="106" r="37" fill={INK} />
          <circle cx="284" cy="106" r="37" fill={INK} />
        </g>
        <g filter="url(#sp-fur)">
          <path d="M96 190 C90 128 142 88 200 88 C258 88 310 128 304 190 C312 214 296 248 262 266 C238 280 162 280 138 266 C104 248 88 214 96 190 Z" fill="url(#sp-cream)" stroke={WASH} strokeWidth="6" strokeOpacity="0.5" />
        </g>
        <g filter="url(#sp-ink)">
          <path d="M120 170 C128 142 160 140 178 160 C186 180 174 208 152 214 C130 216 114 194 120 170 Z" fill={INK} />
          <path d="M280 170 C272 142 240 140 222 160 C214 180 226 208 248 214 C270 216 286 194 280 170 Z" fill={INK} />
        </g>
        <circle cx="157" cy="181" r="6.5" fill="#0c0908" />
        <circle cx="243" cy="181" r="6.5" fill="#0c0908" />
        <circle cx="155" cy="178.5" r="2.2" fill={CREAM} opacity="0.9" />
        <circle cx="241" cy="178.5" r="2.2" fill={CREAM} opacity="0.9" />
        <g filter="url(#sp-fur)">
          <ellipse cx="200" cy="222" rx="42" ry="30" fill={CREAM} opacity="0.85" />
        </g>
        <path d="M184 204 C192 197 208 197 216 204 C214 214 206 220 200 220 C194 220 186 214 184 204 Z" fill={INK} />
        <path d="M200 220 C199 230 192 236 184 235 M200 220 C201 230 208 236 216 235" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M146 224 C130 220 116 222 106 228 M146 232 C132 234 120 240 112 248 M254 224 C270 220 284 222 294 228 M254 232 C268 234 280 240 288 248" fill="none" stroke={WASH} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <path d="M122 126 C140 112 160 104 180 100 M220 100 C240 104 260 112 278 126" fill="none" stroke={WASH} strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
      </g>
    </svg>
  );
}
