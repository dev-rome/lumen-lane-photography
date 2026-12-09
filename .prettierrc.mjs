// @ts-check
/**
 * Prettier config.
 * - prettier-plugin-astro formats .astro files (official Astro plugin).
 * - prettier-plugin-tailwindcss sorts Tailwind classes; it MUST be last,
 *   and Tailwind v4 needs the path to the CSS entry point.
 * @type {import("prettier").Config}
 */
export default {
  singleQuote: true,
  printWidth: 100,
  plugins: ['prettier-plugin-astro', 'prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/global.css',
  overrides: [{ files: '*.astro', options: { parser: 'astro' } }],
};
