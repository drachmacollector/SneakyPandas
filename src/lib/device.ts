/**
 * A real cursor, as opposed to a finger. Hover effects are only wired up when
 * this is true: on a phone they can never be seen, and a tap fires them by
 * accident. The same query, negated, is the touch block in index.css.
 */
export const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
