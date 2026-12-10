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

/*
 * Header offset for anchor jumps comes from CSS `scroll-padding-top` on <html>
 * (global.css). Lenis reads it automatically, and native scrolling uses it
 * too, so there is one source of truth and no extra JS offset here.
 */

/**
 * Move keyboard and screen-reader focus to an in-page target (e.g. a section
 * after a "#contact" link), the way a native anchor jump does. Lenis handles
 * anchor clicks itself, so without this the next Tab would start from the
 * link instead of the section.
 */
export function focusTarget(el: HTMLElement): void {
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

function onAnchorClick(e: MouseEvent): void {
  const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  const id = link?.getAttribute('href')?.slice(1);
  if (!id) return;
  const el = document.getElementById(id);
  if (el) focusTarget(el);
}

function tick(time: number): void {
  // GSAP's ticker gives seconds; Lenis expects milliseconds.
  lenis?.raf(time * 1000);
}

/** Create Lenis and connect it to GSAP. Returns a cleanup function. */
export function startSmoothScroll(): () => void {
  if (lenis) return stopSmoothScroll;

  lenis = new Lenis({
    lerp: 0.1, // smoothing amount: lower = floatier
    anchors: true, // smooth-scroll in-page #links (offset via scroll-padding-top)
    allowNestedScroll: true, // let scrollable panels (lightbox, menu) scroll natively
    stopInertiaOnNavigate: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  document.addEventListener('click', onAnchorClick);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0); // avoid jumps after a dropped frame

  return stopSmoothScroll;
}

/** Destroy Lenis and fall back to native scrolling. */
export function stopSmoothScroll(): void {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  document.removeEventListener('click', onAnchorClick);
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
    lenis.scrollTo(target);
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (typeof el === 'number') window.scrollTo({ top: el });
  else el?.scrollIntoView();
}
