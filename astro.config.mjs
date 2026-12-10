// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Production URL: used for canonical links, Open Graph URLs and the sitemap.
  // Placeholder until the Netlify site is created in Phase 5.
  site: 'https://lumenlanephoto.netlify.app',

  // Fixed dev port so it doesn't clash with the design mockup server (4321).
  server: { port: 4322 },

  // Unsplash photos are fetched and optimized (AVIF/WebP, responsive sizes)
  // at build time. Only this domain is allowed.
  image: { domains: ['images.unsplash.com'] },

  // Astro Fonts API: fonts are downloaded at build time and self-hosted,
  // so visitors never make a request to Google. Each font is exposed as a
  // CSS variable that the Tailwind theme (src/styles/global.css) maps to
  // `font-serif` / `font-sans`.
  fonts: [
    {
      name: 'Instrument Serif',
      cssVariable: '--font-instrument-serif',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Manrope',
      cssVariable: '--font-manrope',
      provider: fontProviders.google(),
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // The thank-you page is noindex, so keep it out of the sitemap too.
    sitemap({ filter: (page) => !page.includes('/thanks') }),
  ],
});
