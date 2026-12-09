/**
 * Lenis smooth scrolling, driven by GSAP's ticker so Lenis and ScrollTrigger
 * stay perfectly in sync (pattern from the Lenis README).
 *
 * Lenis is only created when the visitor allows motion; with
 * "prefers-reduced-motion: reduce" the site uses plain native scrolling.
 */
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;

/** Height of the sticky header, so anchor jumps don't hide headings under it. */
const ANCHOR_OFFSET = -96;

function tick(time: number): void {
  // GSAP's ticker gives seconds; Lenis expects milliseconds.
  lenis?.raf(time * 1000);
}

/** Create Lenis and connect it to GSAP. Returns a cleanup function. */
export function startSmoothScroll(): () => void {
  if (lenis) return stopSmoothScroll;

  lenis = new Lenis({
    lerp: 0.1, // smoothing amount: lower = floatier
    anchors: { offset: ANCHOR_OFFSET }, // smooth-scroll in-page #links
    allowNestedScroll: true, // let scrollable panels (lightbox, menu) scroll natively
    stopInertiaOnNavigate: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0); // avoid jumps after a dropped frame

  return stopSmoothScroll;
}

/** Destroy Lenis and fall back to native scrolling. */
export function stopSmoothScroll(): void {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  gsap.ticker.lagSmoothing(500, 33); // GSAP default
  lenis.destroy();
  lenis = null;
}

/**
 * Pause/resume scrolling, e.g. while the mobile menu or lightbox is open.
 * Falls back to toggling overflow when Lenis isn't running (reduced motion).
 */
export function lockScroll(locked: boolean): void {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/** Scroll to an element or position, smooth when allowed, instant otherwise. */
export function scrollToTarget(target: string | HTMLElement | number): void {
  if (lenis) {
    lenis.scrollTo(target, { offset: ANCHOR_OFFSET });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (typeof el === 'number') window.scrollTo({ top: el });
  else el?.scrollIntoView();
}
