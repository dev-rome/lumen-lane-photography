// @ts-check
/**
 * ESLint flat config (ESLint 10).
 * - @eslint/js + typescript-eslint: core JS/TS correctness rules.
 * - eslint-plugin-astro: Astro rules + jsx-a11y accessibility checks in .astro
 *   (uses eslint-plugin-jsx-a11y-x, the fork that supports ESLint 10).
 * - eslint-config-prettier: switches off style rules Prettier already handles.
 */
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintPluginAstro from 'eslint-plugin-astro';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';

export default defineConfig(
  { ignores: ['dist/', '.astro/', 'node_modules/', 'design/'] },

  js.configs.recommended,
  tseslint.configs.recommended,
  eslintPluginAstro.configs.recommended,
  eslintPluginAstro.configs['jsx-a11y-recommended'],

  {
    languageOptions: {
      globals: { ...globals.browser },
    },
    rules: {
      // Allow intentionally unused args/vars when prefixed with _
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // role="list" on styled lists is deliberate: Safari/VoiceOver drops list
      // semantics when list markers are removed with CSS (Tailwind does this).
      'astro/jsx-a11y/no-redundant-roles': ['error', { ul: ['list'], ol: ['list'] }],
    },
  },

  // Config files run in Node.
  {
    files: ['*.config.{js,mjs,ts}', '.prettierrc.mjs'],
    languageOptions: { globals: { ...globals.node } },
  },

  eslintConfigPrettier,
);
