/**
 * Shared motion setup for the whole site.
 *
 * - Every animation runs inside ONE gsap.matchMedia() instance, split into a
 *   "motion" branch and a "reduced" branch. If the visitor toggles their OS
 *   reduced-motion setting, GSAP automatically reverts everything and re-runs
 *   the matching branch.
 * - Sections register their own animations with `onMotion()`. Generic,
 *   attribute-driven reveals ([data-reveal]) are handled here so most
 *   sections need no JS at all.
 * - Rule: animate only transform, opacity and clip-path.
 *
 * Usage in a section component:
 *   <script>
 *     import { onMotion } from '../scripts/motion';
 *     onMotion(({ gsap, reduceMotion }) => { ... });
 *   </script>
 */
import { gsap, ScrollTrigger, SplitText } from './gsap';
import { startSmoothScroll } from './smooth-scroll';
import { distance, duration, ease, stagger } from '../../lib/motion';

export interface MotionContext {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  SplitText: typeof SplitText;
  /** True when the visitor prefers reduced motion. */
  reduceMotion: boolean;
  /** True on wide screens with a fine pointer (mouse/trackpad). */
  isDesktop: boolean;
}

/** A section's animation setup. May return a cleanup function. */
type MotionSetup = (ctx: MotionContext) => void | (() => void);

const conditions = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 64rem) and (hover: hover) and (pointer: fine)',
};

const mm = gsap.matchMedia();
let started = false;

/**
 * Register an animation. It runs on start, and re-runs automatically when the
 * motion preference or desktop/touch state changes (everything it created is
 * reverted first).
 */
export function onMotion(setup: MotionSetup): void {
  mm.add(conditions, (context) => {
    const { reduce, desktop } = context.conditions as Record<keyof typeof conditions, boolean>;
    return setup({ gsap, ScrollTrigger, SplitText, reduceMotion: reduce, isDesktop: desktop });
  });
}

/* ---------------------------------------------------------------------------
   Generic reveals, driven by data attributes:

   data-reveal="lines"  Text splits into lines that rise from behind a mask.
   data-reveal="fade"   Fades and rises slightly.
   data-reveal="image"  Image wrapper unmasks (clip-path wipe upward) and the
                        inner <img> settles from a slight zoom.
   data-reveal="rule"   A hairline draws from left to right (scaleX).
   data-reveal-delay="0.2"  Optional extra delay in seconds.
   data-reveal-load     On a container (e.g. the hero): reveals inside it play
                        on page load instead of waiting to be scrolled to, so
                        nothing in the first screen stays hidden.

   Reduced motion: lines/images simply appear, fades use opacity only,
   rules are simply there.
   --------------------------------------------------------------------------- */
function delayOf(el: Element): number {
  return Number((el as HTMLElement).dataset.revealDelay ?? 0);
}

function setupReveals({ reduceMotion }: MotionContext): void {
  // clamp() keeps the start within the page's scroll range, so elements near
  // the very bottom (e.g. the footer) still reveal even though they can never
  // scroll up to the 85% line.
  const trigger = (el: Element) =>
    el.closest('[data-reveal-load]')
      ? undefined
      : { trigger: el, start: 'clamp(top 85%)', once: true };

  // ---- Lines ----
  gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
    if (reduceMotion) {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: duration.base, scrollTrigger: trigger(el) },
      );
      return;
    }
    gsap.set(el, { autoAlpha: 1 });
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true, // re-split after fonts load / on resize
      // Headings keep one spoken name (aria-label on the heading, split lines
      // hidden). aria-label isn't allowed on a <p>, so paragraphs are left as
      // they are: line wrappers don't change what a screen reader says.
      aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
      onSplit: (self) => {
        // Display type has tight line-height, so a mask the height of the line
        // cuts off descenders (g, p, y). Extend each mask downward without
        // changing the layout.
        gsap.set(self.masks, { paddingBottom: '0.2em', marginBottom: '-0.2em' });
        return gsap.from(self.lines, {
          yPercent: distance.lineRise, // start fully below the (taller) mask
          duration: duration.reveal,
          ease: ease.out,
          stagger: stagger.lines,
          delay: delayOf(el),
          scrollTrigger: trigger(el),
        });
      },
    });
  });

  // ---- Fade ----
  gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: reduceMotion ? 0 : distance.fadeUp },
      {
        autoAlpha: 1,
        y: 0,
        duration: reduceMotion ? duration.base : duration.slow,
        ease: ease.soft,
        delay: reduceMotion ? 0 : delayOf(el), // no waiting with reduced motion
        scrollTrigger: trigger(el),
      },
    );
  });

  // ---- Rule (hairline draws in) ----
  gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').forEach((el) => {
    if (reduceMotion) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    gsap.fromTo(
      el,
      { autoAlpha: 1, scaleX: 0, transformOrigin: '0% 50%' },
      {
        scaleX: 1,
        duration: duration.reveal,
        ease: ease.out,
        delay: delayOf(el),
        scrollTrigger: trigger(el),
      },
    );
  });

  // ---- Image unmask ----
  gsap.utils.toArray<HTMLElement>('[data-reveal="image"]').forEach((el) => {
    if (reduceMotion) {
      gsap.fromTo(
        el,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: duration.base, scrollTrigger: trigger(el) },
      );
      return;
    }
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: trigger(el), delay: delayOf(el) });
    tl.fromTo(
      el,
      { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: duration.reveal,
        ease: ease.inOut,
        // Remove the clip once open so focus rings inside aren't cut off.
        onComplete: () => gsap.set(el, { clearProps: 'clipPath' }),
      },
    );
    if (img)
      tl.fromTo(
        img,
        { scale: 1.15 },
        { scale: 1, duration: duration.reveal * 1.4, ease: ease.out },
        0,
      );
  });
}

/** Start smooth scrolling + generic reveals. Safe to call more than once. */
export function initMotion(): void {
  if (started) return;
  started = true;

  // Smooth scrolling only when motion is allowed; removed automatically if
  // the visitor switches reduced motion on.
  mm.add(conditions.motion, () => startSmoothScroll());

  onMotion(setupReveals);

  // Signals CSS that JS has taken over reveal states (see global.css).
  document.documentElement.classList.add('motion-ready');

  // Re-measure trigger positions once fonts and images have settled.
  void document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
