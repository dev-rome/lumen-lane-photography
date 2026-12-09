# Lumen Lane Photography

A premium, editorial website for **Lumen Lane Photography**, a fictional wedding, portrait,
family and event photographer. Built as a portfolio sample.

> Design concept: **"Quiet Light"**: warm, film-toned editorial calm. Ivory paper, deep ink and
> a single clay accent; large serif type; photographs given room to breathe.

## Tech stack

| Area          | Tool                                                                 |
| ------------- | -------------------------------------------------------------------- |
| Framework     | [Astro 7](https://astro.build) (static output) + TypeScript (strict) |
| Styling       | [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite`    |
| Fonts         | Astro Fonts API: Instrument Serif + Manrope, self-hosted             |
| Animation     | [GSAP 3](https://gsap.com) (ScrollTrigger, SplitText, Flip)          |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering)                          |
| Images        | Astro `<Image>` / `<Picture>` (responsive, optimized)                |
| Forms         | Netlify Forms                                                        |
| Quality       | Prettier, ESLint (+ accessibility rules), `astro check`              |
| Hosting       | Netlify, deployed from GitHub                                        |

## Getting started

Requires **Node.js 22.23.4+** (see `engines` in `package.json`).

```bash
npm install
npm run dev        # starts the dev server at http://localhost:4322 (runs in the background)
npx astro dev logs # view dev server logs
npx astro dev stop # stop the dev server
```

## Scripts

| Command                | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Start the local dev server                      |
| `npm run build`        | Build the production site into `dist/`          |
| `npm run preview`      | Preview the production build locally            |
| `npm run check`        | Type-check `.astro` and `.ts` files             |
| `npm run lint`         | Lint with ESLint (includes accessibility rules) |
| `npm run lint:fix`     | Lint and auto-fix                               |
| `npm run format`       | Format everything with Prettier                 |
| `npm run format:check` | Check formatting without writing                |

## Project structure

```text
src/
├── assets/images/   # Photos processed by Astro's image pipeline
├── components/      # Small reusable UI pieces (Button, Wordmark, MotionBoot…)
├── data/            # Content & business details (site.ts is the single source of truth)
├── layouts/         # Page shells (BaseLayout with SEO <head>)
├── lib/             # Shared TypeScript helpers & tokens (motion.ts)
├── pages/           # Routes (index.astro)
├── scripts/motion/  # Shared GSAP + Lenis setup
├── sections/        # Homepage sections (Hero, Gallery, About…)
└── styles/          # global.css: Tailwind import + design tokens
design/mockup/       # Approved static design mockup (reference only)
```

## Design system

All tokens live in [`src/styles/global.css`](src/styles/global.css) inside Tailwind's `@theme`,
so each one is both a utility class and a CSS variable.

| Token       | Value     | Use                                 |
| ----------- | --------- | ----------------------------------- |
| `paper`     | `#F6F1EA` | Page background                     |
| `linen`     | `#ECE4D8` | Alternate sections, cards           |
| `ink`       | `#1C1A17` | Text, dark sections, primary button |
| `stone`     | `#6B635A` | Secondary text (5.3:1)              |
| `clay`      | `#8E4F33` | Accent, links, focus ring (5.6:1)   |
| `clay-soft` | `#D9A07E` | Accent on dark (7.7:1)              |
| `mist`      | `#B9AFA3` | Secondary text on dark (8.0:1)      |

Type scale: `text-display-xl`, `text-display`, `text-headline`, `text-title`, `text-body-lg`,
`text-body`, `text-small`, `text-label` (fluid where it matters). Spacing uses a 4px base plus
`py-section` and `px-gutter`.

## Motion

Shared setup in [`src/scripts/motion`](src/scripts/motion), booted once by
`<MotionBoot />` in the layout `<head>`.

- Add `data-reveal="lines" | "fade" | "image"` to any element for a scroll reveal
  (optional `data-reveal-delay="0.2"`).
- Custom animations: `onMotion(({ gsap, reduceMotion, isDesktop }) => { … })`.
- Everything runs inside `gsap.matchMedia()`: with **prefers-reduced-motion**, smooth scrolling
  is off and reveals become simple fades. Only `transform`, `opacity` and `clip-path` are animated.
- Content is never hidden without JavaScript, and a 3s safety net shows everything if the motion
  script fails.

## Accessibility & performance targets

- WCAG 2.2 AA: semantic landmarks, visible focus, 44px+ targets, keyboard support, AA contrast.
- Lighthouse 90+ in all categories; hero image preloaded, everything below lazy-loaded.

## Credits

Photography from [Unsplash](https://unsplash.com) (free license). Sample website. Lumen Lane
Photography is fictional.
