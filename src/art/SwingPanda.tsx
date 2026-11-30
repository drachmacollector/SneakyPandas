type Props = { className?: string };

/** A simple, original panda pose drawn for the loading swing. */
export function SwingPanda({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 400 540" role="presentation" aria-hidden="true" overflow="visible">
      <g className="swing-panda-legs">
        <g className="swing-leg-left">
          <path d="M174 376 C153 391 130 415 112 445 C100 465 112 485 136 486 C163 484 189 461 198 427 L205 392 Z" fill="var(--color-ink)" />
          <ellipse cx="128" cy="468" rx="35" ry="24" fill="var(--color-ink)" />
          <ellipse cx="128" cy="472" rx="21" ry="13" fill="var(--color-paper)" />
          <circle cx="119" cy="470" r="4" fill="var(--color-blush)" />
          <circle cx="132" cy="466" r="4" fill="var(--color-blush)" />
          <circle cx="138" cy="476" r="4" fill="var(--color-blush)" />
        </g>
        <g className="swing-leg-right">
          <path d="M226 376 C247 391 270 415 288 445 C300 465 288 485 264 486 C237 484 211 461 202 427 L195 392 Z" fill="var(--color-ink)" />
          <ellipse cx="272" cy="468" rx="35" ry="24" fill="var(--color-ink)" />
          <ellipse cx="272" cy="472" rx="21" ry="13" fill="var(--color-paper)" />
          <circle cx="263" cy="470" r="4" fill="var(--color-blush)" />
          <circle cx="276" cy="466" r="4" fill="var(--color-blush)" />
          <circle cx="282" cy="476" r="4" fill="var(--color-blush)" />
        </g>
      </g>

      <path d="M123 299 C132 267 160 250 200 250 C240 250 268 267 277 299 L296 369 C303 411 268 445 200 445 C132 445 97 411 104 369 Z" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="5" />
      <path d="M123 299 C134 270 160 257 178 254 C172 280 178 302 200 315 C222 302 228 280 222 254 C240 257 266 270 277 299 L269 340 C246 356 225 361 200 361 C175 361 154 356 131 340 Z" fill="var(--color-ink)" />
      <ellipse cx="200" cy="359" rx="51" ry="72" fill="var(--color-paper)" />

      <g className="swing-panda-arms">
        <path d="M135 277 C104 260 82 235 82 203 C78 163 116 116 160 57 C169 46 183 42 192 52 C200 61 195 73 188 83 C154 128 120 170 120 199 C120 221 141 241 169 256 Z" fill="var(--color-ink)" />
        <path d="M265 277 C296 260 318 235 318 203 C322 163 284 116 240 57 C231 46 217 42 208 52 C200 61 205 73 212 83 C246 128 280 170 280 199 C280 221 259 241 231 256 Z" fill="var(--color-ink)" />
        <ellipse cx="177" cy="47" rx="22" ry="18" fill="var(--color-ink)" stroke="var(--color-paper)" strokeWidth="3" />
        <ellipse cx="223" cy="47" rx="22" ry="18" fill="var(--color-ink)" stroke="var(--color-paper)" strokeWidth="3" />
        <path d="M166 45 C173 53 181 55 188 48 M212 48 C219 55 227 53 234 45" fill="none" stroke="var(--color-paper)" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g className="swing-panda-head">
        <circle cx="112" cy="153" r="42" fill="var(--color-ink)" />
        <circle cx="288" cy="153" r="42" fill="var(--color-ink)" />
        <ellipse cx="200" cy="184" rx="103" ry="100" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="5" />
        <path d="M124 154 C140 130 166 126 181 143 C187 160 173 188 151 196 C130 198 117 178 124 154 Z" fill="var(--color-ink)" />
        <path d="M276 154 C260 130 234 126 219 143 C213 160 227 188 249 196 C270 198 283 178 276 154 Z" fill="var(--color-ink)" />
        <ellipse cx="157" cy="163" rx="8" ry="10" fill="var(--color-paper)" />
        <ellipse cx="243" cy="163" rx="8" ry="10" fill="var(--color-paper)" />
        <ellipse cx="200" cy="195" rx="15" ry="11" fill="var(--color-ink)" />
        <path d="M200 205 C198 217 188 223 178 220 M200 205 C202 217 212 223 222 220" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="132" cy="207" rx="14" ry="8" fill="var(--color-blush)" opacity="0.8" />
        <ellipse cx="268" cy="207" rx="14" ry="8" fill="var(--color-blush)" opacity="0.8" />
      </g>
    </svg>
  );
}
