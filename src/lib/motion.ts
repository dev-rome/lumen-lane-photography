/**
 * Motion tokens shared by every GSAP animation.
 *
 * These mirror the CSS easing tokens in src/styles/global.css
 * (--ease-out-expo, --ease-in-out-quart) so CSS hovers and GSAP reveals
 * feel like one system. Durations are in seconds (GSAP's unit).
 */

/** Durations in seconds. */
export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.8,
  reveal: 1.2,
  /** Hero image slow zoom. */
  heroZoom: 2.4,
} as const;

/**
 * Easing names. GSAP's built-in "expo.out" and "quart.inOut" closely match
 * the CSS cubic-bezier tokens, so no CustomEase plugin is needed.
 */
export const ease = {
  /** Matches --ease-out-expo: reveals, hovers, settles. */
  out: 'expo.out',
  /** Matches --ease-in-out-quart: clip-path wipes, page transitions. */
  inOut: 'quart.inOut',
  /** Gentle default for fades. */
  soft: 'power2.out',
} as const;

/** Stagger between split lines / grid items, in seconds. */
export const stagger = {
  lines: 0.12,
  items: 0.08,
} as const;

/** Distance elements travel when revealed (keep small: transform only). */
export const distance = {
  /** Lines rise from fully below their mask. */
  lineRise: 130, // yPercent; the mask is extended 0.2em below the line
  /** Generic fade-up offset in px. */
  fadeUp: 32,
  /** Max parallax shift for featured images, in percent. */
  parallax: 12,
} as const;
