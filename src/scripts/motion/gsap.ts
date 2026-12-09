/**
 * Single place where GSAP plugins are registered.
 *
 * Always import gsap / ScrollTrigger / SplitText from this file (never
 * straight from "gsap") so plugins are registered exactly once and are not
 * tree-shaken away by the bundler.
 *
 * Flip is deliberately NOT registered here: only the gallery needs it, so
 * the gallery imports and registers it itself to keep other pages lean.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };
